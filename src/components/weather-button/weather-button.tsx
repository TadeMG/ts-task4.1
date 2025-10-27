import type { ReactNode } from "react";
import styles from "./weather-button.module.css";

interface WeatherButtonProps {
  weather: string;
  setWeather: (weather: string) => void;
  togglePlayPause: () => void;
  children: ReactNode;
}

export const WeatherButton = ({
  weather,
  setWeather,
  togglePlayPause,
  children,
}: WeatherButtonProps) => {
  return (
    <button
      className={styles.weatherButton + " " + styles[weather]}
      onClick={() => {
        setWeather(weather);
        togglePlayPause();
      }}
    >
      {children}
    </button>
  );
};
