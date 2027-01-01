import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { courses } from "@/data/courses";
import { CourseGrid } from "./CourseGrid";

test("shows every course title", () => {
  render(<CourseGrid courses={courses} />);

  expect(screen.getAllByRole("heading")).toHaveLength(courses.length);
});

test("shows a message when there are no courses", () => {
  render(<CourseGrid courses={[]} />);

  expect(screen.getByText(/no courses found/i)).toBeDefined();
});