import { useEffect, useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

const ImageSlider = ({ apiUrl, limit = 5 }) => {
  const [images, setImages] = useState([]);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  async function fetchImages() {
    try {
      setLoading(true);
      const response = await fetch(`${apiUrl}${limit}`);
      const data = await response.json();
      setImages(data.results);
      setLoading(false);
    } catch {
      setLoading(false);
      setErrorMsg("Failed to load images");
    }
  }

  useEffect(() => {
    if (apiUrl) fetchImages();
  }, [apiUrl, limit]);

  const handlePrevious = () => {
    setCurrentSlide(currentSlide === 0 ? images.length - 1 : currentSlide - 1);
  };

  const handleNext = () => {
    setCurrentSlide(currentSlide === images.length - 1 ? 0 : currentSlide + 1);
  };

  if (loading) return <div className="text-center text-white">Loading...</div>;
  if (errorMsg) return <div className="text-center text-red-500">{errorMsg}</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-zinc-900 to-zinc-800">
      
      {/* SLIDER BOX */}
      <div className="relative w-[500px] md:w-[600px] overflow-hidden rounded-3xl shadow-2xl bg-black">

        {/* LEFT ARROW */}
        <BsArrowLeftCircleFill
          onClick={handlePrevious}
          className="
            absolute left-4 top-1/2 -translate-y-1/2
            text-white text-5xl
            bg-black/30 p-2 rounded-full
            cursor-pointer
            hover:scale-110 hover:bg-black/60
            transition-all duration-300 z-10
          "
        />

        {/* IMAGE CONTAINER */}
        <div className="relative">
          {images.map((img, index) => (
            <img
              key={index}
              src={img.url}
              alt="anime"
              className={`w-full h-[360px] md:h-[440px] object-cover rounded-2xl border-2 border-white/20 transition-opacity duration-700
                ${currentSlide === index ? "opacity-100" : "opacity-0 absolute top-0"}
              `}
            />
          ))}
        </div>

        {/* RIGHT ARROW */}
        <BsArrowRightCircleFill
          onClick={handleNext}
          className="
            absolute right-4 top-1/2 -translate-y-1/2
            text-white text-5xl
            bg-black/30 p-2 rounded-full
            cursor-pointer
            hover:scale-110 hover:bg-black/60
            transition-all duration-300 z-10
          "
        />

        {/* DOTS */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`
                w-2.5 h-2.5 rounded-full transition-all duration-300
                ${currentSlide === index 
                  ? "bg-white scale-125 shadow-lg" 
                  : "bg-white/50 hover:bg-white/80"
                }
              `}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;

