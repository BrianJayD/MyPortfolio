import WorkHistory from "@/components/WorkHistory";

export const metadata = {
  title: "Work History",
  description: "My professional work experience",
};

export default function WorkHistoryPage() {
  return (
    <main className="min-h-screen bg-background">
      <WorkHistory />
    </main>
  );
}
