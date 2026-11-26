import React from "react";
import "./AttendanceBook.css";

const student = [
    {
        id: 1,
        name: "Winter",
        grade: 1,
        major: "AiSw",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
        id: 2, 
        name: "Spring",
        grade: 2,
        major: "AiSw",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
        id: 3,
        name: "Summer",
        grade: 3,
        major: "AiSw",
        avatar: "https://randomuser.me/api/portraits/men/3.jpg"
    },
    {
        id: 4,
        name: "Autumn",
        grade: 1,
        major: "AiSw",
        avatar: "https://randomuser.me/api/portraits/women/3.jpg"
    }
];

function AttendanceBook() {
    return (
        <div className="attendance-container">
            <h2>학생 출석부</h2>
            <p className="student-count">
                전체 학생: {student.length}명
            </p>

            <ul className="student-list">
                {student.map((student) => {
                    return (
                        <li key={student.id} className="student-card">
                            <img
                                src={student.avatar}
                                alt={student.name}
                                className="student-avatar"
                            />

                            <div className="student-info">
                                <h3>{student.name}</h3>
                                <p>학년: {student.grade}학년</p>
                                <p>전공: {student.major}</p>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default AttendanceBook;