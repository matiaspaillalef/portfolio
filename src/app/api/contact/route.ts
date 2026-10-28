import { NextRequest, NextResponse } from "next/server";
import { sendContactEmails } from "@/lib/email/send";

// Validación básica de formato de correo
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message, honeypot } = body;

    // Honeypot anti-spam: Si un bot llenó este campo oculto, respondemos éxito silencioso
    if (honeypot) {
      return NextResponse.json({ success: true, message: "Recibido" });
    }

    // Validaciones de campos obligatorios
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Por favor proporciona un nombre válido." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json(
        { error: "Por favor ingresa un correo electrónico válido." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json(
        { error: "Por favor escribe un mensaje de al menos 5 caracteres." },
        { status: 400 }
      );
    }

    const cleanSubject =
      typeof subject === "string" && subject.trim().length > 0
        ? subject.trim()
        : "Nuevo Proyecto / Consulta Web";

    // Enviar correos
    const result = await sendContactEmails({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: cleanSubject,
      message: message.trim(),
    });

    if (!result.success) {
      return NextResponse.json(
        {
          error:
            result.error ||
            "No fue posible enviar tu mensaje. Por favor verifica las credenciales o intenta de nuevo.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      provider: result.provider,
      message:
        result.provider === "dev_simulation"
          ? "Mensaje registrado en modo desarrollo (simulación local)."
          : "¡Mensaje enviado con éxito!",
    });
  } catch (error: unknown) {
    console.error("[Contact API Error]:", error);
    return NextResponse.json(
      {
        error:
          "Ocurrió un error al procesar tu mensaje. Por favor intenta de nuevo en unos momentos.",
      },
      { status: 500 }
    );
  }
}
