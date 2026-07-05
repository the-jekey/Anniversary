import { AnimatePresence } from "framer-motion";
import { useState } from "react";

import Welcome from "../Pages/Welcome";
import Story from "../Pages/Story";
import GalleryPage from "../Pages/GalleryPage";
import Letter from "../Pages/Letter";
import Reasons from "../Pages/Reasons";
import Ending from "../Pages/Ending";

import Navigation from "./components/Navigation";

const slides = [Welcome, Story, GalleryPage, Letter, Reasons, Ending];

function App() {
  const [page, setPage] = useState(0);
  const restart = () => setPage(0);

  const CurrentSlide = slides[page];

  const nextSlide = () => {
    if (page < slides.length - 1) {
      setPage(page + 1);
    }
  };

  const prevSlide = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#FFF8F6]">
      <AnimatePresence mode="wait">
        <CurrentSlide next={nextSlide} prev={prevSlide} restart={restart} />
      </AnimatePresence>

      <Navigation
        page={page}
        total={slides.length}
        next={nextSlide}
        prev={prevSlide}
      />
    </main>
  );
}

export default App;
