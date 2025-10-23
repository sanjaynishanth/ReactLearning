
import { useEffect, useState } from 'react';
import questionData from '../Components/Questions.json';


function Quiz() {

    const [currentQuestion,setCurrentQuestion]=useState(0);
    const [score,setScore]=useState(0);
    const [timer,setTimer]=useState(10);
    const [showScore, setShowScore] = useState(false);

    useEffect(()=>{
        let interval;
        if(timer >0 && !showScore){
            interval=setInterval(()=>{
                setTimer((preTimer)=>preTimer-1);
            },1000)
        }else{
            clearInterval(interval)
            setShowScore(true)
        }

        return ()=>clearInterval(interval);
    },[timer,showScore]);

    const handleAnswerClick=(selectedOption)=>{
        if(selectedOption===questionData[currentQuestion].correctOption){

            setScore((prevScore)=>prevScore + 1);
        }

        if(currentQuestion<questionData.length-1){
            setCurrentQuestion((preQuestion)=>preQuestion + 1);
            setTimer(10);
        }else{
            setShowScore(true);
        }

    }

    const handleRestart = ()=>{
        setCurrentQuestion(0);
        setScore(0);
        setTimer(10);
        setShowScore(false);
        
    }


    return (
        <div className=" bg-[#caf0f8] flex justify-center items-center w-full h-screen">
            {showScore ?
                // Show Score
                <div className=" bg-white w-[450px] p-3 rounded-lg shadow-lg flex flex-col items-center ">
                    <h2 className="font-semibold text-2xl text-[#001233]">Your Score:{score}/{questionData.length}</h2>
                    <button className=" rounded-lg px-2 py-1 mt-4 bg-[#42a5f5] hover:bg-[#2196f3]  " onClick={handleRestart}>Restart</button>
                </div> :

                // Question
                <div className=" bg-[#FFFFFF] w-[500px] p-2 rounded-lg shadow-lg flex flex-col items-center ">
                    <h2 className="font-semibold text-xl text-[#001f54]">Question {currentQuestion + 1}</h2>
                    <p className="text-lg mt-3 text-[#001845]" >{questionData[currentQuestion].question}</p>
                    <div className="flex justify-center items-center gap-4 my-5">
                        {questionData[currentQuestion].options.map((Option,index)=>(
                            <button key={index} className="bg-[#42a5f5] hover:bg-[#2196f3] rounded-2xl px-3 py-1 cursor-pointer" onClick={()=>handleAnswerClick(Option)}>{Option}</button>
                        ))}
                        
                    </div>
                    <div className="text-lg text-[#03045e]">Time left: <span className="text-gray-600">{timer}s</span></div>
                </div>
            }






        </div>
    )
}

export default Quiz;