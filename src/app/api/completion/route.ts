import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

// if we can use this condition only in dev env
if (process.env.NODE_ENV === "development") {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
}


/**
 * * Handles the POST request for text completion.
 * @param request - The incoming request object.
 * @returns A JSON response with the completion text or an error message.
 */
export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();
    const { text } = await generateText({
      model: openai("gpt-4.1-nano"),
      prompt,
    });

    return Response.json({ text });
  } catch (error) {
    console.error("Error processing request:", error);
    return new Response("Failed to process request", { status: 500 });
  }
}
