import { useState } from "react";

export default function LogoImage({ src, alt, area = 6000, maxW = 160, maxH = 60, className = "", ...rest }) {
  const [size, setSize] = useState(null);

  const handleLoad = (event) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    if (!naturalWidth || !naturalHeight) return;
    const ratio = naturalWidth / naturalHeight;
    let width = Math.sqrt(area * ratio);
    let height = width / ratio;
    const fit = Math.min(1, maxW / width, maxH / height);
    width *= fit;
    height *= fit;
    setSize({ width: Math.round(width), height: Math.round(height) });
  };

  return (
    <img
      src={src}
      alt={alt}
      onLoad={handleLoad}
      style={size ? { width: size.width, height: size.height } : { height: 40, width: "auto" }}
      className={`object-contain ${className}`}
      {...rest}
    />
  );
}
