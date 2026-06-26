import { useSearchParams } from "react-router-dom";
import { galleryData } from "../data/data";
import ImageCard from "../components/ImageCard";

function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";


  const handleSearch = (e) => {
    const value = e.target.value;

    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };


  const filteredImages = galleryData.filter((image) => {
    return (
      image.title.toLowerCase().includes(search.toLowerCase()) ||
      image.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="gallery-page">

      <h1>Public Image Gallery</h1>

      <input
        type="text"
        placeholder="Search by title or category..."
        value={search}
        onChange={handleSearch}
        className="search-input"
      />

      <div className="gallery-grid">

        {filteredImages.length > 0 ? (
          filteredImages.map((image) => (
            <ImageCard
              key={image.id}
              image={image}
            />
          ))
        ) : (
          <h2>No Images Found</h2>
        )}

      </div>

    </div>
  );
}

export default Gallery;