import { Suspense } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase";
import Sidebar from "@/components/Sidebar";
import HeroTile from "@/components/HeroTile";
import StatsTile from "@/components/StatsTile";
import CourseGrid from "@/components/CourseGrid";
import CourseSkeleton from "@/components/CourseSkeleton";
import ActivityTile from "@/components/ActivityTile";
import SkillsTile from "@/components/SkillsTile";
import ScheduleTile from "@/components/ScheduleTile";
import LeaderboardTile from "@/components/LeaderboardTile";
import ErrorCard from "@/components/ErrorCard";
import AIMentorTile from "@/components/AIMentorTile";
import { Course } from "@/types";

const SAMPLE_COURSES: Course[] = [
  {
    id: "sample-1",
    title: "Intro to Product Design",
    progress: 76,
    icon_name: "design",
    created_at: new Date().toISOString(),
  },
  {
    id: "sample-2",
    title: "Building with React",
    progress: 52,
    icon_name: "react",
    created_at: new Date().toISOString(),
  },
  {
    id: "sample-3",
    title: "Growth Marketing Basics",
    progress: 18,
    icon_name: "marketing",
    created_at: new Date().toISOString(),
  },
];

async function CoursesSection() {
  let courses: Course[] = SAMPLE_COURSES;
  let errorMessage: string | undefined;

  if (isSupabaseConfigured()) {
    try {
      const supabase = createClient();
      const { data, error: err } = await supabase
        .from("courses")
        .select("*")
        .order("created_at", { ascending: true });

      if (err) throw err;
      courses = data || SAMPLE_COURSES;
    } catch (err) {
      if (err instanceof Error) {
        errorMessage = err.message;
      } else {
        errorMessage = "Failed to load courses from Supabase.";
      }
      courses = SAMPLE_COURSES;
    }
  }

  return errorMessage ? <ErrorCard message={errorMessage} /> : <CourseGrid courses={courses} />;
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[var(--bg)]">
      <Sidebar />

      <main className="flex-1 p-7 overflow-y-auto lg:ml-[220px] pb-20 lg:pb-7">
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          }}
        >
          <HeroTile />
          <StatsTile />

          <Suspense fallback={<CourseSkeleton />}>
            <CoursesSection />
          </Suspense>

          <ActivityTile />
          <SkillsTile />
          <AIMentorTile />
          <ScheduleTile />
          <LeaderboardTile />
        </div>
      </main>
    </div>
  );
}
