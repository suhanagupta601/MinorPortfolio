export type SkillRow = {
  label: string;
  from: "right" | "left";
  items: string[];
};

export const SKILL_ROWS: SkillRow[] = [
  {
    label: "Languages",
    from: "right",
    items: ["Java", "Python", "CSS", "JavaScript", "Swift", "HTML", "TypeScript", "Groovy"],
  },
  {
    label: "Tools",
    from: "left",
    items: ["Jenkins", "Bamboo", "Docker", "Firebase", "Git", "Argo CD", "JFrog Artifactory", "Jira", "Microsoft 365 (Excel Certified)"],
  },
  {
    label: "Frameworks",
    from: "right",
    items: ["React", "SwiftUI", "Bootstrap", "JUnit", "Figma", "Canva"],
  },
];
