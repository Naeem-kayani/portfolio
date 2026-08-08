import { LayoutTemplate, Database, Server, Smartphone, MonitorSmartphone, Brain, Code2, Globe } from 'lucide-react';

export const skills = [
  {
    category: "Frontend",
    icon: LayoutTemplate,
    technologies: ["React.js", "React 19", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Material UI", "Three.js"]
  },
  {
    category: "Backend",
    icon: Server,
    technologies: ["Node.js", "Express.js", "Python", "FastAPI", "ASP.NET Core", ".NET"]
  },
  {
    category: "Database",
    icon: Database,
    technologies: ["MongoDB", "MySQL", "PostgreSQL", "SQL Server", "Firebase"]
  },
  {
    category: "Full-Stack & Architecture",
    icon: Code2,
    technologies: ["MERN Stack", "React + FastAPI", "React + ASP.NET Core", "MVC", "Clean Architecture", "REST APIs"]
  },
  {
    category: "AI / ML",
    icon: Brain,
    technologies: ["Python", "OpenCV", "TensorFlow", "CNN", "NLP", "AI integration"]
  },
  {
    category: "Tools",
    icon: Globe,
    technologies: ["Git", "GitHub", "Postman", "VS Code", "Figma"]
  }
];
