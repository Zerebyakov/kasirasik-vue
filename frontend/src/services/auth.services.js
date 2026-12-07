import api from "./api"

export const authService = {
    async login(credentials){
        const response = await api.post(
            "/kasir/auth/login/",
            credentials
        );

        return response.data;
    },

    async logout(){
        const response = await api.post(
            "/kasir/auth/logout/"
        );
        
        return response.data;
    },

    async getCurrentUser(){
        const response = await api.get(
            "/kasir/me/"
        );
        
        return response.data;
    } 
}

