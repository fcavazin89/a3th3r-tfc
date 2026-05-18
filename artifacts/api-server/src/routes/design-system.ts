import { Router, type IRouter } from "express";
import {
  GenerateDesignSystemBody,
  GenerateDesignSystemResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

// Simple AI agent that generates design systems based on prompts
router.post("/design-system/generate", async (req, res) => {
  try {
    const input = GenerateDesignSystemBody.parse(req.body);

    // AI Agent Logic: Parse prompt and generate design system parameters
    const designSystem = await generateDesignSystemFromPrompt(input);

    const response = GenerateDesignSystemResponse.parse(designSystem);
    res.json(response);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: "Failed to generate design system" });
    }
  }
});

async function generateDesignSystemFromPrompt(
  input: typeof GenerateDesignSystemBody._type,
): Promise<typeof GenerateDesignSystemResponse._type> {
  const { prompt, brandName, preset = "technical" } = input;

  // Simple keyword-based AI agent
  const promptLower = prompt.toLowerCase();

  // Extract colors from prompt
  let primaryHue = 270; // Default purple
  let secondaryHue = 210; // Default blue
  let accentHue = 45; // Default gold

  if (promptLower.includes("purple") || promptLower.includes("violet")) {
    primaryHue = 270;
  } else if (promptLower.includes("blue")) {
    primaryHue = 210;
  } else if (promptLower.includes("green")) {
    primaryHue = 120;
  } else if (promptLower.includes("red")) {
    primaryHue = 0;
  } else if (promptLower.includes("orange")) {
    primaryHue = 30;
  }

  if (promptLower.includes("gold") || promptLower.includes("yellow")) {
    accentHue = 45;
  } else if (promptLower.includes("cyan") || promptLower.includes("teal")) {
    accentHue = 180;
  } else if (promptLower.includes("pink")) {
    accentHue = 330;
  }

  // Extract fonts from prompt
  let headingFont = "Orbitron";
  let bodyFont = "Inter";

  if (promptLower.includes("modern") || promptLower.includes("clean")) {
    headingFont = "Inter";
    bodyFont = "Inter";
  } else if (promptLower.includes("elegant") || promptLower.includes("serif")) {
    headingFont = "Playfair Display";
    bodyFont = "Lora";
  } else if (promptLower.includes("technical") || promptLower.includes("futuristic")) {
    headingFont = "Orbitron";
    bodyFont = "Space Mono";
  }

  // Extract style preferences
  let borderRadius = 0; // Sharp by default for technical
  let spacing = 16;

  if (promptLower.includes("rounded") || promptLower.includes("soft")) {
    borderRadius = 12;
  } else if (promptLower.includes("sharp") || promptLower.includes("angular")) {
    borderRadius = 0;
  }

  if (promptLower.includes("compact") || promptLower.includes("dense")) {
    spacing = 12;
  } else if (promptLower.includes("spacious") || promptLower.includes("airy")) {
    spacing = 24;
  }

  return {
    id: `ds-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    brandName: brandName || "Generated Design System",
    preset,
    primaryHue,
    secondaryHue,
    accentHue,
    headingFont,
    bodyFont,
    borderRadius,
    spacing,
    createdAt: new Date().toISOString(),
  };
}

export default router;
