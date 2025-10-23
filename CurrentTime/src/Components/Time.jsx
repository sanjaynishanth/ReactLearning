import { useEffect, useState } from "react";

function Time() {

    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000)

        return () => clearInterval(timer);
    }, []);

    const formathourswithLeadingZero=(num)=>{
        return num<10?`0${num}`:num;
    }

    const formatHours=(hour)=>{
        return hour===0?12:hour>12?hour-12:hour;
    }

    const formatDate=(date)=>{
        const options={weekday:"long",year:"numeric" , month:"long" , day:"numeric"};
        return date.toLocaleDateString(undefined,options);
    }
    
    return (
        <div className="bg-gradient-to-br from-gray-100 to-indigo-100 flex  justify-center items-center w-full h-screen ">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 to-purple-200 opacity-30 blur-xl"></div>
            <div className="relative bg-white w-[500px] h-[300px] rounded-lg shadow-2xl flex flex-col justify-center items-center overflow-hidden">
                <div className="mb-6">
                    <h1 className="font-semibold text-5xl pb-2 text-gray-800">Digital Clock</h1>
                </div>
                <div>
                    <p className="text-4xl text-gray-900 font-bold p-2 mb-5 ">{formathourswithLeadingZero(formatHours(currentTime.getHours()))}:
                        {formathourswithLeadingZero(currentTime.getMinutes())}:{formathourswithLeadingZero(currentTime.getSeconds())} {currentTime.getHours()>=12?"PM":"AM"}
                    </p>
                </div>
                <div>
                    <p className="text-xl p-2 text-gray-600  italic">{formatDate(currentTime)}</p>
                </div>

            </div>
            
        </div>
    )
}

export default Time;