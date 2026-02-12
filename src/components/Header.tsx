import { useMemo, type FC } from "react";
import type { HeaderProps } from "../types/Header";
import { FaShoppingCart, FaTrash, FaPlus, FaMinus } from "react-icons/fa";

export const Header: FC<HeaderProps> = ({ cart, dispatch }) => {

    const isEmpty = useMemo(() => cart.length === 0, [cart]);
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.quantity * item.price), 0), [cart]);

    return (
        <header className="header-section">
            <div className="container-xl">
                <nav className="nav-bar">
                    <div className="logo">
                        <img src="/img/logo.svg" alt="GuitarLA Logo" />
                    </div>

                    <div className="cart-container">
                        <button className="cart-btn">
                            <FaShoppingCart size={24} color="var(--color-neon-blue)" />
                            {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
                        </button>

                        <div className="cart-dropdown">
                            {isEmpty ? (
                                <p className="text-center p-4">Your cart is empty</p>
                            ) : (
                                <>
                                    <table className="cart-table">
                                        <thead>
                                            <tr>
                                                <th>Image</th>
                                                <th>Name</th>
                                                <th>Price</th>
                                                <th>Qty</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {cart.map(item => (
                                                <tr key={item.id}>
                                                    <td>
                                                        <img
                                                            className="cart-img"
                                                            src={`/img/${item.image}.jpg`}
                                                            alt={item.name} />
                                                    </td>
                                                    <td>{item.name}</td>
                                                    <td className="fw-bold text-neon">
                                                        ${item.price}
                                                    </td>
                                                    <td className="qty-controls">
                                                        <button
                                                            type="button"
                                                            className="btn-icon"
                                                            onClick={() => dispatch({ type: 'DECREASE_QUANTITY', payload: { id: item.id } })}
                                                        >
                                                            <FaMinus size={10} />
                                                        </button>
                                                        <span>{item.quantity}</span>
                                                        <button
                                                            type="button"
                                                            className="btn-icon"
                                                            onClick={() => dispatch({ type: 'INCREASE_QUANTITY', payload: { id: item.id } })}
                                                        >
                                                            <FaPlus size={10} />
                                                        </button>
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="btn-icon btn-danger"
                                                            type="button"
                                                            onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: { id: item.id } })}
                                                        >
                                                            <FaTrash size={14} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <div className="cart-footer">
                                        <p className="text-end">Total: <span className="fw-bold text-neon">${cartTotal}</span></p>
                                        <button
                                            className="btn btn-primary w-100"
                                            onClick={() => dispatch({ type: 'CLEAR_CART' })}
                                        >
                                            Clear Cart
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                <div className="hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title text-glow">
                            SONIC<br/>
                            <span className="neon-text">REVOLUTION</span>
                        </h1>
                        <p className="hero-subtitle">
                            Unleash your sound with our premium collection of electric guitars.
                            Engineered for tone, built for speed.
                        </p>
                        <button className="btn btn-primary hero-cta">Explore Collection</button>
                    </div>
                    <div className="hero-image-wrapper">
                         {/* Using CSS to handle the image and shadow/glow */}
                         <img className="hero-guitar-img" src="/img/guitarra_04.jpg" alt="Featured Guitar" />
                         <div className="hero-shadow"></div>
                    </div>
                </div>
            </div>
        </header>
    );
}
