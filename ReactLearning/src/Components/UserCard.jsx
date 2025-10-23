
import img1 from '../assets/Jack.png'

const userData = [
    {
        name: "Deepak",
        city: "Harur",
        des: "Flutter Dev",
        skill: ["Flutter", "HTML", "CSS", "JAVA"],
        isStatus: true,

    },
    {
        name: "Vaigai",
        city: "Harur",
        des: "Flutter Dev",
        skill: ["Flutter", "HTML", "CSS", "JAVA"],
        isStatus: false,

    },
    {
        name: "Deepak",
        city: "Harur",
        des: "Flutter Dev",
        skill: ["Flutter", "HTML", "CSS", "JAVA"],
        isStatus: true,

    },
    {
        name: "Deepak",
        city: "Harur",
        des: "Flutter Dev",
        skill: ["Flutter", "HTML", "CSS", "JAVA"],
        isStatus: true,

    },
    {
        name: "Deepak",
        city: "Harur",
        des: "Flutter Dev",
        skill: ["Flutter", "HTML", "CSS", "JAVA"],
        isStatus: true,

    }
]

function User(props) {
    return (
       
            <div className="bg-gray-700 px-5 py-7 rounded-md relative w-75">
                <span className="absolute top-4 left-4 rounded-lg {props.isStatus ? bg-green-900 : bg-gray-700} px-3 py-1 font-semibold">{props.isStatus ? "online" : "offline"}</span>
                <div className="flex flex items-center justify-center">
                    <img src={img1} alt="" className=" rounded-full border-3 p-1" />
                </div>

                <div className='flex flex-col items-center py-2'>
                    <h3 >{props.name}</h3>
                    <h3>{props.city}</h3>
                    <p>{props.des}</p>
                </div>
                <div className='flex flex items-center p-2 justify-center gap-4 '>
                    <button className='bg-gray-900 text-white  rounded-lg p-2 hover:bg-gray-600'>Message</button>
                    <button className='bg-gray-900 text-white  rounded-lg p-2 hover:bg-gray-600'>Following</button>
                </div>
                <div className='bg-gray-800 rounded-lg px-4 py-3 mt-3  w-full'>
                    <h6 className='font-semibold text-center pb-3'>Skills</h6>
                    <ul className='flex flex-wrap flex-center gap-2 '>
                        {props.skill.map((skill, index) => (<li className=' border border-gray-400 inline-grid px-1 py-1 rounded-lg text-sm ' key={index}>{skill}</li>))}
                    </ul>
                </div>
            </div>
        
    )
}

function UserCard() {
    return (
        // <User  name="Deepak" city="Harur" des="Flutter Dev" skill={["Flutter","HTML","CSS","JAVA"]}  isStatus={true}/>
        
        <div className="flex flex-wrap items-center justify-center p-10 gap-3 min-h-screen text-white ">
            {userData.map((user, index) => (<User key={index} name={user.name} city={user.city} des={user.des} skill={user.skill} isStatus={user.isStatus} />))}
        </div>
    )

}


export default UserCard;