import { useMutation, useQueryClient } from "@tanstack/react-query"
import {  updateCartItemQty as updateCartItemQtyAPI } from "../../services/cartAPIs"

export default function useUpdateCartItem() {
    const queryClient = useQueryClient();
    const {mutate: updateCartItemQty, isLoading} = useMutation({
        mutationFn:updateCartItemQtyAPI,
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:['cart']
            })
        }
    })
    return {updateCartItemQty,isLoading}
}

