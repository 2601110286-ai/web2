import React from "react";
import Book from "./Book";
import "./BookList.css";

const books = [
    {
        title: "처음 만난 리액트",
        author: "김소플",
        coverImage: "https://image.yes24.com/goods/172506733/XL"
    },
    {
        title: "데이터베이스 개론",
        author: "김연희",
        coverImage: "https://image.yes24.com/goods/67882661/XL"
    },
    {
        title: "혼자 공부하는 자바",
        author: "신용권",
        coverImage: "https://image.yes24.com/goods/120213153/XL"
    },
    {
        title: "혼자 공부하는 파이썬",
        author: "윤인성",
        coverImage: "https://image.yes24.com/goods/109625396/XL"
    },
    {
        title: "Do it! HTML+CSS+자바스크립트 웹 표준의 정석",
        author: "고경희",
        coverImage: "https://image.yes24.com/goods/108748841/XL"
    },
    {
        title: "이것이 리눅스다",
        author: "우재남",
        coverImage: "https://image.yes24.com/goods/122460550/XL"
    }
];

function BookList() {
    return (
        <div className={"bookListWrapper"}>
            {books.map((book, index) => {
                return (
                    <Book
                        key={index}
                        title={book.title}
                        author={book.author}
                        coverImage={book.coverImage}
                    />
                );
            })}
        </div>
    );
}

export default BookList;