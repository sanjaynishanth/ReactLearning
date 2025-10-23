import { useReducer } from "react";


const initialState=[];

function reducer(state,action){
    switch(action.type){
        case "ADD_ITEM":
            return [...state,{id:Date.now(),name:action.payload}];

        case "REMOVE_ITEM":
            return state.filter((item)=> item.id !==action.payload);
        
        case "UPDATE_ITEM":
            return state.map((item) =>(item.id ===action.payload.id ? {...item, name:action.payload.newName}:item));
        
        default:
            return state;
    }
}

function Reducerapp(){

    const [items,dispatch]=useReducer(reducer,initialState)


    return(
        <div>
            <h2>Product List</h2>

            <button onClick={()=>dispatch({type:"ADD_ITEM",payload:prompt("Enter your item")})} className="border">Add Item</button>

            <ul>
                {items.map((item)=>(
                    <li key={item.id}>{item.name}
                    <button className="border" onClick={()=>dispatch({type:"REMOVE_ITEM", payload:item.id})}>Delete</button>
                    <button className="border" onClick={()=>dispatch({type:"UPDATE_ITEM",payload:{id:item.id,newName:prompt("Edit your item",item.name)}})}>Update</button>
                    </li>
                    
                ))}
            </ul>


            
        </div>
    )
}

export default Reducerapp;