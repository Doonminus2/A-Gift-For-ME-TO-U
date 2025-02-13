import { useState, useRef } from "react";
import { useNavigate } from "react-router";

export function Welcome() {
  const [getBigger, setGetBigger] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // ฟังก์ชันเปิดเพลงเมื่อกดปุ่ม
  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Autoplay prevented:", err);
      });
      setIsPlaying(true);
    }
  };

  const handleClickYes = () => {
    navigate("/thankyou");
  };

  const handleClickNO = () => {
    setGetBigger((upScale) => upScale + 0.5);
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-screen p-4 bg-pink-100">
      {/* Audio Element */}
      <audio ref={audioRef} loop>
        <source src="/Hotline-bling.mp3" type="audio/mp3" />
        Your browser does not support the audio element.
      </audio>

      {/* ปุ่ม Play Music */}
      {!isPlaying && (
        <button
          onClick={startMusic}
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 text-white text-2xl px-6 py-3 rounded-lg shadow-lg transition duration-300 hover:bg-opacity-90"
        >
          Play Music
        </button>
      )}

      {/* Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center text-red-800 mt-4">
        Do U WANT TO BE MY VALENTINE ?
      </h1>

      {/* Image */}
      <div className="flex-grow flex items-center justify-center mb-10">
        <img
          src="/Valentine.jfif"
          alt="Big DOG"
          className="w-40 sm:w-48 md:w-56 lg:w-64 h-auto rounded-full shadow-lg"
        />
      </div>

      {/* Buttons */}
      <div className="Bigbut flex justify-between w-full px-8 sm:px-20 md:px-32 lg:px-40 mb-8 gap-4">
        <button
          type="button"
          className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-lg sm:text-xl px-4 sm:px-6 py-2 sm:py-3 transition-transform duration-300"
          onClick={handleClickNO}
        >
          NO
        </button>
        <button
          type="button"
          className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-lg sm:text-xl px-4 sm:px-6 py-2 sm:py-3 transition-transform duration-300 transform translate-x-4 sm:translate-x-8 md:translate-x-16 lg:translate-x-24"
          style={{ transform: `scale(${getBigger})` }}
          onClick={handleClickYes}
        >
          Yes
        </button>
      </div>
    </div>
  );
}












