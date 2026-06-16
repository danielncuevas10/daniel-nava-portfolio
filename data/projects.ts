export interface Project {
  readonly id: number;
  context: string,
  category: "fullstack" | "data-science" | "UI-UX Design";
  title: string;
  imagePath: string;
  description: string;
  skills: string[];
  links?: string[]
}


export const projects: Project[] = [
  {
    id: 1,
    context: "Data Dashboard · Full-Stack",
    category: "fullstack",
    title: "Football Cave",
    imagePath: "/projects/football-cave.png",
    description: "Responsive dashboard built for fans and analysts who want real-time sports data without the typical ad-heavy, cluttered sports layout.",
    skills: ["Supabase", "API", "TypeScript", "Tailwind", "Vercel"],
    links: ["https://football-cave.com/", "https://github.com/danielncuevas10/football-cave"]
  },
    {
      id: 2,
      context: "Fintech · Full-Stack",
      category: "fullstack",
      title: "Budgetly",
      imagePath: "/projects/budgetly.png",
      description: "A modern budgeting application that streamlines personal finance through intentional design, reducing user overwhelm by 30%.",
      skills: ["Next.js ", "TypeScript", "SCSS", "Supabase", "Prisma"],
      links: ["https://budgetly-tech.vercel.app/", "https://github.com/danielncuevas10/budgetly"]
    },
    {
      id: 3,
      context: "Hospitality · Real-Time",
      category: "fullstack",
      title: "Cafe Novi",
      imagePath: "/projects/cafenovi.png",
      description: "High Quality landing page with a real-time hospitality dashboard. It can easily adapt to different languages with React-i18next",
      skills: ["Next.js", "Hasura", "Neon", "Tailwind CSS", "WebSockets"],
      links: ["https://cafenovi.me/", "https://github.com/danielncuevas10/cafe-novi"]
    },
    {
      id: 4,
      context: "E-commerce · Headless",
      category: "fullstack",
      title: "Cuevas Shopify",
      imagePath: "/projects/shopify.png",
      description: "High-end, e-commerce experience. Moving away from standard Shopify templates, this project utilizes a Headless Architecture.",
      skills: ["Next.js","Shopify API", "Tailwind CSS", "TypeScript", "React Context"],
      links: ["https://cuevas-shopify.vercel.app/", "https://github.com/danielncuevas10/cuevas-shopify"]
    },
    {
      id: 5,
      context: "Data Science · ML",
      category: "data-science",
      title: "Movie Recommender",
      imagePath: "/projects/data-science-1.png",
      description: "ML project built to help users discover films in a faster, smarter and more personal way.It gives you films based on the similarity in story, cast, directors and content.",
      skills: ["Python", "Pandas", "Scikit-Learn", "Streamlit", "API", "Pickle"],
      links: ["https://ai-film-recommender.streamlit.app/", "https://github.com/danielncuevas10/movie-recommender"]
    },
    {
      id: 6,
      context: "Fintech · Full-Stack",
      category: "data-science",
      title: "Film Pipeline Advisor",
      imagePath: "/projects/data-science-2.png",
      description: "Data Science project designed to help users find movies quickly in a way that actually feels personal. It works smoothly and delivers accurate recommendations based on similarities.",
      skills: ["Python", "Pandas", "Streamlit", "Scikit-Learn", "API", "Pickle"],
      links: ["https://ai-film-recommender.streamlit.app/", "https://github.com/danielncuevas10/movie-recommender"]
    },
    {
      id: 7,
      context: "Data Dashboard Interface",
      category: "UI-UX Design",
      title: "Football Cave",
      imagePath: "/projects/wireframe3.png", 
      description: "Responsive dashboard built for fans and analysts who want real-time sports data without the typical ad-heavy, cluttered sports layout.",
      skills: ["Data", "Usability", "Responsiveness"],
      links: ["https://www.figma.com/proto/XgVCc5HgZCFQwcZ6N8sd3x/Football?node-id=125-238&t=KZEjiKCXf7ayEM73-1"]
    },
    {
      id: 8,
      context: "Streamlined Commerce Flow",
      category: "UI-UX Design",
      title: "E-commerce",
      imagePath: "/projects/wireframe1.png", 
      description: "An end-to-end user journey focusing on frictionless transitions from product discovery to secure checkout.",
      skills: ["Figma", "User Flow Design", "Interaction Prototyping"],
      links: ["https://www.figma.com/proto/rVvcV4e9VZBDxWy0huPKWt/Shopify?node-id=2-23&t=hkoHG4b4Lf7iCfkA-2"]
    },
    {
      id: 9,
      context: "FinTech Interface",
      category: "UI-UX Design",
      title: "Budgetly",
      imagePath: "/projects/wireframe2.png", 
      description: "High-fidelity landing page design for a personal finance platform, prioritizing data density and visual clarity.",
      skills: ["Design Systems", "Branding", "Information Architecture"],
      links: ["https://www.figma.com/proto/qYv0jmJoC1csiVQMLUFuZz/Budgetly?node-id=6-12&t=2AXuvmTcBWDV8KkL-1"]
    }

  ];