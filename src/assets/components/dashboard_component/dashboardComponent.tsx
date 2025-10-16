// DashboardComponent.jsx

import {
  Home,
  BarChart3,
  CalendarDays,
  DollarSign,
  ShoppingCart,
  PackageCheck,
  PackageOpen,
} from "lucide-react";

interface Pedido {
  id: number;
  cliente: string;
  data: string;
  total: number;
  status: "Pendente" | "Enviado" | "Entregue";
}

const pedidos: Pedido[] = [
  {
    id: 101,
    cliente: "João Silva",
    data: "2025-07-20",
    total: 350.0,
    status: "Pendente",
  },
  {
    id: 102,
    cliente: "Maria Santos",
    data: "2025-07-18",
    total: 220.0,
    status: "Enviado",
  },
  {
    id: 103,
    cliente: "Carlos Lima",
    data: "2025-07-15",
    total: 580.5,
    status: "Entregue",
  },
  {
    id: 103,
    cliente: "Carlos Lima",
    data: "2025-07-15",
    total: 580.5,
    status: "Entregue",
  },
  {
    id: 103,
    cliente: "Carlos Lima",
    data: "2025-07-15",
    total: 580.5,
    status: "Entregue",
  },
  {
    id: 103,
    cliente: "Carlos Lima",
    data: "2025-07-15",
    total: 580.5,
    status: "Entregue",
  },
  {
    id: 103,
    cliente: "Carlos Lima",
    data: "2025-07-15",
    total: 580.5,
    status: "Entregue",
  },
  {
    id: 103,
    cliente: "Carlos Lima",
    data: "2025-07-15",
    total: 580.5,
    status: "Entregue",
  },
  {
    id: 103,
    cliente: "Carlos Lima",
    data: "2025-07-15",
    total: 580.5,
    status: "Entregue",
  },
];

const stats = [
  {
    title: "Produtos Ativos",
    icon: <ShoppingCart className="w-6 h-6 text-blue-500" />,
    value: 128,
  },
  {
    title: "Pedidos Pendentes",
    icon: <PackageOpen className="w-6 h-6 text-orange-500" />,
    value: 42,
  },
  {
    title: "Pedidos Concluidos",
    icon: <PackageCheck className="w-6 h-6 text-green-500" />,
    value: 15,
  },
];

export default function DashboardComponent() {
  return (
    <div className="w-full bg-gray-100 p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-2">
          <Home className="w-6 h-6 text-[#eb9234]" />
          <span>Dashboard</span>
        </h1>
        <p className="text-gray-500 mt-1">Resumo atividades</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center space-x-4"
          >
            <div className="bg-gray-100 p-3 rounded-full">{stat.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <h3 className="text-xl font-semibold text-gray-800">
                {stat.value}
              </h3>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-[#eb9234]" />
          <span>Ultimos pedidos</span>
        </h2>
        <div className="w-full text-gray-600">
          <div className="w-full">
            <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
              {/* Cabeçalho apenas para telas maiores */}
              <div className="hidden md:grid grid-cols-5 gap-4 bg-gray-50 p-4 text-sm font-semibold text-gray-700 border-b border-gray-100">
                <span>ID</span>
                <span>Cliente</span>
                <span>Data</span>
                <span>Total</span>
                <span>Status</span>
              </div>

              {/* Linhas */}
              {pedidos.map((pedido) => (
                <div
                  key={pedido.id}
                  className="md:grid md:grid-cols-5 gap-4 px-4 py-4 border-b border-gray-100 text-sm text-gray-800 hover:bg-gray-50 transition"
                >
                  {/* Mobile layout */}
                  <div className="md:hidden flex flex-col gap-2">
                    <div className="flex justify-between text-gray-600">
                      <span className="font-medium">ID</span>
                      <span className="text-gray-800 font-medium">
                        #{pedido.id}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cliente</span>
                      <span className="truncate">{pedido.cliente}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 flex items-center gap-1">
                        <CalendarDays className="w-4 h-4" /> Data
                      </span>
                      <span>{pedido.data}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 flex items-center gap-1">
                        <DollarSign className="w-4 h-4" /> Total
                      </span>
                      <span>R$ {pedido.total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status</span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${
                          pedido.status === "Pendente"
                            ? "bg-yellow-50 text-yellow-700"
                            : pedido.status === "Enviado"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-green-50 text-green-700"
                        }`}
                      >
                        {pedido.status}
                      </span>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:block text-gray-600 font-medium">
                    #{pedido.id}
                  </div>
                  <div className="hidden md:block truncate">
                    {pedido.cliente}
                  </div>
                  <div className="hidden md:flex items-center gap-1 text-gray-500">
                    <CalendarDays className="w-4 h-4" />
                    {pedido.data}
                  </div>
                  <div className="hidden md:flex items-center gap-1 text-gray-500">
                    <DollarSign className="w-4 h-4" />
                    R$ {pedido.total.toFixed(2)}
                  </div>
                  <div className="hidden md:block">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        pedido.status === "Pendente"
                          ? "bg-yellow-50 text-yellow-700"
                          : pedido.status === "Enviado"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-green-50 text-green-700"
                      }`}
                    >
                      {pedido.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/*
      <footer className="mt-10 flex justify-end space-x-4 text-sm text-gray-500">
        <button className="flex items-center space-x-1 hover:text-blue-600">
          <Settings className="w-4 h-4" />
          <span>Configurações</span>
        </button>
        <button className="flex items-center space-x-1 hover:text-red-600">
          <LogOut className="w-4 h-4" />
          <span>Sair</span>
        </button>
      </footer>*/}
    </div>
  );
}
