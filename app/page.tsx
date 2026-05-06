import Link from "next/link";
import { isUserLoggedIn } from "./utils/user";

export default async function Home() {
  const loggedIn = await isUserLoggedIn();
  return loggedIn ? <>Hello User, explore our new cabin addition!!</> : <div className="flex flex-col mt-30">
  <Link href="/login" className="flex justify-center"><button className="min-w-20 min-h-10 bg-black bg-size-10 text-white border-2 border-solid border-black-50 rounded-full focus:outline-4 outline-offset-2">Login</button></Link>
  <Link href="/signup" className="flex justify-center"><button className="min-w-20 min-h-10 bg-black bg-size-10 text-white border-2 border-solid border-black-50 rounded-full focus:outline-4 outline-offset-2">Signup</button></Link>
  </div>   
}
