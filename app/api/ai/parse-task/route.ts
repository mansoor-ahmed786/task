import OpenAI from "openai";
import { z } from "zod";

const requestSchema = z.object({
  input: z.string().min(1).max(2000)
});

const fallbackTask = (input: string) => ({
  title: input.trim().slice(0, 80),
  notes: "",
  dueDate: null,
  priority: "medium" as const,
  tags: [] as string[]
});

export async function POST(request: Request) {
  const parsed = requestSchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return Response.json({ error: "Send an input string to parse." }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return Response.json({
      task: fallbackTask(parsed.data.input),
      warning: "OPENAI_API_KEY is not configured. Returned a local fallback task."
    });
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "Extract one task from the user's text. Return JSON only with title, notes, dueDate, priority, and tags. dueDate must be ISO date or null. priority is low, medium, or high."
      },
      {
        role: "user",
        content: parsed.data.input
      }
    ]
  });

  const content = completion.choices[0]?.message.content;
  if (!content) {
    return Response.json({ task: fallbackTask(parsed.data.input) });
  }

  return Response.json({ task: JSON.parse(content) });
}
