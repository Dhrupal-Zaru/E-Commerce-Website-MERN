import { useMutation } from "@tanstack/react-query"
import { login as loginAPI } from "../../services/userAPIs";
import { useNavigate } from "react-router-dom";

export default function useAddToCart() {
    const navigate = useNavigate();
    const {mutate: login, isLoading} = useMutation({
        mutationFn:loginAPI,
        onSuccess:()=>{
            navigate('/');
        }
        
    })
    return {login,isLoading}
}
