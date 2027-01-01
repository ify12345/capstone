import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { courses } from "@/data/courses";
import { CourseSearch } from "./CourseSearch";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

test("shows a message when no course matches the search", async () => {
  render(<CourseSearch courses={courses} />);

  fireEvent.change(screen.getByLabelText("Search courses"), {
    target: { value: "python" },
  });

  expect(await screen.findByText(/no courses found/i)).toBeDefined();
  expect(window.location.search).toBe("?q=python");
});