import React from 'react'
import { useParams } from 'react-router-dom'
import { data } from '../data/data';
import styles from './Product.module.css'
import Rating from '../features/Rating/Rating';
import BackButton from '../ui/BackButton';
import useAddToCart from '../features/Cart/useAddToCart';

export default function Product() {
    const { productId } = useParams();
    const product = data.find((item) => item.id === Number(productId));
    const {addToCart, isLoading} = useAddToCart();

    function handleAddItem() {
        addToCart(product);
    }
    if( isLoading) return <p className='loading'>Loading..</p>


    return (
        <div className={styles.product}>
            <BackButton/>
            <div className={styles.item}>
                <img src={product.image} alt='purse image' />
                <div className={styles.detail}>
                    <h3>{product.name}</h3>
                    <div className={styles.rate}>
                        <Rating />
                    </div>
                    <p>$ {product.price}</p>
                    <button onClick={handleAddItem}>Add to Cart</button>
                </div>
            </div>
        </div>
    )
}
