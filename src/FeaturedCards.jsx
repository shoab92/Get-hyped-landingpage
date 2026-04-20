import React from 'react';

const featuredData = [
    {
        id: 1,
        title: "Short-form Video",
        description: "Content that stops the scroll",
        image: "/images/card1.jpg",
        color: "bg-purple-600",
    },
    {
        id: 2,
        title: "Social Strategy",
        description: "From zero to viral",
        image: "/images/card2.jpg",
        color: "bg-pink-600",
    },
    {
        id: 3,
        title: "UGC Campaigns",
        description: "Real people, real results",
        image: "/images/card3.jpg",
        color: "bg-amber-600",
    },
    {
        id: 4,
        title: "Brand Growth",
        description: "Scale with confidence",
        image: "/images/card4.jpg",
        color: "bg-emerald-600",
    },
];

const FeaturedCards = () => {
    return (
        <div className="relative py-20 space-y-10">

            {featuredData.map((card, index) => (
                <div
                    key={card.id}
                    className="sticky transition-all duration-500"
                    style={{
                        top: "80px",
                        zIndex: index + 1,   // ✅ IMPORTANT: increasing = new card comes ON TOP
                    }}
                >
                    <div
                        className={`${card.color} text-white rounded-3xl overflow-hidden shadow-2xl
                        h-[80vh] md:h-[85vh] flex items-center justify-center`}
                    >
                        <div className="text-center px-6 md:px-10">
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">
                                {card.title}
                            </h2>
                            <p className="text-lg md:text-2xl opacity-90">
                                {card.description}
                            </p>

                            <img
                                src={card.image}
                                alt={card.title}
                                className="mt-8 md:mt-10 rounded-2xl mx-auto shadow-xl max-w-full"
                            />
                        </div>
                    </div>
                </div>
            ))}

        </div>
    );
};

export default FeaturedCards;