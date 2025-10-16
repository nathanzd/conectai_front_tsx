import React from "react";
import { PackageCheck, PackageOpen, PackageX } from "lucide-react";

export interface Product {
  id: number;
  nome: string;
  preco: number;
  desc: string;
  cnpj?: string;
  status: "ativo" | "pendente" | "inativo";
}

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Lista de Produtos
      </h2>

      {/* Cabeçalho */}
      <div className="grid grid-cols-4 gap-4 px-3 py-2 text-gray-500 font-medium border-b border-gray-200">
        <span>Produto</span>
        <span>Preço</span>
        <span>Descrição</span>
        <span>ID</span>
      </div>

      <ul className="divide-y divide-gray-200">
        {products.map((product) => {
          let Icon;
          let iconColor;

          switch (product.status) {
            case "ativo":
              Icon = PackageCheck;
              iconColor = "text-green-500";
              break;
            case "pendente":
              Icon = PackageOpen;
              iconColor = "text-orange-500";
              break;
            case "inativo":
            default:
              Icon = PackageX;
              iconColor = "text-gray-500";
          }

          return (
            <li
              key={product.id}
              className="grid grid-cols-4 gap-4 p-3 items-center hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2">
                <Icon className={`w-5 h-5 ${iconColor}`} />
                <span className="text-gray-700 font-normal">
                  {product.nome}
                </span>
              </div>
              <span className="text-gray-500 text-sm">
                {product.preco || "—"}
              </span>
              <span className="text-gray-500 text-sm">
                {product.desc || "—"}
              </span>
              <span className="text-gray-500 text-sm">{product.id || "—"}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
