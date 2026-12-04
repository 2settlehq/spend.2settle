import React, { useEffect, useState } from "react";
import Image from "next/image";

const logoDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Africa/Lagos",
  month: "numeric",
  day: "numeric",
});

const Logo = ({ className = "" }: { className?: string }) => {
  const [showChristmasLogo, setShowChristmasLogo] = useState(false);

  useEffect(() => {
    // Check the date after hydration so cached pages can switch with the season.
    const date = logoDateFormatter.formatToParts(new Date());
    const month = Number(date.find(({ type }) => type === "month")?.value);
    const day = Number(date.find(({ type }) => type === "day")?.value);
    setShowChristmasLogo(month === 12 || (month === 1 && day <= 15));
  }, []);

  return (
    <div
      aria-label="2Settle"
      className={`relative h-8 w-16 text-2xl md:w-24 lg:w-36 ${className}`}
      role="img"
    >
      {showChristmasLogo ? (
        <Image
          src="/logos/christmas/xmas-logo.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 144px, 112px"
          className="object-contain"
          loading="eager"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[#315ba4]"
          style={{
            WebkitMaskImage: 'url("/logos/normal/logo-2.png")',
            WebkitMaskPosition: "center",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
            maskImage: 'url("/logos/normal/logo-2.png")',
            maskPosition: "center",
            maskRepeat: "no-repeat",
            maskSize: "contain",
          }}
        />
      )}
    </div>
  );
};

export default Logo;
