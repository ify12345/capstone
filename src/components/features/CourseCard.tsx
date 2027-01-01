import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Course } from "@/types/course";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card>
      <Badge>{course.level}</Badge>
      <h3 className="mt-4 text-xl font-bold">{course.title}</h3>
      <p className="mt-2 text-muted">{course.summary}</p>
    </Card>
  );
}