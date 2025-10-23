
function ArraySample(props){

    const {items}=props;
    return(
        <div>
            <h1>List Items</h1>
            <ul>
                {items.map((items)=>(
                    <li key={items.id}>
                        {items.name}
                    </li>
            ))}
            </ul>
        </div>
    )
}

export default ArraySample;