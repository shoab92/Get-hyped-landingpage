import React from 'react';
import model from '../assets/model.png';

const Featured = () => {
    return (
        <div className='mt-[100px] p-10 text-center'>
            <section>
                <h1 className='text-3xl md:text-5xl sm:text-2xl font-bold'>Wij maken content die opvalt. <br />  Die blijft hangen. Die jouw doelgroep <br /> raakt en jouw merk in beweging <br /> brengt. Snel, krachtig en energiek.</h1>
            </section>
            <section className=" mt-20 mx-auto px-5 md:px-0">
    <div className="flex flex-col md:flex-row gap-10 md:gap-60 justify-center items-center">
                <img 
            className="rounded-2xl h-[150px] w-auto object-contain" 
            src={model} 
            alt="404 not Found !!" 
        />
                <div className="p-5 md:p-0 text-center md:text-left max-w-md">
            <h1 className="text-base md:text-lg leading-relaxed">
                We stoppen niet bij mooie plaatjes en vette beelden. 
                We maken het meetbaar. Zo weet je precies wat werkt en wat niet. 
                Nooit meer content zonder strategie. Nooit meer content zonder resultaat.
            </h1>
<button 
    className="mt-10 group flex items-center gap-2.5 bg-white border-4 border-black/80 rounded-3xl 
               px-5 py-2.5 text-base font-bold shadow-sm
               transition-all duration-500 hover:rotate-[-15deg] hover:shadow-xl"
>
    Bekijk al ons werk
    
    <div className="w-7 h-7 bg-black rounded-xl flex items-center justify-center text-white text-lg transition-transform group-hover:rotate-45">
        →
    </div>
</button>
            
            {/* <button className="btn btn-secondary border-2 border-black bg-white mt-5">
                Leer ons Kennen
            </button> */}
        </div>
        
    </div>
</section>

        </div>
    );
};

export default Featured;