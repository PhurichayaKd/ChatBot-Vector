import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message: string | undefined =
      body?.message ?? body?.chatInput ?? body?.input;
    const history = body?.history;
    const sessionId: string | undefined = body?.sessionId;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "message is required" },
        { status: 400 }
      );
    }

    const webhookUrl =
      process.env.N8N_CHAT_WEBHOOK_URL || process.env.N8N_WEBHOOK_URL;

    if (!webhookUrl) {
      return NextResponse.json(
        { error: "N8N_WEBHOOK_URL is not configured" },
        { status: 500 }
      );
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        chatInput: message,
        input: message,
        history,
        sessionId,
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`n8n webhook error (${response.status}):`, text);
      return NextResponse.json(
        { error: `n8n webhook error: ${response.status} ${response.statusText}`, detail: text },
        { status: response.status }
      );
    }

    const data = await response.json();

    const answer: string =
      typeof data.answer === "string"
        ? data.answer
        : typeof data.result === "string"
        ? data.result
        : typeof data.output === "string"
        ? data.output
        : JSON.stringify(data);

    return NextResponse.json({ answer });
  } catch (error: unknown) {
    console.error("Error in chat API:", error);
    const message =
      error instanceof Error ? error.message : "Unknown error when calling n8n webhook";
    return NextResponse.json(
      { error: "Unexpected error when calling n8n webhook", detail: message },
      { status: 500 }
    );
  }
}
