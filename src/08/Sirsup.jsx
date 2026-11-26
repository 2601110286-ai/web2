import React, { useState } from "react";
import "./cccc.css";

function MessageSender() {
    const [message, setMessage] = useState("");

    function handleChange(event) {
        setMessage(event.target.value);
    }

    function handleClick() {
        alert("전송한 메시지: " + message);
    }

    return (
        <div className="post-office">
            <div className="post-header">
                <h2>💌 작은 우체국</h2>
                <p>마음을 담아 편지를 작성해 보세요</p>
            </div>

            <div className="post-content">
                <label>편지 작성</label>

                <input
                    type="text"
                    placeholder="메시지를 입력하세요..."
                    value={message}
                    onChange={handleChange}
                />

                <button onClick={handleClick}>
                    편지 보내기
                </button>

                <div className="letter">
                    <div className="stamp">우표 ✉</div>
                    <h3>편지 미리보기</h3>

                    <p>
                        {message || "작성한 편지가 여기에 나타납니다."}
                    </p>

                    <div className="letter-footer">
                        FROM. 작은 우체국
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MessageSender;