export const githubUrl = "https://github.com/icarechurch/Shekinah";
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
    title: "Built for real hardware",
    text: "A focused desktop experience engineered to stay responsive on the modest computers churches already own.",
  },
  {
    number: "04",
    title: "Your library, close at hand",
    text: "Keep songs, sermon decks, and media organized in a reusable library that makes weekly preparation faster.",
  },
  {
    number: "05",
    title: "Bring existing work with you",
    text: "Import assets, text, and presentation decks instead of rebuilding every resource from the beginning.",
  },
  {
    number: "06",
    title: "Live control at a glance",
    text: "See program status, move between cues, and reach clear or black controls quickly when the service calls for it.",
  },
] as const;

export const workflowSteps = [
  "Welcome",
  "Opening song",
  "Scripture",
  "Message",
  "Closing song",
] as const;
