import { useState, useRef, useEffect } from "react";

export function ThankYou() {
  const [isPlaying, setIsPlaying] = useState(true); // เริ่มต้นให้เล่นเพลง
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  }, []); // เล่นเพลงเมื่อเข้าหน้านี้ครั้งแรก

  const handleToggleSound = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      {/* GIF Animation */}
      <img className="w-80 h-80 mb-4" src="/rat-dance.gif" alt="ratdance" />

      {/* Title */}
      <h1 className="text-4xl font-bold text-center text-while-800 mb-4">
        Thank You for being my Valentine!
      </h1>

      {/* Audio Element */}
      <audio ref={audioRef} loop>
        <source src="/Dancing Rat meme.mp3" type="audio/mp3" />
        Your browser does not support the audio element.
      </audio>

      {/* Toggle Sound Button */}
      <button
        onClick={handleToggleSound}
        className="focus:outline-none text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-lg px-6 py-3 transition-transform duration-300"
      >
        {isPlaying ? "Pause Music" : "Play Music"}
      </button>
    </div>
  );
}

