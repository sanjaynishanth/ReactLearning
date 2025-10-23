import { useState } from "react";

function RegistrationForm() {

    const [user, setUser] = useState({
        name: "Ram",
        age: 25,
        gender: "Male",
        isMarried: true,
        country:"India",
        description:"Tell me about youself",
    });

    function changeHandler(e){
        const name=e.target.name;

        const value=e.target.type ==="checkbox" ? e.target.checked :e.target.value;
        setUser({...user,[name]: value});
        
    }


    return (

        <div className="flex flex-col justify-center items-center w-full h-screen" >
            <table className="border border-collapse">
                <tbody>
                    <tr>
                        <td className="border px-20 py-2 font-semibold">Name</td>
                        <td className="border px-20 py-2">{user.name}</td>
                    </tr>
                    <tr>
                        <td className="border px-20 py-2 font-semibold">Age</td>
                        <td className="border px-20 py-2">{user.age}</td>
                    </tr>
                    <tr>
                        <td className="border px-20 py-2 font-semibold">Gender</td>
                        <td className="border px-20 py-2">{user.gender}</td>
                    </tr>
                    <tr>
                        <td className="border px-20 py-2 font-semibold">Married</td>
                        <td className="border px-20 py-2">{user.isMarried ? "Married" : "Not Married"}</td>
                    </tr>
                    <tr>
                        <td className="border px-20 py-2 font-semibold">Country</td>
                        <td className="border px-20 py-2">{user.country}</td>
                    </tr>
                    <tr>
                        <td className="border px-20 py-2 font-semibold">Bio</td>
                        <td className="border px-20 py-2">{user.description}</td>
                    </tr>

                </tbody>
            </table>
            <div className="flex flex-col justify-center items-center mt-4">
                <form action="" className="flex flex-col gap-2 mt-4  ">
                    <input type="text" placeholder="Enter your name" className="border p-2 rounded-md " name="name" value={user.name} onChange={changeHandler}/>
                    <input type="text" placeholder="Enter your age" className="border p-2 rounded-md" name="age" value={user.age} onChange={changeHandler}/>
                    <div className="flex gap-4">
                        <label htmlFor="male" className="flex items-center gap-1" >
                            <input type="radio" name="gender" id="male"  checked={user.gender=="Male"} value="Male" onChange={changeHandler} />
                            Male
                        </label>
                        <label htmlFor="female" className="flex items-center gap-1">
                            <input type="radio" name="gender" id="female" checked={user.gender=="Female"} value="Female" onChange={changeHandler}/>
                            Female
                        </label>

                    </div>
                    <label htmlFor="isMarried" className="flex items-center gap-1">
                        <input type="checkbox" name="isMarried" id="isMarried" checked={user.isMarried} onChange={changeHandler}/>
                        IsMarried
                    </label>

                    <label htmlFor="country" className="flex items-center gap-1 ">
                        <h1 className="font-semibold">Select Country:</h1>
                        <select name="country" id="country" onChange={changeHandler} value={user.country} className="border px-10 py-1 rounded-md">
                            <option value="India">India</option>
                            <option value="USA">USA</option>
                            <option value="England">England</option>
                        </select>
                    </label>

                    <textarea name="description" id="description" placeholder="Write Something" cols={30} value={user.description} onChange={changeHandler} className="border  rounded-md p-2"/>
                </form>

            </div>

        </div>

    )
}

export default RegistrationForm;