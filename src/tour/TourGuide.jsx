import React, { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import locationsData from "./locations.json";
import "./TourGuide.css";

const allLocations = locationsData.locations;

const TourGuide = () => {
  const navigate = useNavigate();
  const [branch, setBranch] = useState("right");
  const [infoOpen, setInfoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showHint, setShowHint] = useState(true);
  const [isPortrait, setIsPortrait] = useState(true);
  const swiperRef = useRef(null);

  const filteredLocations =
    branch === "right"
      ? allLocations.filter((loc) => loc.type === "right")
      : allLocations.filter((loc) => loc.type === "left");

  const currentLocation = filteredLocations[activeIndex] || filteredLocations[0];

  // Auto-hide swipe hint
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleSwitchBranch = () => {
    setBranch(branch === "right" ? "left" : "right");
    setActiveIndex(0);
    if (swiperRef.current) swiperRef.current.slideTo(0, 0);
  };

  const handleJumpTo = (index) => {
    if (swiperRef.current) swiperRef.current.slideTo(index);
    setActiveIndex(index);
    setMenuOpen(false);
  };

  // Orientation detection
  useEffect(() => {
    const mql = window.matchMedia("(orientation: portrait)");
    setIsPortrait(mql.matches);
    const handler = (e) => setIsPortrait(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Portrait overlay
  if (isPortrait) {
    return (
      <div className="tg__rotate-block">
        <div className="tg__rotate-icon">
          <svg viewBox="0 0 64 64" width="80" height="80" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <rect x="16" y="8" width="32" height="48" rx="6" transform="rotate(90 32 32)" />
            <path d="M30 44h4" strokeWidth="4" />
            <path d="M24 20l-6 6 6 6" />
            <path d="M40 20l6 6-6 6" />
          </svg>
        </div>
        <h3 className="tg__rotate-title">Поверните устройство</h3>
        <p className="tg__rotate-desc">Для просмотра тура переверните телефон в горизонтальное положение</p>
      </div>
    );
  }

  return (
    <main className="tg">
      {/* Fullscreen image carousel */}
      <Swiper
        modules={[Pagination]}
        className="tg__swiper"
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.activeIndex);
          setShowHint(false);
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={0}
        slidesPerView={1}
        speed={500}
        pagination={{ clickable: true, dynamicBullets: true }}
      >
        {filteredLocations.map((location) => (
          <SwiperSlide key={location.id} className="tg__slide">
            <img
              src={location.image}
              alt={location.name}
              className="tg__image"
              draggable={false}
            />
            <div className="tg__gradient-top" />
            <div className="tg__gradient-bottom" />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Top bar — minimal floating controls */}
      <div className="tg__topbar">
        <button
          className="tg__icon-btn"
          onClick={() => navigate("/")}
          aria-label="Закрыть тур"
        >
          ✕
        </button>
        <div className="tg__counter">
          <span className="tg__counter-current">{activeIndex + 1}</span>
          <span className="tg__counter-divider">/</span>
          <span className="tg__counter-total">{filteredLocations.length}</span>
        </div>
        <button
          className="tg__icon-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="Меню локаций"
        >
          ☰
        </button>
      </div>

      <button
        className="tg__branch-switch"
        onClick={handleSwitchBranch}
        aria-label="Переключить крыло"
      >
        <span className={branch === "left" ? "active" : ""}>Левое</span>
        <span className={branch === "right" ? "active" : ""}>Правое</span>
      </button>

      {/* Location title — bottom overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentLocation?.id}
          className="tg__title-overlay"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="tg__title">{currentLocation?.name}</h2>
          <button
            className="tg__info-link"
            onClick={() => setInfoOpen(true)}
          >
            Подробнее
          </button>
        </motion.div>
      </AnimatePresence>

      {/* Branch switcher pill */}
      

      {/* Swipe hint */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            className="tg__swipe-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              animate={{ x: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              ← Свайпните →
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info modal */}
      <AnimatePresence>
        {infoOpen && (
          <motion.div
            className="tg__modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInfoOpen(false)}
          >
            <motion.div
              className="tg__modal"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="tg__modal-handle" />
              <h2 className="tg__modal-title">{currentLocation?.name}</h2>
              <p className="tg__modal-desc">{currentLocation?.description}</p>
              <button
                className="tg__modal-close"
                onClick={() => setInfoOpen(false)}
              >
                Закрыть
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Menu modal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="tg__modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              className="tg__modal tg__modal--menu"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="tg__modal-handle" />
              <h3 className="tg__modal-title">Все локации</h3>
              <p className="tg__modal-subtitle">
                {branch === "right" ? "Правое крыло" : "Левое крыло"}
              </p>
              <div className="tg__menu-list">
                {filteredLocations.map((location, index) => (
                  <button
                    key={location.id}
                    onClick={() => handleJumpTo(index)}
                    className={`tg__menu-item ${
                      index === activeIndex ? "active" : ""
                    }`}
                  >
                    <img src={location.image} alt="" className="tg__menu-thumb" />
                    <div className="tg__menu-text">
                      <span className="tg__menu-num">{index + 1}</span>
                      <span className="tg__menu-name">{location.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default TourGuide;