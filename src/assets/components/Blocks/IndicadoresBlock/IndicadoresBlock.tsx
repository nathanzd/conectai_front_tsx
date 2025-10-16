import React, { type JSX } from "react";
//import type { LucideIcon } from "lucide-react";

export interface BlockItem {
  title: string;
  icon: JSX.Element; // o ícone (componente do Lucide)
  value: number;
}

interface BlocksProps {
  block_items: BlockItem[];
}

export default function IndicadoresBlock({ block_items }: BlocksProps) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
      {block_items.map((stat, index) => {
        return (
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
        );
      })}
    </section>
  );
}
