import { describe, expect, it } from "vitest";
import { buildMailto } from "@/lib/mailto";

describe("buildMailto", () => {
  it("targets the Arsific inbox with subject and encoded body", () => {
    expect(buildMailto("Hi & hello")).toBe(
      "mailto:design.arsific@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Arsific%20Designs&body=Hi%20%26%20hello",
    );
  });
});
