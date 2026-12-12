import { describe, expect, it } from "vitest";
import { buildGmailCompose, buildMailto } from "@/lib/mailto";

describe("buildMailto", () => {
  it("targets the Arsific inbox with subject and encoded body", () => {
    expect(buildMailto("Hi & hello")).toBe(
      "mailto:design.arsific@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Arsific%20Designs&body=Hi%20%26%20hello",
    );
  });
});

describe("buildGmailCompose", () => {
  it("opens Gmail with the Arsific inbox as recipient and the typed message as body", () => {
    expect(buildGmailCompose("Hi & hello")).toBe(
      "https://mail.google.com/mail/?view=cm&fs=1&to=design.arsific%40gmail.com&su=Project+Inquiry+%E2%80%94+Arsific+Designs&body=Hi+%26+hello",
    );
  });
});
