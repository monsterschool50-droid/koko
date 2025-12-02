

import React from 'react';
import { Link } from 'react-router-dom';
import './MegaMenu.css';


import brandOoni from '../assets/Screenshot 2025-11-22 141249.png';
import brandKamado from '../assets/Screenshot 2025-11-22 141254.png';
import brandCharBroil from '../assets/Screenshot 2025-11-22 141259.png';
import brandWeber from '../assets/Screenshot 2025-11-22 141304.png';
import brandMonolith from '../assets/Screenshot 2025-11-22 141310.png';


const brands = [
  { name: 'Ooni', img: brandOoni },
  { name: 'Kamado Joe', img: brandKamado },
  { name: 'Char-Broil', img: brandCharBroil },
  { name: 'Weber', img: brandWeber },
  { name: 'Monolith', img: brandMonolith },
];

function MegaMenu() {
  return (
    <div className="mega-menu">
      <div className="mega-menu-grid">


        <div className="menu-column">
          <Link to="/category/sale" className="menu-category main-category">Sale</Link>
          <Link to="/category/grili" className="menu-category main-category active">Грили</Link>
          <Link to="/category/brands" className="menu-category main-category">Бренды</Link>
          <Link to="/category/oborudovanie" className="menu-category main-category">Оборудование</Link>
          <Link to="/category/komplektuyushie" className="menu-category main-category">Комплектующие</Link>
          <Link to="/category/rashodniki" className="menu-category main-category">Расходники</Link>
          <Link to="/category/aksessuary" className="menu-category main-category">Аксессуары</Link>
          <Link to="/category/uslugi" className="menu-category main-category">Услуги</Link>
        </div>


        <div className="menu-column">
          <Link to="/category/ugolnie" className="menu-category sub-category active">Угольные грили</Link>
          <Link to="/category/gazovie" className="menu-category sub-category">Газовые грили</Link>
          <Link to="/category/keramicheskie" className="menu-category sub-category">Керамические грили</Link>
          <Link to="/category/electricheskie" className="menu-category sub-category">Электрические грили</Link>
          <Link to="/category/modulnie" className="menu-category sub-category">Модульные гриль кухни</Link>
          <Link to="/category/portativnie" className="menu-category sub-category">Портативные грили</Link>
        </div>


        <div className="menu-column">
          <Link to="/brand/weber" className="menu-category">Угольный гриль Weber</Link>
          <Link to="/brand/kamado-joe" className="menu-category">Угольный гриль Kamado Joe</Link>
          <Link to="/brand/char-broil" className="menu-category">Угольный гриль Char-Broil</Link>
          <Link to="/brand/broil-king" className="menu-category">Угольный гриль Broil King</Link>
          <Link to="/brand/ofyr" className="menu-category">Угольный гриль OFYR</Link>
          <Link to="/brand/oklahoma-joes" className="menu-category">Угольный гриль Oklahoma Joe's</Link>
        </div>


        <div className="menu-column brands-column">
          {brands.map(brand => (
            <Link to={`/brand/${brand.name.toLowerCase()}`} className="brand-logo-link" key={brand.name}>
              <img src={brand.img} alt={brand.name} />
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}

export default MegaMenu;