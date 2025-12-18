import { NavLink } from "react-router-dom";
import "./MobileNav.css";

const MobileNav = () => (
  <nav className="mobile-nav">
    <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
      <img className="mobile-nav__icons" src="/src/assets/icons/home.svg" alt="Главная" />
    </NavLink>
    <NavLink
      to="/staff"
      className={({ isActive }) => (isActive ? "active" : "")}
    >
      <img className="mobile-nav__icons" src="/src/assets/icons/staff.svg" alt="Сотрудники" />
    </NavLink>
    <NavLink
      to="/programs"
      className={({ isActive }) => (isActive ? "active" : "")}
    >
      <img className="mobile-nav__icons" src="/src/assets/icons/programs.svg" alt="Специальности" />
    </NavLink>
    <NavLink
      to="/gallery"
      className={({ isActive }) => (isActive ? "active" : "")}
    >
      <img className="mobile-nav__icons" src="/src/assets/icons/gallery.svg" alt="Галерея" />
    </NavLink>
    <NavLink
      to="/tour"
      className={({ isActive }) => (isActive ? "active" : "")}
    >
      <img className="mobile-nav__icons" src="/src/assets/icons/tour.svg" alt="Тур" />
    </NavLink>
  </nav>
);

export default MobileNav;
