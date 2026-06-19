"use client";

import { useState } from "react";
import Image from "next/image";

const PRIMARY_SRC = "/images/about/developer.jpg";
const FALLBACK_SRC = "/images/about/developer.svg";

interface DeveloperAvatarProps {
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function DeveloperAvatar({
  className = "object-cover object-top",
  priority = false,
  sizes,
}: DeveloperAvatarProps) {
  const [src, setSrc] = useState(PRIMARY_SRC);

  return (
    <Image
      src={src}
      alt="Aditya Sharma — Java Backend Developer"
      fill
      sizes={sizes}
      className={className}
      priority={priority}
      onError={() => {
        if (src !== FALLBACK_SRC) setSrc(FALLBACK_SRC);
      }}
    />
  );
}
