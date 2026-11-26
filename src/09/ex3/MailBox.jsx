import React, { useState } from "react";
import "./sss.css";

function MailBox() {
    const [unreadMessages, setUnreadMessages] = useState([
        "안녕",
        "반가워",
        "React"
    ]);

    const handleRead = () => {
        setUnreadMessages(unreadMessages.slice(1));
    };

    return (
        <div className="mail-container">
            <div className="mail-card">
                <h1>안녕하세요!</h1>

                {unreadMessages.length > 0 ? (
                    <div>
                        <h2>
                            현재 {unreadMessages.length}개의
                            읽지 않은 메시지가 있습니다.
                        </h2>

                        <div className="message-box">
                            <p>{unreadMessages[0]}</p>
                            <button
                                className="read-btn"
                                onClick={handleRead}
                            >
                                읽음 처리
                            </button>
                        </div>
                    </div>
                ) : (
                    <h2 className="complete-message">
                        모든 메시지를 읽었습니다!
                    </h2>
                )}
            </div>
        </div>
    );
}

export default MailBox;