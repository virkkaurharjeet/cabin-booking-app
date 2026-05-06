import { redirect } from "next/navigation";
import { getUserId, isUserLoggedIn } from "../utils/user";
import Bookings from "./Bookings";

export default async function BookingsPage() {
  const loggedIn = await isUserLoggedIn();
  const user_id = await getUserId();
    
    if(loggedIn){
      return (
        <div>
          <Bookings userId={user_id}/>
        </div>
      );
    } else {
      redirect('/login')
    }
}