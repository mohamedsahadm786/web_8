import { useState } from 'react';
import { img, isVideo } from '@/lib/images';
import Placeholder from './Placeholder';

interface ImgProps {
  /** image slot, e.g. "hero/home-hero-background-image" */
  slot: string;
  alt: string;
  className?: string;
  /** wrapper className (controls aspect / size) */
  wrapClassName?: string;
  eager?: boolean;
  /** label for the placeholder fallback */
  label?: string;
}

/**
 * Smart media element — resolves a real photo / video from src/images,
 * or renders a graceful placeholder when the file is missing.
 */
export default function Img({
  slot,
  alt,
  className = '',
  wrapClassName = '',
  eager = false,
  label,
}: ImgProps) {
  const url = img(slot);
  const video = isVideo(slot);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${wrapClassName}`}>
      {!url || failed ? (
        <Placeholder label={label} />
      ) : video ? (
        <video
          className={className}
          src={url}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <img
          className={className}
          src={url}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
