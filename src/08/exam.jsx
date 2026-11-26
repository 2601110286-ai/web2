import React, {useState} from "react";

function Button() {
    const[count, setcount] = useState(0);
    return(
    <div>
        <h1>{count}</h1>
        <button onClick={() => setcount(count + 1)}>
            증가
        </button>
    </div>
    );
}

export default Button;