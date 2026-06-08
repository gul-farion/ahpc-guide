import { motion } from "framer-motion";
import "./Gallery.css";
import Collapsible from "../components/Collapsible";
import galleryData from "../assets/gallery/gallery.json";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.34, 1.56, 0.64, 1] },
  }),
};

const GalleryCard = ({ image, name, description, idx }) => (
  <motion.div
    className="gallery__card"
    custom={idx}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-40px" }}
    variants={fadeUp}
  >
    <div className="gallery__img-wrap">
      <img src={image} alt={name} className="gallery__img" />
    </div>
    <div className="gallery__info">
      <h3>{name}</h3>
      {description && <p>{description}</p>}
    </div>
  </motion.div>
);

const Gallery = () => {
  const cabinets = galleryData.filter((item) => item.type === "cabinet");
  const items = galleryData.filter((item) => item.type === "item");
  return (
    <main className="gallery">
      <div className="gallery__header">
        <span className="gallery__tag">Галерея</span>
        <h2>Фотогалерея колледжа</h2>
      </div>
      <div className="gallery__content">
        <Collapsible title="Помещения" defaultOpen>
          <div className="gallery__grid">
            {cabinets.map((cab, idx) => (
              <GalleryCard key={idx} {...cab} idx={idx} />
            ))}
          </div>
        </Collapsible>
        <Collapsible title="Элементы колледжа" defaultOpen>
          <div className="gallery__grid">
            {items.map((item, idx) => (
              <GalleryCard key={idx} {...item} idx={idx + cabinets.length} />
            ))}
          </div>
        </Collapsible>
      </div>
    </main>
  );
};

export default Gallery;
