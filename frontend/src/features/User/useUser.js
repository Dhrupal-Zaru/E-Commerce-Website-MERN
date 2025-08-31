import { useQuery } from '@tanstack/react-query'
import { getUser } from '../../services/userAPIs';

export default function useUser() {
    const {data: currentUser, isLoading:isLoadingUser} = useQuery({
        queryKey:['user'],
        queryFn: getUser
    });
    return {currentUser, isLoadingUser}
}
