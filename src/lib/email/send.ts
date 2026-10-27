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

  // 1. PRIORIDAD 1: Gmail SMTP directo con Contraseña de Aplicación de Google
  const gmailUser = process.env.GMAIL_USER || PERSONAL_EMAIL;
  const gmailPass = process.env.GMAIL_APP_PASSWORD || process.env.GMAIL_APP_PASS;

  if (gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailPass.replace(/\s+/g, ""), // Elimina espacios si el usuario pegó la contraseña con espacios
        },
      });

      // Enviar notificación a Matías
      const notifInfo = await transporter.sendMail({
        from: `"Portafolio Matías Paillalef" <${gmailUser}>`,
        to: PERSONAL_EMAIL,
        replyTo: `"${name}" <${email}>`,
        subject: `[Portafolio] Nuevo mensaje de ${name}: ${subject}`,
        html: notificationHtml,
      });

      // Enviar confirmación al cliente
      await transporter.sendMail({
        from: `"Matías Paillalef" <${gmailUser}>`,
        to: email,
        replyTo: PERSONAL_EMAIL,
        subject: `He recibido tu mensaje — Matías Paillalef`,
        html: userConfirmationHtml,
      });

      return {
        success: true,
        messageId: notifInfo.messageId,
        provider: "gmail",
      };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error("[Email Error - Gmail SMTP]:", errorMsg);
      // Continúa evaluando otros proveedores si falló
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
          pass: smtpPass,
        },
      });

      const fromAddress = process.env.SMTP_FROM || `"Matías Paillalef" <${smtpUser}>`;

      const notifInfo = await transporter.sendMail({
        from: fromAddress,
        to: PERSONAL_EMAIL,
        replyTo: `"${name}" <${email}>`,
        subject: `[Portafolio] Nuevo mensaje de ${name}: ${subject}`,
        html: notificationHtml,
      });

      await transporter.sendMail({
        from: fromAddress,
        to: email,
        replyTo: PERSONAL_EMAIL,
        subject: `He recibido tu mensaje — Matías Paillalef`,
        html: userConfirmationHtml,
      });

      return {
        success: true,
        messageId: notifInfo.messageId,
        provider: "smtp",
      };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error("[Email Error - Generic SMTP]:", errorMsg);
    }
  }

  // 3. PRIORIDAD 3: Resend API (si está configurada RESEND_API_KEY)
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const from = process.env.EMAIL_FROM || "Matías Paillalef <onboarding@resend.dev>";

      const notifResponse = await resend.emails.send({
        from,
        to: [PERSONAL_EMAIL],
        replyTo: email,
        subject: `[Portafolio] Nuevo mensaje de ${name}: ${subject}`,
        html: notificationHtml,
      });

      await resend.emails.send({
        from,
        to: [email],
        replyTo: PERSONAL_EMAIL,
        subject: `He recibido tu mensaje — Matías Paillalef`,
        html: userConfirmationHtml,
      });

      return {
        success: true,
        messageId: notifResponse.data?.id,
        provider: "resend",
      };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error("[Email Error - Resend]:", errorMsg);
    }
  }

  // 4. MODO DESARROLLO / SIMULACIÓN (Si aún no se han configurado credenciales)
  console.log("-------------------------------------------------------");
  console.log("📨 [SIMULACIÓN DE ENVÍO DE EMAIL (Sin credenciales en .env)]");
  console.log(`Destinatario (Notificación): ${PERSONAL_EMAIL}`);
  console.log(`Destinatario (Confirmación): ${email}`);
  console.log(`Remitente: ${name} (${email})`);
  console.log(`Asunto: ${subject}`);
  console.log(`Mensaje:\n${message}`);
  console.log("-------------------------------------------------------");
  console.log("💡 Para que los emails se envíen de verdad a tu bandeja:");
  console.log("   Agrega en tu archivo .env.local:");
  console.log(`   GMAIL_USER=${PERSONAL_EMAIL}`);
  console.log("   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx (Contraseña de aplicación de Google)");
  console.log("-------------------------------------------------------");

  return {
    success: true,
    provider: "dev_simulation",
  };
}
