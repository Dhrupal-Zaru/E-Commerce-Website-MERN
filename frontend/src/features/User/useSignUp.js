import { useMutation } from "@tanstack/react-query"
import { signUp as signUpAPI } from "../../services/userAPIs";
import { useNavigate } from "react-router-dom";

export default function useAddToCart() {
    const navigate = useNavigate();
    const {mutate: signUp, isLoading} = useMutation({
        mutationFn:signUpAPI,
        onSuccess:()=>{
            navigate('/login');
            alert('Registerd Successfully!')
        }
        
    })
    return {signUp,isLoading}
}
