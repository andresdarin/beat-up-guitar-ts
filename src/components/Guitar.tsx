import type { GuitarProps } from '../types/Guitar'

export const Guitar = ({ guitar, dispatch }: GuitarProps) => {

    const { name, description, image, price } = guitar

    return (
        <div className="col-md-6 col-lg-4 mb-5">
            <div className="product-card">
                <div className="card-badge">New Arrival</div>

                <div className="card-img-wrapper">
                     <img
                        className="img-fluid product-img"
                        src={`/img/${image}.jpg`}
                        alt={`Guitar ${name}`}
                    />
                </div>

                <div className="card-body">
                    <h3 className="card-title">{name}</h3>
                    <p className="card-desc">{description}</p>
                    <div className="card-footer">
                        <span className="price-tag">${price}</span>
                        <button
                            type="button"
                            className="btn btn-primary card-btn w-100"
                            onClick={() => dispatch({ type: 'ADD_TO_CART', payload: { item: guitar } })}
                        >
                            ADD TO CART
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
