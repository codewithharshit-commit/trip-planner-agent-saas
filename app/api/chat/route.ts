// app/api/chat/route.ts

import { NextRequest, NextResponse } from "next/server";
import { ChatRequestSchema } from "../../../lib/types/index";
import { TravelAgent } from "../../../lib/ai/agent";

export const runtime = "edge";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const parsed = ChatRequestSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json(
                { error: "Invalid request payload", details: parsed.error.format() },
                { status: 400 }
            );
        }

        const { messages } = parsed.data;
        const agent = new TravelAgent();

        // Create a ReadableStream to send data back to the client as Server-Sent Events (SSE)
        const stream = new ReadableStream({
            async start(controller) {
                try {
                    for await (const chunk of agent.streamResponse(messages)) {
                        // Encode the string chunk as UTF-8
                        const encoded = new TextEncoder().encode(chunk);
                        controller.enqueue(encoded);
                    }
                } catch (err: any) {
                    console.error("Agent streaming error:", err);
                    controller.enqueue(new TextEncoder().encode(`\n[Error: ${err.message}]\n`));
                } finally {
                    controller.close();
                }
            },
        });

        return new Response(stream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
            },
        });
    } catch (error: any) {
        console.error("Chat API error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
