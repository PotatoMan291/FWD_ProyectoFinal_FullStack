import {useEffect} from 'react';
import AppRoutes from "./routes/AppRoutes";

import { AuthProvider } from "./context/AuthContext";

export default function App() {
  useEffect(()=>{try{const p=JSON.parse(localStorage.getItem('sig-zmt-accessibility'));if(p){document.documentElement.dataset.sigTheme=['light','dark','contrast'].includes(p.theme)?p.theme:'light';document.documentElement.dataset.sigLarge=String(!!p.large);document.documentElement.dataset.sigMotion=String(!!p.motion)}}catch{}},[]);
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
