
import React from "react";
import Card from "./Card";

function ProfileCard() {
    const rooms = [
        {
            title: "서울 감성 숙소",
            location: "서울특별시 마포구",
            price: "120,000",
            rating: "4.95",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
        },
        {
            title: "제주 오션뷰 풀빌라",
            location: "제주특별자치도 서귀포시",
            price: "180,000",
            rating: "4.88",
            image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600"
        },
        {
            title: "부산 바다 전망",
            location: "부산광역시 해운대구",
            price: "150,000",
            rating: "4.92",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600"
        },
        {
            title: "경주 힐링 숙소",
            location: "경상북도 경주시",
            price: "140,000",
            rating: "4.97",
            image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600"
        },
        {
            title: "강릉 감성 스테이",
            location: "강원특별자치도 강릉시",
            price: "135,000",
            rating: "4.91",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
        },
        {
            title: "남해 프라이빗 풀빌라",
            location: "경상남도 남해군",
            price: "220,000",
            rating: "4.98",
            image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600"
        },
        {
            title: "속초 오션뷰 펜션",
            location: "강원특별자치도 속초시",
            price: "165,000",
            rating: "4.89",
            image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600"
        },
        {
            title: "전주 한옥 감성 숙소",
            location: "전북특별자치도 전주시",
            price: "110,000",
            rating: "4.96",
            image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600"
        },
        {
            title: "여수 낭만 스테이",
            location: "전라남도 여수시",
            price: "175,000",
            rating: "4.94",
            image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600"
        },
        {
            title: "가평 숲속 독채",
            location: "경기도 가평군",
            price: "195,000",
            rating: "4.93",
            image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=600"
        },
        {
            title: "인천 모던 스테이",
            location: "인천광역시 연수구",
            price: "125,000",
            rating: "4.87",
            image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600"
        },
        {
            title: "양양 서핑 하우스",
            location: "강원특별자치도 양양군",
            price: "145,000",
            rating: "4.90",
            image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600"
        }
    ];

    return (
        <div className="container">
            <header className="header">
                <h1 className="logo">숙소 예약 사이트</h1>

                <div className="search">
                    <span>어디든지</span>
                    <span>언제든지</span>
                    <span>게스트 추가</span>
                    <button>⌕</button>
                </div>

            </header>

            <div className="category-bar">
                <span>🏠 인기 숙소</span>
                <span>🌊 바다 전망</span>
                <span>🏡 독채</span>
                <span>🌲 자연 속 숙소</span>
                <span>🏖️ 해변 근처</span>
                <span>✨ 감성 숙소</span>
            </div>

            <h2 className="section-title">여행자를 위한 추천 숙소</h2>
            <p className="section-subtitle">
                특별한 여행을 위한 다양한 숙소를 만나보세요.
            </p>

            <div className="Card-list">
                {rooms.map((room, index) => (
                    <Card
                        key={index}
                        title={room.title}
                        image={room.image}
                        price={room.price}
                        rating={room.rating}
                        backgroundColor="white"
                    >
                        <p>{room.location}</p>
                        <p>무료 취소 가능</p>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default ProfileCard;
