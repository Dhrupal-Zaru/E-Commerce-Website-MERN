import { useQuery } from '@tanstack/react-query'
import { getCart } from '../../services/cartAPIs'

export default function useCart() {
    const {data: cartData, isLoading:isLoadingCart} = useQuery({
        queryKey:['cart'],
        queryFn: getCart
    });
    return {cartData, isLoadingCart}
}
