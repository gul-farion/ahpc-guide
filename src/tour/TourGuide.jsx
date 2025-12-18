
import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import locationsData from "./locations.json";
import "./TourGuide.css";

const allLocations = locationsData.locations;

const TourGuide = () => {

  const [branch, setBranch] = useState('right');
  const [infoOpen, setInfoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  const filteredLocations = branch === 'right'
    ? allLocations.filter(loc => loc.type === 'right')
    : allLocations.filter(loc => loc.type === 'left');

  const currentLocation = filteredLocations[activeIndex] || filteredLocations[0];

  return (
    <main className="tour-guide">
      <Swiper
        style={{
          height: '100vh',
          width: '100vw',
          margin: 0,
          padding: 0,
        }}
        onSlideChange={swiper => setActiveIndex(swiper.activeIndex)}
        initialSlide={0}
        spaceBetween={0}
        slidesPerView={1}
        centeredSlides={false}
        allowTouchMove={true}
        onSwiper={swiper => { swiperRef.current = swiper; }}
      >
        {filteredLocations.map((location) => (
          <SwiperSlide key={location.id}>
            <div className="tour-guide__slide" style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100vh',
              width: '100vw',
              background: '#fff',
              position: 'relative',
            }}>
              <img
                src={location.image}
                alt={location.name}
                className="tour-guide__image"
                style={{
                  width: '100vw',
                  maxWidth: 500,
                  height: '100vh',
                  maxHeight: '100vh',
                  objectFit: 'contain',
                  borderRadius: 18,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                  background: '#f7f8fa',
                  margin: '0 auto',
                  userSelect: 'none',
                  pointerEvents: 'auto',
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div
        className="tour-guide__bottom-controls"
        style={{
          position: "absolute",
          left: 0,
          bottom: 60,
          width: "100vw",
          background: "rgba(255,255,255,0.95)",
          boxShadow: "0 -2px 12px rgba(0,0,0,0.08)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "8px 0",
          zIndex: 30,
          gap: 16,
          pointerEvents: "auto"
        }}
      >
        <button
          className="tour-guide__menu-btn tour-guide__overlay-btn"
          onClick={() => setMenuOpen(true)}
          title="Меню"
          style={{
            background: 'linear-gradient(135deg, #2E2C84 60%, #1B196B 100%)',
            color: "#fff",
            borderRadius: 24,
            fontSize: 24,
            fontWeight: 700,
            boxShadow: "0 2px 8px #0006",
            pointerEvents: "auto",
            cursor: "pointer",
            marginRight: 12,
            marginLeft: 12,
          }}
        >
          <span className="tour-guide__menu-icon">☰</span>
        </button>
        <button
          className="tour-guide__info-btn tour-guide__overlay-btn"
          onClick={() => setInfoOpen(true)}
          title="Информация"
          style={{
            background: 'linear-gradient(135deg, #2E2C84 60%, #1B196B 100%)',
            color: "#fff",
            borderRadius: 24,
            fontSize: 24,
            fontWeight: 700,
            boxShadow: "0 2px 8px #0006",
            pointerEvents: "auto",
            cursor: "pointer",
            marginRight: 12
          }}
        >
          <span className="tour-guide__info-icon">i</span>
        </button>
        <button
          onClick={() => { setBranch(branch === 'right' ? 'left' : 'right'); setActiveIndex(0); }}
          style={{
            fontFamily: 'inherit',
            background: 'linear-gradient(135deg, #2E2C84 60%, #1B196B 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: 24,
            fontSize: 18,
            fontWeight: 700,
            boxShadow: '0 2px 8px #4f8cff22',
            cursor: 'pointer',
            margin: '0 8px',
            transition: 'background 0.2s, transform 0.2s',
          }}
        >
          {branch === 'right' ? 'Смотреть левое крыло' : 'Смотреть правое крыло'}
        </button>
      </div>

      {infoOpen && (
        <div className="tour-guide__modal tour-guide__modal--info" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.45)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div className="tour-guide__modal-content" style={{
            background: '#fff',
            borderRadius: 18,
            padding: 24,
            maxWidth: 340,
            width: '90vw',
            boxShadow: '0 2px 16px #0002',
            position: 'relative',
            color: '#333',
          }}>
            <button
              className="tour-guide__modal-close"
              onClick={() => setInfoOpen(false)}
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: 'none',
                border: 'none',
                fontSize: 28,
                color: '#888',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
            <h2 style={{marginTop: 0}}>{currentLocation.name}</h2>
            <p style={{fontSize: '1.2rem'}}>{currentLocation.description}</p>
          </div>
        </div>
      )}

      {/* Menu Modal */}
      {menuOpen && (
        <div className="tour-guide__modal tour-guide__modal--menu" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.45)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div className="tour-guide__modal-content" style={{
            background: '#fff',
            borderRadius: 18,
            padding: 24,
            maxWidth: 340,
            width: '90vw',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 2px 16px #0002',
            position: 'relative',
            color: '#333',
          }}>
            <button
              className="tour-guide__modal-close"
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: 'none',
                border: 'none',
                fontSize: 28,
                color: '#888',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
            <h3 style={{marginTop: 0, marginBottom: 16}}>Меню навигации</h3>
            <p style={{fontSize: 14, color: '#666', marginBottom: 16}}>
              {branch === 'right' ? 'Правое крыло' : 'Левое крыло'}
            </p>
            <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
              {filteredLocations.map((location, index) => (
                <button
                  key={location.id}
                  onClick={() => {
                    if (swiperRef.current) {
                      swiperRef.current.slideTo(index);
                    }
                    setActiveIndex(index);
                    setMenuOpen(false);
                  }}
                  style={{
                    background: index === activeIndex ? 'linear-gradient(135deg, #2E2C84 60%, #1B196B 100%)' : '#f7f8fa',
                    color: index === activeIndex ? '#fff' : '#333',
                    border: 'none',
                    borderRadius: 12,
                    padding: '12px 16px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: 16,
                    fontWeight: index === activeIndex ? 700 : 500,
                    transition: 'background 0.2s, transform 0.2s',
                    boxShadow: index === activeIndex ? '0 2px 8px rgba(46, 44, 132, 0.2)' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (index !== activeIndex) {
                      e.currentTarget.style.background = '#eaf4ff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (index !== activeIndex) {
                      e.currentTarget.style.background = '#f7f8fa';
                    }
                  }}
                >
                  {location.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default TourGuide;