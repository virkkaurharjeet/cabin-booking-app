'use client'
import { deleteAccessToken } from '../actions';

export default function Logout() {
  return (<button type="button" className="min-w-10 basis-2/3 min-h-10 bg-black bg-size-10 text-white border-2 border-solid border-black-50 rounded-full focus:outline-4 outline-offset-2" onClick={deleteAccessToken}>Logout</button>
);
}
