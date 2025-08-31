import styles from './CartItem.module.css'
import useDeleteCartItem from './useDeleteCartItem';
import useUpdateCartItem from './useUpdateCartItem';

export default function CartItem({ item }) {

    const {deleteCartItem, isLoading: isDeleting} = useDeleteCartItem();
    const {updateCartItemQty, isLoading: isUpdating} = useUpdateCartItem();


    function handleInc(){
        const id = item.productId;
        updateCartItemQty({id, type:"increase"})
    }
    
    function handleDec(){
        const id = item.productId;
        updateCartItemQty({id, type:"decrease"})    }

    function handleDelete(){
        deleteCartItem(item.productId)
    }

    if(isDeleting || isUpdating) return <p className='loading'>Loading..</p>


    return (<>
        <div className={styles.cartItem}>
            <img src={item.image} alt='purse image' />
            <p>{item.name}</p>
            <div className={styles.qty}>
                <button onClick={handleDec} className={styles.btnDec}>-</button>
                <p>{item.qty}</p>
                <button onClick={handleInc}>+</button>
            </div>
            <p>{item.price}</p>
            <p>{item.totPrice}</p>
            <button onClick={handleDelete} className={styles.delete}>Delete</button>
        </div>
        <hr className={styles.separator} />

    </>
    )
}
