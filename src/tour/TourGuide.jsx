import React, { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import locationsData from "./locations.json";
import "./TourGuide.css";

const allLocations = locationsData.locations;

const TourGuide = () => {
  // 'right' or 'left'
  const [branch, setBranch] = useState('right');
  const [infoOpen, setInfoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Filter locations by branch
  const filteredLocations = branch === 'right'
    ? allLocations.filter(loc => loc.type === 'right')
    : allLocations.filter(loc => loc.type === 'left');

  // Show info for current slide
  const currentLocation = filteredLocations[activeIndex] || filteredLocations[0];

  return (
    <main className="tour-guide" style={{ minHeight: '100vh', background: '#f7f8fa', position: 'relative' }}>
      {/* Overlay Buttons */}
      <div
        className="tour-guide__overlay-buttons tour-guide__overlay-buttons--visible"
        style={{
          position: "absolute",
          top: 16,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          zIndex: 10,
          padding: "0 16px",
          pointerEvents: "none"
        }}
      >
        <button
          className="tour-guide__menu-btn tour-guide__overlay-btn"
          onClick={() => setMenuOpen(true)}
          title="Меню"
          style={{
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            border: "none",
            borderRadius: 24,
            width: 48,
            height: 48,
            fontSize: 28,
            fontWeight: 700,
            boxShadow: "0 2px 8px #0006",
            pointerEvents: "auto",
            cursor: "pointer"
          }}
        >
          <span className="tour-guide__menu-icon">☰</span>
        </button>
        <button
          className="tour-guide__info-btn tour-guide__overlay-btn"
          onClick={() => setInfoOpen(true)}
          title="Информация"
          style={{
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            border: "none",
            borderRadius: 24,
            width: 48,
            height: 48,
            fontSize: 28,
            fontWeight: 700,
            boxShadow: "0 2px 8px #0006",
            pointerEvents: "auto",
            cursor: "pointer"
          }}
        >
          <span className="tour-guide__info-icon">i</span>
        </button>
      </div>

      {/* Swiper for branch */}
      <Swiper
        style={{
          height: 'calc(100vh - 70px)',
          width: '100vw',
          marginTop: 0,
          marginBottom: 0,
          paddingBottom: 0,
        }}
        onSlideChange={swiper => setActiveIndex(swiper.activeIndex)}
        initialSlide={0}
        spaceBetween={0}
        slidesPerView={1}
        centeredSlides={false}
        allowTouchMove={true}
      >
        {filteredLocations.map((location, index) => (
          <SwiperSlide key={location.id}>
            <div className="tour-guide__slide" style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: 'calc(100vh - 110px)',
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
                  height: '80vh',
                  maxHeight: 'calc(100vh - 120px)',
                  objectFit: 'contain',
                  borderRadius: 18,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                  background: '#f7f8fa',
                  margin: '0 auto',
                  userSelect: 'none',
                  pointerEvents: 'auto',
                }}
              />
              <div
                className="tour-guide__slide-title"
                style={{
                  marginTop: 12,
                  width: '100%',
                  textAlign: 'center',
                  color: '#222',
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  textShadow: '0 2px 8px #fff',
                }}
              >
                {location.name}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Branch Switch Button */}
      <div style={{
        position: 'fixed',
        left: 0,
        bottom: 0,
        width: '100vw',
        background: '#fff',
        boxShadow: '0 -2px 12px rgba(0,0,0,0.08)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '12px 0',
        zIndex: 20
      }}>
        <button
          onClick={() => { setBranch(branch === 'right' ? 'left' : 'right'); setActiveIndex(0); }}
          style={{
            background: '#4f8cff',
            color: '#fff',
            border: 'none',
            borderRadius: 24,
            width: 180,
            height: 48,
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

      {/* Info Modal */}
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
            <h3 style={{marginTop: 0}}>{currentLocation.name}</h3>
            <p>{currentLocation.description}</p>
          </div>
        </div>
      )}

      {/* Menu Modal (stub) */}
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
            boxShadow: '0 2px 16px #0002',
            position: 'relative',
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
            <h3 style={{marginTop: 0}}>Меню навигации</h3>
            <p>Здесь будет быстрый переход по локациям.</p>
          </div>
        </div>
      )}
    </main>
  );
};

export default TourGuide;