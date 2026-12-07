import axios from "axios";
const api=axios.create({baseURL:"/api",timeout:60000,withCredentials:true,headers:{"X-SIG-CSRF":"1"}});
api.interceptors.response.use(r=>r,error=>{if(error.response?.status===401)window.dispatchEvent(new Event("sig-zmt-session-expired"));return Promise.reject(error);});
export default api;
