'use client'
import { useEffect, useState } from "react";
import CabinListItem from "./CabinListItem";
export default function Cabin() {
  const [cabins, setCabins] = useState<any[]|null>([]);
  const [error, setError] = useState(false);

  async function fetchCabins(): Promise<any> {
    let response = await fetch('http://localhost:3001/cabins.json');
    let { data, error , status} = await response.json();
    if (error || (status?.code !== 0) )
      setError(true);
    else
      setCabins(data);
  }
  useEffect(()=>{
    fetchCabins();
  },[]);
  const cabinList = cabins?.map((item=> { return <li key={item.id}><CabinListItem cabinInfo={item}/></li>}));
  return (
    <div>
      { error ? <>OOPS! Something went wrong!</> :
      <>
        <ul>{cabinList}</ul>
      </>}
    </div>
  );
}