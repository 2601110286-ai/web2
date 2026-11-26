import React from "react";
import Book from "./Book";
import "./Book.css";

function Library() {
    return(
        <div className="library">

            <div className="background-effect effect1"></div>
            <div className="background-effect effect2"></div>

            <nav className="navbar">

                <div className="logo-area">
                    <div className="logo-icon">📚</div>

                    <div>
                        <h1>자바의 도서관</h1>
                        <p>코드 너머, 지식의 세계로</p>
                    </div>
                </div>

                <div className="menu">
                    <button>🏠 홈</button>
                    <button>📖 내 서재</button>
                    <button>❤️ 찜한 책</button>
                    <div className="profile">👨‍💻</div>
                </div>

            </nav>

            <section className="hero">

                <div className="hero-left">

                    <div className="hero-tag">
                        ✨ JAVA BOOK LIBRARY
                    </div>

                    <h2>
                        자바와 함께
                        <br />
                        <span>새로운 지식의 세계로</span>
                    </h2>

                    <p>
                        프로그래밍부터 인문학, 영어까지
                        <br />
                        다양한 책을 한 곳에서 만나보세요.
                    </p>

                    <div className="search-box">

                        <span className="search-icon">🔍</span>

                        <input
                            type="text"
                            placeholder="책 제목, 저자, 키워드를 검색하세요"
                        />

                        <button>검색</button>

                    </div>

                    <div className="category-list">

                        <button className="active">전체</button>
                        <button>💻 프로그래밍</button>
                        <button>📜 인문학</button>
                        <button>🌎 외국어</button>
                        <button>🔬 과학</button>

                    </div>

                </div>

                <div className="hero-right">

                    <div className="big-book-icon">📖</div>

                    <div className="floating-icon float1">☕</div>
                    <div className="floating-icon float2">✨</div>
                    <div className="floating-icon float3">💻</div>
                    <div className="floating-icon float4">📚</div>

                </div>

            </section>

            <section className="stats">

                <div className="stat-card">
                    <div className="stat-icon">📚</div>

                    <div>
                        <p>전체 도서</p>
                        <h3>3</h3>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">📖</div>

                    <div>
                        <p>읽는 중</p>
                        <h3>2</h3>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">✅</div>

                    <div>
                        <p>완독</p>
                        <h3>1</h3>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">❤️</div>

                    <div>
                        <p>찜한 책</p>
                        <h3>1</h3>
                    </div>
                </div>

            </section>

            <section className="book-section">

                <div className="section-title">

                    <div>
                        <p>DISCOVER</p>
                        <h2>오늘의 추천 도서</h2>
                    </div>

                    <button className="view-all">
                        전체보기 →
                    </button>

                </div>

                <div className="book-list">

                    <Book
                        name="처음 만난 자바"
                        numOfPage={300}
                        imgUrl="https://image.yes24.com/goods/119881864/XL"
                    />

                    <Book
                        name="총, 균, 쇠"
                        numOfPage={928}
                        imgUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP6VNUjDQwWkYwnahKL3NZUN6a2vMI3KmavI2XFbMRKA&s=10"
                    />

                    <Book
                        name="Oxford Discover"
                        numOfPage={530}
                        imgUrl="https://contents.kyobobook.co.kr/sih/fit-in/400x0/pdt/9780194053877.jpg?t=2979059"
                    />

                </div>

            </section>

            <div className="bottom-message">
                ✨ 오늘도 한 페이지, 내일의 나를 만듭니다.
            </div>

        </div>
    );
}

export default Library;