import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !to || !from) {
      return NextResponse.json(
        { error: "Configuration serveur manquante." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const body = await request.json();
    const { name, email, company, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Tous les champs requis doivent être remplis." },
        { status: 400 }
      );
    }

    const { error } = await resend.emails.send({
      from: from,
      to: to,
      replyTo: email, // ← IMPORTANT : quand tu réponds à l'email, ça répondra au visiteur
      subject: `Prise de contact MR INSIGHTS - ${name}`,
      text: `Nom: ${name}
Email: ${email}
Société: ${company || "-"}

Message:
${message}`,
    });

    if (error) {
      console.error("Erreur Resend:", error);

      return NextResponse.json(
        { error: "L'email n'a pas pu être envoyé." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Erreur API contact:", error);

    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}