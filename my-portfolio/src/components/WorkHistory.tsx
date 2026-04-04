type Job = {
  title: string;
  company: string;
  period: string;
  description: string[];
};

const jobs: Job[] = [
  {
    title: "Software Developer",
    company: "Pharma Medica Research Inc",
    period: "2024 – Present",
    description: [
      "Add your responsibilities and achievements here.",
    ],
  },
  {
    title: "IT System Administrator",
    company: "Pharma Medica Research Inc",
    period: "2022 – 2024",
    description: [
      "Add your responsibilities and achievements here.",
    ],
  },
];

export default function WorkHistory() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="mb-10 text-3xl font-semibold tracking-tight text-foreground">
        Work History
      </h2>
      <ol className="relative border-l border-zinc-200 dark:border-zinc-700">
        {jobs.map((job) => (
          <li key={job.title + job.period} className="mb-10 ml-6">
            <span className="absolute -left-2 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-800 ring-4 ring-white dark:bg-zinc-300 dark:ring-zinc-900" />
            <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
            <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {job.company} &middot; {job.period}
            </p>
            <ul className="list-disc space-y-1 pl-4 text-zinc-600 dark:text-zinc-400">
              {job.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
