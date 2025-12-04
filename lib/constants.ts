export const ANIMATION_VARIANTS = {
    fadeIn: {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    },
    slideIn: {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0 },
    },
    scaleIn: {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 },
    },
};

export const COLORS = {
    background: "#000000",
    foreground: "#ffffff",
    cyanNeon: "#00FFFF",
    cyanGlow: "#00DDDD",
};

export const PROJECTS = [
    {
        id: 1,
        title: "Project Frontend Compro",
        description: "Frontend website company profile P9",
        techStack: ["Next.js", "Three.js", "TypeScript"],
        image: "/assets/projects/project-1.jpg",
        githubUrl: "https://github.com",
    },
    {
        id: 2,
        title: "Project Design",
        description: "Design packaging",
        techStack: ["CorelDRAW", "Photoshop"],
        image: "/assets/projects/project-2.jpg",
        githubUrl: "https://github.com",
    },
    {
        id: 3,
        title: "Project Frontend Komodo",
        description: "Frontend website company profile Komodo",
        techStack: ["Next.js", "Python", "TensorFlow"],
        image: "/assets/projects/project-3.jpg",
        githubUrl: "https://github.com",
    },
];

export const SKILLS = [
    { name: "Frontend Development", level: 90 },
    { name: "Design Graphics", level: 95 },
    { name: "Digital Marketer", level: 90 },
    { name: "IT Support", level: 90 },
    { name: "Ads Management", level: 80 },
];

export const SOCIAL_LINKS = {
    github: "https://github.com/shellanonym-stack",
    behance: "https://www.behance.net/agungcreative",
    instagram: "https://www.instagram.com/agungmuhamad825/",
    email: "agungmuhamad825@gmail.com",
};
