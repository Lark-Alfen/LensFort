import { render, screen } from "@testing-library/react";
import Log from "./Log";

test("undated recordings have a readable label and timestamps", () => {
  render(<Log date="Unknown" />);
  expect(screen.getByRole("button").getAttribute("aria-label")).toBe(
    "Open recording from Unknown at Unknown"
  );
  expect(screen.getAllByText("Unknown")).toHaveLength(2);
});

test("valid recording dates still show a localized date", () => {
  render(<Log date="2026-01-02T10:30:00" />);
  expect(screen.getByText("Jan 2, 2026")).toBeTruthy();
});
