import React from 'react';

const ClientMarquee = () => {
  const clients = ['VOGUE', 'SPOTIFY', 'GOOGLE', 'AIRBNB', 'NIKE', 'NETFLIX', 'TESLA', 'ADIDAS'];
  
  return (
    <div className="w-full overflow-hidden bg-brand-light/20 border-y border-brand-dark/5 py-6 md:py-10">
      <div className="flex w-[200%] animate-marquee">
        {[...Array(2)].map((_, i) => (
            <div key={i} className="flex w-1/2 justify-around items-center">
                {clients.map((brand, idx) => (
                     <span key={idx} className="text-xl md:text-3xl font-bold text-brand-dark/20 hover:text-brand-primary/60 transition-colors uppercase tracking-[0.2em] font-sans cursor-default">
                        {brand}
                     </span>
                ))}
            </div>
        ))}
      </div>
    </div>
  );
};
export default ClientMarquee;