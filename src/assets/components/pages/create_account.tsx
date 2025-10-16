//import type { Route } from "./+types/home";
import background from '../../images/login/background.jpg'
import React, { useState } from 'react';
import { Link } from 'react-router-dom';


const bgStyle = {
  backgroundImage: `url('${background}')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  height: '100vh'
};



export default function Create_Account() {
    const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    cnpj_cpf_empresa: '',
  });

   function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    

    try {
      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {
            
            'content-type': 'application/json',
            "Accept": "application/json"
        },
        //mode: 'no-cors',
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Erro ao registrar: ${response.statusText}`);
      }

      const resultado = await response.json();
      console.log('Registro realizado com sucesso:', resultado);

      setFormData({
        nome: '',
        email: '',
        senha: '',
        cnpj_cpf_empresa: '',
      });
    } catch (error) {
      console.error('Erro no envio:', error);
    }
  }
    


  return <>
    <div style={bgStyle} className="relative min-h-screen flex items-center justify-center px-4">
      {/* Sobreposição escura */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-xs z-0" />

      {/* Card de login com blur */}
      <div className="relative z-10 max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
  <h2 className="text-3xl font-bold text-center mb-6 text-gray-950">
    Criar Conta
  </h2>
  <form className="space-y-5" onSubmit={handleSubmit}>
    <div>
      <label htmlFor="nome" className="block text-sm font-medium text-gray-950">
        Nome
      </label>
      <input
        type="text"
        id="nome"
        name='nome'
        value={formData.nome}
        onChange={handleChange}
        className="mt-1 block w-full px-4 py-2 border text-gray-950 placeholder-gray-700 border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#eb9234]"
        placeholder="Seu nome completo"
        required
      />
    </div>
    <div>
      <label htmlFor="email" className="block text-sm font-medium text-gray-950">
        E-mail
      </label>
      <input
        name='email'
        type="email"
        value={formData.email}
        id="email"
         onChange={handleChange}
        className="mt-1 block w-full px-4 py-2 border text-gray-950 placeholder-gray-700 border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#eb9234]"
        placeholder="seuemail@exemplo.com"
        required
      />
    </div>
    <div>
      <label htmlFor="senha" className="block text-sm font-medium text-gray-950">
        Senha
      </label>
      <input
        type="password"
        id="senha"
        value={formData.senha}
        name='senha'
         onChange={handleChange}
        className="mt-1 block w-full px-4 py-2 text-gray-950 placeholder-gray-700 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#eb9234]"
        placeholder="********"
        required
      />
    </div>
    <div>
      <label htmlFor="cnpj_cpf_empresa" className="block text-sm font-medium text-gray-950">
        CPF
      </label>
      <input
        type="text"
        id="cnpj_cpf_empresa"
        name='cnpj_cpf_empresa'
        inputMode="numeric"
        value={formData.cnpj_cpf_empresa}
         onChange={handleChange}
        pattern="\d{3}\.?\d{3}\.?\d{3}-?\d{2}"
        className="mt-1 block w-full px-4 py-2  placeholder-gray-700 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#eb9234]"
        placeholder="000.000.000-00"
        required
      />
    </div>
    <button
      type="submit"
      className="w-full py-2 px-4 text-white font-semibold rounded-xl shadow hover:brightness-110 transition"
      style={{ backgroundColor: "#eb9234" }}
    >
      Criar Conta
    </button>
  </form>
  <p className="text-sm text-center text-gray-950 mt-4">
    Já tem uma conta?{" "}
    <Link to="/login" className="hover:underline" style={{ color: "#eb9234" }}>
      Entrar
    </Link>
  </p>
</div>

    </div>
  </>;
}
