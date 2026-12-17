import { useEffect, useRef } from 'react';

export const BACKGROUND_VIDEO_URL =
  '/assets/aistudio/14519720_3840_2160_25fps_810e6970.mp4';
export const PORTRAIT_CUTOUT_IMAGE =
  '/assets/aistudio/Young_Man_with_Glasses_Cutout_93647241.png';

interface SiteVideoBackgroundProps {
  isDark: boolean;
}

/**
 * Full-site 4K video background with smooth scroll-reactive movement:
 * Minimal #050505 black at the hero top, smoothly revealing and translating
 * the 4K coding video across sections as the user scrolls down and back up.
 */
export function SiteVideoBackground({ isDark }: SiteVideoBackgroundProps) {
  const videoWrapperRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const scrollRef = useRef({ current: 0, target: 0, rawY: 0, targetRawY: 0 });

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.loop = false;
    videoEl.style.transition = 'opacity 280ms ease-in-out';

    const fadeAtEnd = () => {
      if (Number.isFinite(videoEl.duration) && videoEl.duration - videoEl.currentTime < 0.45) {
        videoEl.style.opacity = '0';
      }
    };

    const restartSmoothly = () => {
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {
        // Keep the background on its last frame if playback is blocked.
      });
    };

    const revealPlayback = () => {
      videoEl.style.opacity = '1';
    };

    videoEl.addEventListener('timeupdate', fadeAtEnd);
    videoEl.addEventListener('ended', restartSmoothly);
    videoEl.addEventListener('playing', revealPlayback);
    videoEl.play().catch(() => {
      // Autoplay fallback
    });

    return () => {
      videoEl.removeEventListener('timeupdate', fadeAtEnd);
      videoEl.removeEventListener('ended', restartSmoothly);
      videoEl.removeEventListener('playing', revealPlayback);
    };
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRef.current.target = Math.min(Math.max(y / maxScroll, 0), 1);
      scrollRef.current.targetRawY = y;
    };

    const onMove = (e: PointerEvent) => {
      pointerRef.current.targetX = e.clientX / Math.max(window.innerWidth, 1);
      pointerRef.current.targetY = e.clientY / Math.max(window.innerHeight, 1);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    let animationId = 0;
    const animate = () => {
      scrollRef.current.current +=
        (scrollRef.current.target - scrollRef.current.current) * 0.1;
      scrollRef.current.rawY +=
        (scrollRef.current.targetRawY - scrollRef.current.rawY) * 0.1;
      pointerRef.current.x +=
        (pointerRef.current.targetX - pointerRef.current.x) * 0.06;
      pointerRef.current.y +=
        (pointerRef.current.targetY - pointerRef.current.y) * 0.06;

      const s = scrollRef.current.current;
      const rawY = scrollRef.current.rawY;

      if (videoWrapperRef.current) {
        const px = (pointerRef.current.x - 0.5) * -18;
        const py = (pointerRef.current.y - 0.5) * -14;
        const scrollDriftY = -(s * 65) - Math.min(rawY * 0.04, 50);
        const scale = 1.08 + s * 0.14;
        const opacity = isDark ? 0.06 + s * 0.64 : 0.08 + s * 0.28;
        videoWrapperRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${(py + scrollDriftY).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        videoWrapperRef.current.style.opacity = opacity.toFixed(3);
      }

      if (auraRef.current) {
        const auraShiftY = -s * 45;
        auraRef.current.style.transform = `translate3d(0, ${auraShiftY.toFixed(1)}px, 0) scale(${(1 + s * 0.12).toFixed(4)})`;
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, [isDark]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#050505]' : 'bg-[#FAFAFA]'
      }`}
      aria-hidden="true"
    >
      {/* Scroll-Reactive 4K Coding Video Layer */}
      <div
        ref={videoWrapperRef}
        className="absolute inset-0 will-change-[transform,opacity]"
        style={{ opacity: isDark ? 0.06 : 0.08 }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        >
          <source src={BACKGROUND_VIDEO_URL} type="video/mp4" />
        </video>
      </div>

      {/* Scroll-Reactive Subtle Purple Backlight */}
      <div
        ref={auraRef}
        className="absolute inset-0 will-change-transform"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 62% 54% at 50% 48%, rgba(124, 58, 237, 0.18), rgba(76, 29, 149, 0.09) 46%, rgba(5, 5, 5, 0.96) 84%)'
            : 'radial-gradient(ellipse 65% 58% at 50% 54%, rgba(139, 92, 246, 0.12), rgba(250, 250, 250, 0.88) 76%)',
        }}
      />

      {/* Top & Bottom Edge Vignette Scrim */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-b from-[#050505]/75 via-transparent to-[#050505]/92'
            : 'bg-[#FAFAFA]/70'
        }`}
      />
    </div>
  );
}
