
import React, { useState } from "react";
import "./Card.css";

function Card(props) {
    const { title, backgroundColor, image, price, rating, children } = props;
    const [liked, setLiked] = useState(false);

    return (
        <div className="Card" style={{ backgroundColor }}>
            <div className="Card-image">
                <img src={image} alt={title} loading="lazy" />

                <span className="Card-badge">
                    게스트 선호
                </span>

                <button
                    className={`Card-heart ${liked ? "liked" : ""}`}
                    onClick={() => setLiked(!liked)}
                    aria-label="찜하기"
                >
                    {liked ? "♥" : "♡"}
                </button>
            </div>

            <div className="Card-info">
                <div className="Card-heading">
                    <h3>{title}</h3>
                    <span>★ {rating}</span>
                </div>

                {children}

                <p className="Card-price">
                    <strong>₩{price}</strong> / 박
                </p>
            </div>
        </div>
    );
}

export default Card;
