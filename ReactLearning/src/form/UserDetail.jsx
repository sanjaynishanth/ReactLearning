import { useState } from "react";

function UserDetail() {

    const [user, setUser] = useState({ fname: "Ram",lname:"Kumar", age: "25" });


    /*This method want to write function for all the field*/
    
    // function changeName(e) {
    //     /*method-1
    //     const newState={...user};
    //     newState.name=e.target.value;
    //     setUser(newState);*/

    //     //method-2
    //     setUser((oldState) => {
    //         return { ...oldState, name: e.target.value };
    //     });
    // }
    // function changeAge(e) {
    //     setUser((oldState) => {
    //         return { ...oldState, age: e.target.value };
    //     });

    // }

    function changeHandler(e){
        setUser({...user,[e.target.name]: e.target.value})
    }
    
    return (
        <div className="flex flex-col justify-center items-center w-full h-screen">
            <div>
                <h1>
                    {user.fname} {user.lname},{user.age}
                </h1>
            </div>
            <form action="" className="flex justify-center gap-5 m-2">
                <input type="text" placeholder="Enter first name" onChange={changeHandler} className="border rounded-lg p-2" value={user.fname} name="fname"/>
                <input type="text" placeholder="Enter last name" onChange={changeHandler} className="border rounded-lg p-2" value={user.lname} name="lname"/>
                <input type="text" placeholder="Enter you age" onChange={changeHandler} className="border rounded-lg p-2" value={user.age} name="age"/>
            </form>
        </div>
    )
}


export default UserDetail;