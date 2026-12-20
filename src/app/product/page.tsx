import type { Metadata } from "next";
import { RoomShell } from "@/components/RoomShell";
import { getRoomCmsData } from "@/lib/cms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Product - Arun Kumar Yadav",
  description:
    "Product systems, UI/UX, AI workflows, and physical-digital design by Arun Kumar Yadav.",
};

export default async function ProductPage() {
  const data = await getRoomCmsData("product");
  return <RoomShell data={data} />;
}
