import React from "react";
import "./Staff.css";

const staff = [
  { name: "Иван Петров", role: "Директор", photo: "/assets/staff1.jpg" },
  { name: "Мария Иванова", role: "Завуч", photo: "/assets/staff2.jpg" },
  { name: "Сергей Кузнецов", role: "Преподаватель математики", photo: "/assets/staff3.jpg" },
  { name: "Ольга Смирнова", role: "Преподаватель информатики", photo: "/assets/staff4.jpg" }
];

const Staff = () => (
  <main className="staff">
    <h2>Сотрудники и преподаватели</h2>
    <div className="staff__list">
      {staff.map((person) => (
        <div className="staff__card" key={person.name}>
          <img src={person.photo} alt={person.name} className="staff__photo" />
          <div className="staff__info">
            <h3>{person.name}</h3>
            <p>{person.role}</p>
          </div>
        </div>
      ))}
    </div>
  </main>
);

export default Staff;
