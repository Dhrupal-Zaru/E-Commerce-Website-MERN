import axios from 'axios';
const BASE_URL = "http://localhost:5000";

export async function signUp(data) {
    try {
        const res = await axios.post(`${BASE_URL}/users/signup`, data)
        return res.data;

    } catch (err) {
        console.error(err.response.data.message)
    }
}

export async function login(data) {
    try {
        const res = await axios.post(`${BASE_URL}/users/login`, data)
        localStorage.setItem("auth-token", res.data.token);
        return res.data;

    } catch (err) {
        console.error(err.response.data.message)
    }
}
export async function getUser() {
    const token = localStorage.getItem("auth-token")
    try {
        const res = await axios.get(`${BASE_URL}/users/user`, { headers: { Authorization: token } })
        return res.data;

    } catch (err) {
        console.error(err.response.data.message)
    }
}
