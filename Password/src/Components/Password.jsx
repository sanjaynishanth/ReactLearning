import { useState } from "react";


function Password() {

    const[number,setNumber]=useState(8);

    const [includeUppercase,setIncludeUppercase]=useState(true);
    const [includeLowercase,setIncludeLowercase]=useState(true);
    const [includeNumber,setIncludeNumber]=useState(true);
    const [includeSymbol,setIncludeSymbol]=useState(true);
    const [password,setPassword]=useState("");

    const generatePassword=()=>{
        let charset="";
        if(includeUppercase) charset+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if(includeLowercase) charset+="abcdefghijklmnopqrstuvwxyz";
        if(includeNumber) charset+="0123456789";
        if(includeSymbol) charset+="!@#$%^&*() -_= +";

        let generatedPassword="";

        for(let i=0;i<number;i++){
            const randomIndex=Math.floor(Math.random()*charset.length);
            generatedPassword+=charset[randomIndex];
        }
        setPassword(generatedPassword);
    }

    const copyToClipboard=()=>{
        navigator.clipboard.writeText(password);
        alert("Password Copied");
    }

    return (
        <div className="bg-gradient-to-r from-[#feeafa] via-[#e2ece9] to-[#dfe7fd] flex justify-center items-center w-full h-screen">
             <div className="bg-white w-[400px] h-[450px] shadow-lg rounded-lg p-6 flex flex-col justify-between"> {/*flex flex-col justify-between */}
                    <h1 className="text-xl font-bold text-center ">STRONG PASSWORD GENERATOR</h1>

                <div className="flex flex-col mb-4">
                    <label htmlFor="len" className="font-medium text-base mb-1">Pasword Length:</label>
                    <input type="number" id="len" value={number} onChange={(e)=>setNumber(parseInt(e.target.value))} className=" border rounded-md px-3 py-2" />
                </div>

                {/* options */}
                <div className="flex flex-col gap-2">
                    <div className="flex items-center ">
                        <input type="checkbox" name="" id="uppercase"  checked={includeUppercase} onChange={(e)=>setIncludeUppercase(e.target.checked)}/>
                        <label htmlFor="uppercase" className="pl-2">Include Uppercase</label>
                    </div>
                    <div className="flex items-center  ">
                        <input type="checkbox" name="" id="Lowercase" checked={includeLowercase} onChange={(e)=>setIncludeLowercase(e.target.checked)} />
                        <label htmlFor="Lowercase" className="pl-2">Include Lowercase</label>
                    </div>
                    <div className="flex items-center ">
                        <input type="checkbox" name="" id="num" checked={includeNumber} onChange={(e)=>setIncludeNumber(e.target.checked)} />
                        <label htmlFor="num" className="pl-2">Include Numbers</label>
                    </div>
                    <div className="flex items-center  ">
                        <input type="checkbox" name="" id="sym" checked={includeSymbol} onChange={(e)=>setIncludeSymbol(e.target.checked)}/>
                        <label htmlFor="sym" className="pl-2">Include Symbol</label>
                    </div>
                </div>

                <div className="mt-4">
                    <button className="bg-blue-500 text-white px-8 py-2 rounded-lg" onClick={generatePassword}>Generate Password</button>
                </div>

                <div className="flex justify-between  border  w-full mt-5 p-2 rounded-lg ">
                    <p>{password}</p>
                    <button className="hover:text-blue-500" onClick={copyToClipboard}>Copy</button>
                </div>



            </div>

        </div>
    )
}

export default Password;