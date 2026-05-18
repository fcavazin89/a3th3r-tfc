import { Router, type IRouter } from "express";
import { orchestrateSwarm } from "../agents/orchestrator";

const router: IRouter = Router();

router.post("/swarm/generate", async (req, res) => {
  try {
    const { prompt, brandName, mode = "full" } = req.body;

    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "prompt is required" });
      return;
    }

    const result = await orchestrateSwarm({
      prompt,
      brandName,
      mode: ["generate", "critique", "full"].includes(mode) ? mode : "full",
    });

    res.json({ success: true, result });
  } catch (error) {
    console.error("Swarm error:", error);
    const message = error instanceof Error ? error.message : "Swarm agent failed";
    res.status(500).json({ error: message });
  }
});

export default router;
