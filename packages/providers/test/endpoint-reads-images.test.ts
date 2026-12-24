import { describe, expect, test } from "bun:test";
import { endpointReadsImages } from "../src/catalog";

describe("endpointReadsImages", () => {
  test("only a Claude model on an Anthropic-style endpoint reads pictures unasked", () => {
    expect(endpointReadsImages("anthropic", "global.anthropic.claude-sonnet-5-5")).toBe(true);
    expect(endpointReadsImages("anthropic", "qwen.qwen3-32b")).toBe(false);
  });

  test("an OpenAI-style endpoint, Chat Completions or Responses, never does", () => {
    expect(endpointReadsImages("openai", "openai.gpt-5.5")).toBe(false);
    expect(endpointReadsImages("openai-responses", "openai.gpt-6-sol")).toBe(false);
    expect(endpointReadsImages("openai-responses", "claude-in-the-name")).toBe(false);
  });
});
