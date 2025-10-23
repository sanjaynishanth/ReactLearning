import { useState } from "react";





const Faqitem = ({question,answer}) => {
    const [show, setShow] = useState(false);

    const toggle = () => {
        setShow(!show);
    }
    return (
        <div className="mb-[20px] border rounded-md overflow-hidden">
            <div className="bg-[#e3f2fd] p-3 text-[#03045e] cursor-pointer hover:bg-[#bbdefb]" onClick={toggle}>{question}</div>
            <div>
                <div className={`bg-[#f8f7ff] text-[#001845] transition-all duration-300 overflow-hidden  ${show ? " max-h-[500px] p-3" : "max-h-0 p-0"}`}>
                    {answer}
                </div>
            </div>
        </div>
    )
}

const data = [{ id: 1, question: "What is React?", answer: "React is a front-end JavaScript library for building user interfaces or UI components." },
{ id: 2, question: "What are the benefits of React?", answer: "Some of the benefits of React are: it is fast,scalable, modular, easy to debug, and supports server-side rendering." },
{ id: 3, question: "What are the main concepts of React?", answer: "Some of the main concepts of React are:components, props, state, hooks, lifecycle methods, and JSX." },
]


function Faq() {
    return (
        <div className="bg-blue-50 w-full h-screen">
            <div className="w-[800px] mx-auto">
                <h1 className="pt-10 pb-5 text-[#00072d] text-2xl font-semibold">FAQs</h1>
                {data.map((item)=><Faqitem key={item.id}  question={item.question} answer={item.answer}/>)}
            </div>

        </div>
    )
}

export default Faq;