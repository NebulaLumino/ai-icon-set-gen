import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are an expert icon designer and SVG specialist. Generate a comprehensive icon set specification including: 1) Icon set theme and consistent visual style, 2) 12-16 specific icons with names and use cases, 3) Technical specs: viewBox 24x24, stroke width, grid alignment, 4) Style variants (outline, solid, duotone), 5) Accessibility labels, 6) Figma-ready naming convention.` },
        { role: "user", content: prompt },
      ],
      max_tokens: 2048,
    });
    const result = completion.choices[0]?.message?.content || "No output.";
    return NextResponse.json({ result });
  } catch (err: any) {
    console.error("API error:", err);
    return NextResponse.json({ error: err.message || "Generation failed" }, { status: 500 });
  }
}
