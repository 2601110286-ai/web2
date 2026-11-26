import React from "react";
import "./Welcome.css";

function Welcome(props) {
    return <h1 className="welcome">안녕 {props.name}</h1>;
}

export default Welcome;