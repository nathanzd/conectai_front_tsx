import DashboardComponent from "../dashboard_component/dashboardComponent";
import EmpresaPage from "../EmpresaComponent/EmpresaPage";
import ProductsPage from "../ProductsPage/ProductsPage";
import SideMenu from "../side_menu/side_menu";
import { useState } from "react";

import { Navigate } from "react-router-dom";
export default function TestPage() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const profileInfo = localStorage.getItem("profile");

  if (profileInfo) {
    const info = JSON.parse(profileInfo);
    console.log(info.nome); // Nathan
  } else {
    return <Navigate to="/login" replace />;
  }

  const renderTela = () => {
    switch (activeItem) {
      case "dashboard":
        return <DashboardComponent />;
      case "empresa":
        return <EmpresaPage />;
      case "produtos":
        return <ProductsPage />;
      case "pedidos":
        return <h1>pedidos</h1>;
      case "users":
        return <h1>usuarios</h1>;
      case "messages":
        return <h1>mensage</h1>;
      case "settings":
        return <h1>settings</h1>;
      default:
        return <DashboardComponent />;
    }
  };

  return (
    <>
      <div className="flex">
        <SideMenu activeItem={activeItem} setItem={setActiveItem} />
        {renderTela()}
      </div>
    </>
  );
}
