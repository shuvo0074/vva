import type { DivisionId } from "@/data/divisions";
import { AssistScene } from "./AssistScene";
import { AutomateScene } from "./AutomateScene";
import { BuildScene } from "./BuildScene";

const SCENES = { assist: AssistScene, build: BuildScene, automate: AutomateScene };

/** Picks the scene for a division; single services show their own version of it. */
export function ServiceScene({ division, service }: { division: DivisionId; service?: string }) {
  const Scene = SCENES[division];
  return <Scene service={service} />;
}
