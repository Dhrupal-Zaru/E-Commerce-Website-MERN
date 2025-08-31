import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addToCart as addToCartAPI } from "../../services/cartAPIs"

export default function useAddToCart() {
    const queryClient = useQueryClient();
    const {mutate: addToCart, isLoading} = useMutation({
        mutationFn:addToCartAPI,
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:['cart']
            })
        }
    })
    return {addToCart,isLoading}
}
