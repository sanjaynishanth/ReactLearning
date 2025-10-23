
import { useState } from 'react';
import img1 from '../assets/Jack.png'

function Qrcode() {

    const [img , setImg]=useState();
    const[loading ,setLoading] = useState(false);
    const [qrdata,setQrdata]=useState("deepak");
    const [qrsize,setQrsize]=useState("150");

    async function generateqrcode(){
        setLoading(true);
        try{
            const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrsize}x${qrsize}&data=${encodeURIComponent(qrdata)}`
            setImg(url);    
        }catch(error){
            console.log("Error occured" ,error)
            
        }finally{
            setLoading(false);
        }
    }
    
    function downloadqr(){
        fetch(img)
        .then((Response)=>Response.blob())
        .then((blob)=>{
            const link=document.createElement("a");
            link.href=URL.createObjectURL(blob);
            link.download="qrcode.png";
            document.body.appendChild(link)
            link.click();
            document.body.removeChild(link);
        }) 

    }
    // console.log(arr);
    return (
        <div className="flex  flex-wrap items-center justify-center  w-full h-screen  bg-[#E1E6E1]" >
            <div className="flex flex-col" >
                <div className='flex flex-col items-center'>
                    <h1 className='text-2xl font-bold mb-4'>QR CODE GENERATOR</h1>
                    {img && <img src={img} alt="" className='w-[200px]' />}
                    {loading && <p>Please Wait...</p>}

                </div>

                <label htmlFor="dataInput" className="m-3 font-semibold text-[#2E2C2F]">
                    Data for QR code:
                </label>
                <input type="text" placeholder="Enter the URL " value={qrdata} className="border border-black p-2 rounded-lg "  onChange={(e)=>setQrdata(e.target.value)}/>
                <label htmlFor="sizeInput" className="m-3  font-semibold text-[#2E2C2F] ">
                    Enter image size:
                </label>
                <input type="text" placeholder="Enter image size  " value={qrsize} className="border border-black p-2 rounded-lg  " onChange={(e)=>setQrsize(e.target.value)}/>

                <div className="flex flex-wrap items-center justify-center gap-3">
                    <button className="border m-4 p-2 font-semibold bg-black text-white rounded-lg hover:bg-[#E1E6E1] hover:text-black" disabled={loading} onClick={generateqrcode}>Generate QR code</button>
                    <button className="border m-4 p-2 font-semibold rounded-lg" onClick={downloadqr}>Download QR code</button>
                </div>
            </div>


        </div>
    )
}

export default Qrcode;