
import React from "react";

const scaleNames = {
    km: '킬로미터',
    mi: '마일'
};

function DistanceInput(props) {
    const handleChange = (event) => {
        props.onDistanceChange(event.target.value);
    };

    return (
        <fieldset>
            <legend>
                {scaleNames[props.scale]} 입력:
            </legend>

            <input
                type="number"
                value={props.distance}
                onChange={handleChange}
                placeholder={`${scaleNames[props.scale]}를 입력하세요`}
            />
        </fieldset>
    );
}

export default DistanceInput;
