import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

export async function POST(request: Request) {
    try {
        const { prompt } = await request.json();
        const { text } = await generateText({
            model: openai('gpt-4.1-nano'),
            prompt
        });
        return Response.json({ text });
    } catch (error: any) {
        console.error('API Error:', error);

        // Use a structured error object so chatError can read responseBody

        const message = error?.message || 'An unknown error occurred';
        return Response.json(
            { message },  // this will be accessible as responseBody
            { status: 500 }
        );
    }
}
