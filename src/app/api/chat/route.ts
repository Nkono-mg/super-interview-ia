import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "Tu es un recruteur expert. Pose une question courte.",
            },
            { role: "user", content: message },
          ],
          stream: true,
        }),
      },
    );

    return new Response(response.body);
  } catch (error: any) {
    return NextResponse.json({ error: "Erreur Groq" }, { status: 500 });
  }
}
