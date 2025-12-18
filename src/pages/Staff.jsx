import React from "react";
import "./Staff.css";
import staff from "../assets/staff/Staff.json";

const StaffCard = ({ name, role, image }) => (
  <div className="staff__card-modern">
    <img src={image} alt={name} className="staff__photo-modern" />
    <div className="staff__info-modern">
      <h1 className="staff__name-modern">{name}</h1>
      <p className="staff__role-modern">{role}</p>
    </div>
  </div>
);

const Staff = () => (
  <main className="staff">
    <h2 style={{fontSize: '2rem'}}>Руководство колледжа</h2>
    <div className="staff__list-modern">
      {staff.map((person) => (
        <StaffCard key={person.name} {...person} />
      ))}
    </div>
  </main>
);

export default Staff;
