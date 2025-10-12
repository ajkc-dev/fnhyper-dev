'use client';

import { PlayCircle, PauseCircle } from 'lucide-react';
import { useRef, useState } from 'react';

export default function VideoBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };
  
  return (
    <section className="relative h-64 md:h-96 w-full overflow-hidden">
      <video
        ref={videoRef}
        className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 object-cover"
        src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
        autoPlay
        loop
        muted
        playsInline
      ></video>
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4">
        <h2 className="text-3xl md:text-5xl font-bold font-headline">See FnHyper AI in Action</h2>
        <p className="mt-2 text-lg md:text-xl max-w-2xl">
          Watch a quick overview of our powerful enterprise AI platform.
        </p>
      </div>
      <button
        onClick={togglePlay}
        className="absolute bottom-4 right-4 text-white hover:text-gray-300 transition-colors"
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
      >
        {isPlaying ? (
          <PauseCircle className="w-10 h-10" />
        ) : (
          <PlayCircle className="w-10 h-10" />
        )}
      </button>
    </section>
  );
}
