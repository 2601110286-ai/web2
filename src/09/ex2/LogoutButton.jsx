import React from "react";

function LogoutButton(props) {
    return(
        <button
            className="logout-btn"
            onClick={props.onClick}
        >
            로그아웃
        </button>
    );
}

export default LogoutButton;