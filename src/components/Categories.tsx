import type { FC, CSSProperties } from 'react';

const categories = [
  { id: 1, name: 'ELECTRIC', img: 'guitarra_08', color: '#ff0055' }, // Red/Pink
  { id: 2, name: 'ACOUSTIC', img: 'guitarra_05', color: '#00f3ff' }, // Cyan
  { id: 3, name: 'BASS', img: 'guitarra_03', color: '#bd00ff' }, // Purple
  { id: 4, name: 'ACCESSORIES', img: 'guitarra_11', color: '#e99401' }, // Orange
];

export const Categories: FC = () => {
  return (
    <section className="categories-section container-xl">
      <h2 className="section-title text-center">EXPLORE <span className="neon-text">GEAR</span></h2>
      <div className="bento-grid">
        {categories.map((cat, index) => (
          <div key={cat.id} className={`bento-item item-${index + 1}`} style={{ '--item-color': cat.color } as CSSProperties}>
            <h3 className="bento-title">{cat.name}</h3>
            <div className="bento-content">
              <img src={`/img/${cat.img}.jpg`} alt={cat.name} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
