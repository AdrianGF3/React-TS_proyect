import React, { Dispatch } from 'react';
import type { Guitar } from '../types/index';
import type { CartActions } from '../reducers/cart-reducer';
 
interface GuitarProps {
    guitar: Guitar;
    dispatch: Dispatch<CartActions>;
};
 
const Guitar: React.FC<GuitarProps> = ({ guitar, dispatch }: GuitarProps) => {
    return (
        <div className="col-md-6 col-lg-4 my-4 row align-items-center">
            <div className="col-4">
                <img className="img-fluid" src={`img/${guitar.image}.jpg`} alt={`Imagen de la guitarra ${guitar.name}`} />
            </div>
            <div className="col-8">
                <h3 className="text-black fs-4 fw-bold text-uppercase">{guitar.name}</h3>
                <p>{guitar.description || 'Descripción no disponible'}</p>
                <p className="fw-black text-primary fs-3">${guitar.price}</p>
                <button type="button" className="btn btn-dark w-100"
                onClick={() => { dispatch({ type: 'add-to-cart', payload: { item: guitar} }) }}>
                    Agregar al Carrito
                </button>
            </div>
        </div>
    );
};
 
export default Guitar;