export const heroItems = [
  { label: "React.js", bg: "#e8423f", accent: "#61dafb", secondary: "#352f82", variant: 1 },
  { label: "Next.js", bg: "#f59b22", accent: "#ffffff", secondary: "#363636", variant: 3 },
  { label: "TypeScript", bg: "#d73535", accent: "#3178c6", secondary: "#163b64", variant: 2 },
  { label: "Redux", bg: "#a62328", accent: "#764abc", secondary: "#41236e", variant: 1 },
  { label: "React Query", bg: "#f0b72a", accent: "#ff4154", secondary: "#8d2030", variant: 3 },
  { label: "Node.js", bg: "#e55d27", accent: "#68a063", secondary: "#244a2e", variant: 2 },
  { label: "MongoDB", bg: "#b52a2e", accent: "#4db33d", secondary: "#244f36", variant: 1 },
  { label: "PostgreSQL", bg: "#ef8c1a", accent: "#336791", secondary: "#173e59", variant: 2 },
  { label: "Tailwind", bg: "#d83c35", accent: "#38bdf8", secondary: "#146789", variant: 3 },
];

export const heroColumns = [
  [heroItems[0], heroItems[3], heroItems[6]],
  [heroItems[1], heroItems[4], heroItems[7]],
  [heroItems[2], heroItems[5], heroItems[8]],
];

export const skills = [
  ["React.js", "Frontend", heroItems[0]],
  ["Next.js", "Framework", heroItems[1]],
  ["TypeScript", "Programming", heroItems[2]],
  ["Redux Toolkit", "State Management", heroItems[3]],
  ["React Query", "Server State", heroItems[4]],
  ["Node.js", "Backend", heroItems[5]],
  ["MongoDB", "Database", heroItems[6]],
  ["PostgreSQL", "Database", heroItems[7]],
  ["Tailwind CSS", "UI Styling", heroItems[8]],
  ["REST APIs", "Integration", { label: "API", bg: "#cf3737", accent: "#67d5ff", secondary: "#205c80", variant: 1 }],
];

export const projects = [
  {
    name: "RigvedIT",
    url: "https://rigvedit.com",
    category: "Corporate",
    type: "Business Website",
    stack: "React Ecosystem",
    art: { label: "RIT", bg: "#d63232", accent: "#ffbc33", secondary: "#773bdb", variant: 1 },
  },
  {
    name: "Secrets SM",
    url: "https://secretssm.com",
    category: "Platform",
    type: "Digital Platform",
    stack: "Web Application",
    art: { label: "SSM", bg: "#ef711f", accent: "#69d4ff", secondary: "#263c82", variant: 2 },
  },
  {
    name: "Secret Key Academy",
    url: "https://secretkeyacademy.it",
    category: "Education",
    type: "Learning Website",
    stack: "Frontend Build",
    art: { label: "SKA", bg: "#b92832", accent: "#ffd452", secondary: "#712fc0", variant: 3 },
  },
  {
    name: "InfoSec Hire",
    url: "https://infosechire.jobs",
    category: "Recruitment",
    type: "Jobs Platform",
    stack: "Product Development",
    art: { label: "ISH", bg: "#e09b22", accent: "#55e0a3", secondary: "#205d4c", variant: 1 },
  },
];

export const categories = ["All", "Corporate", "Platform", "Education", "Recruitment"];
