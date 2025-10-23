import next from '../assets/next.png'
import left from '../assets/left.png'
import { useState } from 'react';


const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function Calendar() {

    const [selectedDate, setSelectedDate] = useState(new Date());

    const daysInMonth = () => {
        const daysArray = [];

        const firstDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);

        const lastDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);


        for (let i = 0; i < firstDay.getDay(); i++) {
            daysArray.push(null);

        }
        for (let i = 1; i <= lastDay.getDate(); i++) {
            daysArray.push(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), i));

        }



        return daysArray;
    }

    const isSameDay=(date1,date2)=>{
        return date1.getDate()===date2.getDate() && date1.getMonth()===date2.getMonth() && date1.getFullYear()===date2.getFullYear();

    };
    

    const handleChangeMonth=(e)=>{
        const newMonth=parseInt(e.target.value,10);
        setSelectedDate(new Date(selectedDate.getFullYear(),newMonth,1));
    };

    const handleChangeYear=(e)=>{
        const newYear=parseInt(e.target.value,10);
        setSelectedDate(new Date(newYear,selectedDate.getMonth(),1));
    }



    return (
        <div className="bg-green-50 flex justify-center items-center w-full h-screen">
            <div className="bg-white w-[500px]  shadow-lg">
                <div className="bg-green-500 rounded-lg p-1 m-2 flex justify-between">
                    <button  onClick={(e)=>{setSelectedDate(new Date(selectedDate.getFullYear(),selectedDate.getMonth()-1,1))}}><img src={left} alt="" className='w-6 h-6' /></button>
                    <select value={selectedDate.getMonth()} onChange={handleChangeMonth} className="focus:outline-none ">
                        {months.map((month, index) => (
                            <option value={index} key={index}>{month}</option>
                        ))}
                    </select>
                    <select value={selectedDate.getFullYear()} onChange={handleChangeYear} className="focus:outline-none ">
                        {Array.from({ length: 10 }, (_, i) => selectedDate.getFullYear() - 5 + i).map((year) => (
                            <option value={year} key={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                    <button onClick={(e)=>{setSelectedDate(new Date(selectedDate.getFullYear(),selectedDate.getMonth()+1,1))}}><img src={next} alt="" className='w-6 h-6' /></button>
                </div>
                <div className='text-lg grid grid-cols-7 gap-2 text-center p-2 mb-3'>
                    {daysOfWeek.map((day) => (
                        <div key={day}>{day}</div>
                    ))}
                </div>

                <div className='grid grid-cols-7 gap-2 text-center p-2' >
                    {daysInMonth().map((day, index) => (
                        <div key={index} className={`p-3 border border-gray-200 rounded-lg text-center cursor-pointer ${day ? (isSameDay(day,new Date())) ? "bg-green-700 text-white font-bold ":"text-black hover:bg-green-300" : "text-gray-400 border-transparent"}`} >
                            {day ? day.getDate() : ""}
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Calendar;