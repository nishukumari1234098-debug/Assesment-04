import ImageSlider from "../components/ImageSlider";
import { videoData } from "../data/data";

function Home() {
  return (
    <div className="home">

      <h1>Welcome to Image Gallery</h1>

      <p>
        Explore beautiful images from different categories
        like Nature, Urban and Vintage.
      </p>

      <section className="slider-section">
        <h2>Featured Images</h2>

        <ImageSlider />
      </section>

      <section className="video-section">
        <h2>{videoData.title}</h2>

        <video
          width="100%"
          controls
        >
          <source
            src={videoData.videoUrl}
            type="video/mp4"
          />

          Your browser does not support the video tag.
        </video>
      </section>

    </div>
  );
}

export default Home;