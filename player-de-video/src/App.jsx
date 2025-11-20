import { useRef, useState } from "react";
import "./App.css";

function App() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolume = (e) => {
    const vol = e.target.value;
    setVolume(vol);
    videoRef.current.volume = vol;
  };

  return (
    <div className="player-container">
      <h1>Player - Rock lee vs gaara</h1>
      <video ref={videoRef} className="video" src="/leevsgaara.mp4"></video>
      <div className="controls">
        <button className="play-btn" onClick={togglePlay}>
          {isPlaying ? "⏸️ Pausar" : "▶️ Reproduzir"}
        </button>
        <div className="volume-control">
          <span>🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolume}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
