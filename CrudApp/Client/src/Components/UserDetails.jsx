import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';


function UserDetails() {

    const [users, setUsers] = useState([]);
    const [filterUser, setFilterUser] = useState([]);
    const [isModalopen, setIsModalOpen] = useState(false);
    const [userData, setUserData] = useState({ name: "", age: "", city: "" });

    const getAllUser = async () => {
        await axios.get("http://localhost:8000/users").then
            ((res) => {
                setUsers(res.data);
                setFilterUser(res.data);
            })
    }

    useEffect(() => {
        getAllUser();
    }, [])

    const handleSearch = (e) => {
        const searchText = e.target.value.toLowerCase();
        const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(searchText) || user.city.toLowerCase().includes(searchText))
        setFilterUser(filteredUsers);

    }


    const handleDelete = async (id) => {
        const isConfrimed = window.confirm("Are you sure you want to delet the data");
        if (isConfrimed) {
            await axios.delete(`http://localhost:8000/users/${id}`).then((res) => {
                setUsers(res.data);
                setFilterUser(res.data);
            })

        }

    }
    const handleAddRecord = () => {
        setUserData({ name: "", age: "", city: "" })
        setIsModalOpen(true);

    }

    const handleData = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (userData.id) {
            await axios.patch(`http://localhost:8000/users/${userData.id}`, userData).then((res) => {
                console.log(res);
            });
        } else {
            await axios.post("http://localhost:8000/users", userData).then((res) => {
                console.log(res);
            });
        }

        setIsModalOpen(false);
        getAllUser();
        setUserData({ name: "", age: "", city: "" });


    }

    const handleUpdate = (user) => {
        setUserData(user);
        setIsModalOpen(true);
        
    }


    return (
        <div className="w-[600px] my-5 mx-auto">
            <h3 className="text-xl font-semibold text-center p-3">CRUD Application with React js Frontend and Node js Backend</h3>
            <div className="flex justify-between gap-5 m-5">
                <input type="search" className="border rounded-md w-[350px] border-gray-400 px-2" onChange={handleSearch} placeholder='Search record' />
                <button className="border border-blue-500 text-blue-500  px-2 py-1 rounded-lg hover:text-white hover:bg-blue-500" onClick={handleAddRecord}> Add Record</button>
            </div>
            <table className="w-full  border border-gray-300 rounded-lg shadow-md border-collapse">
                <thead>
                    <tr>
                        <th className="border border-gray-400 px-4 py-2 text-left">S.No</th>
                        <th className="border border-gray-400  px-4 py-2 text-left">Name</th>
                        <th className="border border-gray-400 px-4 py-2 text-left">Age</th>
                        <th className="border border-gray-400 px-4 py-2 text-left">City</th>
                        <th className="border border-gray-400 px-4 py-2 text-left">Edit</th>
                        <th className="border border-gray-400 px-4 py-2 text-left">Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {filterUser && filterUser.map((users, index) => {
                        return (
                            <tr className="" key={users.id }>
                                <td className="border  border-gray-400 px-4 py-2">{index + 1}</td>
                                <td className="border  border-gray-400 px-4 py-2">{users.name}</td>
                                <td className="border  border-gray-400 px-4 py-2">{users.age}</td>
                                <td className="border  border-gray-400 px-4 py-2">{users.city}</td>
                                <td className="border border-gray-400 px-4 py-2"><button className="border border-blue-500 text-blue-500 px-3 py-1 rounded text-sm hover:text-white hover:bg-blue-500" onClick={() => handleUpdate(users)}>Edit</button></td>
                                <td className="border border-gray-400 px-4 py-2"><button className="border border-red-500 text-red-500 px-3 py-1 rounded text-sm hover:text-white hover:bg-red-500" onClick={() => handleDelete(users.id)}>Delete</button></td>
                            </tr>
                        )

                    })}
                </tbody>
            </table>

            {isModalopen &&
                <div className='fixed inset-0 flex items-center justify-center bg-black/50 z-50'>
                    <div className="bg-white rounded-lg shadow-lg w-[400px] p-6 relative">
                        <h3 className='font-semibold text-xl mb-4'>{userData.id ? "Update Record" : "Add Record"}</h3>

                        <button
                            className="absolute top-3 right-2 text-gray-500 hover:text-gray-700 text-4xl"
                            onClick={() => {
                                setIsModalOpen(false);
                                getAllUser()
                            }}
                        >
                            &times;
                        </button>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="name">Name</label>
                            <input type="text" name='name' id='name' value={userData.name} className='border border-gray-300 rounded outline-none p-1' onChange={handleData} />
                            <label htmlFor="age">Age</label>
                            <input type="number" name='age' id='age' value={userData.age} className='border border-gray-300 rounded outline-none p-1' onChange={handleData} />
                            <label htmlFor="city">City</label>
                            <input type="text" name='city' id='city' value={userData.city} className='border border-gray-300 rounded outline-none p-1' onChange={handleData} />
                        </div>

                        <button className="mt-5 border border-blue-500 text-blue-500 px-3 py-1 rounded text-sm hover:text-white hover:bg-blue-500" onClick={handleSubmit}>{userData.id ? "Update Record" :"Add Record"}</button>

                    </div>
                </div>
            }
        </div>
    )
}

export default UserDetails;