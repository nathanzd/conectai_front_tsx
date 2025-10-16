import SideMenu from "../side_menu/side_menu";

import { Navigate } from "react-router-dom";

export default function Page() {
   
   const profileInfo = localStorage.getItem("profile");
   
    if (profileInfo) {
    const info = JSON.parse(profileInfo);
    console.log(info.nome); // Nathan
    }else{
        return <Navigate to="/login" replace />;
    }
  return <>
    <SideMenu/>
    
  </>;
}
