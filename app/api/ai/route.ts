import { streamText, convertToCoreMessages } from "ai";
import { openai } from "@ai-sdk/openai";

export async function POST(request: Request) {
    try {
        const { messages } = await request.json();

        // Convert UIMessages to CoreMessages format
        const coreMessages = convertToCoreMessages(messages);

        const result = streamText({
            model: openai('gpt-4o-mini'),
            messages: coreMessages,
        });

        return result.toTextStreamResponse();
    } catch (error: unknown) {
        console.error('API Error:', error);

        const message = (error instanceof Error ? error.message : 'An unknown error occurred');
        return Response.json(
            { error: message },
            { status: 500 }
        );
    }
}
