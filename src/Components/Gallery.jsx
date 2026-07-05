import { useState } from "react";
import PhotoCard from "./PhotoCard";
import Lightbox from "./Lightbox";

const images = [
  "/Image-1.heic",
  "/Image-2.heic",
  "/Image-3.heic",
  "/Image-4.heic",
  "/Image-5.heic",
  "/Image-6.heic",
];

export default function Gallery() {
  const [current, setCurrent] = useState(null);

  const next = () =>
    setCurrent((current + 1) % images.length);

  const prev = () =>
    setCurrent(
      (current - 1 + images.length) % images.length
    );

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((image, index) => (
          <PhotoCard
            key={index}
            image={image}
            index={index}
            onClick={setCurrent}
          />
        ))}
      </div>

      <Lightbox
        images={images}
        current={current}
        close={() => setCurrent(null)}
        next={next}
        prev={prev}
      />
    </>
  );
}