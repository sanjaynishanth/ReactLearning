import { createContext, useContext } from "react";
import { GrandContext } from "./GrandParent";


function Child({handleClick}){
    const val=createContext(GrandContext);
    return(
        <div className="box">

            <h3>Child</h3>
            {/* <p>{data}</p> */}
            <p>{val}</p>
            <button onClick={handleClick}>Click</button>
        </div>
    )
}

export default Child;


