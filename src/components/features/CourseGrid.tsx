import type { Course } from "@/types/course";
import { CourseCard } from "./CourseCard";

type CourseGridProps = {
  courses: Course[];
};

export function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return <p className="text-muted">No courses found. Try another search.</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}