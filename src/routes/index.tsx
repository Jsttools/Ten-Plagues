import { createFileRoute } from "@tanstack/react-router";
import { PlagueApp } from "@/components/game/PlagueApp";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <PlagueApp />;
}
