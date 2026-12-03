import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { defineAgent } from "eve";

const nearai = createOpenAICompatible({
  name: "nearai",
  // NEAR AI Cloud by default. NEARAI_BASE_URL sends the model calls to another endpoint that speaks the same API:
  // a proxy, or the sandbox of a test that runs the agent with no access to the internet.
  baseURL: process.env.NEARAI_BASE_URL?.trim() || "https://cloud-api.near.ai/v1",
  apiKey: process.env.NEARAI_API_KEY,
});

export default defineAgent({
  // Any model from NEAR AI's catalog works. eve cannot look up its context window, so it is set here.
  model: nearai.chatModel("anthropic/claude-sonnet-5-5"),
  modelContextWindowTokens: 1_000_000,
});
