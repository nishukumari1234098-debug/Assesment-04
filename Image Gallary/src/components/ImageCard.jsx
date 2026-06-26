import { Link } from "react-router-dom";

function ImageCard({ image }) {
  return (
    <div className="image-card">

      <img
        src={image.imageUrl}
        alt={image.title}
        className="gallery-image"
      />

      <div className="image-info">

        <h3>{image.title}</h3>

        <p>
          <strong>Category:</strong> {image.category}
        </p>

        <Link
          to={`/image/${image.id}`}
          className="details-btn"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default ImageCard;