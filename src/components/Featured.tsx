import type { FC } from 'react';
import { FaPlay } from 'react-icons/fa';

export const Featured: FC = () => {
    return (
        <section className="featured-section">
            <div className="smoke-effect"></div>
            <div className="lighting-effect"></div>

            <div className="container-xl featured-content">
                <div className="featured-text">
                    <h2 className="glitch-text" data-text="LOUD IS BETTER">LOUD IS BETTER</h2>
                    <p className="featured-description">
                        The new Signature Series. Pure tone. Unapologetic power.
                    </p>
                    <button className="btn btn-primary play-btn">
                        <FaPlay className="me-2" /> Watch the Film
                    </button>
                </div>

                <div className="featured-product">
                     <img src="/img/guitarra_09.jpg" alt="Signature Series" className="featured-img" />
                </div>
            </div>
        </section>
    );
};
