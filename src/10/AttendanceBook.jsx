import React from "react";
import "./AttendanceBook.css";

const student = [
    { name: "Winter" },
    { name: "Life" },
    { name: "Spring" },
    { name: "Bee" },
];

function AttendanceBook() {
    return (
        <div className="attendance-container">
            <h2>학생 출석부</h2>
            <ul className="student-list">
                {student.map((student) => (
                    <li key={student.name}>{student.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default AttendanceBook;