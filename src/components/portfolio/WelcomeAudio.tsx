import { useEffect, useRef } from "react";

export default function WelcomeAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.6;

    const playAudio = async () => {
      try {
        await audio.play();

        window.removeEventListener("click", playAudio);
        window.removeEventListener("keydown", playAudio);
      } catch {
        // Wait for visitor interaction.
      }
    };

    window.addEventListener("click", playAudio);
    window.addEventListener("keydown", playAudio);

    playAudio();

    return () => {
      audio.pause();
      window.removeEventListener("click", playAudio);
      window.removeEventListener("keydown", playAudio);
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/audio/welcome.mp3"
      preload="auto"
      className="hidden"
    />
  );
}