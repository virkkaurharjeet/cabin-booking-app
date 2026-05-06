import { isUserLoggedIn } from "../utils/user";
import { redirect } from 'next/navigation';
import LoginForn from "./LoginForm";

export default async function LoginPage({ params, searchParams }: {
  params: Promise<{ cabinId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const loggedIn = await isUserLoggedIn();
  
  if(loggedIn){
    redirect('/cabins')
  }
  return <LoginForn/> 
}
