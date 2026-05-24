import ronaldo2 from "../images/ronaldo2.jpg";
import ronaldo3 from "../images/ronaldo3.jpg";
import ronaldo4 from "../images/ronaldo4.jpg";

function Gallery() {
  return (
    <div>
      <h1>Ronaldo Gallery</h1>

      <div className="gallery">
        <img src={ronaldo2} alt="Ronaldo" />
        <img src={ronaldo3} alt="Ronaldo" />
        <img src={ronaldo4} alt="Ronaldo" />
      </div>
    </div>
  );
}

export default Gallery;