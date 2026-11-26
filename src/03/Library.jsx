import React from "react";
import Book from "./Book";

function Library() {
    return(
        <div>
            <Book name="처음 만난 자바" numOfPage={300}/>
            <Book name="총 균 쇠" numOfPage={928}/>
            <Book name="Oxforrd" numOfPage={530}/>
        </div>
    );
}

export default Library;