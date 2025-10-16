import background from '../../images/login/background.jpg'
import { useState } from "react";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";


const bgStyle = {
  backgroundImage: `url('${background}')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  height: '100vh'
};

export default function Login() {
    const [formData, setFormData] = useState({
       
        email: '',
        password: '',
      });
      const navigate = useNavigate();

  
      
  

    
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
          const response = await fetch('http://localhost:5000/login', {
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
          localStorage.setItem("profile", JSON.stringify(resultado));
          navigate("/test")
          setFormData({
            email: '',
            password: '',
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
          Login
        </h2>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-950">
              E-mail
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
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
              name="password"
              value={formData.password}
        onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 placeholder-gray-700 border text-gray-950 border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#eb9234]"
              placeholder="********"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 text-white font-semibold rounded-xl shadow hover:brightness-110 transition"
            style={{ backgroundColor: "#eb9234" }}
          >
            Entrar
          </button>
        </form>
        <p className="text-sm text-center text-gray-950 mt-4">
          Não tem uma conta?{" "}
          <Link to="/create-account" className="hover:underline" style={{ color: "#eb9234" }}>
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  </>;
}
