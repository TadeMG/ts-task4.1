import { useEffect, useRef, useState, type ChangeEvent } from "react";
import styles from "./App.module.css";
import { WeatherButton } from "./components/weather-button/weather-button.js";
import { WEATHER_TYPES } from "./constants/weather-types";

export const App = () => {
  const [weather, setWeather] = useState<string>("summer");
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [volume, setVolume] = useState<number>(0.5);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(event.target.value) / 100);
  };

  const togglePlayPause = () => {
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
    <div className={styles.appContainer + " " + styles[weather]}>
      <h1 className={styles.title}>Weather sounds</h1>
      <div className={styles.weatherContainer}>
        {WEATHER_TYPES.map(({ type, icon, alt }) => (
          <WeatherButton
            key={type}
            weather={type}
            setWeather={setWeather}
            togglePlayPause={togglePlayPause}
          >
            <img className={styles.weatherIcon} src={icon} alt={alt} />
          </WeatherButton>
        ))}
      </div>
      <audio
        ref={audioRef}
        autoPlay
        loop
        src={`/src/files/assets/sounds/${weather}.mp3`}
      />
      <input
        type="range"
        min={0}
        max={100}
        value={volume * 100}
        onChange={handleVolumeChange}
      />
    </div>
  );
};
