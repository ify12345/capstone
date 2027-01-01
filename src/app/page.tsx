import { CourseGrid } from "@/components/features/CourseGrid";
import { Hero } from "@/components/features/Hero";
import { courses } from "@/data/courses";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <section id="courses" className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-2xl font-bold">Popular courses</h2>
        <CourseGrid courses={courses} />
      </section>
    </main>
  );
}