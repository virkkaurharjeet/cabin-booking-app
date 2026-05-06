'use client'
import { useEffect, useState } from "react";
import { TCabinListItem } from '../CabinListItem';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import Button from "@mui/material/Button";
import dayjs from 'dayjs';
import {useRouter} from "next/navigation";

export default function CabinInfo({id, userId}: {id: string, userId: string, isLoggedIn: boolean}) {
  const [cabin, setCabin] = useState<TCabinListItem>();
  const [error, setError] = useState(false);
  const [checkInValue, setCheckInValue] = useState<any>(dayjs(new Date(Date.now()).toDateString()));
  const [checkOutValue, setCheckOutValue] = useState<any>(dayjs(new Date(Date.now()).toDateString()));
  const [checkInDetailError, setCheckInDetailError] = useState(false);
  const router = useRouter();

  async function fetchCabin(id: string): Promise<any> {
    let response = await fetch(`http://localhost:3001/cabins/${id}.json`);
    let { data, error } : {data: TCabinListItem[], error: any} = await response.json();
    if (error)
      setError(true);
    else
      setCabin(data[0]);
  }
  useEffect(()=>{
    fetchCabin(id);
  },[id]);

  useEffect(()=>{
    if(new Date(checkInValue)>new Date(checkOutValue)){
        setCheckInDetailError(true);
    } else {
        setCheckInDetailError(false);
    }
  }, [checkInValue, checkOutValue])

  async function handleBooking(e:any) {
    let response = await fetch(`http://localhost:3001/cabins/bookings.json`,{
        method: 'POST', 
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
            cabin_id: Number(id),
            checkin_date: checkInValue,
            checkout_date: checkOutValue,
            user_id: userId,
            status: 'active'
        })
    });
    let data = await response.json();
    if(data?.status?.code === 0){
        alert('Booking confirmed');
        router.push('/bookings'); 
    } else {
        alert('Booking failed : ' + data.status.message);
    }
  }

  return (
    <div>
      { error ? <>OOPS! Something went wrong!</> :
      <>
       <div className="flex justify-center">
            <div className="w-200 border-2 place-content-center content-center border-black-600  ml-20 mt-10 grid grid-cols-2 gap-2">
            <div className="col-span-1 min-w-30 max-w-80 max-h-60"><img  src={cabin?.pic} alt={cabin?.title}></img></div>
            <div className="col-span-1  min-w-20 max-w-60 max-h-60">
                <div className="text-2xl">{cabin?.title}</div>
                <div className="text-sm">{cabin?.description}</div>
                <div className="text-sm">Price per day: {cabin?.currency || '$'} {cabin?.price}</div>
            </div>
            </div>
        </div>
        <div className="flex justify-center">
            <div className="w-200 place-content-center content-center border-black-600  ml-20 mt-10 grid grid-cols-2 gap-2">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                    label="CheckIn Date"
                    value={checkInValue}
                    onChange={(newValue) => setCheckInValue(newValue)}
                    disablePast={true}
                />
            </LocalizationProvider>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                    label="CheckOut Date"
                    value={checkOutValue}
                    onChange={(newValue) => setCheckOutValue(newValue)}
                    disablePast={true}
                />
            </LocalizationProvider>
            {userId ? <Button className="col-span-2" variant="contained" onClick={handleBooking}>Book</Button> : <Button className="col-span-2" variant="contained" onClick={()=>{router.push('/login')}}>Login to Book</Button>}
            <div className="col-span-2 justify-self-center"> Disclaimer: Payment accepted on checkIn.</div>
            </div>
        </div>
      </>}
    </div>
  );
}