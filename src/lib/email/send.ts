import nodemailer from "nodemailer";
import { Resend } from "resend";
import {
  getNotificationEmailHtml,
  getUserConfirmationEmailHtml,
} from "./templates";

export const PERSONAL_EMAIL = "m.paillalef.c@gmail.com";

export interface SendContactEmailParams {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  provider: "resend" | "gmail" | "smtp" | "dev_simulation";
  error?: string;
}

/**
 * Envia el correo de notificación a Matías (m.paillalef.c@gmail.com)
 * y el correo de confirmación de recepción al cliente.
 */
export async function sendContactEmails({
  name,
  email,
  subject,
  message,
}: SendContactEmailParams): Promise<SendEmailResult> {
  const notificationHtml = getNotificationEmailHtml({
    name,
    email,
    subject,
    message,
  });

  const userConfirmationHtml = getUserConfirmationEmailHtml({
    name,
    email,
    subject,
    message,
  });

  let lastError: string | undefined;

  // 1. PRIORIDAD 1: Gmail SMTP directo con Contraseña de Aplicación de Google
  const gmailUser = (process.env.GMAIL_USER || PERSONAL_EMAIL).trim();
  const rawGmailPass = process.env.GMAIL_APP_PASSWORD || process.env.GMAIL_APP_PASS;

  if (rawGmailPass) {
    const cleanPass = rawGmailPass.replace(/["'\s]/g, "");
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: cleanPass,
        },
        // Opciones de conexión seguras y optimizadas para AWS Lambda / Amplify SSR
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000,
      });

      // 1. Enviar notificación a Matías (crítico)
      const notifInfo = await transporter.sendMail({
        from: `"Portafolio Matías Paillalef" <${gmailUser}>`,
        to: PERSONAL_EMAIL,
        replyTo: `"${name}" <${email}>`,
        subject: `[Portafolio] Nuevo mensaje de ${name}: ${subject}`,
        html: notificationHtml,
      });

      // 2. Enviar confirmación al remitente (con manejo de error independiente para que no bloquee)
      try {
        await transporter.sendMail({
          from: `"Matías Paillalef" <${gmailUser}>`,
          to: email,
          replyTo: PERSONAL_EMAIL,
          subject: `He recibido tu mensaje — Matías Paillalef`,
          html: userConfirmationHtml,
        });
      } catch (confirmErr: unknown) {
        console.warn("[Email Warning - Auto-reply failed]:", confirmErr);
      }

      return {
        success: true,
        messageId: notifInfo.messageId,
        provider: "gmail",
      };
    } catch (err: unknown) {
      lastError = err instanceof Error ? err.message : String(err);
      console.error("[Email Error - Gmail SMTP]:", lastError);
    }
  }

  // 2. PRIORIDAD 2: Servidor SMTP genérico (Brevo, SendGrid, Amazon SES, etc.)
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: smtpUser,
          pass: smtpPass.replace(/["'\s]/g, ""),
        },
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000,
      });

      const fromAddress = process.env.SMTP_FROM || `"Matías Paillalef" <${smtpUser}>`;

      const notifInfo = await transporter.sendMail({
        from: fromAddress,
        to: PERSONAL_EMAIL,
        replyTo: `"${name}" <${email}>`,
        subject: `[Portafolio] Nuevo mensaje de ${name}: ${subject}`,
        html: notificationHtml,
      });

      try {
        await transporter.sendMail({
          from: fromAddress,
          to: email,
          replyTo: PERSONAL_EMAIL,
          subject: `He recibido tu mensaje — Matías Paillalef`,
          html: userConfirmationHtml,
        });
      } catch (confirmErr: unknown) {
        console.warn("[Email Warning - SMTP Auto-reply failed]:", confirmErr);
      }

      return {
        success: true,
        messageId: notifInfo.messageId,
        provider: "smtp",
      };
    } catch (err: unknown) {
      lastError = err instanceof Error ? err.message : String(err);
      console.error("[Email Error - Generic SMTP]:", lastError);
    }
  }

  // 3. PRIORIDAD 3: Resend API (si está configurada RESEND_API_KEY)
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey.replace(/["'\s]/g, ""));
      const from = process.env.EMAIL_FROM || "Matías Paillalef <onboarding@resend.dev>";

      const notifResponse = await resend.emails.send({
        from,
        to: [PERSONAL_EMAIL],
        replyTo: email,
        subject: `[Portafolio] Nuevo mensaje de ${name}: ${subject}`,
        html: notificationHtml,
      });

      try {
        await resend.emails.send({
          from,
          to: [email],
          replyTo: PERSONAL_EMAIL,
          subject: `He recibido tu mensaje — Matías Paillalef`,
          html: userConfirmationHtml,
        });
      } catch (confirmErr: unknown) {
        console.warn("[Email Warning - Resend Auto-reply failed]:", confirmErr);
      }

      return {
        success: true,
        messageId: notifResponse.data?.id,
        provider: "resend",
      };
    } catch (err: unknown) {
      lastError = err instanceof Error ? err.message : String(err);
      console.error("[Email Error - Resend]:", lastError);
    }
  }

  // Si estamos en producción y ningún proveedor envió el correo, reportamos error real
  if (process.env.NODE_ENV === "production") {
    return {
      success: false,
      provider: "dev_simulation",
      error:
        lastError ||
        "No se encontraron credenciales de correo activas en el servidor de Amplify (GMAIL_USER / GMAIL_APP_PASSWORD).",
    };
  }

  // 4. MODO DESARROLLO / SIMULACIÓN (Solo en local cuando aún no hay .env configurado)
  console.log("-------------------------------------------------------");
  console.log("📨 [SIMULACIÓN DE ENVÍO DE EMAIL (Modo local sin credenciales)]");
  console.log(`Destinatario (Notificación): ${PERSONAL_EMAIL}`);
  console.log(`Destinatario (Confirmación): ${email}`);
  console.log(`Remitente: ${name} (${email})`);
  console.log(`Asunto: ${subject}`);
  console.log(`Mensaje:\n${message}`);
  console.log("-------------------------------------------------------");

  return {
    success: true,
    provider: "dev_simulation",
  };
}
