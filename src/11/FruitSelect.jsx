import React, { useState } from "react";
import "./FruitSelect.css";

function FruitSelect() {
    const [value, setValue] = useState("apple");

    const handleChange = (event) => {
        setValue(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        alert("선택한 과일: " + value);
    };

    return (
        <div className="fruit-container">
            <h2>🍎 과일 선택하기</h2>
            <p>좋아하는 과일을 선택해주세요!</p>

            <form onSubmit={handleSubmit}>
                <label>
                    과일을 선택하세요:
                    <select value={value} onChange={handleChange}>
                        <option value="apple">사과</option>
                        <option value="banana">바나나</option>
                        <option value="grape">포도</option>
                        <option value="orange">오렌지</option>
                        <option value="strawberry">딸기</option>
                    </select>
                </label>

                <button type="submit">선택 완료</button>
            </form>
        </div>
    );
}

export default FruitSelect;