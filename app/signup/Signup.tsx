"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const onSubmitSignupForm = async () => {
    setIsLoading(true);
    try {
        const response = await fetch('http://localhost:3001/user/signup.json', {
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

        if (!response.ok) {
          setIsLoading(false);
          throw new Error(`HTTP error! status: ${response.status}`); // Manual error handling
        }
        setIsLoading(false);
        const result = await response.json(); // Parse response body as JSON
        if(result?.status?.code === 0){
          router.push('/cabins')
          setTimeout(()=>{router.refresh();}, 0)
        } else {
          setIsLoading(false);
          alert(result.message)
        }
    } catch (error) {
      setIsLoading(false);
        console.error('Error:', error); // Catches network errors
        alert(error);
    }
  }

  return (
    <div className="login-form flex flex-row justify-center content-center pt-20">
      <form onSubmit={onSubmitSignupForm} className="flex flex-col">
        <div className="flex flex-row p-2" >
          <label className="basis-1/3 pr-2">Username</label>
          <input type="text" value={email} className="basis-2/3 border-2 border-gray-700 focus:border-pink-600" onChange={(e)=>{setEmail(e.currentTarget.value)}}/><br/>
        </div>
        <div className="flex flex-row p-2" >
          <label className="basis-1/3 pr-4">Password</label>
          <input type="password" value={password} className="basis-2/3 border-2 border-gray-700 focus:border-pink-600" onChange={(e)=>{setPassword(e.currentTarget.value)}}/>
        </div>
        <div className="flex flex-row p-2 flex-row-reverse">
          <button type="submit" className=" basis-2/3 min-h-10 bg-black bg-size-10 text-white border-2 border-solid border-black-50 rounded-full focus:outline-4 outline-offset-2">{isLoading ? 'Signing up...' : 'Signup'}</button>
        </div>
      </form>
    </div>
  );
}
