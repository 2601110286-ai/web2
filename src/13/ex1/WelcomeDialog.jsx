import React from "react";
import FancyBorder from "./FancyBorder";

function WelcomeDialog() {
    return (
        <div>
            <FancyBorder color={"blue"}>
                <h1 className={"Dialog-title"}>
                    어서오세요
                </h1>
                <p className={"Dialog-message"}>
                    우리 사이트에 방문하신 것을 환영합니다!
                </p>
            </FancyBorder>

            <FancyBorder color={"red"}>
                <h1 className={"Dialog-title"}>
                    회원가입을 환영합니다
                </h1>
                <p className={"Dialog-message"}>
                    새로운 회원이 되신 것을 축하합니다!
                </p>
            </FancyBorder>

            <FancyBorder color={"green"}>
                <h1 className={"Dialog-title"}>
                    아ㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏㅏ
                </h1>
                <p>
                    초록색 박스 추가
                </p>
            </FancyBorder>
        </div>
    );
}

export default WelcomeDialog;