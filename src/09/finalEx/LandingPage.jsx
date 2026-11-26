import React, { useState } from "react";
import ToolBar from "./ToolBar";
import rabbit from "./rabbit1.jpg";
import "./sssss.css";

function LandingPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const loginClick = () => {
        setIsLoggedIn(true);
    };

    const logoutClick = () => {
        setIsLoggedIn(false);
    };

    return (
        <div className="landing-page">
            <ToolBar
                isLoggedIn={isLoggedIn}
                loginClick={loginClick}
                logoutClick={logoutClick}
            />

            <div className="landing-content">
                <h1>9장 조건부 렌더링 실습 화면입니다.</h1>
                <img src={rabbit} alt="토끼" />
            </div>
        </div>
    );
}

export default LandingPage;