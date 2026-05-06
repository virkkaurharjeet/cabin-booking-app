"use client"
import { useEffect, useState } from "react";
import BookingListItem, { TBookingListItem } from "./BookingItem";

export default function Booking({userId}: {userId: string}){
    const [bookings, setBookings] = useState<TBookingListItem[]>([]);
    const [error, setError] = useState(false);

    async function fetchBookings(): Promise<any> {
        let response = await fetch(`http://localhost:3001/cabins/bookings/${userId}.json`);
        let { data, error } : {data: TBookingListItem[], error: any} = await response.json();
        if (error)
          setError(true);
        else
          setBookings(data);
    }
    useEffect(()=>{
        fetchBookings();
    },[]);

    return <> { 
        error ? 
        <div>OOPS! Something went wrong</div> : 
        <div>
            { bookings.length > 0 ? bookings?.map((bookingObj)=> <BookingListItem key={bookingObj.id} bookingInfo={bookingObj}/>) : <div>No booking done yet.</div>}
        </div>
    }</>
}