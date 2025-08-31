import axios from 'axios';
const BASE_URL = "http://localhost:5000";

export async function addToCart(data) {
    const token = localStorage.getItem("auth-token")
    try {
        const res = await axios.post(`${BASE_URL}/cart/add-to-cart`, data, {headers:{Authorization: token}})
        return res.data;

    } catch (err) {
        console.error(err.response.data.message)
        alert(err.response.data.message)
    }
}
export async function getCart() {
    const token = localStorage.getItem("auth-token")
    try {
        const res = await axios.get(`${BASE_URL}/cart/get-cart`, {headers:{Authorization: token}})
        return res.data;

    } catch (err) {
        console.error(err.response.data.message)
    }
}


export async function updateCartItemQty({id, type}) {
    const token = localStorage.getItem("auth-token")
    try {
        const res = await axios.put(`${BASE_URL}/cart/update/${id}`, {type}, {headers:{Authorization: token}})
        return res.data;

    } catch (err) {
        console.error(err.response.data.message)
    }
}
export async function deleteCartItem(id) {
    const token = localStorage.getItem("auth-token")
    try {
        const res = await axios.delete(`${BASE_URL}/cart/delete/${id}`, {headers:{Authorization: token}})
        return res.data;

    } catch (err) {
        console.error(err.response.data.message)
    }
}
export async function clearCart() {
    const token = localStorage.getItem("auth-token")
    try {
        const res = await axios.delete(`${BASE_URL}/cart/delete-cart`, {headers:{Authorization: token}})
        return res.data;

    } catch (err) {
        console.error(err.response.data.message)
    }
}
