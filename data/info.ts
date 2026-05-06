export interface PersonalInfo {
    name:string,
    title: string[],
    about:string,
    about0:string,
    about2:string,
    about3:string,
    skills:string[],
    pictureUrl:string,
    landingUrl:string,
    bye:string
}

export interface SpecEntry {
    discipline: string,
    stack:string[]
}

export const personalInfo: PersonalInfo = {
    name: "Daniel Nava",
    title: ["Full-Stack Developer", "Frontend Specialist", "Product Designer", "Data Science Engineer"],
    about: "I design the prototype, build the architecture, and ship the product.",
    about0: "Full-Stack Engineer specializing in Next.js, TypeScript, and ML-powered interfaces.",
    about2: "I build products end-to-end—from the first Figma wireframe to the final deployed product. My time in important teams taught me that it isn't just about shipping code; it’s about building systems that actually scale under pressure.",
    about3: "I’ve learned that the best solutions come from listening to different perspectives and helping where it’s needed most. Lately, I’m focused on learning more about Data Science to turn complex predictions into clean, human interfaces.",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "React Native", "Figma", "APIs", "PostgreSQL", "Supabase","Python","Pandas","NumPy", "Scikit-learn"],
    pictureUrl: "/aboutMe.avif",
    landingUrl: "/vsCode.png",
    bye:"Currently focusing on building seamless frontend experiences and robust full-stack systems. If you're looking for a fresh perspective on a project or just want to talk shop about software architecture, my inbox is open."
}

export const specs:SpecEntry[] = [
    {
      discipline: "Full-Stack Engineering",
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Prisma"],
    },
    {
      discipline: "Frontend Development",
      stack: ["React", "Tailwind CSS", "SCSS", "Framer Motion", "Figma"],
    },
    {
      discipline: "Data Science",
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit"],
    },
    {
      discipline: "Mobile Development",
      stack: ["React Native", "Expo", "REST APIs", "Cross-platform"],
    },
  ];