import React from 'react';
import Marquee from 'react-fast-marquee';

const LogoSlider = () => {
  const logos = [
    { id: 1, src: '/svg4.svg', href: 'https://crpo.ca/' },
    { id: 2, src: '/svg5.svg', href: 'https://www.ccpa-accp.ca/' },
    { id: 3, src: '/svg3.svg', href: 'https://livingworks.net/training/livingworks-asist/' },
    { id: 4, src: '/normal-image.webp', href: 'https://www.yorkvilleu.ca/' },
  ];

  return (
    <div className="bg-black py-10">
      <Marquee gradient={false} speed={50}>
        {logos.map((logo) => (
          <a
            key={logo.id}
            href={logo.href}
            target="_blank"
            rel="noreferrer"
            className="mx-8 flex items-center justify-center"
          >
            <img
              src={logo.src}
              alt="Brand Logo"
              className="h-10 md:h-16 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity duration-300"
            />
          </a>
        ))}
      </Marquee>
    </div>
  );
};

export default LogoSlider;