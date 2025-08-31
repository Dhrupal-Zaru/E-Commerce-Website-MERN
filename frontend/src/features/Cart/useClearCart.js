import { useMutation, useQueryClient } from "@tanstack/react-query"
import {  clearCart as clearCartAPI } from "../../services/cartAPIs"

export default function useClearCart() {
    const queryClient = useQueryClient();
    const {mutate: clearCart, isLoading} = useMutation({
        mutationFn:clearCartAPI,
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:['cart']
            })
        }
    })
    return {clearCart,isLoading}
}

