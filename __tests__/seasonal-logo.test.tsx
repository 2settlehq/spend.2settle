import React from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Logo from "@/components/shared/Logo";

afterEach(() => vi.useRealTimers());

it.each([
  ["2026-11-30T22:59:00Z", false],
  ["2026-11-30T23:00:00Z", true],
  ["2027-01-15T22:59:00Z", true],
  ["2027-01-15T23:00:00Z", false],
])("selects the right logo for %s in Lagos", (date, isChristmasSeason) => {
  vi.setSystemTime(new Date(date));
  render(<Logo />);

  const logo = screen.getByRole("img", { name: "2Settle" });
  const image = logo.querySelector("img");
  if (isChristmasSeason) {
    expect(decodeURIComponent(image?.getAttribute("src") ?? "")).toContain(
      "/logos/christmas/xmas-logo.png",
    );
  } else {
    expect(image).toBeNull();
    expect(logo.querySelector("span")?.getAttribute("style")).toContain(
      "/logos/normal/logo-2.png",
    );
  }
});
