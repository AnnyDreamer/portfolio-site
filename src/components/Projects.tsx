"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { ExternalLink } from "lucide-react";

export default function Projects() {
  const { language } = useLanguage();

  const projects = [
    {
      title: language === "zh" ? "电商平台" : "E-commerce Platform",
      description:
        language === "zh"
          ? "使用 Next.js 和 TailwindCSS 构建的现代化电商平台，实现了完整的购物流程、支付集成和用户管理系统。"
          : "Modern e-commerce platform built with Next.js and TailwindCSS, featuring complete shopping flow, payment integration, and user management system.",
      tech: ["Next.js", "React", "TailwindCSS", "Stripe", "PostgreSQL"],
      demo: "https://demo.com",
      image: "/project1.jpg",
    },
    {
      title: language === "zh" ? "任务管理应用" : "Task Management App",
      description:
        language === "zh"
          ? "基于 React 和 shadcn/ui 的任务管理应用，支持拖拽排序、实时协作和数据可视化。"
          : "Task management app built with React and shadcn/ui, featuring drag-and-drop, real-time collaboration, and data visualization.",
      tech: ["React", "TypeScript", "shadcn/ui", "Firebase"],
      demo: "https://demo.com",
      image: "/project2.jpg",
    },
    {
      title: language === "zh" ? "个人博客系统" : "Personal Blog System",
      description:
        language === "zh"
          ? "使用 Next.js 和 MDX 构建的博客系统，支持 Markdown 编写、代码高亮和 SEO 优化。"
          : "Blog system built with Next.js and MDX, supporting Markdown writing, code highlighting, and SEO optimization.",
      tech: ["Next.js", "MDX", "TailwindCSS", "Vercel"],
      demo: "https://demo.com",
      image: "/project3.jpg",
    },
  ];

  return (
    <section
      id="projects"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {language === "zh" ? "项目" : "Projects"}
        </h2>
      </div>
      <div>
        <ul className="group/list">
          {projects.map((project, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <div className="z-10 sm:order-2 sm:col-span-6">
                  <h3>
                    <a
                      className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                      <span>
                        {project.title}
                        <span className="inline-block ml-1">
                          <ExternalLink className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none" />
                        </span>
                      </span>
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-normal">
                    {project.description}
                  </p>
                  <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                    {project.tech.map((tech, techIndex) => (
                      <li key={techIndex} className="mr-1.5 mt-2">
                        <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                          {tech}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="z-10 sm:order-1 sm:col-span-2">
                  <img
                    alt={project.title}
                    loading="lazy"
                    width="200"
                    height="48"
                    decoding="async"
                    className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1"
                    style={{ color: "transparent" }}
                    src={project.image}
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='112'%3E%3Crect fill='%23334155' width='200' height='112'/%3E%3Ctext fill='%2394a3b8' font-family='sans-serif' font-size='14' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EProject%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
