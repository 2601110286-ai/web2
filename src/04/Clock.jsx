import React, { useEffect, useState } from "react";
import "./Clock.css";

function Clock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="clock-page">
            <div className="clock-card">

                <div className="clock-icon">🤖</div>

                <h1>인공지능소프트웨어과</h1>

                <p className="sub-title">
                    Artificial Intelligence Software
                </p>

                <div className="time-box">
                    <p className="time-label">CURRENT TIME</p>

                    <h2>
                        {time.toLocaleTimeString("ko-KR")}
                    </h2>
                </div>

                <p className="date">
                    {time.toLocaleDateString("ko-KR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        weekday: "long",
                    })}
                </p>

            </div>
        </div>
    );
}

export default Clock;