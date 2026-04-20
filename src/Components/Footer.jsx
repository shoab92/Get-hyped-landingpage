import React from "react";

const Footer = () => {
  return (
    <div className="w-full bg-[#e9e3dc] text-black overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 py-20 relative">
        <h1 className="text-[64px] md:text-[90px] font-extrabold text-center tracking-tight">
          Let’s Get Hyped!
        </h1>

        <div className="flex justify-center gap-4 mt-8">
          <button className="flex items-center gap-3 px-6 py-3 rounded-xl border-2 border-black bg-[#e9e3dc] hover:rotate-[15deg] transition-transform duration-300 ease-out">
            <span className="text-sm font-medium">Mail ons direct</span>
            <span className="bg-black text-white px-2 py-1 rounded-lg">✉</span>
          </button>

          <button className="flex items-center gap-3 px-6 py-3 rounded-xl bg-orange-500 text-white hover:rotate-[15deg] transition-transform duration-300 ease-out shadow-md">
            <span className="text-sm font-medium">Get Results</span>
            <span className="bg-white text-orange-500 px-2 py-1 rounded-lg">🔥</span>
          </button>
        </div>

        <div className=" sticker absolute right-10 top-28 w-24 h-24 bg-purple-300 rounded-full flex items-center justify-center rotate-12 shadow-lg">
          <span className=": text-xs font-bold text-center leading-tight">
            GET RESULTS • GET HYPED •
          </span>
        </div>
      </div>

      <div className="bg-[#ded7cf] rounded-t-[60px] px-6 py-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="flex items-end">

          </div>

          <div className="flex flex-col gap-4 justify-center">
            <div className="flex gap-3 flex-wrap">
              {["Expertises","Work","About","Contact"].map((item) => (
                <span key={item} className="px-4 py-2 bg-white rounded-lg text-sm font-medium shadow">
                  {item}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 mt-4">
              <span className="text-sm font-medium">Follow us</span>
              <div className="flex gap-3">
                <span className="bg-white p-2 rounded-full">in</span>
                <span className="bg-white p-2 rounded-full">♪</span>
                <span className="bg-white p-2 rounded-full">📷</span>
                <span className="bg-white p-2 rounded-full">▶</span>
              </div>
            </div>
          </div>

          <div className="text-sm">
            <h3 className="font-semibold mb-2">Contact</h3>
            <p>info@gethyped.nl</p>
            <p>+31 6 1533 7496</p>

            <h3 className="font-semibold mt-4">Adres</h3>
            <p>Beltrumseweg 6,</p>
            <p>7141 AL Groenlo</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 flex justify-between text-xs text-black/60">
          <span>© 2025 Get Hyped</span>
          <span>© Design by Dylan • Privacyvoorwaarden</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
