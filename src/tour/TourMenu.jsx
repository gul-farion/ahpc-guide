import React, { useState } from "react";
import "./TourMenu.css";

const TourMenu = ({ scenes, onSearch, onClose }) => {
  const [query, setQuery] = useState("");
  const filtered = scenes.filter(
    (scene) =>
      scene.name.toLowerCase().includes(query.toLowerCase()) ||
      scene.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="tour-menu">
      <div className="tour-menu__overlay" onClick={onClose}></div>
      <div className="tour-menu__content">
        <button className="tour-menu__close" onClick={onClose}>×</button>
        <h3>Поиск по кабинетам</h3>
        <input
          type="text"
          placeholder="Введите название..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="tour-menu__input"
        />
        <div className="tour-menu__results">
          {filtered.length === 0 ? (
            <p className="tour-menu__empty">Ничего не найдено</p>
          ) : (
            filtered.map((scene) => (
              <button
                key={scene.id}
                className="tour-menu__result"
                onClick={() => onSearch(scene.id)}
              >
                {scene.name}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TourMenu;
