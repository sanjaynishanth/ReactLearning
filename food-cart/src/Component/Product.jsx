import { useContext } from "react"
import { cartContext } from './cartContext'

function Product({ product }) {

    const {cart,setCart}=useContext(cartContext);

    const addCart=()=>{
        setCart([...cart,product])

    }
    const removeCart=()=>{
        setCart(cart.filter((c)=> c.id !== product.id))

    }

    return (
        <div className=" bg-[#FFFFFF] w-[200px] h-[280px] border border-gray-300 rounded-lg shadow-md p-3 flex flex-col justify-between ">
            <div className="w-full h-[150px] overflow-hidden">
                <img  src={product.pic} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="mt-3">
                <h3 className="text-md font-semibold text-[#1C1C1C] truncate">{product.name}</h3>
                <p className="mt-1 text-[#1C1C1C]">Price Rs:  <span className="text-[#4E4E4E]">{product.amt}</span></p>
                {cart.includes(product) ? <button className="bg-[#FF6F00] text-[#FFFFFF] mt-2 border w-full py-1  rounded-lg" onClick={removeCart}>Remove from Cart</button>:
                <button className="bg-[#FF6F00] text-[#FFFFFF] mt-2 border w-full py-1  rounded-lg" onClick={addCart} >Add to Cart</button>}
                
            </div>

        </div>

    )
}

export default Product;