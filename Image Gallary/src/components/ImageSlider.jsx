import { useRef, useState } from "react";
import { galleryData } from "../data/data";

function ImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);


  const slideRefs = useRef([]);

  const nextSlide = () => {
    const nextIndex =
      currentIndex === galleryData.length - 1
        ? 0
        : currentIndex + 1;

    setCurrentIndex(nextIndex);

    slideRefs.current[nextIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };


  const prevSlide = () => {
    const prevIndex =
      currentIndex === 0
        ? galleryData.length - 1
        : currentIndex - 1;

    setCurrentIndex(prevIndex);

    slideRefs.current[prevIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <div className="slider-container">

      <div className="slider">

        {galleryData.map((image, index) => (
          <div
            key={image.id}
            ref={(element) => {
              slideRefs.current[index] = element;
            }}
            className={
              index === currentIndex
                ? "slide active-slide"
                : "slide"
            }
          >
            <img
              src={image.imageUrl}
              alt={image.title}
            />

            <h3>{image.title}</h3>

            <p>{image.category}</p>
          </div>
        ))}

      </div>

      <div className="slider-controls">

       <button
        className="slider-btn"
        onClick={prevSlide}
      >
        ◀
      </button>

      <button
        className="slider-btn"
        onClick={nextSlide}
      >
        ▶
      </button>

      </div>

    </div>
  );
}

export default ImageSlider;