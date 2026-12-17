"use client";

import { useRef, useState } from "react";
import type { ProjectImage } from "../images";
import styles from "../projects.module.css";

export default function ProjectGallery({ images, name }: { images: ProjectImage[]; name: string }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const count = images.length;

  if (!count) return <div className={styles.image} role="img" aria-label="Project image unavailable">-</div>;

  const go = (step: number) => setIndex((current) => (current + step + count) % count);
  const current = images[index];

  return (
    <div
      className={`${styles.image} ${styles.gallery}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${name} photos`}
      tabIndex={count > 1 ? 0 : undefined}
      onKeyDown={(event) => {
        if (count < 2) return;
        if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); go(1); }
      }}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (touchStart.current === null || count < 2) return;
        const distance = event.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(distance) > 40) go(distance < 0 ? 1 : -1);
      }}
    >
      {/* Blurred copy fills the frame so portrait and landscape photos both fit. */}
      <div className={styles.galleryBackdrop} style={{ backgroundImage: `url("${current.src}")` }} aria-hidden="true" />
      {images.map((image, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          loading={i === 0 ? "eager" : "lazy"}
          className={`${styles.galleryImage} ${i === index ? styles.galleryImageActive : ""}`}
          aria-hidden={i !== index}
        />
      ))}
      {current.credit && <span className={styles.galleryCredit}>{current.credit}</span>}
      {count > 1 && (
        <>
          <button type="button" className={`${styles.galleryButton} ${styles.galleryPrev}`} onClick={() => go(-1)} aria-label="Previous photo">‹</button>
          <button type="button" className={`${styles.galleryButton} ${styles.galleryNext}`} onClick={() => go(1)} aria-label="Next photo">›</button>
          <div className={styles.galleryDots}>
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                className={`${styles.galleryDot} ${i === index ? styles.galleryDotActive : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Photo ${i + 1} of ${count}`}
                aria-current={i === index}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
