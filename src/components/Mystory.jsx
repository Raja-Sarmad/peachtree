import React from 'react';

const Mystory = () => {
  return (
    <section className="bg-[#FAF7F2] py-24 px-6 md:px-20 flex flex-col items-center">
      {/* Top Label */}
      <p className="text-[11px] md:text-[13px] tracking-[0.4em] uppercase text-[#B17860] font-bold mb-8">
        MY STORY
      </p>

      {/* Main Heading */}
      <h2 className="text-[35px] md:text-[50px] lg:text-[60px] text-[#4A4A41] font-serif text-center leading-tight max-w-4xl">
        I know this feeling <br />
        <span className="italic text-[#C18C7E]">because I have lived it.</span>
      </h2>

      {/* Small Divider Line */}
      <div className="w-16 h-[1px] bg-[#B17860]/40 my-12"></div>

      {/* Content Container */}
      <div className="max-w-3xl w-full space-y-8 text-center md:text-left">
        <p className="text-[#4A4A41]/85 text-[16px] md:text-[18px] leading-[1.8] font-light">
          I arrived in Canada in January 2021. I left behind my career, my community, and a version of myself I 
          had spent years building. I smiled and told everyone I was fine. I was not fine. I was grieving a life I 
          had left behind while being expected to be grateful for the one in front of me.
        </p>

        <p className="text-[#4A4A41]/85 text-[16px] md:text-[18px] leading-[1.8] font-light">
          I know what it feels like to sit in a room full of people and still feel completely alone. To carry 
          expectations you never asked for. To love your culture deeply and feel crushed by it at the same time. 
          To miss home so much it physically hurts — while not being sure where home even is anymore.
        </p>

        <p className="text-[#4A4A41]/85 text-[16px] md:text-[18px] leading-[1.8] font-light">
          That experience is why I built Peachtree Therapy. So no Pakistani or Indian woman in Ontario has to 
          carry this alone — or walk into a room and wonder if the person across from her will ever truly 
          understand.
        </p>
      </div>

      {/* Bottom Quote */}
      <div className="mt-20 max-w-2xl text-center">
        <p className="font-serif italic text-[#C18C7E] text-[20px] md:text-[26px] leading-relaxed">
          "This space was built for you — by someone who has walked where you are 
          walking."
        </p>
      </div>
    </section>
  );
};

export default Mystory;