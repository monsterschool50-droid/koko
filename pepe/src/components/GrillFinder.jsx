

import React from 'react';
import './GrillFinder.css';

function GrillFinder({ onFindClick }) {

  const handleFind = (event) => {
    event.preventDefault();
    onFindClick();
  };

  return (
    <section className="grill-finder">
      <h3>Подберите гриль по своим требованиям</h3>

      <div className="finder-form">

        <select name="category">
          <option value="">Категория</option>
          <option value="ugolnie">Угольный гриль</option>
          <option value="gazovie">Газовый гриль</option>
        </select>

        <select name="type">
          <option value="">Тип</option>
          <option value="stacionarniy">Стационарный</option>
          <option value="perenosnoy">Переносной</option>
        </select>

        <select name="grate">
          <option value="">Рабочая решетка</option>
          <option value="chugun">Чугунная</option>
          <option value="stal">Нержавеющая сталь</option>
        </select>

        <select name="brand">
          <option value="">Производитель</option>
          <option value="weber">Weber</option>
          <option value="broil-king">Broil King</option>
          <option value="char-broil">Char-Broil</option>
        </select>

        <button type="button" className="find-button" onClick={handleFind}>
          Найти
        </button>
      </div>
    </section>
  );
}

export default GrillFinder;