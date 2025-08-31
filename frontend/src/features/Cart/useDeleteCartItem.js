import { useMutation, useQueryClient } from "@tanstack/react-query"
import {  deleteCartItem as deleteCartItemAPI } from "../../services/cartAPIs"

export default function useDeleteCartItem() {
    const queryClient = useQueryClient();
    const {mutate: deleteCartItem, isLoading} = useMutation({
        mutationFn:deleteCartItemAPI,
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:['cart']
            })
        }
    })
    return {deleteCartItem,isLoading}
}

