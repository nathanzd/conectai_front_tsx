//import React, { useState, useEffect } from "react"
import { CirclePlus, Package, PackageX } from "lucide-react";
import { PackageCheck, PackageOpen } from "lucide-react";
import IndicadoresBlock from "../Blocks/IndicadoresBlock/IndicadoresBlock";
import ProductList from "../Blocks/ProductListBlock/ProductListBlock";
import ProductForm from "../Blocks/ProductFormBlock/ProductForm";
import { useState } from "react";
const stats = [
  {
    title: "Produtos Ativos",
    icon: <PackageCheck className="w-6 h-6 text-green-500" />,
    value: 15,
  },
  {
    title: "Produtos Pendente Inf.",
    icon: <PackageOpen className="w-6 h-6 text-orange-500" />,
    value: 42,
  },
  {
    title: "Produtos Inatios",
    icon: <PackageX className="w-6 h-6 text-gray-500" />,
    value: 15,
  },
];

/*
interface Empresa {
  id: number;
  nome: string;
  cnpj: string;
  endereco: string;
}*/

const products: Product[] = [
  {
    id: 1,
    nome: "Produto A",
    preco: 200,
    desc: "Teste",
    cnpj: "12.345.678/0001-01",
    status: "ativo",
  },
  {
    id: 2,
    nome: "Produto B",
    preco: 200,
    desc: "Teste",
    cnpj: "98.765.432/0001-02",
    status: "pendente",
  },
  { id: 3, nome: "Produto C", preco: 200, desc: "Teste", status: "inativo" },
];
export interface Product {
  id: number;
  nome: string;
  preco: number;
  desc: string;
  cnpj?: string;
  status: "ativo" | "pendente" | "inativo";
}

export default function ProductsPage() {
  const [newProduct, setnewProduct] = useState(false);
  return (
    <div className="w-full mx-auto p-4 sm:p-6 bg-gray-100 min-h-screen">
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center space-x-2">
          <Package className="w-6 h-6 text-[#eb9234]" />
          <span>Produtos</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm sm:text-base">Seus produtos</p>
      </header>

      <div className="w-full mx-auto flex flex-col md:flex-col gap-6 bg-gray-100 mb-2">
        <IndicadoresBlock block_items={stats} />
        {newProduct ? (
          <section className="bg-white rounded-xl p-4 sm:p-6 flex-shrink-0 w-full  shadow-md border border-gray-200">
            <ProductForm onCancel={() => setnewProduct(false)} />
          </section>
        ) : null}

        <section className="bg-white rounded-xl p-4 sm:p-6 flex-shrink-0 w-full  shadow-md border border-gray-200">
          <div className="flex justify-end">
            <button
              onClick={() => {
                setnewProduct(true);
              }}
              className="flex gap-2 items-center bg-[#eb9234] pl-4 pr-4 pt-2 pb-2 rounded-lg 
               hover:bg-[#f0a24f] transition-colors duration-200"
            >
              <CirclePlus className="text-sm text-white" />
              <span className="text-sm text-white">Adicionar Produto</span>
            </button>
          </div>
          <div>
            <ProductList products={products} />
          </div>
        </section>
      </div>
    </div>
  );
}
