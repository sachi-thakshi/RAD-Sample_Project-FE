import api from "./api"

export const login = async (username:string, password:string) => {
    const response = await api.post("/auth/login", {email: username, password })
    
    return response.data
}

export const register = async ( firstname:string, lastname:string, email:string, password:string) => {
    const response = await api.post("/auth/register", {firstname,lastname,email, password})
    
    return response.data 
}

export const getMyDetails = async () => {
    const response = await api.get("/auth/me")

    return response.data
}

export const refreshTokens = async (refreshToken:string) => {
    const response = await api.post("/auth/refresh" , {token:refreshToken})

    return response.data
}