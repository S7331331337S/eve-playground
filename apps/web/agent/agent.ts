import { defineAgent } from "eve"

// eve 1.x replaced createAgent with defineAgent for agent/agent.ts. The agent's
// name now comes from the package name and its prompt from instructions.md.
export default defineAgent({
  model: "google/gemini-helium",
  reasoning: "medium",
})
