import { Course } from "@/types";
import CourseCard from "./CourseCard";

interface Props {
  courses: Course[];
}

export default function CourseGrid({ courses }: Props) {
  if (!courses.length) {
    return (
      <div
        className="col-span-12 rounded-2xl p-6 text-center"
        style={{ background: "var(--bg2)", border: "1px solid var(--border)", color: "var(--text2)", fontSize: 14 }}
      >
        No courses found. Add some rows to your Supabase <code>courses</code> table.
      </div>
    );
  }

  return (
    <>
      {courses.map((course, i) => (
        <CourseCard key={course.id} course={course} index={i} />
      ))}
    </>
  );
}
