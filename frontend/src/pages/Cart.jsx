import styles from './Cart.module.css'
import CartItem from '../features/Cart/CartItem';
import BackButton from '../ui/BackButton';
import useCart from '../features/Cart/useCart';
import useClearCart from '../features/Cart/useClearCart';

export default function Cart() {
    const { cartData, isLoadingCart } = useCart();
    const cart = cartData?.items;
    const total = cartData?.totCartPrice;

    const { clearCart, isLoading } = useClearCart();

    function handleClearCart() {
        clearCart();
    }

    if (isLoadingCart || isLoading) return <p className='loading'>Loading..</p>


    return (
        <div className={styles.cart}>
            <div className={styles.header}>
                <BackButton />
                <h2>Cart Overview</h2>
            </div>
            {cart.length === 0 ?
                <p className={styles.empty}>Your cart is empty</p>
                :<>
                    <div className={styles.table}>
                        <p>Product Image</p>
                        <p>Name</p>
                        <p className={styles.quantity}>Quantity</p>
                        <p>Price</p>
                        <p>Total Price</p>
                    </div>
                    <hr className={styles.separator} />
                    {cart.map((item) => <CartItem item={item} key={item.productId} />)}
                    <div className={styles.total}>
                        <p>Total Amount:</p>
                        <p><strong>{total}</strong></p>
                    </div>
                    <div className={styles.clear}>
                        <button onClick={handleClearCart}>Clear Cart</button>
                    </div>
                </>
            }
        </div>
    )
}
