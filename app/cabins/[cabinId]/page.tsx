import { getUserId, isUserLoggedIn } from "@/app/utils/user";
import CabinInfo from "./CabinInfo";

export default async function CabinInfoPage({ params, searchParams }: {
  params: Promise<{ cabinId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const userId= await getUserId();
  const isLoggedIn= await isUserLoggedIn();
  const { cabinId } = await params;
  return <CabinInfo id={cabinId} userId={userId} isLoggedIn={isLoggedIn}/> 
}
