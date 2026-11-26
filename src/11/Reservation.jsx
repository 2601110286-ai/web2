import React, { useState } from "react";
import "./Reservation.css";

function Reservation() {
    const [haveBreakfast, setHaveBreakfast] = useState(true);
    const [numberOfGuest, setNumberOfGuest] = useState(1);

    const handleSubmit = (event) => {
        event.preventDefault();

        alert(
            `아침 식사 여부: ${haveBreakfast ? "신청" : "미신청"}\n방문객 수: ${numberOfGuest}명`
        );
    };

    return (
        <div className="reservation-container">
            <h2>🏨 호텔 예약</h2>
            <p className="reservation-description">
                예약 정보를 입력해주세요.
            </p>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label className="checkbox-label">
                        <span>🍳 아침 식사 신청</span>

                        <input
                            type="checkbox"
                            checked={haveBreakfast}
                            onChange={(event) => {
                                setHaveBreakfast(event.target.checked);
                            }}
                        />
                    </label>
                </div>

                <div className="form-group">
                    <label htmlFor="guest-count">
                        👥 방문객 수
                    </label>

                    <input
                        id="guest-count"
                        type="number"
                        min="1"
                        max="10"
                        value={numberOfGuest}
                        onChange={(event) => {
                            setNumberOfGuest(Number(event.target.value));
                        }}
                        required
                    />
                </div>

                <div className="reservation-summary">
                    <h3>예약 정보 확인</h3>

                    <p>
                        아침 식사:
                        <strong>
                            {haveBreakfast ? " 신청" : " 미신청"}
                        </strong>
                    </p>

                    <p>
                        방문객 수:
                        <strong> {numberOfGuest}명</strong>
                    </p>
                </div>

                <button type="submit">
                    예약 완료
                </button>

            </form>
        </div>
    );
}

export default Reservation;