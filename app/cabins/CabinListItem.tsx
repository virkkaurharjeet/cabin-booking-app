import Link from "next/link";

export type TCabinListItem = {
    id: string;
    title: string;
    description: string;
    pic: string;
    price: string;
    currency: string;
}
export default function CabinListItem({ cabinInfo} : { cabinInfo: TCabinListItem }) {
    return <Link href={ '/cabins/' + cabinInfo.id}>
        <div className="flex justify-center">
            <div className="border-2 place-content-center content-center border-black-600  ml-20 mt-10 grid grid-cols-2 gap-2">
            <div className="col-span-1 min-w-30 max-w-80 max-h-60"><img  src={cabinInfo.pic} alt={cabinInfo.title}></img></div>
            <div className="col-span-1  min-w-20 max-w-60 max-h-60">
                <div className="text-2xl">{cabinInfo.title}</div>
                <p className="text-sm">{cabinInfo.description}</p>
            </div>
        </div>
        </div>
    </Link>
}