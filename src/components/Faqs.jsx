import React, { useState } from 'react';

const Faqs = () => {
  // State to handle which FAQ is open
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "Is everything I share confidential?",
      answer: "Yes, absolutely. Confidentiality is the cornerstone of therapy. Everything discussed in our sessions is private and protected by law, with a few legal exceptions which we will discuss during our first meeting."
    },
    {
      question: "Does my husband or family need to know I am in therapy?",
      answer: "No. You have the right to seek therapy privately. Your records and attendance are confidential, and I will not disclose any information to your family members without your explicit written consent."
    },
    {
      question: "Is faith welcome in our sessions?",
      answer: "Definitely. I provide a faith-integrated approach where your spiritual values and beliefs are respected and can be part of the healing process if you wish."
    },
    {
      question: "Can I use my insurance to cover sessions?",
      answer: "I am a Registered Psychotherapist (Qualifying), and many insurance providers cover my services. Please check with your specific provider to see if they cover RP (Qualifying) services."
    },
    {
      question: "What if I cannot afford the full fee?",
      answer: "I believe therapy should be accessible. I offer a limited number of sliding scale spots based on financial need. Feel free to ask about availability during our consultation."
    },
    {
      question: "Which languages can we work in?",
      answer: "We can conduct our sessions in English, Urdu, Hindi, or Punjabi, depending on what makes you feel most comfortable and heard."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#FAF7F2] py-24 px-6 md:px-20 flex flex-col items-center">
      {/* HEADER */}
      <div className="text-center mb-16">
        <p className="text-[11px] tracking-[0.4em] uppercase text-[#B17860] font-bold mb-6">
          QUESTIONS
        </p>
        <h2 className="text-[35px] md:text-[55px] text-[#4A4A41] font-serif leading-tight max-w-2xl">
          Things you might <br /> be wondering
        </h2>
        <div className="w-12 h-[1px] bg-[#B17860]/40 mx-auto mt-10"></div>
      </div>

      {/* FAQ LIST */}
      <div className="w-full max-w-3xl border-t border-[#4A4A41]/10">
        {faqData.map((item, index) => (
          <div key={index} className="border-b border-[#4A4A41]/10 overflow-hidden">
            <button
              onClick={() => toggleFaq(index)}
              className="w-full py-7 flex justify-between items-center text-left hover:opacity-70 transition-all group"
            >
              <span className="text-[16px] md:text-[18px] text-[#4A4A41] font-light">
                {item.question}
              </span>
              <span className={`text-2xl font-light text-[#B17860] transform transition-transform duration-300 ${openIndex === index ? 'rotate-45' : 'rotate-0'}`}>
                +
              </span>
            </button>

            {/* ANSWER SECTION (SMOOTH ANIMATION) */}
            <div 
              className={`transition-all duration-500 ease-in-out ${
                openIndex === index ? 'max-h-96 pb-8' : 'max-h-0'
              }`}
            >
              <p className="text-[#4A4A41]/70 text-[15px] leading-relaxed max-w-2xl">
                {item.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faqs;