import { render } from "@testing-library/react";
import App from "../src/App";
import { describe, it, expect } from "vitest";

describe("App", () => {
  it("renders without crashing", () => {
    render(<App />);
    expect(document.body.innerHTML).toContain("Décris le site que tu veux générer");
  });
});