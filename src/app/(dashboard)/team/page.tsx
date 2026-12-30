import type { Metadata } from "next";
import { TeamView } from "@/modules/team/components/team-view";

export const metadata: Metadata = {
  title: "Team & RBAC",
  description: "Invite support agents and manage workspace role-based access control.",
};

export default function TeamPage() {
  return <TeamView />;
}
