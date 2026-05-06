import Link from "next/link";
import { UserLoginStatus } from "./UserLogInStatus";

export default async function Navbar() {
  return (
        <div className="utility-header">
            <nav className="nav-bar">
                <Link href="/" className="nav-link">Home</Link>
                <Link href="/bookings" className="nav-link">Bookings</Link>
                <Link href="/cabins" className="nav-link">Cabins</Link>
            </nav>
            <img className="size-28 grow-7" src="/logo.png" alt="User Icon" />
            <div className="flex max-w-sm items-center gap-x-4 rounded-xl bg-black p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
                <img className="size-12 shrink-0" src="/user_icon.png" alt="User Icon" />
                <UserLoginStatus/>
            </div>
        </div>
  );
}
