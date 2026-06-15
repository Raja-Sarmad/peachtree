import React from 'react';
import { Mail } from 'lucide-react'; // Icons ke liye

const Bookwithme = () => {
  return (
    <section className="bg-[#FAF7F2] py-32 px-6 md:px-20 flex flex-col items-center text-center">
      
      {/* TOP LABEL */}
      <p className="text-[11px] tracking-[0.4em] uppercase text-[#B17860] font-bold mb-8">
        BOOK WITH ME
      </p>

      {/* MAIN HEADING */}
      <h2 className="text-[45px] md:text-[65px] text-[#4A4A41] font-serif leading-[1.1] mb-8">
        You are ready. <br />
        <span className="italic text-[#C18C7E]">I am here.</span>
      </h2>

      {/* DESCRIPTION */}
      <p className="max-w-2xl text-[#4A4A41]/70 text-[15px] md:text-[16px] leading-relaxed mb-12 font-light">
        Book a free 15-minute consultation. No commitment. No pressure. Just a conversation — in 
        whatever language feels most like home.
      </p>

      {/* CALL TO ACTION BUTTON */}
      <button className="bg-[#B17860] hover:bg-[#96634d] text-white px-10 py-5 text-[11px] font-bold tracking-[0.25em] transition-all duration-300 uppercase shadow-xl shadow-[#B17860]/20 mb-20">
        BOOK YOUR FREE CONSULTATION
      </button>

      {/* CONTACT INFO & FOOTER LINKS */}
      <div className="w-full max-w-4xl border-t border-[#4A4A41]/10 pt-12 flex flex-col items-center">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-16 text-[13px] text-[#4A4A41]/60 tracking-wide mb-8">
          
          {/* Email */}
          <a href="mailto:therapypeachtree@gmail.com" className="flex items-center gap-2 hover:text-[#B17860] transition-colors">
            <Mail size={14} strokeWidth={1.5} />
            therapypeachtree@gmail.com
          </a>

          {/* Website */}
          <a href="https://www.peachstreetherapy.org" target="_blank" rel="noreferrer" className="hover:text-[#B17860] transition-colors">
            www.peachstreetherapy.org
          </a>
        </div>

        {/* STATUS TAG */}
        <p className="text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-[#4A4A41]/40 font-medium">
          CURRENTLY ACCEPTING NEW CLIENTS ACROSS ONTARIO
        </p>
      </div>

    </section>
  );
};

export default Bookwithme;