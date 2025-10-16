import React, { useState } from "react";

export interface ProductFormData {
  nome: string;
  sku: string;
  descricao: string;
  ean13?: string;
  preco: number;
}

interface ProductFormProps {
  initialData?: ProductFormData;
  onSubmit: (data: ProductFormData) => void;
  onCancel?: () => void;
}

export default function ProductForm({
  initialData,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>({
    nome: "",
    sku: "",
    descricao: "",
    ean13: "",
    preco: 0,
    ...initialData,
  });

  const handleChange = (
    field: keyof ProductFormData,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Adicionar Produto
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nome */}
        <div className="flex-[2]">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nome do Produto
          </label>
          <input
            type="text"
            placeholder="Nome do produto"
            value={formData.nome}
            onChange={(e) => handleChange("nome", e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white 
                       pl-3 pr-4 py-2 mt-1.5
                       text-gray-900 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
                       transition duration-200 ease-in-out"
            required
          />
        </div>

        {/* SKU */}
        <div className="flex-[1]">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            SKU
          </label>
          <input
            type="text"
            placeholder="SKU"
            value={formData.sku}
            onChange={(e) => handleChange("sku", e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white 
                       pl-3 pr-4 py-2 mt-1.5
                       text-gray-900 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
                       transition duration-200 ease-in-out"
            required
          />
        </div>

        {/* Descrição */}
        <div className="flex-[2] md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descrição
          </label>
          <textarea
            placeholder="Descrição do produto"
            value={formData.descricao}
            onChange={(e) => handleChange("descricao", e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white 
                       pl-3 pr-4 py-2 mt-1.5
                       text-gray-900 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
                       transition duration-200 ease-in-out"
            rows={3}
            required
          />
        </div>

        {/* EAN13 */}
        <div className="flex-[1]">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            EAN13 (opcional)
          </label>
          <input
            type="text"
            placeholder="EAN13"
            value={formData.ean13 || ""}
            onChange={(e) => handleChange("ean13", e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white 
                       pl-3 pr-4 py-2 mt-1.5
                       text-gray-900 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
                       transition duration-200 ease-in-out"
          />
        </div>

        {/* Preço */}
        <div className="flex-[1]">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Preço
          </label>
          <input
            type="number"
            placeholder="Preço"
            value={formData.preco}
            onChange={(e) => handleChange("preco", parseFloat(e.target.value))}
            className="w-full rounded-lg border border-gray-300 bg-white 
                       pl-3 pr-4 py-2 mt-1.5
                       text-gray-900 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
                       transition duration-200 ease-in-out"
            required
            min={0}
            step={0.01}
          />
        </div>
      </div>

      {/* Botões */}
      <div className="flex justify-end gap-3 mt-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#eb9234] text-white hover:bg-[#f0a24f] transition-colors"
        >
          Salvar
        </button>
      </div>
    </form>
  );
}
