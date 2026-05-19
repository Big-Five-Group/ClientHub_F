import { Link } from 'react-router-dom';

function Cadastro() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16">
      <div className="w-full max-w-md bg-[#161622] border border-purple-900/30 p-6 sm:p-8 rounded-2xl shadow-2xl">
        
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Criar Conta</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">Comece a centralizar sua carteira hoje mesmo</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div>
            <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Nome Completo</label>
            <input 
              type="text" 
              placeholder="Seu nome" 
              className="w-full bg-[#0f0f16] border border-purple-950 rounded-xl px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">E-mail de Trabalho</label>
            <input 
              type="email" 
              placeholder="empresa@email.com" 
              className="w-full bg-[#0f0f16] border border-purple-950 rounded-xl px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Senha</label>
            <input 
              type="password" 
              placeholder="Mínimo 8 caracteres" 
              className="w-full bg-[#0f0f16] border border-purple-950 rounded-xl px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold py-2.5 sm:py-3 rounded-xl text-sm shadow-lg shadow-purple-500/20 hover:opacity-95 transition-all mt-2"
          >
            Concluir Cadastro
          </button>
        </form>

        <p className="text-center text-[11px] sm:text-xs text-slate-400 mt-6">
          Já tem registro?{" "}
          <Link to="/login" className="text-purple-400 hover:underline font-medium">Fazer Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Cadastro;