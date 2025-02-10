
import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  throw new Error("Missing OPENAI_API_KEY environment variable");
}

const openai = new OpenAI({ apiKey });

async function demo() {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    store: true,
    messages: [
      { role: "user", content: "write a haiku about ai" },
    ],
  });
  console.log(completion.choices[0].message);
}

demo().catch((err) => {
  console.error("OpenAI request failed:", err.message);
  process.exitCode = 1;
});