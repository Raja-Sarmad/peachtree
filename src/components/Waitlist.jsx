import React from 'react';

const Waitlist = () => {
  return (
    <section className="bg-[#FAF7F2] py-24 px-6 md:px-20 flex flex-col items-center">
      
      {/* HEADER SECTION */}
      <div className="text-center mb-10">
        <p className="text-[11px] tracking-[0.4em] uppercase text-[#B17860] font-bold mb-4">
          SUKOON CIRCLE
        </p>
        <h2 className="text-[35px] md:text-[55px] text-[#4A4A41] font-serif leading-tight">
          Join the waitlist
        </h2>
      </div>

      {/* THICK DIVIDER */}
      <div className="w-full max-w-xl h-[2px] bg-[#B17860] mb-16"></div>

      {/* SUB-HEADING & TEXT */}
      <div className="text-center mb-12 max-w-2xl">
        <h3 className="text-[26px] md:text-[32px] text-[#4A4A41] font-serif mb-6 leading-snug">
          Spots are limited. <br />
          <span className="italic text-[#C18C7E]">Reserve yours.</span>
        </h3>
        
        <div className="space-y-1 text-[#4A4A41]/70 text-[14px] md:text-[15px] leading-relaxed">
          <p>A 6-week group for immigrant women ready to stop carrying this alone.</p>
          <p>Starting very soon in Ontario — online.</p>
        </div>
      </div>

      {/* WAITLIST FORM */}
      <form className="w-full max-w-md space-y-4">
        <div>
          <input 
            type="text" 
            placeholder="Your first name" 
            className="w-full bg-transparent border border-[#4A4A41]/20 px-4 py-4 text-[15px] focus:outline-none focus:border-[#B17860] transition-colors placeholder:text-[#4A4A41]/40 font-light"
            required
          />
        </div>
        <div>
          <input 
            type="email" 
            placeholder="Your email address" 
            className="w-full bg-transparent border border-[#4A4A41]/20 px-4 py-4 text-[15px] focus:outline-none focus:border-[#B17860] transition-colors placeholder:text-[#4A4A41]/40 font-light"
            required
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-[#B17860] hover:bg-[#96634d] text-white py-4 text-[11px] font-bold tracking-[0.25em] transition-all duration-300 uppercase mt-2 shadow-lg shadow-[#B17860]/10"
        >
          Join the Waitlist
        </button>

        {/* FOOTER DISCLAIMER */}
        <p className="text-[11px] text-[#4A4A41]/50 text-center pt-4 tracking-tight">
          No commitment. We will reach out with details before the group begins.
        </p>
      </form>

    </section>
  );
};

export default Waitlist;