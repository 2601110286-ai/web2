
import React, { useState } from "react";
import TemperatureInput from "./TemperatureInput";
import BoilingVerdict from "./BoilingVerdict";
import "./Calculator.css";

function toCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

function toFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

function tryConvert(temperature, convert) {
    const input = parseFloat(temperature);

    if (Number.isNaN(input)) {
        return '';
    }

    const output = convert(input);
    const rounded = Math.round(output * 1000) / 1000;
    return rounded.toString();
}

function Calculator() {
    const [temperature, setTemperature] = useState('');
    const [scale, setScale] = useState('c');

    const handleCelsiusChange = (temperature) => {
        setScale('c');
        setTemperature(temperature);
    };

    const handleFahrenheitChange = (temperature) => {
        setScale('f');
        setTemperature(temperature);
    };

    const celsius = scale === 'f'
        ? tryConvert(temperature, toCelsius)
        : temperature;

    const fahrenheit = scale === 'c'
        ? tryConvert(temperature, toFahrenheit)
        : temperature;

    return (
        <div className="calculator-container">
            <div className="calculator-card">
                <h2>🌡️ 섭씨 / 화씨 온도 변환기</h2>

                <TemperatureInput
                    scale="c"
                    temperature={celsius}
                    onTemperatureChange={handleCelsiusChange}
                />

                <TemperatureInput
                    scale="f"
                    temperature={fahrenheit}
                    onTemperatureChange={handleFahrenheitChange}
                />

                <div className={
                    parseFloat(celsius) >= 100
                        ? "result boiling"
                        : "result normal"
                }>
                    <BoilingVerdict
                        celsius={parseFloat(celsius)}
                    />
                </div>
            </div>
        </div>
    );
}

export default Calculator;
