import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-[85vh] bg-[#FAF7F2] px-6 lg:px-20 py-12 flex flex-col lg:flex-row items-center justify-between overflow-hidden">
      
      {/* LEFT CONTENT */}
      <div className="w-full lg:w-1/2 z-10 space-y-8">
        {/* Top Small Label */}
        <p className="text-[10px] md:text-[12px] uppercase tracking-[0.3em] text-[#B17860] font-bold">
          Therapy for Pakistani & Indian Women in Ontario
        </p>

        {/* Main Heading */}
        <h1 className="text-[50px] md:text-[80px] lg:text-[90px] leading-[1.1] font-serif text-[#4A4A41]">
          Finally, <br />
          <span className="italic text-[#C18C7E]">someone</span> <br />
          <span className="italic text-[#C18C7E]">who gets it.</span>
        </h1>

        {/* Description */}
        <p className="text-[#4A4A41]/80 max-w-lg leading-relaxed text-[15px] md:text-[17px]">
          By someone who has lived what you are living — the loneliness, 
          the identity loss, the weight of starting over. This space was built for you.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 pt-4">
          <button className="bg-[#B17860] hover:bg-[#96634d] text-white px-8 py-4 text-[11px] font-bold tracking-[0.2em] transition-all">
            BOOK A FREE CONSULTATION
          </button>
          <button className="border border-[#4A4A41]/40 hover:bg-white text-[#4A4A41] px-10 py-4 text-[11px] font-bold tracking-[0.2em] transition-all">
            LEARN MORE
          </button>
        </div>

        {/* Language Badges */}
        <div className="flex flex-wrap gap-3 pt-4">
          {['English', 'اردو Urdu', 'हिंदी Hindi', 'ਪੰਜਾਬੀ Punjabi'].map((lang) => (
            <span key={lang} className="px-4 py-1.5 border border-[#4A4A41]/20 rounded-full text-[12px] text-[#4A4A41]/70">
              {lang}
            </span>
          ))}
        </div>

        {/* Verification / Footer Text */}
        <div className="flex items-center gap-3 text-[10px] text-[#4A4A41]/60 pt-4 uppercase tracking-widest">
          <span className="w-1.5 h-1.5 bg-[#B17860] rounded-full"></span>
          Verified by Psychology Today  •  CRPO Registered  •  CCPA Member
        </div>
      </div>

      {/* RIGHT CONTENT (Image Section) */}
      <div className="w-full lg:w-1/2 mt-16 lg:mt-0 relative flex justify-center lg:justify-end">
        {/* Decorative Background Frame */}
        <div className="absolute top-8 right-[-10px] w-[350px] md:w-[450px] h-[450px] md:h-[550px] border border-[#C18C7E]/30 translate-x-4 translate-y-4"></div>

        {/* Main Image Container */}
        <div className="relative w-[350px] md:w-[450px] h-[450px] md:h-[550px] bg-gray-200 overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" // Replace with your actual image URL
            alt="Therapist"
            className="w-full h-full object-cover"
          />
          
          {/* Floating Dark Box */}
          <div className="absolute bottom-0 left-0 bg-[#4B4E3A] p-6 text-white min-w-[140px]">
            <h3 className="text-3xl font-serif">4+</h3>
            <p className="text-[9px] tracking-[0.2em] uppercase opacity-70">Languages Spoken</p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;