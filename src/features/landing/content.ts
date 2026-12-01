export const githubUrl = "https://github.com/icarechurch/Shekinah";
export const contributeUrl = `${githubUrl}/issues`;
export const downloadUrl = `${githubUrl}/releases/latest`;

export const features = [
  {
    number: "01",
    title: "Plan the whole service",
    text: "Arrange songs, sermons, media, and announcements in one clear service order—ready before the first person walks in.",
  },
  {
    number: "02",
    title: "Present with confidence",
    text: "Preview every slide, cue what comes next, and keep live output under control without digging through nested menus.",
  },
  {
    number: "03",
    title: "Your library, close at hand",
    text: "Keep songs, sermon decks, and media organized in a reusable library that makes weekly preparation faster.",
  },
  {
    number: "04",
    title: "Bring existing work with you",
    text: "Import assets, text, and presentation decks instead of rebuilding every resource from the beginning.",
  },
] as const;

export const workflowSteps = [
  "Welcome",
  "Opening song",
  "Scripture",
  "Message",
  "Closing song",
] as const;
