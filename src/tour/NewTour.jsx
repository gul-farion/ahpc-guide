// import React, { useState, useRef } from "react";
// import locationsData from "./locations.json";
// import "./TourGuide.css";
// import TourMenu from "./TourMenu";

// const locations = locationsData.locations;

// const TourGuide = () => {
//   const [branch, setBranch] = useState("start"); // "start" | "right" | "left"
//   const [currentIndex, setCurrentIndex] = useState(1); // Start at middle (start location)
//   const [touchStart, setTouchStart] = useState(0);
//   const [touchEnd, setTouchEnd] = useState(0);
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragOffset, setDragOffset] = useState(0);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [infoOpen, setInfoOpen] = useState(false);

//   const start = locations.find((loc) => loc.id === 0);
//   const rightBranch = locations.filter((loc) => loc.id > 0 && loc.type === "right");
//   const leftBranch = locations.filter((loc) => loc.id < 0 && loc.type === "left");
//   const firstRight = rightBranch[0];
//   const firstLeft = leftBranch[0];

//   let slides = [];
//   if (branch === "start") {
//     // Always: [firstLeft, start, firstRight] (if they exist)
//     slides = [firstLeft, start, firstRight].filter(Boolean);
//   } else if (branch === "right") {
//     // Only right branch: [start, right1, right2, ...]
//     slides = [start, ...rightBranch];
//   } else if (branch === "left") {
//     // Only left branch: [start, left1, left2, ...]
//     slides = [start, ...leftBranch];
//   }

//   const currentSlide = slides[currentIndex];

//   const handleTouchStart = (e) => {
//     setTouchStart(e.touches[0].clientX);
//     setTouchEnd(e.touches[0].clientX);
//     setIsDragging(true);
//   };

//   const handleTouchMove = (e) => {
//     if (!isDragging) return;
//     setTouchEnd(e.touches[0].clientX);
//     const offset = e.touches[0].clientX - touchStart;
//     setDragOffset(offset);
//   };

//   const handleTouchEnd = () => {
//     if (!isDragging) return;
//     setIsDragging(false);
//     setDragOffset(0);

//     const swipeThreshold = 50;
//     const swipeDistance = touchStart - touchEnd;

//     if (Math.abs(swipeDistance) < swipeThreshold) {
//       return; // Not enough swipe
//     }

//     if (swipeDistance > 0) {
//       // Swiped left - go to next slide
//       handleNext();
//     } else {
//       // Swiped right - go to previous slide
//       handlePrev();
//     }
//   };

//   const handleNext = () => {
//     if (branch === "start") {
//       if (currentIndex === 2) {
//         // Go to right branch, first right
//         setBranch("right");
//         setCurrentIndex(1);
//         return;
//       }
//       if (currentIndex < 2) {
//         setCurrentIndex(currentIndex + 1);
//       }
//     } else if (branch === "right") {
//       if (currentIndex < slides.length - 1) {
//         setCurrentIndex(currentIndex + 1);
//       }
//     } else if (branch === "left") {
//       if (currentIndex < slides.length - 1) {
//         setCurrentIndex(currentIndex + 1);
//       }
//     }
//   };

//   const handlePrev = () => {
//     if (branch === "start") {
//       if (currentIndex === 0) {
//         // Go to left branch, first left
//         setBranch("left");
//         setCurrentIndex(1);
//         return;
//       }
//       if (currentIndex > 0) {
//         setCurrentIndex(currentIndex - 1);
//       }
//     } else if (branch === "right") {
//       if (currentIndex === 1) {
//         // Go back to start
//         setBranch("start");
//         setCurrentIndex(2);
//         return;
//       }
//       if (currentIndex > 1) {
//         setCurrentIndex(currentIndex - 1);
//       }
//     } else if (branch === "left") {
//       if (currentIndex === 1) {
//         // Go back to start
//         setBranch("start");
//         setCurrentIndex(0);
//         return;
//       }
//       if (currentIndex > 1) {
//         setCurrentIndex(currentIndex - 1);
//       }
//     }
//   };

//   const handleSearch = (cabinetId) => {
//     if (cabinetId === 0) {
//       setBranch("start");
//       setCurrentIndex(1);
//       setMenuOpen(false);
//       return;
//     }
//     const loc = locations.find((l) => l.id === cabinetId);
//     if (!loc) return;
//     if (loc.id > 0) {
//       setBranch("right");
//       setCurrentIndex(rightBranch.findIndex((l) => l.id === loc.id) + 1);
//     } else if (loc.id < 0) {
//       setBranch("left");
//       setCurrentIndex(leftBranch.findIndex((l) => l.id === loc.id) + 1);
//     }
//     setMenuOpen(false);
//   };

//   return (
//     <main style={{ height: "100vh" }} className="tour-guide">
//       <div 
//         className="tour-guide__carousel-wrap" 
//         style={{ 
//           height: "100vh", 
//           overflow: "hidden", 
//           position: "relative",
//           touchAction: "pan-y pinch-zoom"
//         }}
//         onTouchStart={handleTouchStart}
//         onTouchMove={handleTouchMove}
//         onTouchEnd={handleTouchEnd}
//       >
//         {/* Navigation Buttons */}
//         <button
//           className="tour-guide__nav-btn tour-guide__nav-btn--left"
//           style={{
//             position: "absolute",
//             top: "50%",
//             left: 8,
//             zIndex: 10,
//             transform: "translateY(-50%)",
//             background: "rgba(0,0,0,0.7)",
//             color: "#fff",
//             border: "none",
//             borderRadius: 24,
//             width: 48,
//             height: 48,
//             fontSize: 32,
//             fontWeight: 700,
//             boxShadow: "0 2px 8px #0006",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center"
//           }}
//           onClick={handlePrev}
//           aria-label="Назад"
//         >
//           &#8592;
//         </button>
//         <button
//           className="tour-guide__nav-btn tour-guide__nav-btn--right"
//           style={{
//             position: "absolute",
//             top: "50%",
//             right: 8,
//             zIndex: 10,
//             transform: "translateY(-50%)",
//             background: "rgba(0,0,0,0.7)",
//             color: "#fff",
//             border: "none",
//             borderRadius: 24,
//             width: 48,
//             height: 48,
//             fontSize: 32,
//             fontWeight: 700,
//             boxShadow: "0 2px 8px #0006",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center"
//           }}
//           onClick={handleNext}
//           aria-label="Вперёд"
//         >
//           &#8594;
//         </button>
//         <div 
//           className="tour-guide__slides-container"
//           style={{
//             display: "flex",
//             height: "100%",
//             transition: isDragging ? "none" : "transform 0.3s ease-out",
//             transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
//             willChange: "transform"
//           }}
//         >
//           {slides.map((loc, idx) => (
//             <div 
//               className="tour-guide__slide" 
//               key={`${branch}-${loc.id}`}
//               style={{ 
//                 position: "relative",
//                 minWidth: "100%",
//                 height: "100%",
//                 flexShrink: 0
//               }}
//             >
//               <img
//                 src={loc.image}
//                 alt={loc.name}
//                 className="tour-guide__image-full"
//                 style={{
//                   width: "100%",
//                   height: "100%",
//                   objectFit: "cover",
//                   userSelect: "none",
//                   pointerEvents: "none"
//                 }}
//               />
//               <div
//                 className="tour-guide__overlay-buttons tour-guide__overlay-buttons--visible"
//                 style={{
//                   position: "absolute",
//                   top: 16,
//                   left: 0,
//                   width: "100%",
//                   display: "flex",
//                   justifyContent: "space-between",
//                   zIndex: 2,
//                   padding: "0 16px",
//                   pointerEvents: "none"
//                 }}
//               >
//                 <button
//                   className="tour-guide__menu-btn tour-guide__overlay-btn"
//                   onClick={() => setMenuOpen(true)}
//                   title="Меню"
//                   style={{
//                     background: "rgba(0,0,0,0.7)",
//                     color: "#fff",
//                     border: "none",
//                     borderRadius: 24,
//                     width: 48,
//                     height: 48,
//                     fontSize: 28,
//                     fontWeight: 700,
//                     boxShadow: "0 2px 8px #0006",
//                     pointerEvents: "auto",
//                     cursor: "pointer"
//                   }}
//                 >
//                   <span className="tour-guide__menu-icon">☰</span>
//                 </button>
//                 <button
//                   className="tour-guide__info-btn tour-guide__overlay-btn"
//                   onClick={() => setInfoOpen(true)}
//                   title="Информация"
//                   style={{
//                     background: "rgba(0,0,0,0.7)",
//                     color: "#fff",
//                     border: "none",
//                     borderRadius: 24,
//                     width: 48,
//                     height: 48,
//                     fontSize: 28,
//                     fontWeight: 700,
//                     boxShadow: "0 2px 8px #0006",
//                     pointerEvents: "auto",
//                     cursor: "pointer"
//                   }}
//                 >
//                   <span className="tour-guide__info-icon">i</span>
//                 </button>
//               </div>
//               <div
//                 className="tour-guide__slide-title"
//                 style={{
//                   position: "absolute",
//                   bottom: 16,
//                   left: 0,
//                   width: "100%",
//                   textAlign: "center",
//                   color: "#fff",
//                   fontWeight: 700,
//                   fontSize: "1.3rem",
//                   textShadow: "0 2px 8px #000",
//                 }}
//               >
//                 {loc.name}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Info Modal */}
//       {infoOpen && (
//         <div className="tour-guide__modal tour-guide__modal--info">
//           <div className="tour-guide__modal-content">
//             <button
//               className="tour-guide__modal-close"
//               onClick={() => setInfoOpen(false)}
//             >
//               ×
//             </button>
//             <h3>{slides[branchIndex].name}</h3>
//             <p>{slides[branchIndex].description}</p>
//           </div>
//         </div>
//       )}

//       {/* Menu Modal */}
//       {menuOpen && (
//         <TourMenu
//           scenes={locations}
//           onSearch={handleSearch}
//           onClose={() => setMenuOpen(false)}
//         />
//       )}
//     </main>
//   );
// };

// export default TourGuide;