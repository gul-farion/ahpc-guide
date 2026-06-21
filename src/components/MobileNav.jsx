import { NavLink, useLocation } from "react-router-dom";
import "./MobileNav.css";
// Import SVGs as URLs (Vite will process them)
import homeIcon from "../assets/icons/home.svg";
import staffIcon from "../assets/icons/staff.svg";
import programsIcon from "../assets/icons/programs.svg";
import galleryIcon from "../assets/icons/gallery.svg";
import tourIcon from "../assets/icons/tour.svg";

const MobileNav = () => {
  const location = useLocation();
  
  // Hide nav on tour guide page
  if (location.pathname === "/tour") {
    return null;
  }

  return (
  <nav className="mobile-nav">
    <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
      <img className="mobile-nav__icons" src={homeIcon} alt="Главная" />
    </NavLink>
    <NavLink to="/staff" className={({ isActive }) => (isActive ? "active" : "")}> 
      <img className="mobile-nav__icons" src={staffIcon} alt="Сотрудники" />
    </NavLink>
    <NavLink to="/programs" className={({ isActive }) => (isActive ? "active" : "")}> 
      <img className="mobile-nav__icons" src={programsIcon} alt="Специальности" />
    </NavLink>
    <NavLink to="/gallery" className={({ isActive }) => (isActive ? "active" : "")}> 
      <img className="mobile-nav__icons" src={galleryIcon} alt="Галерея" />
    </NavLink>
    <NavLink to="/tour" className={({ isActive }) => (isActive ? "active" : "")}> 
      <img className="mobile-nav__icons" src={tourIcon} alt="Тур" />
    </NavLink>
  </nav>
  );
};

export default MobileNav;
