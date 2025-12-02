

import React, { useState } from 'react';


import HeroBanner from '../components/HeroBanner';
import GrillFinder from '../components/GrillFinder';
import PromoSlider from '../components/PromoSlider';
import CategorySection from '../components/CategorySection';
import ComplexGridSection from '../components/ComplexGridSection';
import TopProducts from '../components/TopProducts';
import ProGrills from '../components/ProGrills';
import WeberBrand from '../components/WeberBrand';
import WeberProducts from '../components/WeberProducts';
import FeaturesGrid from '../components/FeaturesGrid';
import PromoBanners from '../components/PromoBanners';
import Recipes from '../components/Recipes';
import Partners from '../components/Partners';
import TypeSelection from '../components/TypeSelection';
import QuickFilterModal from '../components/QuickFilterModal';

import iconGrill05 from '../assets/grill_icon-05 1.png';
import iconGrill05_1 from '../assets/grill_icon-05 1 (1).png';
import iconGrill07 from '../assets/grill_icon-07 1.png';
import iconGrill05_2 from '../assets/grill_icon-05 1 (2).png';
import iconGrill05_3 from '../assets/grill_icon-05 1 (3).png';
import iconGrill07_1 from '../assets/grill_icon-07 1 (1).png';
import iconGrill07_2 from '../assets/grill_icon-07 1 (2).png';
import iconGrill05_4 from '../assets/grill_icon-05 1 (4).png';
import iconGrill05_5 from '../assets/grill_icon-05 1 (5).png';
import iconGrill05_6 from '../assets/grill_icon-05 1 (6).png';
import iconGrill05_7 from '../assets/grill_icon-05 1 (7).png';
import iconGrill07_3 from '../assets/grill_icon-07 1 (3).png';
import iconGrill07_4 from '../assets/grill_icon-07 1 (4).png';
import iconGrill05_8 from '../assets/grill_icon-05 1 (8).png';
import iconGrill05_9 from '../assets/grill_icon-05 1 (9).png';
import iconGrill05_11 from '../assets/grill_icon-05 1 (11).png';
import iconGrill05_12 from '../assets/grill_icon-05 1 (12).png';
import iconGrill05_13 from '../assets/grill_icon-05 1 (13).png';
import iconGrill07_5 from '../assets/grill_icon-07 1 (5).png';
import iconGrill07_6 from '../assets/grill_icon-07 1 (6).png';
import iconGrill05_14 from '../assets/grill_icon-05 1 (14).png';
import iconGrill05_15 from '../assets/grill_icon-05 1 (15).png';



const grillCategories = [
  { name: 'Угольные грили', slug: 'ugolnie', img: iconGrill05, tag: 'Новые товары' },
  { name: 'Керамические грили', slug: 'keramicheskie', img: iconGrill05_1, tag: 'Новые товары' },
  { name: 'Модульные гриль кухни', slug: 'modulnie', img: iconGrill07, tag: 'Хит продаж' },
  { name: 'Газовые грили', slug: 'gazovie', img: iconGrill05_2, tag: 'Новые товары' },
  { name: 'Электрические грили', slug: 'electricheskie', img: iconGrill05_3, tag: 'Новые товары' },
];

const compactGrillCategories = [
  { name: 'Переносные грили', slug: 'perenosnie', img: iconGrill07_1, tag: 'Хит продаж' },
  { name: 'Угольные портативные', slug: 'ugolnie-portativnie', img: iconGrill07_2, tag: 'Хит продаж' },
  { name: 'Электрические портативные', slug: 'electric-portativnie', img: iconGrill05_4, tag: 'Новые товары' },
  { name: 'Газовые портативные', slug: 'gaz-portativnie', img: iconGrill05_5, tag: 'Новые товары' }
];

const equipmentData = [
  {
    items: [
      { name: 'Коптильни', slug: 'koptilni', img: iconGrill05_6, tag: 'Новые товары' },
      { name: 'Казаны', slug: 'kazani', img: iconGrill05_7, tag: 'Новые товары' }
    ]
  },
  {
    items: [
      { name: 'Шашлычницы', slug: 'shashlichnici', img: iconGrill07_3, tag: 'Хит продаж', isFullHeight: true }
    ]
  },
  {
    items: [
      { name: 'Голландские печи', slug: 'gollandskie-pechi', img: iconGrill07_4, tag: 'Новые товары', isFullHeight: true }
    ]
  }
];

const componentsData = [
  {
    items: [
      { name: 'Уличные обогреватели', slug: 'obogrevateli', img: iconGrill05_8, tag: 'Новые товары' },
      { name: 'Подставки и тележки', slug: 'podstavki', img: iconGrill05_9, tag: 'Новые товары' }
    ]
  },
  {
    items: [
      { name: 'Чаши для костра', slug: 'chashi', img: iconGrill05_15, tag: 'Новые товары' },
      { name: 'Столы камины', slug: 'stoli-kamini', img: iconGrill05_11, tag: 'Новые товары' }
    ]
  },
  {
    items: [
      { name: 'Настольные электрокамины', slug: 'elektrokamini', img: iconGrill07_5, tag: 'Хит продаж', isFullHeight: true }
    ]
  }
];

const accessoriesData = [
  {
    items: [
      { name: 'Аксессуары', slug: 'accessories', img: iconGrill05_12, tag: 'Новые товары' },
      { name: 'Фартуки и перчатки', slug: 'fartuki', img: iconGrill05_13, tag: 'Новые товары' }
    ]
  },
  {
    items: [
      { name: 'Уголь и розжиг', slug: 'ugol', img: iconGrill07_6, tag: 'Хит продаж', isFullHeight: true }
    ]
  },
  {
    items: [
      { name: 'Чистка и уход', slug: 'chistka', img: iconGrill05_14, tag: 'Новые товары' },
      { name: 'Газовые балоны', slug: 'baloni', img: iconGrill05_15, tag: 'Новые товары' }
    ]
  }
];


function Home() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="home-page">


      <HeroBanner />
      <GrillFinder onFindClick={() => setIsModalOpen(true)} />

      <PromoSlider />

      <CategorySection
        title="Грили"
        categories={grillCategories}
        columns={3}
      />
      <CategorySection
        title="Компактные грили"
        categories={compactGrillCategories}
        columns={4}
      />

      <ComplexGridSection
        title="Оборудование"
        columns={equipmentData}
      />
      <ComplexGridSection
        title="Комплектующие"
        columns={componentsData}
      />
      <ComplexGridSection
        title="Расходники и аксессуары"
        columns={accessoriesData}
      />




      <TopProducts />


      <WeberProducts />


      <ProGrills />

      <WeberBrand />



      <FeaturesGrid />
      <PromoBanners />

      <Recipes />
      <Partners />
      <TypeSelection />

      <QuickFilterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}

export default Home;