import type { Metadata } from "next";
import { RoomShell } from "@/components/RoomShell";
import { getRoomCmsData } from "@/lib/cms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Visual - Arun Kumar Yadav",
  description:
    "Concert identities, festival campaigns, packaging, and 3D direction by Arun Kumar Yadav.",
};

export default async function VisualPage() {
  const data = await getRoomCmsData("visual");
  return <RoomShell data={data} />;
}
