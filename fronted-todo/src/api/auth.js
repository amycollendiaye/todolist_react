import api from "./api.js"
 const authService={
    login:async (email,password)=>{
        const response= await api.post("/auth/login",{login:email,pwd:password})
        localStorage.setItem('accessToken',response.accessToken)
        localStorage.setItem('refreshToken',response.data.refreshtoken)
        localStorage.setItem('user',response.newuser)
         return response


    },
    logout:()=>  {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refeshToken")
        localStorage.removeItem("user")

    },

    getCurrentUser:()=>{
        return JSON.parse(localStorage.getItem("user"))
    }
}
export default authService