import { useNavigate } from "react-router-dom";
import { galleryData } from "../data/data";

function Favorites() {
  const navigate = useNavigate();

  const favoriteImages = galleryData.filter((image) =>
    ["1", "3", "5"].includes(image.id)
  );

  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  };

  return (
    <div className="favorites-page">

      <div className="favorites-header">
        <h1>My Favorite Images</h1>

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          Logout
        </button>
      </div>

      <div className="gallery-grid">

        {favoriteImages.map((image) => (
          <div
            key={image.id}
            className="favorite-card"
          >
            <img
              src={image.imageUrl}
              alt={image.title}
            />

            <h3>{image.title}</h3>

            <p>
              <strong>Category:</strong>{" "}
              {image.category}
            </p>

            <p>{image.description}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Favorites;