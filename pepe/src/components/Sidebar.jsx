

import React from 'react';
import './Sidebar.css'; 

function Sidebar() {
  return (
    <aside className="sidebar">
     
      <div className="filter-block">
        <h3>Категории</h3>
        <ul className="category-list">
          <li><a href="#">Угольные грили <span>(42)</span></a></li>
          <li><a href="#">Керамические грили <span>(10)</span></a></li>
          <li><a href="#">Модульные гриль кухни <span>(15)</span></a></li>
          <li><a href="#">Печи и коптильни <span>(10)</span></a></li>
          <li><a href="#">Уличное оборудование <span>(65)</span></a></li>
          <li><a href="#">Аксессуары <span>(117)</span></a></li>
          <li><a href="#">Подарочные сертификаты <span>(1)</span></a></li>
        </ul>
      </div>
      
     
      <div className="filter-block">
        <h3>Фильтр</h3>
        <div className="price-filter">
          <label>Цена</label>
          <div className="price-inputs">
            <input type="text" defaultValue="18 900" />
            <span>-</span>
            <input type="text" defaultValue="593 999" />
          </div>
         
        </div>
      </div>
      
   
      <div className="filter-block">
        <h4>Производитель</h4>
        <ul className="checkbox-list">
          <li><label><input type="checkbox" /> Broil King <span>(1)</span></label></li>
          <li><label><input type="checkbox" /> Char-Broil <span>(1)</span></label></li>
          <li><label><input type="checkbox" /> Gozney <span>(2)</span></label></li>
          <li><label><input type="checkbox" /> Napoleon <span>(6)</span></label></li>
          <li><label><input type="checkbox" /> OONI <span>(5)</span></label></li>
          <li><label><input type="checkbox" /> Oklahoma Joe's <span>(1)</span></label></li>
          <li><label><input type="checkbox" /> Pit Boss <span>(5)</span></label></li>
          <li><label><input type="checkbox" /> Weber <span>(15)</span></label></li>
        </ul>
      </div>

     
      <div className="filter-block">
        <h4>Рабочая решетка</h4>
        <ul className="checkbox-list">
          <li><label><input type="checkbox" /> Нержавеющая сталь <span>(13)</span></label></li>
         
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;