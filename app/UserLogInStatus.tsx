import Link from "next/link";
import { isUserLoggedIn } from "./utils/user"
import Logout from "./login/Logout";

export async function UserLoginStatus () {
    const loggedIn = await isUserLoggedIn();
    return loggedIn ? <div className="text-xl font-medium text-white dark:text-white"><Logout/></div> : 
    <>
        <div><Link href="/signup" className="nav-link">Sign Up</Link></div>
        <div><Link href="/login" className="nav-link">Log In</Link></div>
    </>
}