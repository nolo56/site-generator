import { describe, it, expect, vi } from "vitest";
import { LLMService } from "../src/llm/LLMService";

describe("LLMService", () => {
  it("processInput should trim input", () => {
    const service = new LLMService();
    expect(service.processInput("  test  ")).toBe("test");
  });

  it("generateResponse throws if no API key", async () => {
    const service = new LLMService();
    vi.stubGlobal("fetch", vi.fn(() => Promise.resolve({ ok: false })));
    await expect(service.generateResponse([{ role: "user", content: "test" }])).rejects.toThrow();
  });
});