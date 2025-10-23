import Child from "./Child";

function Parent(){
    const handleClick=()=>{
        console.log("Button Clicked");
    }

    return(
        <div className="box">
            <h3>Parent</h3>
            {/* <Child data={props.data} handleClick={handleClick}/> */}
            <Child  handleClick={handleClick}/>
        </div>
    )
}

export default Parent;