import React, { useState } from 'react';
import { images } from '../data/images';

export default function SmartImage({ src, alt, className, style }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={`object-cover ${className}`}
      style={style}
      onError={() => setImgSrc(images.fallback)}
      loading="lazy"
      decoding="async"
    />
  );
}
