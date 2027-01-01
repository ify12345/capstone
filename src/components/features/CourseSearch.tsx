"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Course } from "@/types/course";
import { CourseGrid } from "./CourseGrid";

type CourseSearchProps = {
  courses: Course[];
};

export function CourseSearch({ courses }: CourseSearchProps) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const url = new URL(window.location.href);

    if (debouncedQuery) {
      url.searchParams.set("q", debouncedQuery);
    } else {
      url.searchParams.delete("q");
    }

    window.history.replaceState(null, "", url);
  }, [debouncedQuery]);

  const results = courses.filter((course) =>
    course.title.toLowerCase().includes(debouncedQuery.trim().toLowerCase()),
  );

  return (
    <>
      <label htmlFor="course-search" className="mb-1 block font-medium">
        Search courses
      </label>
      <input
        id="course-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mb-8 w-full max-w-sm rounded-card border border-slate-400 px-4 py-3"
      />
      <CourseGrid courses={results} />
    </>
  );
}