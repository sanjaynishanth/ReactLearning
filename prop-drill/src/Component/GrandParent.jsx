import Parent from "./Parent";

import { createContext} from "react";

export const GrandContext = createContext();

function GrandParent() {
    const data = "Message from GrandParent";
    return (
        <div className="box">
            <h3>GrandParent </h3>
            <GrandContext.Provider value={data}>
                {/* <Parent data={data} /> */}
                <Parent/>
            </GrandContext.Provider>
        </div>
    )
}

export default GrandParent;