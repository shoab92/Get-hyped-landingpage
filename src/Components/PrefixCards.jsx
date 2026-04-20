import React, { useRef } from 'react';
import Vidio10 from '../assets/cardsd-1.mp4';
import Vidio20 from '../assets/cardsd-2.mp4';
import Vidio30 from '../assets/cardsd-3.mp4';
import Img1 from '../assets/image.png';

const cardsData = [
    {
        id: 1,
        videoSrc: Vidio10,
        overlayColor: "bg-orange-500",
        borderColor: "border-orange-600",
        title: "Van nul naar vol, binnen 3 weken",
        buttonText: "Built",
    },
    {
        id: 2,
        videoSrc: Vidio20,
        overlayColor: "bg-blue-500",
        borderColor: "border-blue-600",
        title: "Zacht in smaak, sterk in beeld",
        buttonText: "Roasta",
    },
    {
        id: 3,
        videoSrc: Vidio30,
        overlayColor: "bg-emerald-500",
        borderColor: "border-emerald-600",
        title: "Content die écht smaakt (en raakt)",
        buttonText: "Loco",
    },
];

const PrefixCards = () => {
    const videoRefs = useRef([]);

    const handleMouseEnter = (index) => {
        const video = videoRefs.current[index];
        if (video) video.play().catch(() => {});
    };

    const handleMouseLeave = (index) => {
        const video = videoRefs.current[index];
        if (video) video.pause();
    };

    return (
        <div className="relative py-20 px-5 max-w-7xl mx-auto">
            
            <div className="text-center lg:text-left mb-20 sm:mb-40 lg:mb-48">
                
                <h2 className="text-5xl md:text-6xl lg:text-9xl font-bold">
                    Content dat scoort.
                </h2>
                
                <p className="mt-6 text-2xl max-w-2xl mx-auto lg:mx-0 font-bold opacity-90">
                    Wij vertellen jouw verhaal. Op een manier die écht past bij jouw doelgroep. 
                    Met creatieve content die werkt en het verschil maakt.
                </p>

                <div className="flex justify-center lg:justify-start mt-8">
                    <button 
                        className="group flex items-center gap-3 bg-white border-4 border-black/80 rounded-3xl px-8 py-4 text-[20px] font-bold shadow-sm
                                   transition-all duration-500 hover:rotate-[-15deg] hover:shadow-xl"
                    >
                        Bekijk al ons werk
                        <div className="w-9 h-9 bg-black rounded-2xl flex items-center justify-center text-white text-xl transition-transform group-hover:rotate-45">
                            →
                        </div>
                    </button>
                </div>
            </div>

            <div className="relative flex flex-col md:flex-row justify-center items-start gap-10 md:gap-14">
                {cardsData.map((card, index) => (
                    <div
                        key={card.id}
                        className={`group relative w-full max-w-[340px] overflow-hidden rounded-2xl border-8 ${card.borderColor} shadow-2xl transition-all duration-500 hover:scale-[1.03]
                            ${index === 0 ? 'md:-translate-y-2' : ''}
                            ${index === 1 ? 'md:-translate-y-16' : ''}
                            ${index === 2 ? 'md:-translate-y-28' : ''}
                        `}
                        onMouseEnter={() => handleMouseEnter(index)}
                        onMouseLeave={() => handleMouseLeave(index)}
                    >
                        {/* Video */}
                        <div className="relative h-[420px] overflow-hidden">
                            <video
                                ref={(el) => (videoRefs.current[index] = el)}
                                src={card.videoSrc}
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Hover Overlay */}
                        <div className={`absolute bottom-0 left-0 right-0 ${card.overlayColor} 
                                        translate-y-full group-hover:translate-y-0 
                                        transition-transform duration-500 ease-out
                                        m-2 rounded-xl overflow-hidden`}>
                            <div className="p-6 text-white">
                                <p className="text-[17px] leading-tight font-medium">
                                    {card.title}
                                </p>

                                <div className="mt-8 flex items-center justify-between">
                                    <button className="bg-white text-black font-medium px-6 py-2.5 rounded-lg text-sm hover:bg-white/90 transition-colors">
                                        {card.buttonText}
                                    </button>
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl text-black group-hover:rotate-45 transition-transform duration-300">
                                        →
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <section className='my-30'>
                <h1 className='font-bold text-6xl'>These Brands got Hyped.</h1>
                <div className="mt-10 overflow-hidden">
    <div className="card-container flex gap-5">
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="card" className="w-full h-full object-cover" />
        </div>
        <div className="flex-shrink-0 h-[150px] w-[150px] rounded-2xl overflow-hidden border border-gray-300">
            <img src={Img1} alt="" className="w-full h-full object-cover" />
        </div>

    </div>
</div>
                {/* <div className='card-container border-2 border-red-400 flex gap-5 mt-10 p-5 rounded-2xl overflow-x-auto'>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                    <div className='border-2 border-blue-400 h-[150px] w-[150px] rounded-2xl overflow-hidden'>
                        <img src={Img1} alt="not found !" />
                    </div>
                </div> */}
            </section>
        </div>
    );
};

export default PrefixCards;