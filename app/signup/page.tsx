import { isUserLoggedIn } from "../utils/user";
import { redirect } from 'next/navigation';
import SignupForm from "./Signup";

export default async function SignupPage() {
  const loggedIn = await isUserLoggedIn();
  
  if(loggedIn){
    redirect('/cabins')
  }
  return <SignupForm/> 
}