import { useEffect, useState } from "react";


function AdviceApp(){
    const [advice,setAdvice]=useState("Please click button to get a advice");
    const [count,setCount]=useState(0);

    async function getAdvice(){
        const res=await fetch("https://api.adviceslip.com/advice");
        const data= await res.json();

        setAdvice(data.slip.advice)
        setCount((c)=>c+1);
    }

    useEffect(function(){
        getAdvice();
    },[])


    return(
        <div className="bg-[#e0aaff] flex flex-col justify-center items-center w-full h-screen">
            <div className="flex flex-wrap justify-center ">
                <h1 className="text-center max-w-2xl text-[#240046] mb-6 font-semibold text-3xl" >{advice}</h1>
            </div>
            
            <button className=" bg-[#10002b] text-white  text-xl py-2 px-4 mt-6  mb-3  border border-[#10002b] rounded-md hover:bg-[#240046]" onClick={getAdvice}>Get Advice</button>

            <h2 className="mt-5  mt-3 text-lg">You have read {count} piece of Advice</h2>
        </div>
    )
}

export default AdviceApp;