import Link from "next/link";
import { TCabinListItem } from "../cabins/CabinListItem";
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";

export type TBookingListItem = {
    id: number; 
    checkin_date: string;
    checkout_date: string;
    status: string;
    Cabins: TCabinListItem;
    user_id: string;
}
export default function BookingListItem({ bookingInfo } : { bookingInfo: TBookingListItem }) {
    const router = useRouter();
    
    async function handleCancelButtonClick() {
        let response = await fetch(`http://localhost:3001/cabins/bookings/${bookingInfo.id}.json`,{
            method: 'PUT', 
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify({
                status: 'cancelled',
                user_id: bookingInfo.user_id
            })
        });
        let data = await response.json();
        if(data?.status?.code === 0){
            bookingInfo.status = 'cancelled',
            router.refresh();
        } else {
            alert('Booking failed : ' + data.status.message);
        }
    }
    return <div className="flex justify-center">
        <div className="border-2 place-content-center content-center border-black-600  ml-20 mt-10 grid grid-cols-2 gap-2">
            <div className="col-span-1 min-w-30 max-w-80 max-h-60"><img  src={bookingInfo.Cabins.pic} alt={bookingInfo.Cabins.title}></img></div>
            <div className="col-span-1  min-w-20 max-w-60 max-h-60">
                <div className="text-2xl">{bookingInfo.Cabins.title}</div>
                <p className="text-sm">{bookingInfo.Cabins.description}</p>
            </div>
            <div>Check In Date : {bookingInfo.checkin_date}</div>
            <div>Check Out Date : {bookingInfo.checkout_date}</div>
            <div>{
                bookingInfo.status === 'active' ? 
                <div>Status: Active <Button onClick={handleCancelButtonClick}>Cancel Booking</Button></div> : 
                <div>Status: Cancelled</div>
                }
            </div>
        </div>
    </div>
}