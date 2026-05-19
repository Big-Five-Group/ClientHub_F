import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <nav className="bg-[#0b0b11]/80 backdrop-blur-md border-b border-purple-900/40 sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {}
        <Link to="/home" className="flex items-center gap-2 group">
          <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 text-transparent bg-clip-text drop-shadow-[0_0_10px_rgba(168,85,247,0.3)]">
            ClientHub
          </span>
        </Link>

        {}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/home" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Home</Link>
          <Link to="/produto" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Produto</Link>
          <Link to="/sobre" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">Sobre Nós</Link>
          
          <div className="h-4 w-px bg-slate-700 mx-1" />

          <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-purple-400 transition-colors">Entrar</Link>
          <Link to="/cadastro" className="text-sm font-medium bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white px-4 py-2 rounded-lg shadow-lg shadow-purple-500/20 transition-all transform hover:-translate-y-0.5">
            Começar Grátis
          </Link>
        </div>

        {}
        <div className="flex md:hidden items-center">
          <button 
            onClick={() => setMenuAberto(!menuAberto)}
            className="text-slate-300 hover:text-white focus:outline-none p-2"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuAberto ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </div>

      {}
      {menuAberto && (
        <div className="md:hidden bg-[#0b0b11] border-b border-purple-900/40 px-4 pt-2 pb-4 space-y-3 flex flex-col animate-fade-in">
          <Link to="/home" onClick={() => setMenuAberto(false)} className="text-sm font-medium text-slate-300 hover:text-cyan-400 py-1 border-b border-purple-950/40">Home</Link>
          <Link to="/produto" onClick={() => setMenuAberto(false)} className="text-sm font-medium text-slate-300 hover:text-cyan-400 py-1 border-b border-purple-950/40">Produto</Link>
          <Link to="/sobre" onClick={() => setMenuAberto(false)} className="text-sm font-medium text-slate-300 hover:text-cyan-400 py-1 border-b border-purple-950/40">Sobre Nós</Link>
          <Link to="/login" onClick={() => setMenuAberto(false)} className="text-sm font-medium text-purple-400 py-1">Entrar</Link>
          <Link to="/cadastro" onClick={() => setMenuAberto(false)} className="text-sm font-medium bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-2 rounded-lg text-center shadow-lg shadow-purple-500/10">
            Começar Grátis
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;