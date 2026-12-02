import api from './api';
const root='/territorial';
export const getData=async(path,params)=>(await api.get(root+path,{params})).data.data;
export const saveData=async(path,data,method='post')=>(await api[method](root+path,data)).data.data;
export const errorMessage=e=>e.response?.data?.message||'No fue posible completar la operación.';
