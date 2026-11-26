
import React, { useState } from "react";
import DistanceInput from "./DistanceInput";
import "./DistanceInput.css";

function toKilometers(miles) {
    return miles * 1.609344;
}

function toMiles(km) {
    return km / 1.609344;
}

function tryConvert(distance, convert) {
    const input = parseFloat(distance);

    if (Number.isNaN(input)) {
        return '';
    }

    const output = convert(input);
    const rounded = Math.round(output * 1000) / 1000;
    return rounded.toString();
}

function DistanceConverter() {
    const [distance, setDistance] = useState('');
    const [scale, setScale] = useState('km');

    const handleKmChange = (distance) => {
        setScale('km');
        setDistance(distance);
    };

    const handleMileChange = (distance) => {
        setScale('mi');
        setDistance(distance);
    };

    const km = scale === 'mi'
        ? tryConvert(distance, toKilometers)
        : distance;

    const miles = scale === 'km'
        ? tryConvert(distance, toMiles)
        : distance;

    return (
        <div className="distance-container">
            <div className="distance-card">
                <h2>거리 단위 변환기</h2>

                <div className="input-container">
                    <DistanceInput
                        scale="km"
                        distance={km}
                        onDistanceChange={handleKmChange}
                    />

                    <DistanceInput
                        scale="mi"
                        distance={miles}
                        onDistanceChange={handleMileChange}
                    />
                </div>

                <div className="result">
                    {km}km는 {miles}마일입니다.
                </div>
            </div>
        </div>
    );
}

export default DistanceConverter;
