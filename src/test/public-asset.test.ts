import { afterEach, describe, expect, it, vi } from "vitest";

import { publicAsset } from "@/lib/public-asset";

afterEach(() => vi.unstubAllEnvs());

describe("Public asset paths", () => {
  it("keeps local preview assets at the root", () => {
    vi.stubEnv("BASE_URL", "/");

    expect(publicAsset("images/hero_paint.jpg")).toBe("/images/hero_paint.jpg");
  });

  it("prefixes every GitHub Pages asset with the repository subfolder", () => {
    vi.stubEnv("BASE_URL", "/arsific-designs/");

    expect(publicAsset("images/hero_paint.jpg")).toBe("/arsific-designs/images/hero_paint.jpg");
    expect(publicAsset("/fonts/migra-extralight.otf")).toBe("/arsific-designs/fonts/migra-extralight.otf");
  });
});
