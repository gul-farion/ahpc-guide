import "./Gallery.css";
import Collapsible from "../components/Collapsible";
import galleryData from "../assets/gallery/gallery.json";

const GalleryCard = ({ image, name, description }) => (
  <div className="gallery__card">
    <img src={image} alt={name} className="gallery__card-img" />
    <div className="gallery__card-info">
      <p style={{fontWeight: 700, fontSize: '1.7rem', paddingBottom: '0.5rem'}}>{name}</p>
      <p style={{paddingBottom: '1rem'}}>{description}</p>
    </div>
  </div>
);

const Gallery = () => {
  const cabinets = galleryData.filter((item) => item.type === "cabinet");
  const items = galleryData.filter((item) => item.type === "item");
  return (
    <main className="gallery">
      <h2>Фотогалерея колледжа</h2>
      <Collapsible title="Помещения" defaultOpen>
        {cabinets.map((cab, idx) => (
          <GalleryCard key={idx} {...cab} />
        ))}
      </Collapsible>
      <Collapsible title="Элементы колледжа" defaultOpen>
        {items.map((item, idx) => (
          <GalleryCard key={idx} {...item} />
        ))}
      </Collapsible>
    </main>
  );
};

export default Gallery;
