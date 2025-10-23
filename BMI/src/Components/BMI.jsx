import { useState } from 'react';
import bmiimg from '../assets/bmiimg.jpg';

function BMI() {

    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState(null);
    const [bmiStatus, setBmiStatus] = useState("");
    const [errormsg,setErrormsg]=useState("");

    const calculateBmi = () => {
        const isValidHeight=/^\d+$/.test(height);
        const isValidWeight=/^\d+$/.test(weight);

        if (isValidHeight && isValidWeight) {
            setErrormsg("");
            const heightmeter = height / 100;
            const bmivalue = weight / (heightmeter * heightmeter);
            setBmi(bmivalue.toFixed(2));
            if (bmivalue < 18.5) {
                setBmiStatus("Underweight");
            } else if (bmivalue >= 18.5 && bmivalue < 24.9) {
                setBmiStatus("Normal Weight");
            } else if (bmivalue >= 25 && bmivalue < 29.9) {
                setBmiStatus("Over Weight");
            } else {
                setBmiStatus("Obese");
            }

        } else {
            setBmi(null);
            setBmiStatus("");
            setErrormsg("Please Enter valid numeric values for height and weight.")
        }
    }

    const clearBmi=()=>{
        setBmi(null);
        setBmiStatus("");
        setHeight("");
        setWeight("")
    }



    return (
        <div className=" flex flex-wrap justify-center items-center bg-[#F3F0FF] w-full h-screen">

            <div className=" bg-white w-[900px] h-[430px] rounded-lg flex overflow-hidden shadow-lg ">
                {/* left */}
                <div className="w-1/2 h-full " >
                    <img src={bmiimg} alt=""  />
                </div>
                {/* right */}
                <div className="bg-[#ffffff] w-1/2 h-full p-5">
                    <h1 className='font-semibold text-lg text-[#4A148C]'>BMI CALCULATOR</h1>
                    {errormsg && <p className='text-red-500 mt-5'>{errormsg}</p>}
                    <div className='flex flex-col mt-5'>
                        <label htmlFor="height" className='text-[#250737]' >Height (cm):</label>
                        <input type="text" id='height' value={height} className='border-2 border-[#4f4f4f] p-1 rounded-lg mt-1' onChange={(e) => setHeight(e.target.value)} />
                    </div>
                    <div className='flex flex-col mt-5'>
                        <label htmlFor="weight" className='text-[#250737]'>Weight (kg):</label>
                        <input type="text" id='weight' value={weight} className='border-2 border-[#4f4f4f] p-1 rounded-lg mt-1 ' onChange={(e) => setWeight(e.target.value)} />
                    </div>
                    <div className='flex flex-row gap-2 mt-6'>
                        <button className=' bg-[#e5dbff] text-[#281932] hover:bg-[#6741d9] hover:text-[#f1f2f1]  px-2 py-1 rounded-lg ' onClick={calculateBmi}>Calculate BMI</button>
                        <button className='bg-[#f5f3f4] text-[#ef233c] hover:bg-[#ef233c] hover:text-[#f1f2f1]  px-2 py-1 rounded-lg' onClick={clearBmi}> Clear</button>
                    </div>

                    {bmi != null && (
                        <div className='border-2 border-[#4f4f4f] h-[80px] mt-5 rounded-lg'>
                            <p className='pt-2 px-2 text-lg font-semibold text-[#250737]'>Your BMI is : {bmi}</p>
                            <p className='pt-2 px-2 text-[#1a0534]'>Status: {bmiStatus}</p>
                        </div>
                    )}



                </div>

            </div>
        </div>
    )
}

export default BMI;