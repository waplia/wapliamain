import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";

export function TechStack() {
  const categories = [
    {
      name: "Frontend",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      techs: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"]
    },
    {
      name: "Backend",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      techs: ["Node.js", "Python", "Go", "Java Spring", "PostgreSQL", "MongoDB", "Redis", "GraphQL"]
    },
    {
      name: "Mobile",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      techs: ["Swift", "Kotlin", "React Native", "Flutter", "Objective-C"]
    },
    {
      name: "Cloud & DevOps",
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      techs: ["AWS", "GCP", "Azure", "Kubernetes", "Docker", "Terraform", "CI/CD"]
    },
    {
      name: "AI & Data",
      color: "text-pink-500",
      bg: "bg-pink-500/10",
      techs: ["PyTorch", "TensorFlow", "LangChain", "OpenAI", "Pinecone", "Snowflake"]
    }
  ];

  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">The modern enterprise stack.</h2>
            <p className="text-xl text-muted-foreground">We utilize best-in-class technologies to build resilient, high-performance applications.</p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <RevealOnScroll key={cat.name} delay={i * 0.1}>
              <div className="h-full bg-card border rounded-3xl p-8 hover:shadow-xl transition-all">
                <div className={`inline-flex px-3 py-1 rounded-full ${cat.bg} ${cat.color} text-sm font-bold mb-6`}>
                  {cat.name}
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.techs.map(tech => (
                    <span key={tech} className="px-3 py-1.5 bg-background border rounded-lg text-sm font-medium text-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
