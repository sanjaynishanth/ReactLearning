import {Link} from "react-router-dom";


function Header({cart}){
    return(
        <div className=" bg-[#FFB300] flex justify-between px-5 py-3 shadow-lg">
            <div className="font-semibold text-xl text-[#FFFFFF]">Food Cart</div>
            <ul className="flex gap-5 text-[#FFFFFF]">
                <li>
                    <Link to={"/"}>Home</Link>
                </li>
                <li>
                    <Link to={"/Cart"} className="flex items-center gap-2"> <span className="text-white text-l font-semibold rounded-full h-5 w-5 flex items-center justify-center">{cart.length}</span> View Cart</Link>
                </li>
            </ul>
        </div>
    )
}

export default Header;