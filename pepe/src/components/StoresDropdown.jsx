

import React from 'react';
import './StoresDropdown.css'; 


const stores = [
  {
    city: 'Москва, Каширское шоссе',
    address: 'ТЦ «Каширский двор»',
    metro: 'м. Каширская'
  },
  {
    city: 'Москва, Волгоградский пр-т',
    address: 'ул. Остаповский проезд, 13',
    metro: 'м. Волгоградский проспект'
  },
  {
    city: 'Москва, Новорижское шоссе',
    address: 'ТЦ «ЮНИМОЛЛ»',
    metro: 'м. Строгино'
  },
  {
    city: 'Москва, на Ленинском',
    address: 'ТЦ «Путилково»',
    metro: 'м. Тушинская (Митино)'
  },
  {
    city: 'Санкт-Петербург, Уткина Заводь',
    address: 'ТЦ «МЕГА»',
    metro: 'ул. Дыбенко, Ломоносовская'
  }
];

function StoresDropdown() {
  return (
    <div className="stores-dropdown">
      {stores.map((store) => (
        <a href="#" className="store-item" key={store.city}>
          <strong>{store.city}</strong>
          <small>{store.address}</small>
          <small>{store.metro}</small>
        </a>
      ))}
      <a href="#" className="stores-all-link">
        Показать все
      </a>
    </div>
  );
}

export default StoresDropdown;