import React, { useState, useEffect } from "react";

const Home = () => {
  const images = [
    "/img/arijit8.jpg",
    "/img/arijit10.jpg",
    "/img/arijit2.jpg",
    "/img/arijit3.jpg",
    "/img/arijit11.jpg",
    "/img/arijit5.jpg",
    "/img/arijit6.jpg",
    "/img/arijit7.jpg",
    "/img/arijit4.jpg",
    "/img/arijit12.jpg",
    "/img/arijit6.jpg",
    "/img/arijit13.jpg"
  ];

  const songs = [
    { title: "Tum Hi Ho", src: "/public/songs/Tum_Hi_Ho_Arijit_Singh.mp3" },
    { title: "Channa Mereya", src: "/channa_mereya.mp3" },
    { title: "Kesariya", src: "/kesariya.mp3" },
    { title: "Agar Tum Saath Ho", src: "/agar_tum_saath_ho.mp3" },
    { title: "Phir Mohabbat", src: "/phir_mohabbat.mp3" },
    { title: "Hamdard", src: "/hamdard.mp3" },
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [currentSong, setCurrentSong] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-start p-10"
      style={{ backgroundImage: "url('/img/arijit11.jpg')" }}
    >
      <div className="w-full max-w-lg">
        <div className="text-white mb-6">
          <h1 className="text-4xl font-extrabold">Arijit Singh</h1>
          <p className="mt-2 text-lg text-black opacity-90">
            The Soulful Voice of Indian Music Today.
          </p>
        </div>
        <div className="w-72 h-96 overflow-hidden rounded-xl shadow-xl">
          <img
            src={images[currentImage]}
            className="w-full h-full object-cover transition-all duration-700"
            alt="Arijit"
          />
        </div>
        <p className="mt-2 text-lg opacity-90">
            <br></br>
            Listen to soulful music and explore latest events.
          </p>
        <div className="bg-black/60 p-6 rounded-xl mt-8 backdrop-blur-md w-full">
          <h2 className="text-2xl font-bold text-white mb-4">Popular Songs</h2>

          <ul className="space-y-3 text-lg">
            {songs.map((song, index) => (
              <li
                key={index}
                onClick={() => setCurrentSong(song.src)}
                className="bg-white/10 p-3 rounded-lg hover:bg-white/20 cursor-pointer text-white flex justify-between"
              >
                {song.title}
                <span className="text-purple-300">▶</span>
              </li>
            ))}
          </ul>

          {currentSong && (
            <div className="mt-5">
              <audio controls autoPlay className="w-full">
                <source src={currentSong} type="audio/mp3" />
              </audio>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
