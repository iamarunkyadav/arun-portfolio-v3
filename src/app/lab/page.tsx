import type { Metadata } from "next";
import { RoomShell } from "@/components/RoomShell";
import { getRoomCmsData } from "@/lib/cms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Lab - Arun Kumar Yadav",
  description:
    "WebGL cel-shaders, 3D-printed play kits, AR/VR prototypes, and local AI workflows by Arun Kumar Yadav.",
};

export default async function LabPage() {
  const data = await getRoomCmsData("lab");
  return <RoomShell data={data} />;
}
