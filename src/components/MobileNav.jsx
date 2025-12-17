import { NavLink } from "react-router-dom";
import "./MobileNav.css";

const MobileNav = () => (
  <nav className="mobile-nav">
    <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>Главная</NavLink>
    <NavLink to="/staff" className={({isActive}) => isActive ? "active" : ""}>Сотрудники</NavLink>
    <NavLink to="/programs" className={({isActive}) => isActive ? "active" : ""}>Специальности</NavLink>
    <NavLink to="/gallery" className={({isActive}) => isActive ? "active" : ""}>Галерея</NavLink>
    <NavLink to="/tour" className={({isActive}) => isActive ? "active" : ""}>Тур-гид</NavLink>
  </nav>
);

export default MobileNav;
