import { useParams, Link } from "react-router-dom";
import { galleryData } from "../data/data";

function ImageDetails() {

  const { id } = useParams();


  const image = galleryData.find((item) => item.id === id);


  if (!image) {
    return (
      <div className="not-found">
        <h2>Image Not Found</h2>

        <Link to="/gallery" className="back-btn">
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="image-details">

      <h1>{image.title}</h1>

      <img
        src={image.imageUrl}
        alt={image.title}
        className="details-image"
      />

      <div className="details-content">

        <h3>Category</h3>
        <p>{image.category}</p>

        <h3>Description</h3>
        <p>{image.description}</p>

        <Link
          to="/gallery"
          className="back-btn"
        >
          Back to Gallery
        </Link>

      </div>

    </div>
  );
}

export default ImageDetails;