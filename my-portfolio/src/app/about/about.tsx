// components/About.tsx
export default function About() {
  const techStack = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"];

  const funFacts = [
    "Coffee-fuelled coder who debugs best at midnight",
    "Huge fan of clean code and even cleaner UI",
    "Always learning something new — currently exploring DevOps",
  ];

  return (
    <section
      id="about"
      className="w-full grid gap-16 px-16 py-20"
      style={{
        backgroundColor: "#1a1a1a",
        gridTemplateColumns: "300px 1fr",
        fontFamily: "'Barlow', sans-serif",
      }}
    >
      {/* Left column — photo + fun facts */}
      <div className="flex flex-col gap-6">
        {/* Photo placeholder */}
        <div
          className="w-full aspect-square flex items-center justify-center text-sm uppercase tracking-widest"
          style={{ background: "#3a3a3a", border: "2px solid #f0a500", color: "#888" }}
        >
          Your photo here
        </div>

        {/* Fun facts */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#666" }}>
            Fun facts
          </p>
          <ul className="flex flex-col gap-2">
            {funFacts.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "#bbb" }}>
                <span
                  className="mt-2 flex-shrink-0 rounded-full"
                  style={{ width: 6, height: 6, background: "#f0a500" }}
                />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right column — bio, stack, education */}
      <div className="flex flex-col gap-8">
        {/* Bio */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#f0a500" }}>
            About me
          </p>
          <h2 className="text-5xl font-bold text-white leading-tight mb-4">
            Hi, I&apos;m <span style={{ color: "#f0a500" }}>Brian</span> —<br />a software developer.
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "#ccc" }}>
            I&apos;m a passionate developer who loves building clean, performant web applications.
            I enjoy turning complex problems into simple, elegant solutions and I&apos;m always
            looking to grow my skills and collaborate on meaningful projects.
          </p>
        </div>

        <hr style={{ borderColor: "#333" }} />

        {/* Tech stack */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#666" }}>
            Tech stack
          </p>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="text-sm font-semibold px-4 py-1.5"
                style={{ background: "#2a2a2a", border: "1px solid #444", color: "#ddd" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <hr style={{ borderColor: "#333" }} />

        {/* Education */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#666" }}>
            Education
          </p>
          <div className="flex flex-col gap-1">
            <span className="text-base font-bold text-white">Bachelor of Science in Computer Science</span>
            <span className="text-sm" style={{ color: "#f0a500" }}>Ontario Tech University</span>
            <span className="text-sm" style={{ color: "#666" }}>2014 – 2019</span>
          </div>
        </div>
      </div>
    </section>
  );
}