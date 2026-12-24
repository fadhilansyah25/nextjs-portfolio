import React from "react";
import type { TimelineItem } from "./types";

/* import icons */
import type { IconType } from "react-icons";
import { CgWorkAlt } from "react-icons/cg";
import { FaCss3Alt, FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import { TbBrandCSharp, TbBrandGolang } from "react-icons/tb";
import {
  SiArgo,
  SiBootstrap,
  SiDocker,
  SiDotnet,
  SiGit,
  SiGitlab,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiKubernetes,
  SiMariadb,
  SiMongodb,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const links = [
  {
    name: "Home",
    hash: "./#home",
  },
  {
    name: "About",
    hash: "./#about",
  },
  {
    name: "Skills",
    hash: "./#skills",
  },
  {
    name: "Experience",
    hash: "./#experience",
  },
  {
    name: "Educations",
    hash: "./#educations",
  },
  {
    name: "Contact",
    hash: "./#contact",
  },
] as const;

export const experiencesData: readonly TimelineItem[] = [
  {
    title: ".NET Web Application Developer",
    location: "Visionet Data International",
    date: "June 2025 - Present",
    points: [
      "Deliver change requests and feature enhancements for existing enterprise web applications, turning business requirements into working features.",
      "Provide L3 production support: investigate critical bugs through root cause analysis, using Grafana for observability and ArgoCD for deployment monitoring.",
      "Build full-stack features with React.js/TypeScript, .NET C#, and PostgreSQL/MariaDB.",
      "Validate CI/CD pipelines and containerized apps locally (GitLab, Docker, Kubernetes Kind) before deployment to catch issues before release.",
    ],
    icon: React.createElement(CgWorkAlt),
  },
  {
    title: ".NET Developer Trainee",
    location: "PT. Xsis Mitra Utama",
    date: "September 2024 - April 2025",
    points: [
      "Built full-stack web features with .NET Framework, jQuery, Bootstrap, and SQL Server, including CRUD operations, RESTful APIs, and MVC applications.",
      "Developed a health-access web application in a team (appointment scheduling, consultations, medication purchase).",
    ],
    icon: React.createElement(CgWorkAlt),
  },
  {
    title: "Web E-Commerce Operations Intern",
    location: "PT. GTech Digital Asia",
    date: "October 2023 - September 2024",
    points: [
      "Maintained the featured-deals landing page on mapclub.com, keeping active promotions and offers up to date.",
      "Verified each promotion against its Terms & Conditions before publication to ensure accuracy.",
      "Managed homepage and category-page promotional banners to keep current campaigns visible and support click-through rates.",
    ],
    icon: React.createElement(CgWorkAlt),
  },
  {
    title: "React and React Native Trainee",
    location: "Hacktiv8 (PT Hacktivate Teknologi Indonesia)",
    date: "August 2022 - December 2022",
    note: "Part of Kampus Merdeka MSIB Batch 3 by Kemendikbud",
    points: [
      "Built responsive React web and React Native mobile interfaces; debugging and Git workflow.",
    ],
    icon: React.createElement(FaReact),
  },
  {
    title: "Full Stack Engineer Trainee",
    location: "Alterra Academy (PT. Marka Kreasi Persada)",
    date: "August 2021 - January 2022",
    note: "Part of Kampus Merdeka MSIB Batch 1 by Kemendikbud",
    points: [
      "Built REST APIs with Golang and Echo; ReactJS, Redux, and Tailwind CSS front-ends; PostgreSQL and MongoDB integration; team capstone full-stack web application.",
    ],
    icon: React.createElement(TbBrandGolang),
  },
];

export const educationsData: readonly TimelineItem[] = [
  {
    title: "Informatics Engineering",
    location: "University of Pamulang - Bachelor's Degree",
    date: "September 2018 - March 2023",
    note: "GPA 3.47",
    points: [
      "Participant of Kampus Merdeka MSIB Batch-1 (2021) & Batch-3 (2022) by Kemendikbud.",
      "Committee Member – Community IT Seminar at Yayasan Intifa Cinta Yatim & Dhuafa (2022).",
    ],
    icon: React.createElement(LuGraduationCap),
  },
];

export const skillGroups: readonly {
  name: string;
  skills: readonly { label: string; icon: IconType }[];
}[] = [
  {
    name: "Backend",
    skills: [
      { label: "C#", icon: TbBrandCSharp },
      { label: ".NET Core Web API", icon: SiDotnet },
      { label: "Entity Framework Core", icon: SiDotnet },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { label: "React.js", icon: SiReact },
      { label: "TypeScript", icon: SiTypescript },
      { label: "JavaScript", icon: SiJavascript },
      { label: "Redux", icon: SiRedux },
      { label: "HTML5", icon: SiHtml5 },
      { label: "CSS3", icon: FaCss3Alt },
      { label: "Tailwind CSS", icon: SiTailwindcss },
      { label: "Bootstrap", icon: SiBootstrap },
    ],
  },
  {
    name: "Databases",
    skills: [
      { label: "PostgreSQL", icon: SiPostgresql },
      { label: "MariaDB", icon: SiMariadb },
      { label: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    name: "DevOps & Observability",
    skills: [
      { label: "Git", icon: SiGit },
      { label: "GitLab CI", icon: SiGitlab },
      { label: "Docker", icon: SiDocker },
      { label: "Kubernetes (Kind)", icon: SiKubernetes },
      { label: "ArgoCD", icon: SiArgo },
      { label: "Grafana", icon: SiGrafana },
    ],
  },
];
