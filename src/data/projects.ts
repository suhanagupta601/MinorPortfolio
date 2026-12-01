export type Project = {
  title: string;
  tags: string[];
  blurb: string;
  href: string;
  shot?: string; // screenshot path; the tinted placeholder shows until it's set
  tint: string; // placeholder wash behind the title
};

export const PROJECTS: Project[] = [
  {
    title: "SkipIt",
    tags: ["TypeScript", "Firebase", "DoesTheDogDie API", "TMDB API"],
    blurb:"Skipit is an application that helps users to avoid viewing personal, trigerring content in movies. The user can point your phone at the content, and Skipit identifies the film by its audio, then shows which trigger categories it contains and the timestamp of each scene.",
    href: "https://skipit-mobile.vercel.app/",
    tint: "#e6ded6",
  },
  {
    title: "Expense Tracker",
    tags: ["Swift", "SwiftUI"],
    blurb: "An iOS finance/budgeting app to keep track of your personal finances by creating a set monthly budget, logging your expenses, dynamically separating each expense into categories, and having an interactive pie-chart visualization.",
    href: "https://github.com/suhanagupta601/ExpenseTracker",
    tint: "#e7dcd0",
  },
  {
    title: "Sentiment Aura",
    tags: ["React", "p5.js", "Python", "FastAPI", "OpenAPI"],
    blurb: "A full stack web application that streams audio via WebSockets, auto-scrolls through a live transcript, and then re-renders a 600-particle Perlin noise field that shifts in correspondence to the speaker's emotional sentiment rating.",
    href: "https://github.com/suhanagupta601/SentimentAura/blob/main/README.md",
    tint: "#dcdbe6",
  },
  {
    title: "Calendar",
    tags: ["Java", "Swing", "JUnit Testing", "MVC Design"],
    blurb: "A multifunctional calendar using the MVC design with Java and Swing. This calendar supports event creation, editing events, time-zone, and has multi-calendar support with a scheduled view. This project is backed by 150+ JUnit tests to ensure proper flow and scalability.",
    href: "https://github.com/suhanagupta601/SimpleCalendarGUI",
    tint: "#d7d4e8",
  },
  {
    title: "Connections",
    tags: ["Java", "JUnit Testing"],
    blurb: "A remake of the NYT Connections puzzle game with custom categories that are chosen at random, a win/loss tracking, and an interactive UI to play the game.",
    href: "https://github.com/suhanagupta601/NYTConnectionsRemake/blob/main/README.md",
    tint: "#e4d8d4",
  },
  {
    title: "Personal Portfolio",
    tags: ["React", "TypeScript", "Vite"],
    blurb: "The page you are looking at now!",
    href: "#",
    tint: "#ded6cc",
  },
  {
    title: "Simple Calculator",
    tags: ["Java", "JUnit Testing", "Swing Library"],
    blurb: "A simple calculator that handles various operations such as adding, subtracting, and multiplying. This project enhanced my knowledge of handling diverse and numerous amounts of edge cases through debugging and testing, learning how to architect a project, and understanding what goes into making thoughful design decisions early on to prevent accumulating roadblocks.",
    href: "https://github.com/suhanagupta601/SimpleCalculator/tree/main",
    tint: "#e6ded6",
  },
  {
    title: "Iventory",
    tags: ["Swift"],
    blurb: "WIP",
    href: "#",
    tint: "#e6ded6",
  },
  {
    title: "Artistry",
    tags: ["Styling", "Visual Storytelling"],
    blurb: "Featured in 'The Melting Pot' an editorial in Artistry Magazine's Fall 2026 issue, created alongside photographers, models, stylists, set designers, and fashion directors.",
    href: "#",
    tint: "#ded6cc",
  },
  {
    title: "The Fashion Society",
    tags: ["Creative Collaboration", "Styling", "Visual Storytelling", "Runway Modeling"],
    blurb: "Worked with creative directors, stylists, and other artists to create and model a runway piece for the Spring 2026 Synthesthesia in Motion: A Fashion Sonata.",
    href: "https://www.instagram.com/p/DV9N4qtjkHx/?hl=en",
    tint: "#ded6cc",
  },
];
