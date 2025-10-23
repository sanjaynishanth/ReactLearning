import { useState } from "react";


function Cart(){

    const[count,setCount]=useState(0);

    function handleClick(){
        setCount(count+1)
    }


    return(
        <div >
            <div className=" bg-[#E1E6E1] flex flex-col justify-center items-center w-full h-screen ">
                <h1 className="text-2xl font-bold text-[#2E2C2F]">The Button Click Count {count}</h1>
                <button onClick={handleClick} className="border border-black mt-5 p-2 rounded-lg hover:bg-black hover:text-white">Click Me</button>
            </div>
        </div>
    )
}

export default Cart;