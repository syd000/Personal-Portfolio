
export type Project = {
    title: string;
    description: string;
    technologies: string[];
    image: string;
    category: string;
    github: string;
    demo: string;
};

export const projects: Project[] = [
    {
        title: "Clean That Room, Baba!",
        description:
            "A 2D anomaly detection game where players control a Roomba, clean messes, and identify unusual changes around a house.",
        technologies: ["Unity", "C#", "Game Development"],
        image: "",
        category: "Game Development",
        github: "",
        demo: ""
    },
    {
        title: "Multiplayer Survival Game",
        description:
            "A collaborative 3D multiplayer survival game featuring interactive stations, player movement, and networked gameplay.",
        technologies: ["Unity", "C#", "Netcode"],
        image: "",
        category: "Game Development",
        github: "",
        demo: ""
    },
    {
        title: "Robotics Arm Simulation",
        description:
            "A robotics project exploring arm simulation, computer vision, and object tracking.",
        technologies: ["Python", "PyBullet", "OpenCV", "Arduino"],
        image: "",
        category: "Robotics",
        github: "",
        demo: ""
    }
];
