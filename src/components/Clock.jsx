import React,{useEffect, useState} from 'react'

export default function Clock() {
    const [time,setTime] = useState(new Date());
    useEffect (()=>{
        const interval = setInterval(()=>{setTime(new Date())}, 1000);

        return ()=> clearInterval(interval);
    }, []);

    const format = time.toLocaleTimeString('en-US',{
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });
    return (
        <div className='h-56 w-[50%] rounded bg-gray-700 text-6xl font-black text-orange-500 shadow-full shadow-cyan-200 flex justify-center items-center'>
            <h1>{format}</h1>
        </div>
    )
}