
import React from "react";
import TemperatureInput from "./TemperatureInput";

function Calculator() {
    return (
        <div>
            <h2>섭씨 / 화씨 온도 입력</h2>
            <p>첫 번째 입력창</p>
            <TemperatureInput scale="c" />
            <p>두 번째 입력창</p>
            <TemperatureInput scale="f" />
        </div>
    );
}

export default Calculator;
