import { useContext, useEffect, useState } from "react";
import cross from '../assets/cross.png'
import { cartContext } from "./cartContext";

function Viewcart() {

    const { cart, setCart } = useContext(cartContext);
    const [total, setTotal] = useState(0);

    const removeItems=(id)=>{
        setCart(cart.filter((c)=> c.id !== id))
    }

    useEffect(() => {
        setTotal(cart.reduce((acc, curr) => acc + parseInt(curr.amt), 0))
    }, [cart])
    return (
        <div className="bg-[#FFF3E0] h-[680px]">
            <h1 className=" pt-3 ml-5 font-bold text-xl">Cart Products</h1>
            {cart.map((product) => (
                <div className="mt-3 m-5 flex flex-col gap-5  " key={product.id}>
                    <div className="p-1 flex  items-center gap-4 border  border border-gray-400 rounded-lg bg-white">
                        
                            <div className="w-[100px] h-[100px]">
                            <img src={product.pic} alt={product.name} className=" rounded-lg w-full h-full" />
                        </div>
                        <div>
                            <h3>{product.name}</h3>
                            <p>{product.amt}</p>
                        </div>
                        <div className="ml-auto">
                            <button onClick={()=>removeItems(product.id)}><img src={cross} alt="" className="w-8 h-8 "/></button>
                        </div>
                    </div>
                </div>

            ))}

            <h3 className="ml-5 mt-5 text-lg font-semibold">Tota Amount: <span className="text-[#4E4E4E]">{total}</span> </h3>

            <div>
                <button className="ml-5 mt-5 bg-[#FF6F00] text-[#FFFFFF] rounded-lg px-2 py-1 cursor-pointer" onClick={()=>alert("Items ordered....")}>Check Out</button>
            </div>
        </div>
    )
}

export default Viewcart;