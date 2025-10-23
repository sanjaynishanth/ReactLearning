import { useReducer } from "react";

const initialState=[];

const TODOS_ACTION={
    ADD_TASK:"ADD_TASK",
    DELETE_TASK:"DELETE_TASK",
}

function reducer(state,action){
    switch(action.type){
        case TODOS_ACTION.ADD_TASK:
            // console.log("Adding");
            return[...state,{id:state.length+1,name:action.payload}]

        case TODOS_ACTION.DELETE_TASK:
            return state.filter((task)=>task.id!=action.payload)


        default:
            return state
    }
}

function Todos(){
    const[todos,dispatch]=useReducer(reducer,initialState);

    const addTask=(e)=>{

        if(e.key==="Enter"){
            dispatch({type:TODOS_ACTION.ADD_TASK,payload:e.target.value})
        }
    }

    const deleteTask=(id)=>{
        dispatch({type:TODOS_ACTION.DELETE_TASK,payload:id})

    }

    return(

        <div className="">

            <h3>Task List {todos.length}</h3>
            <label htmlFor="task">Enter Task : </label>
            <input type="text" id="task" className="border" onKeyDown={(e)=>addTask(e)} />

            <ul>
                {todos.map((todo)=>(
                    <li key={todo.id}>{todo.name} <button onClick={()=>deleteTask(todo.id)}>Delete</button></li>
                ))}
            </ul>

        </div>
    )
}

export default Todos;