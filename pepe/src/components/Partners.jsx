

import React from 'react';
import './Partners.css';

// Импорт локалдык логотиптер
import partnerNapoleon from '../assets/Screenshot 2025-11-22 141249.png';
import partnerCharbroil from '../assets/Screenshot 2025-11-22 141254.png';
import partnerBigGreenEgg from '../assets/Screenshot 2025-11-22 141259.png';
import partnerBroilKing from '../assets/Screenshot 2025-11-22 141304.png';
import partnerMonolith from '../assets/Screenshot 2025-11-22 141310.png';


const partnersData = [
  { name: 'Napoleon', img: partnerNapoleon, url: 'https://www.napoleon.com/' },
  { name: 'Char-Broil', img: partnerCharbroil, url: 'https://www.charbroil.com/' },
  { name: 'Big Green Egg', img: partnerBigGreenEgg, url: 'https://www.biggreenegg.com/' },
  { name: 'Broil King', img: partnerBroilKing, url: 'https://www.broilkingbbq.com/' },
  { name: 'Monolith', img: partnerMonolith, url: 'https://monolith-grill.eu/' }
];

function Partners() {
  return (
    <section className="partners-section">
      <h2>Whogrill является официальным партнером</h2>
      
      <div className="partners-grid">
        {partnersData.map((partner) => (
          
         
          <a 
            href={partner.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="partner-card" 
            key={partner.name}
          >
            <img src={partner.img} alt={partner.name} className="partner-logo" />
          </a>
          
        ))}
      </div>
    </section>
  );
}

export default Partners;