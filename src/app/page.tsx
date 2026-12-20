import { RoomShell } from "@/components/RoomShell";
import { getRoomCmsData } from "@/lib/cms";

export const revalidate = 60;

export default async function HomePage() {
  const data = await getRoomCmsData("product");
  return <RoomShell data={data} />;
}
