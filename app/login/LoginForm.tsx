"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation';

export default function LoginForn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitLoginForm = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    try {
        const response = await fetch('http://localhost:3001/user/login.json', {
        method: 'POST', 
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
            email: email,
            pwd: password
        })
        });
        setIsLoading(false);

        if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`); // Manual error handling
        }

        const result = await response.json(); // Parse response body as JSON
        if(result?.status?.code === 0){
          router.push('/cabins')
          setTimeout(()=>{router.refresh();}, 0)
        } else {
          alert(result.message)
        }
    } catch (error) {
        console.error('Error:', error); // Catches network errors
        alert(error)
    }
  }
  return (
    <div className="login-form flex flex-row justify-center content-center pt-20">
      <form onSubmit={onSubmitLoginForm} className="flex flex-col">
        <div className="flex flex-row p-2" >
          <label className="basis-1/3 pr-2">Username</label>
          <input type="text" value={email} className="basis-2/3 border-2 border-gray-700 focus:border-pink-600" onChange={(e)=>{setEmail(e.currentTarget.value)}}/><br/>
        </div>
        <div className="flex flex-row p-2" >
          <label className="basis-1/3 pr-4">Password</label>
          <input type="password" value={password} className="basis-2/3 border-2 border-gray-700 focus:border-pink-600" onChange={(e)=>{setPassword(e.currentTarget.value)}}/>
        </div>
        <div className="flex flex-row p-2 flex-row-reverse">
          <button type="submit" disabled={isLoading} className=" basis-2/3 min-h-10 bg-black bg-size-10 text-white border-2 border-solid border-black-50 rounded-full focus:outline-4 outline-offset-2">{isLoading ? 'Logging In...' : 'Login'}</button>
        </div>
      </form>
    </div>
  );
}
