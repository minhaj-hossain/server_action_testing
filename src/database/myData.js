const projectData = [
    {
        id: 1,
        name: "Nebula Dashboard",
        description: "A high-performance analytics interface for real-time data monitoring.",
        category: "Software",
        status: "active",
        metrics: { views: 1240, conversions: 85 },
        tags: ["react", "data-viz", "enterprise"],
        isPublic: true,
        lastUpdated: "2026-03-15"
    },
    {
        id: 2,
        name: "Solaris App",
        description: "Mobile application focused on renewable energy tracking and optimization.",
        category: "Mobile",
        status: "beta",
        metrics: { views: 890, conversions: 42 },
        tags: ["sustainability", "ios", "iot"],
        isPublic: false,
        lastUpdated: "2026-04-01"
    },
    {
        id: 3,
        name: "Titan Protocol",
        description: "Security layer for decentralized finance applications and smart contracts.",
        category: "Security",
        status: "archived",
        metrics: { views: 3100, conversions: 210 },
        tags: ["blockchain", "security", "backend"],
        isPublic: true,
        lastUpdated: "2025-12-20"
    },
    {
        id: 4,
        name: "Echo Framework",
        description: "A lightweight CSS utility library designed for rapid prototyping.",
        category: "Open Source",
        status: "active",
        metrics: { views: 5600, conversions: 1100 },
        tags: ["css", "frontend", "ui-ux"],
        isPublic: true,
        lastUpdated: "2026-04-22"
    }
];

export const getData = () => {
    return projectData;
}

export const addData = (data) => {
    projectData.push(data)
    console.log(projectData)
}