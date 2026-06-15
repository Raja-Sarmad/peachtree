import React from 'react';

const Services = () => {
  return (
    <section className="bg-[#4B4E3A] py-24 px-6 md:px-20 text-[#FAF7F2]">
      {/* HEADER */}
      <div className="flex flex-col items-center text-center mb-16">
        <p className="text-[11px] tracking-[0.4em] uppercase text-[#B17860] font-bold mb-6">
          SERVICES
        </p>
        <h2 className="text-[35px] md:text-[55px] font-serif leading-tight max-w-2xl">
          How we can <br /> work together
        </h2>
        <div className="w-12 h-[1px] bg-[#B17860]/50 mt-12"></div>
      </div>

      {/* CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        
        {/* CARD 1: INDIVIDUAL THERAPY */}
        <div className="relative border border-[#FAF7F2]/20 p-10 md:p-14 flex flex-col h-full bg-[#FAF7F2]/5 backdrop-blur-sm">
          <h3 className="text-[28px] md:text-[32px] font-serif mb-6">Individual Therapy</h3>
          
          <div className="space-y-4 mb-12 flex-grow opacity-80 font-light leading-relaxed">
            <p>One-on-one sessions tailored to where you are right now.</p>
            <p>A private, judgment-free space to heal at your own pace.</p>
            <p>Faith is always welcome here.</p>
          </div>

          <div className="mt-auto">
            <p className="text-[13px] tracking-widest uppercase opacity-60 mb-8">
              $140 per session · Sliding scale available
            </p>
            <button className="w-full border border-[#FAF7F2]/40 hover:bg-[#FAF7F2] hover:text-[#4B4E3A] py-4 text-[11px] font-bold tracking-[0.2em] transition-all duration-500 uppercase">
              Book a Session
            </button>
          </div>
        </div>

        {/* CARD 2: SUKOON CIRCLE */}
        <div className="relative border border-[#B17860] p-10 md:p-14 flex flex-col h-full bg-[#FAF7F2]/5 backdrop-blur-sm">
          {/* Now Enrolling Badge */}
          <div className="absolute -top-3 left-10 bg-[#B17860] text-white px-4 py-1 text-[10px] font-bold tracking-[0.2em] uppercase">
            Now Enrolling
          </div>

          <h3 className="text-[28px] md:text-[32px] font-serif mb-6">Sukoon Circle</h3>
          
          <div className="space-y-4 mb-12 flex-grow opacity-80 font-light leading-relaxed">
            <p>A small, closed 6-week group for immigrant women ready to heal in community.</p>
            <p>Real conversations. Women who truly get it.</p>
            <p>Spots are limited.</p>
          </div>

          <div className="mt-auto">
            <p className="text-[13px] tracking-widest uppercase text-[#B17860] font-bold mb-8">
              $40 per session · Includes one 30-min individual check-in
            </p>
            <button className="w-full border border-[#FAF7F2]/40 hover:bg-[#FAF7F2] hover:text-[#4B4E3A] py-4 text-[11px] font-bold tracking-[0.2em] transition-all duration-500 uppercase">
              Join the Waitlist
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;