import React from 'react';
import Vidio from '../assets/vidio-1.mp4'; 
import Vidio2 from '../assets/vidio-2.mp4';

const HeroCards = () => {
    return (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 px-5 max-w-6xl mx-auto">
            
            {/* Card 1 - With Video */}
            <div className="group relative overflow-hidden rounded-3xl bg-[#2a8dfd] aspect-video shadow-xl 
                            transition-all duration-500 hover:rounded-2xl hover:scale-[1.02] hover:shadow-2xl">
                    <h1 className='text-5xl font-bold  absolute top-6 left-6 '>10M+</h1>

                <div className="absolute bottom-6 left-6">
                    <h3 className="text-2xl font-bold border-b-2 border-black">Organische views</h3>
                    <p className="text-sm opacity-90 font-bold">Groei door slimme content</p>
                </div>
            </div>

            {/* Card 2 - Static Image or another Video */}
            <div className="group relative overflow-hidden rounded-3xl bg-zinc-900 aspect-video shadow-xl 
                            transition-all duration-500 hover:rounded-2xl hover:scale-[1.02] hover:shadow-2xl">
                                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src={Vidio2} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
                <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-bold">Social Strategy</h3>
                    <p className="text-sm opacity-90">Data-driven creativity</p>
                </div>
            </div>

            {/* Card 3 - With Video (second video) */}
            <div className="group relative overflow-hidden rounded-3xl bg-[#6fc991] aspect-video shadow-xl 
                            transition-all duration-500 hover:rounded-2xl hover:scale-[1.02] hover:shadow-2xl">
                    <h1 className='text-5xl font-bold  absolute top-6 left-6 '>30+</h1>
                <div className="absolute bottom-6 left-6">
                    <h3 className="text-2xl font-bold border-b-2 border-black">Merken geholpen</h3>
                    <p className="text-sm opacity-90 font-bold">Van start-up tot multinational</p>
                </div>
            </div>

            {/* Card 4 - Static */}
            <div className="group relative overflow-hidden rounded-3xl bg-zinc-900 aspect-video shadow-xl 
                            transition-all duration-500 hover:rounded-2xl hover:scale-[1.02] hover:shadow-2xl">
                                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src={Vidio} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
                <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-bold">Brand Growth</h3>
                    <p className="text-sm opacity-90">From 0 to viral</p>
                </div>
            </div>

        </div>
    );
};

export default HeroCards;