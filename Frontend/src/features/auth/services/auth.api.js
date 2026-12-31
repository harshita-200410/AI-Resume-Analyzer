// API LAYER - creating 4 functions which will interact with our 4 backend auth api

import axios from "axios";

//export so that it can be used in other files. 

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
})

export async function register({ username, email, password}) {

    try {
       const response = await api.post("/api/auth/register", {
        username, email, password
    })
        return response.data

    } catch(err) {
        console.log(err)
    }
}

export async function login({ email, password}) {

    try{
        const response = await api.post("/api/auth/login", {
            email, password
        })

        return response.data

    }catch(err) {
        console.log(err)
    }
}

export async function logout() {
    try{

        const response = await api.get("/api/auth/logout")

        return response.data

    }catch(err) {
        console.log(err)
    }
}

export async function getme() {
    try{
        const response = await api.get("/api/auth/get-me")

        return response.data

    } catch(err) {
        console.log(err)
    }
}