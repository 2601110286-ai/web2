
import React, { useState } from "react";
import WarningBanner from "./WarningBanner";
import "./ssss.css";

function MainPage(props) {
    const [showWarning, setShowWarning] = useState(false);

    const btnListener = () => {
        setShowWarning(prevShowWarning => !prevShowWarning);
    };

    return (
        <div className="warning-container">
            <div className="warning-card">
                <h1>경고 메시지</h1>

                <WarningBanner warning={showWarning} />

                <button
                    className="warning-btn"
                    onClick={btnListener}
                >
                    {showWarning ? "감추기" : "보이기"}
                </button>
            </div>
        </div>
    );
}

export default MainPage;
