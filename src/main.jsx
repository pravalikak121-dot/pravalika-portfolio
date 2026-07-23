import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  Mail,
  Download,
  FileText,
  Brain,
  Code2,
  Server,
  TestTube2,
  Cloud,
  Activity,
  MessageSquare,
} from "lucide-react";
import "./styles.css";

const skills = [
  "Python",
  "FastAPI",
  "Pytest",
  "Playwright",
  "Selenium",
  "Azure DevOps",
  "GitHub Actions",
  "CI/CD",
  "Docker",
  "REST APIs",
  "YAML",
  "Healthcare Automation",
  "AI / LLM Basics",
  "Log Analysis",
];

const projects = [
  {
    title: "Healthcare Device Monitoring App",
    description:
      "A simulated healthcare monitoring dashboard built with Python, FastAPI, Streamlit, Pytest, Docker, and CI/CD to track device status, battery level, signal strength, and alerts.",
    tech: ["Python", "FastAPI", "Streamlit", "Pytest", "Docker"],
    link: "https://github.com/pravalikak121-dot/medical-device-monitor",
  },
  {
    title: "Enterprise Python Automation Framework",
    description:
      "A production-style UI automation framework using Pytest, Playwright, Page Object Model, HTML reports, logging, screenshots, retry logic, and GitHub Actions.",
    tech: ["Python", "Pytest", "Playwright", "GitHub Actions"],
    link: "https://github.com/YOUR_USERNAME/enterprise-python-automation-framework",
  },
  {
    title: "AI Failure Investigator",
    description:
      "An AI-powered debugging assistant concept that analyzes pipeline logs, classifies failures, identifies root cause, and generates recommended troubleshooting steps.",
    tech: ["Python", "FastAPI", "OpenAI API", "Logs", "AI"],
    link: "https://github.com/YOUR_USERNAME/ai-failure-investigator",
  },
];

const aiAnswers = {
  python: "Pravalika has experience building Python automation, test infrastructure, backend APIs, Pytest frameworks, and healthcare-domain tools.",
  automation: "She works with automation frameworks, CI/CD pipelines, Pytest, Playwright/Selenium, logging, reporting, and failure debugging.",
  healthcare: "Her portfolio includes simulated healthcare device monitoring and domain-aligned automation projects inspired by medical device workflows.",
  projects: "Her key projects include Healthcare Device Monitoring App, Enterprise Python Automation Framework, and AI Failure Investigator.",
  ci: "She has hands-on exposure to CI/CD concepts using GitHub Actions, Azure DevOps-style workflows, YAML pipelines, testing, and artifact/report generation.",
};

function getAIResponse(question) {
  const q = question.toLowerCase();
  if (q.includes("python")) return aiAnswers.python;
  if (q.includes("automation") || q.includes("sdet") || q.includes("testing")) return aiAnswers.automation;
  if (q.includes("healthcare") || q.includes("device")) return aiAnswers.healthcare;
  if (q.includes("project")) return aiAnswers.projects;
  if (q.includes("ci") || q.includes("devops") || q.includes("pipeline")) return aiAnswers.ci;
  return "I can answer questions about Pravalika's Python, automation, SDET, CI/CD, healthcare, and AI project experience.";
}

function SectionTitle({ icon, title }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300">{icon}</div>
      <h2 className="text-3xl font-bold">{title}</h2>
    </div>
  );
}

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("Ask me about Pravalika's Python, automation, healthcare, AI, or CI/CD experience.");

  const handleAsk = () => {
    if (!question.trim()) return;
    setAnswer(getAIResponse(question));
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-lg font-bold">Pravalika</h1>
          <div className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#resume">Resume</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Python Automation Engineer
          </p>
          <h2 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            Building automation, healthcare tools, and AI-powered workflows.
          </h2>
          <p className="mb-8 text-lg text-slate-300">
            I specialize in Python, SDET automation, CI/CD, test infrastructure,
            backend APIs, and healthcare-domain engineering projects.
          </p>
          <div className="flex flex-wrap gap-4">
            <a className="btn-primary" href="#projects">View Projects</a>
            <a className="btn-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">
              View Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          className="rounded-3xl border border-cyan-400/30 bg-white/5 p-8 shadow-2xl shadow-cyan-900/30"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Activity className="mb-4 h-12 w-12 text-cyan-300" />
          <h3 className="mb-4 text-2xl font-bold">Portfolio Focus</h3>
          <div className="space-y-4 text-slate-300">
            <p>✅ Python Automation Engineering</p>
            <p>✅ SDET / QA Automation Frameworks</p>
            <p>✅ Healthcare Device Monitoring Apps</p>
            <p>✅ AI-assisted Debugging Tools</p>
            <p>✅ CI/CD and DevOps Automation</p>
          </div>
        </motion.div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <SectionTitle icon={<Code2 />} title="About Me" />
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          <p>
            I am a Python-focused engineer with experience in automation,
            test infrastructure, CI/CD workflows, backend APIs, and healthcare-domain
            systems. I enjoy building practical tools that improve testing,
            monitoring, reporting, and debugging efficiency.
          </p>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
        <SectionTitle icon={<TestTube2 />} title="Technical Skills" />
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <SectionTitle icon={<Server />} title="Projects" />
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="mb-3 text-xl font-bold">{project.title}</h3>
              <p className="mb-4 text-sm text-slate-300">{project.description}</p>
              <div className="mb-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
              <a className="inline-flex items-center gap-2 text-cyan-300" href={project.link} target="_blank" rel="noreferrer">
                <FaGithub size={16} /> View Repo
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="ai" className="mx-auto max-w-6xl px-6 py-16">
        <SectionTitle icon={<Brain />} title="AI Portfolio Assistant" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="mb-4 text-xl font-bold">Ask about my experience</h3>
            <input
              className="mb-4 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300"
              placeholder="Example: What Python projects has Pravalika built?"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && handleAsk()}
            />
            <button className="btn-primary" onClick={handleAsk}>Ask Assistant</button>
          </div>
          <div className="rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-6">
            <MessageSquare className="mb-4 text-cyan-300" />
            <p className="text-slate-100">{answer}</p>
          </div>
        </div>
      </section>

      <section id="resume" className="mx-auto max-w-6xl px-6 py-16">
        <SectionTitle icon={<FileText />} title="Resume" />
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="mb-6 text-slate-300">
            View or download my resume for Python Automation, SDET, Backend, and AI Automation roles.
          </p>
          <div className="flex flex-wrap gap-4">
            <a className="btn-primary" href="/resume.pdf" target="_blank" rel="noreferrer">
              <FileText size={18} /> View Resume
            </a>
            <a className="btn-secondary" href="/resume.pdf" download>
              <Download size={18} /> Download Resume
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Replace public/resume.pdf with your actual resume PDF.
          </p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <SectionTitle icon={<Cloud />} title="Contact" />
        <div className="grid gap-4 md:grid-cols-3">
          <a className="contact-card" href="mailto:rpravalika357@gmail.com">
            <Mail /> Email
          </a>
          <a className="contact-card" href="https://www.FaLinkedin.com/in/YOUR_FaLinkedin" target="_blank" rel="noreferrer">
            <FaLinkedin /> FaLinkedin
          </a>
          <a className="contact-card" href="https://github.com/YOUR_USERNAME" target="_blank" rel="noreferrer">
            <FaGithub /> GitHub
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 Pravalika. Built with React, Tailwind CSS, and AI-inspired portfolio design.
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
