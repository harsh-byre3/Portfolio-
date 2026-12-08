import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    role: "Web Developer",
    company: "Cod Wizard",
    period: "December 2025 – June 2026",
    highlights: [
      "Developed and maintained frontend interfaces using React.js, HTML, CSS, and JavaScript.",
      "Built backend functionality using Java, Spring Boot, and REST APIs.",
      "Integrated frontend components with backend APIs and MySQL databases.",
      "Implemented CRUD operations, data validation, and application functionality.",
      "Tested APIs, debugged application issues, and improved frontend-backend integration.",
    ],
    tags: ["React.js", "Java", "Spring Boot", "REST APIs", "MySQL", "JavaScript"],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Professional
            <span className="font-serif italic font-normal text-white"> Experience.</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Hands-on experience building full-stack web applications, REST APIs, and responsive user interfaces.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass rounded-3xl p-8 border border-primary/20 glow-border animate-fade-in"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border/50 text-sm text-muted-foreground self-start md:self-center">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-muted-foreground text-sm md:text-base">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
