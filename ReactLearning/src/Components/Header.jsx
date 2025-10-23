function Header(){

    // jsx conditional rendering
    const isLoggin=false;
    const greeting=isLoggin ? <p>Welcome</p>:<p>Please login</p>

    // jsx with list

    const items=["item 1","item2","item3"];
    return(
        <div>
            <h1>Hello World</h1>
            <p>This is paragraph tag</p>

            {/* jsx conditional rendering */}
            {greeting}

            {/* jsx with list */}

            <ul>
                {items.map((item,index)=>(<li key={index}>{item}</li>))}
            </ul>

        </div>
);
}

export default Header;