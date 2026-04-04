// components/Projects.tsx
import Link from "next/link";

const projects = [
  {
    title: "Project One",
    description: "A short description of what this project does and the problem it solves. Replace with your own details.",
    tags: ["React", "Next.js"],
    link: "#",
  },
  {
    title: "Project Two",
    description: "A short description of what this project does and the problem it solves. Replace with your own details.",
    tags: ["TypeScript", "Node.js"],
    link: "#",
  },
  {
    title: "Project Three",
    description: "A short description of what this project does and the problem it solves. Replace with your own details.",
    tags: ["Tailwind CSS", "React"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full px-16 py-20"
      style={{ backgroundColor: "#111", fontFamily: "'Barlow', sans-serif" }}
    >
      {/* Header */}
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#f0a500" }}>
          My work
        </p>
        <h2 className="text-5xl font-bold text-white">Projects</h2>
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="flex flex-col"
            style={{ background: "#1e1e1e", border: "1px solid #333" }}
          >
            {/* Thumbnail placeholder */}
            <div
              className="w-full flex items-center justify-center text-xs uppercase tracking-widest"
              style={{
                aspectRatio: "16/9",
                background: "#2a2a2a",
                borderBottom: "1px solid #333",
                color: "#555",
              }}
            >
              Project thumbnail
            </div>

            {/* Card body */}
            <div className="flex flex-col gap-3 p-5 flex-1">
              <p className="text-lg font-bold text-white">{project.title}</p>
              <p className="text-sm leading-relaxed flex-1" style={{ color: "#999" }}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-3 py-1"
                    style={{ background: "#2a2a2a", border: "1px solid #444", color: "#bbb" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={project.link}
                className="text-xs font-bold uppercase tracking-widest mt-1"
                style={{ color: "#f0a500" }}
              >
                View project →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}