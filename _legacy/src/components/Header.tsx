import { useMemo, type FC } from "react";
import type { HeaderProps } from "../types/Header";
import styles from "./Header.module.css";

export const Header: FC<HeaderProps> = ({
    cart,
    dispatch }: HeaderProps) => {

    const isEmpty = useMemo(() => cart.length === 0, [cart]);
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.quantity * item.price), 0), [cart]);

    return (
        <header className={styles.headerContainer}>
            {/* Left Side */}
            <div className={styles.leftSide}>
                <nav className={styles.nav}>
                    <a href="#" className={styles.navLink}>Guitars</a>
                    <a href="#" className={styles.navLink}>Amps</a>
                    <a href="#" className={styles.navLink}>Sets</a>
                </nav>

                <div className={styles.numberSlider}>
                    <span className={styles.arrow}>▲</span>
                    <span>03</span>
                    <span className={styles.sliderActive}>04</span>
                    <span>05</span>
                    <span className={styles.arrow}>▼</span>
                </div>
            </div>

            {/* Right Side */}
            <div className={styles.rightSide}>
                 {/* Cart Component - Top Right */}
                 <div className={styles.cartContainer}>
                    <div className="carrito" style={{position: 'relative'}}>
                        <img
                            className="img-fluid"
                            src="/img/carrito.png"
                            alt="imagen carrito"
                            style={{ filter: 'invert(1)', cursor: 'pointer' }}
                        />

                        <div id="carrito" className="bg-white p-3" style={{ right: 0, left: 'auto', minWidth: '400px' }}>
                             {isEmpty ? (
                                    <p className="text-center text-dark">El carrito esta vacio</p>
                                ) : (
                                    <>
                                        <table className="w-100 table text-dark">
                                            <thead>
                                                <tr>
                                                    <th>Imagen</th>
                                                    <th>Nombre</th>
                                                    <th>Precio</th>
                                                    <th>Cantidad</th>
                                                    <th></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {cart.map(item => (
                                                    <tr key={item.id}>
                                                        <td>
                                                            <img
                                                                className="img-fluid"
                                                                src={`/img/${item.image}.jpg`}
                                                                alt="imagen guitarra" />
                                                        </td>
                                                        <td>{item.name}</td>
                                                        <td className="fw-bold">
                                                            ${item.price}
                                                        </td>
                                                        <td className="d-flex align-items-center gap-2">
                                                            <button
                                                                type="button"
                                                                className="btn btn-dark"
                                                                onClick={() => dispatch({ type: 'DECREASE_QUANTITY', payload: { id: item.id } })}
                                                            >
                                                                -
                                                            </button>
                                                            {item.quantity}
                                                            <button
                                                                type="button"
                                                                className="btn btn-dark"
                                                                onClick={() => dispatch({ type: 'INCREASE_QUANTITY', payload: { id: item.id } })}
                                                            >
                                                                +
                                                            </button>
                                                        </td>
                                                        <td>
                                                            <button
                                                                className="btn btn-danger"
                                                                type="button"
                                                                onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: { id: item.id } })}
                                                            >
                                                                X
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}

                                            </tbody>
                                        </table>
                                        <p className="text-end text-dark">Total pagar: <span className="fw-bold">${cartTotal}</span></p>
                                    </>
                                )}
                                <button className="btn btn-dark w-100 mt-3 p-2" onClick={() => dispatch({ type: 'CLEAR_CART' })}>Vaciar Carrito</button>
                        </div>
                    </div>
                 </div>

                 <div className={styles.heroContent}>
                     <h1 className={styles.title}>Vintage Replica</h1>
                     <h2 className={styles.subHeadline}>The Legend Returns</h2>
                     <p className={styles.description}>
                         Experience the raw power and iconic tone of the classic era.
                         Meticulously crafted for the modern shredder who demands
                         authenticity and style.
                     </p>
                     <span className={styles.price}>$2,499</span>
                     <button className={styles.buyButton}>Buy Now</button>
                 </div>

                 <div className={styles.socials}>
                     <a href="#" className={styles.socialLink}>Facebook</a>
                     <a href="#" className={styles.socialLink}>Instagram</a>
                     <a href="#" className={styles.socialLink}>Twitter</a>
                 </div>
            </div>

            {/* Center Image */}
            <img src="/img/guitarra_04.jpg" alt="Red Guitar" className={styles.guitarImage} />

        </header>
    );
}
