interface EmailTemplateData {
  name: string;
  email: string;
  subject: string;
  message: string;
  dateStr?: string;
}

/**
 * Plantilla de correo para Matías Paillalef (notificación de nuevo contacto).
 * Diseño Awwwards dark mode, tipografía suiza limpia y tabla de detalles con botón de respuesta directa.
 */
export function getNotificationEmailHtml({
  name,
  email,
  subject,
  message,
  dateStr = new Date().toLocaleString("es-CL", { timeZone: "America/Santiago" }),
}: EmailTemplateData): string {
  const sanitizedMessage = message.replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nuevo Mensaje de Contacto</title>
</head>
<body style="margin: 0; padding: 0; background-color: #08080B; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #F4F4F6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #08080B; padding: 40px 15px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #111116; border: 1px solid #22222E; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.6);">
          
          <!-- Top Header with Brand Monogram -->
          <tr>
            <td style="padding: 32px 36px; background-color: #14141C; border-bottom: 1px solid #22222E;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <div style="display: inline-block; width: 36px; height: 36px; line-height: 36px; text-align: center; background: linear-gradient(135deg, #1E293B, #0F172A); border: 1px solid #3B82F6; border-radius: 10px; font-weight: bold; font-size: 14px; color: #FFFFFF; font-family: monospace;">
                      MP
                    </div>
                    <div style="display: inline-block; vertical-align: middle; margin-left: 12px;">
                      <div style="font-size: 15px; font-weight: 700; color: #FFFFFF; letter-spacing: -0.2px;">Matías Paillalef</div>
                      <div style="font-size: 11px; color: #94A3B8; text-transform: uppercase; font-family: monospace; letter-spacing: 1px;">Notificación de Contacto Web</div>
                    </div>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; font-size: 11px; font-family: monospace; color: #60A5FA; background-color: rgba(59, 130, 246, 0.12); border: 1px solid rgba(59, 130, 246, 0.3); border-radius: 20px;">
                      Nuevo Lead
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 8px 0; font-size: 22px; font-weight: 700; color: #FFFFFF; letter-spacing: -0.5px;">
                Nuevo mensaje recibido desde tu portafolio
              </h1>
              <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.6; color: #94A3B8;">
                Has recibido una nueva consulta de un cliente potencial a través de tu sitio web:
              </p>

              <!-- Sender Info Table -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #0C0C10; border: 1px solid #1E1E28; border-radius: 12px; margin-bottom: 28px;">
                <tr>
                  <td style="padding: 16px 20px; border-bottom: 1px solid #1A1A24;">
                    <div style="font-size: 11px; font-family: monospace; color: #64748B; text-transform: uppercase; margin-bottom: 4px;">Remitente</div>
                    <div style="font-size: 15px; font-weight: 600; color: #FFFFFF;">${name}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 16px 20px; border-bottom: 1px solid #1A1A24;">
                    <div style="font-size: 11px; font-family: monospace; color: #64748B; text-transform: uppercase; margin-bottom: 4px;">Correo Electrónico</div>
                    <div style="font-size: 14px; font-family: monospace; color: #60A5FA;">
                      <a href="mailto:${email}" style="color: #60A5FA; text-decoration: none;">${email}</a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 16px 20px; border-bottom: 1px solid #1A1A24;">
                    <div style="font-size: 11px; font-family: monospace; color: #64748B; text-transform: uppercase; margin-bottom: 4px;">Asunto / Proyecto</div>
                    <div style="font-size: 14px; font-weight: 500; color: #F1F5F9;">${subject}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 16px 20px;">
                    <div style="font-size: 11px; font-family: monospace; color: #64748B; text-transform: uppercase; margin-bottom: 4px;">Fecha y Hora</div>
                    <div style="font-size: 13px; font-family: monospace; color: #94A3B8;">${dateStr} (Chile • CLT)</div>
                  </td>
                </tr>
              </table>

              <!-- Message Block -->
              <div style="margin-bottom: 32px;">
                <div style="font-size: 12px; font-family: monospace; color: #64748B; text-transform: uppercase; margin-bottom: 10px; letter-spacing: 1px;">
                  Mensaje del Cliente
                </div>
                <div style="padding: 20px; background-color: #0A0A0E; border-left: 3px solid #3B82F6; border-radius: 0 10px 10px 0; font-size: 14px; line-height: 1.7; color: #E2E8F0; font-family: inherit;">
                  ${sanitizedMessage}
                </div>
              </div>

              <!-- Action Button -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="mailto:${email}?subject=Re:%20${encodeURIComponent(subject)}" style="display: inline-block; padding: 14px 32px; background-color: #2563EB; color: #FFFFFF; font-size: 14px; font-weight: 600; text-decoration: none; border-radius: 8px; box-shadow: 0 4px 14px rgba(37, 99, 235, 0.4);">
                      Responder a ${name} (${email})
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 36px; background-color: #0E0E14; border-top: 1px solid #1E1E28; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #64748B; font-family: monospace;">
                Portafolio Profesional de Matías Paillalef • Talca, Chile
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

/**
 * Plantilla de confirmación para el usuario/cliente ("mail para el usuario con una UI bonita").
 * Diseño de vanguardia, estética oscura Awwwards, confirmación inmediata con el contenido de su consulta y enlaces de valor.
 */
export function getUserConfirmationEmailHtml({
  name,
  subject,
  message,
}: EmailTemplateData): string {
  const sanitizedMessage = message.replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mensaje Recibido — Matías Paillalef</title>
</head>
<body style="margin: 0; padding: 0; background-color: #08080B; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #F4F4F6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #08080B; padding: 40px 15px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #111116; border: 1px solid #22222E; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.6);">
          
          <!-- Top Header with Brand Monogram -->
          <tr>
            <td style="padding: 32px 36px; background: linear-gradient(180deg, #161622 0%, #111116 100%); border-bottom: 1px solid #22222E;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <div style="display: inline-block; width: 40px; height: 40px; line-height: 40px; text-align: center; background: linear-gradient(135deg, #1E293B, #0F172A); border: 1px solid #3B82F6; border-radius: 12px; font-weight: bold; font-size: 15px; color: #FFFFFF; font-family: monospace;">
                      MP
                    </div>
                    <div style="display: inline-block; vertical-align: middle; margin-left: 14px;">
                      <div style="font-size: 16px; font-weight: 700; color: #FFFFFF; letter-spacing: -0.2px;">Matías Paillalef</div>
                      <div style="font-size: 12px; color: #94A3B8; font-family: monospace;">Full Stack Developer & Creative Designer</div>
                    </div>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 5px 12px; font-size: 11px; font-family: monospace; color: #34D399; background-color: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.25); border-radius: 20px;">
                      ✓ Recibido
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td style="padding: 36px 36px 28px 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 24px; font-weight: 700; color: #FFFFFF; letter-spacing: -0.5px;">
                ¡Hola ${name}! He recibido tu mensaje.
              </h1>
              <p style="margin: 0 0 20px 0; font-size: 15px; line-height: 1.6; color: #CBD5E1;">
                Muchas gracias por ponerte en contacto. Tu consulta sobre <strong style="color: #60A5FA;">"${subject}"</strong> ha ingresado exitosamente a mi bandeja de entrada personal.
              </p>
              <p style="margin: 0 0 28px 0; font-size: 14px; line-height: 1.6; color: #94A3B8;">
                Revisaré los requerimientos de tu proyecto y te responderé a la brevedad con una propuesta o detalles de cómo podemos abordarlo (habitualmente en menos de 24 horas hábiles).
              </p>

              <!-- Copy of sender message -->
              <div style="margin-bottom: 28px;">
                <div style="font-size: 11px; font-family: monospace; color: #64748B; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 1px;">
                  Respaldo de tu mensaje enviado:
                </div>
                <div style="padding: 18px 20px; background-color: #0A0A0E; border: 1px solid #1E1E28; border-radius: 10px; font-size: 13px; line-height: 1.6; color: #A1A1AA; font-style: italic;">
                  "${sanitizedMessage}"
                </div>
              </div>

              <!-- Explore portfolio card -->
              <div style="padding: 24px; background: linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(15, 23, 42, 0.6) 100%); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 12px; margin-bottom: 12px; text-align: center;">
                <div style="font-size: 14px; font-weight: 600; color: #FFFFFF; margin-bottom: 6px;">
                  ¿Quieres explorar más proyectos mientras tanto?
                </div>
                <p style="font-size: 12px; color: #94A3B8; margin: 0 0 16px 0;">
                  Puedes revisar mi catálogo completo de 35 proyectos verificados en producción (Next.js, React, WordPress Headless, Laravel y Shopify).
                </p>
                <a href="https://matiaspaillalef.dev/projects" style="display: inline-block; padding: 10px 24px; background-color: #2563EB; color: #FFFFFF; font-size: 13px; font-weight: 600; text-decoration: none; border-radius: 6px;">
                  Explorar Catálogo de Proyectos →
                </a>
              </div>
            </td>
          </tr>

          <!-- Signature & Socials -->
          <tr>
            <td style="padding: 24px 36px 32px 36px; border-top: 1px solid #1E1E28; background-color: #0D0D12;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <div style="font-size: 14px; font-weight: 700; color: #FFFFFF;">Matías Paillalef</div>
                    <div style="font-size: 12px; color: #64748B; margin-top: 2px;">Full Stack Developer & Creative Designer</div>
                    <div style="font-size: 11px; font-family: monospace; color: #475569; margin-top: 4px;">Talca, Chile • CLT (UTC-3)</div>
                  </td>
                  <td align="right" style="vertical-align: bottom;">
                    <a href="https://linkedin.com/in/matiaspaillalef" style="color: #60A5FA; font-size: 12px; text-decoration: none; margin-left: 12px; font-family: monospace;">LinkedIn</a>
                    <a href="https://github.com/matiaspaillalef" style="color: #60A5FA; font-size: 12px; text-decoration: none; margin-left: 12px; font-family: monospace;">GitHub</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Fine print -->
          <tr>
            <td style="padding: 16px 36px; background-color: #08080C; text-align: center; border-top: 1px solid #14141E;">
              <p style="margin: 0; font-size: 11px; color: #475569; font-family: monospace;">
                Este es un correo automático confirmando la recepción de tu consulta en matiaspaillalef.dev.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}
