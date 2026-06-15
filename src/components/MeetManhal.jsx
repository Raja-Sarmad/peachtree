import React from 'react';

const MeetManhal = () => {
  return (
    <section className="bg-[#FAF7F2] py-24 px-6 md:px-20 flex flex-col items-center">
      {/* HEADER SECTION */}
      <div className="text-center mb-16">
        <p className="text-[11px] tracking-[0.4em] uppercase text-[#B17860] font-bold mb-4">
          MEET MANHAL
        </p>
        <h2 className="text-[35px] md:text-[55px] text-[#4A4A41] font-serif leading-tight">
          Credentials & Training
        </h2>
        <div className="w-12 h-[1px] bg-[#B17860]/40 mx-auto mt-10"></div>
      </div>

      {/* TOP 3 CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl w-full">
        
        {/* EDUCATION CARD */}
        <div className="bg-[#F1EDE7] p-10 flex flex-col text-[#4A4A41]">
          <p className="text-[11px] tracking-[0.2em] text-[#B17860] font-bold mb-10 uppercase">Education</p>
          <div className="space-y-8">
            <div className="pb-6 border-b border-black/5">
              <h4 className="font-bold text-[15px] mb-1">Master of Arts — Counselling Psychology</h4>
              <p className="text-[14px] opacity-70">Yorkville University, 2025</p>
            </div>
            <div>
              <h4 className="font-bold text-[15px] mb-1">BSc in Psychology</h4>
              <p className="text-[14px] opacity-70">Pakistan</p>
            </div>
          </div>
        </div>

        {/* CREDENTIALS CARD */}
        <div className="bg-[#F1EDE7] p-10 flex flex-col text-[#4A4A41]">
          <p className="text-[11px] tracking-[0.2em] text-[#B17860] font-bold mb-10 uppercase">Credentials & Memberships</p>
          <div className="space-y-8">
            <div className="pb-6 border-b border-black/5">
              <h4 className="font-bold text-[15px] mb-1">Registered Psychotherapist (Qualifying)</h4>
              <p className="text-[14px] opacity-70">CRPO — Reg. 18073</p>
            </div>
            <div className="pb-6 border-b border-black/5">
              <h4 className="font-bold text-[15px] mb-1">Member</h4>
              <p className="text-[14px] opacity-70 leading-relaxed">Canadian Counselling & Psychotherapy Association (CCPA)</p>
            </div>
            <div>
              <h4 className="text-[13px] uppercase tracking-widest opacity-60 mb-2">Supervised by</h4>
              <p className="text-[14px] font-medium italic">Alison Chisholm, RP — Reg. 006445</p>
            </div>
          </div>
        </div>

        {/* THERAPEUTIC APPROACH CARD */}
        <div className="bg-[#F1EDE7] p-10 flex flex-col text-[#4A4A41]">
          <p className="text-[11px] tracking-[0.2em] text-[#B17860] font-bold mb-10 uppercase">Therapeutic Approach</p>
          <ul className="space-y-5 text-[15px] opacity-80">
            <li className="pb-4 border-b border-black/5">Acceptance & Commitment Therapy (ACT)</li>
            <li className="pb-4 border-b border-black/5">Trauma-Informed Care</li>
            <li className="pb-4 border-b border-black/5">Emotion Focused Therapy (EFT)</li>
            <li className="pb-4 border-b border-black/5">Culturally Responsive Practice</li>
            <li>Solution Focused Brief Therapy</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM WIDE CARD */}
      <div className="mt-6 max-w-4xl w-full bg-[#F1EDE7] p-10 md:p-14">
        <p className="text-[11px] tracking-[0.2em] text-[#B17860] font-bold mb-10 uppercase text-center md:text-left">
          Specialized Trainings
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          <div className="pb-6 border-b border-black/5">
            <h4 className="font-bold text-[15px] mb-2 uppercase tracking-wide">ASIST</h4>
            <p className="text-[14px] opacity-70 italic">Applied Suicide Intervention Skills Training</p>
          </div>
          <div className="pb-6 border-b border-black/5">
            <h4 className="font-bold text-[15px] mb-2 uppercase tracking-wide">Trauma-Informed Care</h4>
            <p className="text-[14px] opacity-70 italic">Certified Training</p>
          </div>
          <div className="pb-6 border-b border-black/5 md:border-b-0">
            <h4 className="font-bold text-[15px] mb-2 uppercase tracking-wide">ACT Training</h4>
            <p className="text-[14px] opacity-70 italic">Acceptance & Commitment Therapy</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetManhal;