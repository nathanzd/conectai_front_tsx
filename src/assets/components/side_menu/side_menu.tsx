
import type React from "react"
import { useState,useEffect } from "react"
import {
  Home,
  Users,
  Settings,
  FileText,
  BarChart3,
  Mail,
  ChevronLeft,
  ChevronRight,
  LogOut,
  PackageCheck,
} from "lucide-react"

interface MenuItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
  badge?: string
}

interface SideMenuProps {
  className?: string,
  activeItem: string;
  setItem: React.Dispatch<React.SetStateAction<string>>
}

const menuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <Home className="w-5 h-5" />,
    href: "/dashboard",
  },
  {
    id: "empresa",
    label: "Empresa",
    icon: <BarChart3 className="w-5 h-5" />,
    href: "/company",
  },
  {
    id: "produtos",
    label: "Produtos",
    icon: <FileText className="w-5 h-5" />,
    href: "/documents",
  },
   {
    id: "pedidos",
    label: "Pedidos",
    icon: <PackageCheck className="w-5 h-5" />,
    href: "/orders",
  },
  {
    id: "users",
    label: "Usuarios",
    icon: <Users className="w-5 h-5" />,
    href: "/users",
    badge: "12",
  },
  {
    id: "messages",
    label: "Messages",
    icon: <Mail className="w-5 h-5" />,
    href: "/messages",
    badge: "3",
  },
]

interface Profile {
    acess_token:string,
  user:{
    id: number
  nome: string
  email: string
  tipo_usuario: number
  }
}

function getIniciais(texto:string) {
  if (!texto) return "";

  const palavras = texto.trim().split(/\s+/);
  const iniciais = palavras.map(p => p[0].toUpperCase());

  return (iniciais[0] || "") + (iniciais[1] || "");
}

function logout(){
    localStorage.removeItem("profile");
    window.location.reload();

}

export default function SideMenu({ className = "" , activeItem , setItem }: SideMenuProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  //const [activeItem, setItem] = useState("dashboard")
  const [profile, setProfile] = useState<Profile | null>(null);

useEffect(() => {
  const profileInfo = localStorage.getItem("profile");
  if (profileInfo) {
    try {
      const info = JSON.parse(profileInfo);
      setProfile(info);
    } catch (e) {
      console.error("Erro ao parsear o profile:", e);
    }
  }
}, []);
  return (
    <div
      className={`bg-gray-900 text-white transition-all duration-300 ease-in-out min-h-screen flex flex-col ${
        isCollapsed ? "w-18" : "w-64"
      } ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#eb9234] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="font-semibold text-lg">ConectAI</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-gray-700 transition-colors"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setItem(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${
                  activeItem === item.id
                    ? "bg-[#eb9234] text-white"
                    : "text-gray-300 hover:bg-[#eb9234]/20 hover:text-white"
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{item.badge}</span>
                    )}
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile */}
      {!isCollapsed && (
        <div className="border-t border-gray-700 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-sm">{getIniciais(`${profile?.user.nome}`)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{`${profile?.user.nome}`}</p>
              <p className="text-xs text-gray-400 truncate">{`${profile?.user.email}`}</p>
            </div>
          </div>
        </div>
      )}

      {/* Settings and Logout */}
      <div className="border-t border-gray-700 p-4 mt-auto">
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setItem("settings")}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${
                activeItem === "settings"
                  ? "bg-[#eb9234] text-white"
                  : "text-gray-300 hover:bg-[#eb9234]/20 hover:text-white"
              }`}
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span className="flex-1 text-left">Configurações</span>}
            </button>
          </li>
          <li>
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors">
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span onClick={logout} className="flex-1 text-left">Logout</span>}
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}
