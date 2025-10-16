//import React, { useState, useEffect } from "react"
import { Factory } from "lucide-react";

/*
interface Empresa {
  id: number;
  nome: string;
  cnpj: string;
  endereco: string;
}*/

export default function EmpresaPage() {
  return (
    <div className="w-full mx-auto p-4 sm:p-6 bg-gray-100 min-h-screen">
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center space-x-2">
          <Factory className="w-6 h-6 text-[#eb9234]" />
          <span>Empresa</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm sm:text-base">Sua empresa</p>
      </header>

      <div className="w-full mx-auto flex flex-col md:flex-col gap-6 bg-gray-100">
        {/* Formulário */}
        <section className="bg-white rounded-xl p-5 sm:p-6 flex-shrink-0 w-full  shadow-md border border-gray-200">
          <div className="flex gap-6 items-center mb-5">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800    space-x-2">
              Usuario
            </h2>
            <span className="bg-green-200 rounded-full  relative inline-block px-3 py-1 font-semibold text-green-900 leading-tight  ">
              Ativo
            </span>
          </div>

          <div className="flex flex-col md:flex-row gap-6 w-full">
            {/* Nome */}
            <div className="flex-[2]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome
              </label>
              <input
                type="text"
                disabled
                placeholder="Nome"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-10 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>

            {/* Email */}
            <div className="flex-[2]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="text"
                disabled
                placeholder="Email"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-10 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>
          </div>
        </section>

        {/* Lista de Empresas */}
        <section className="flex-1 bg-white rounded-xl p-5 sm:p-6 shadow-md border border-gray-200 overflow-auto">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-5 flex items-center space-x-2">
            Informações
          </h2>
          <div className=" mt-3 flex flex-col md:flex-row gap-6 w-full">
            {/* Nome */}
            <div className="flex-[3]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Razão
              </label>
              <input
                type="text"
                disabled
                placeholder="Nome"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>

            {/* Email */}
            <div className="flex-[2]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome Fantasia
              </label>
              <input
                type="text"
                disabled
                placeholder="Email"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>
            <div className="flex-[2]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo da pessoa
              </label>
              <select
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              >
                <option className="rounded-lg">Pessoa Física</option>
                <option className="">Pessoa Juridica</option>
              </select>
            </div>
          </div>

          <div className=" mt-3 flex flex-col md:flex-row gap-6 w-full">
            {/* Nome */}
            <div className="flex-[2]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CPF/CNPJ
              </label>
              <input
                type="text"
                disabled
                placeholder="CNPJ ou CPF"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>

            {/* Email */}
            <div className="flex-[2]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Inscrição Estadual (Opcional)
              </label>
              <input
                type="text"
                disabled
                placeholder="IE"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>
            <div className="flex-[1]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CNAE (Opcional)
              </label>
              <input
                type="text"
                disabled
                placeholder="Código CNAE"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>
            <div className="flex-[2]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estado
              </label>
              <input
                type="text"
                disabled
                placeholder="Estado"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>
          </div>

          <div className=" mt-3 flex flex-col md:flex-row gap-6 w-full">
            {/* Nome */}
            <div className="flex-[1]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cidade
              </label>
              <input
                type="text"
                disabled
                placeholder="Cidade"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>

            {/* Email */}
            <div className="flex-[2]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Endereço
              </label>
              <input
                type="text"
                disabled
                placeholder="Endereço"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>

            <div className="flex-[1]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número
              </label>
              <input
                type="text"
                disabled
                placeholder="Endereço"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>
            <div className="flex-[1]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bairro
              </label>
              <input
                type="text"
                disabled
                placeholder="Bairro"
                className="w-full rounded-lg border border-gray-300 bg-white 
        pl-5 pr-4 py-2 mt-1.5
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-[#eb9234] focus:border-[#eb9234]
        transition duration-200 ease-in-out"
              />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-xl p-5 sm:p-6 flex-shrink-0 w-full  shadow-md border border-gray-200">
          <div className="flex gap-6 items-center mb-5">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800    space-x-2">
              Contas
            </h2>
          </div>
          <div>
            <div className="-mx-4 sm:-mx-8 px-4 sm:px-8 py-4 overflow-x-auto">
              <div className="inline-block min-w-full shadow rounded-lg overflow-hidden">
                <table className="min-w-full leading-normal">
                  <thead>
                    <tr>
                      <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Usuario
                      </th>
                      <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Acesso
                      </th>
                      <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Criado
                      </th>

                      <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="px-5 py-5 bg-white text-sm">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 w-10 h-10">
                            <img
                              className="w-full h-full rounded-full"
                              src="https://images.unsplash.com/photo-1522609925277-66fea332c575?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.2&h=160&w=160&q=80"
                              alt=""
                            />
                          </div>
                          <div className="ml-3">
                            <p className="text-gray-900 whitespace-no-wrap">
                              Nathan Ferreira
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-5 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          Admin
                        </p>
                      </td>
                      <td className="px-5 py-5 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          Jan 18, 2020
                        </p>
                      </td>

                      <td className="px-5 py-5 bg-white text-sm">
                        <span className="relative inline-block px-3 py-1 font-semibold text-green-900 leading-tight">
                          <span
                            aria-hidden
                            className="absolute inset-0 bg-green-200 opacity-50 rounded-full"
                          ></span>
                          <span className="relative">Ativo</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-5 py-5 bg-white text-sm">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 w-10 h-10">
                            <img
                              className="w-full h-full rounded-full"
                              src="https://images.unsplash.com/photo-1522609925277-66fea332c575?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.2&h=160&w=160&q=80"
                              alt=""
                            />
                          </div>
                          <div className="ml-3">
                            <p className="text-gray-900 whitespace-no-wrap">
                              Lincoln
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-5 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          Developer
                        </p>
                      </td>
                      <td className="px-5 py-5 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">
                          Jan 18, 2020
                        </p>
                      </td>

                      <td className="px-5 py-5 bg-white text-sm">
                        <span className="relative inline-block px-3 py-1 font-semibold text-green-900 leading-tight">
                          <span
                            aria-hidden
                            className="absolute inset-0 bg-green-200 opacity-50 rounded-full"
                          ></span>
                          <span className="relative">Ativo</span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
