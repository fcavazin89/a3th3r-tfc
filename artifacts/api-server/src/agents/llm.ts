import OpenAI from "openai";
import { readFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnv(): string {
  const envPaths = [
    resolve(__dirname, "..", "..", "..", ".env.local"),
    resolve(__dirname, "..", "..", "..", ".env"),
  ];
  for (const p of envPaths) {
    if (existsSync(p)) {
      const content = readFileSync(p, "utf-8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (trimmed.startsWith("GROQ_API_KEY=")) {
          return trimmed.split("=").slice(1).join("=");
        }
      }
    }
  }
  return process.env["GROQ_API_KEY"] || process.env["OPENAI_API_KEY"] || "";
}

const apiKey = loadEnv();

const client = new OpenAI({
  apiKey,
  baseURL: "https://api.groq.com/openai/v1",
});

const MODEL = "llama-3.1-8b-instant";

async function retryWithBackoff<T>(fn: () => Promise<T>, maxRetries = 3): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (err instanceof OpenAI.APIError && err.status === 429) {
        const wait = Math.pow(2, i) * 2000 + Math.random() * 1000;
        console.warn(`Rate limited, retrying in ${Math.round(wait)}ms (attempt ${i + 1}/${maxRetries})`);
        await new Promise(r => setTimeout(r, wait));
        continue;
      }
      throw err;
    }
  }
  throw new Error("Max retries exceeded for rate limit");
}

export async function callLLM(systemPrompt: string, userPrompt: string): Promise<string> {
  return retryWithBackoff(async () => {
    const response = await client.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });

    return response.choices[0]?.message?.content || "";
  });
}

function tryParse(raw: string): unknown {
  const errMessages: string[] = [];

  const attempts = [
    (s: string) => JSON.parse(s),
    (s: string) => {
      const m = s.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (m) return JSON.parse(m[1].trim());
      throw new Error("No code block");
    },
    (s: string) => {
      const first = s.indexOf("{");
      const last = s.lastIndexOf("}");
      if (first !== -1 && last > first) return JSON.parse(s.slice(first, last + 1));
      throw new Error("No braces");
    },
    (s: string) => {
      const first = s.indexOf("[");
      const last = s.lastIndexOf("]");
      if (first !== -1 && last > first) return JSON.parse(s.slice(first, last + 1));
      throw new Error("No brackets");
    },
    (s: string) => {
      const cleaned = s.replace(/\\(?!["\\/bfnrtu])/g, "\\\\");
      return JSON.parse(cleaned);
    },
  ];

  for (const attempt of attempts) {
    try {
      return attempt(raw);
    } catch (e) {
      errMessages.push(String(e));
    }
  }

  throw new Error(`All parse attempts failed:\n${errMessages.slice(0, 3).join("\n")}\n---\n${raw}`);
}

export async function callLLMStructured<T>(
  systemPrompt: string,
  userPrompt: string,
): Promise<T> {
  const content = await callLLM(systemPrompt, userPrompt);
  try {
    return tryParse(content) as T;
  } catch (e) {
    throw new Error(`Failed to parse LLM response as JSON:\n${content}`);
  }
}
