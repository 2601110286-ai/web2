import React from "react";

function Book(props) {
    return(
        <div className="book-card">

            <div className="cover-container">

                <img
                    src={props.imgUrl}
                    className="book-cover"
                    alt={props.name}
                />

                <div className="heart-button">
                    ♡
                </div>

            </div>

            <div className="book-info">

                <h1>{props.name}</h1>

                <h2>
                    총 {props.numOfPage} 페이지
                </h2>

                <div className="progress-area">

                    <div className="progress-text">
                        <span>읽기 진행률</span>
                        <span>65%</span>
                    </div>

                    <div className="progress-background">
                        <div className="progress-bar"></div>
                    </div>

                </div>

                <button className="detail-button">
                    자세히 보기
                </button>

            </div>

        </div>
    );
}

export default Book;