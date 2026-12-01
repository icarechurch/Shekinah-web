import { createFileRoute } from "@tanstack/react-router";
import { ContributingPage } from "../features/contributing/ContributingPage";

export const Route = createFileRoute("/contributing")({
  head: () => ({
    meta: [
      { title: "Contributing to Shekinah" },
      {
        name: "description",
        content: "Learn how to contribute code, ideas, testing, and documentation to Shekinah.",
      },
    ],
  }),
  component: ContributingPage,
});
