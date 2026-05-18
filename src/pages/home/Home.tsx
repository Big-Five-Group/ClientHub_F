import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="relative isolate overflow-hidden min-h-[calc(100vh-4rem)] flex items-center">
      {}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_50rem_at_top,theme(colors.purple.900/20),transparent)]" />
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto text-center px-4 py-12">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Centralize e gerencie seus{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            Clientes em um só lugar
          </span>
        </h1>
        
        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          O ClientHub simplifica o controle do seu fluxo de dados corporativos, proporcionando uma experiência de gestão moderna, integrada e focada em alta performance operacional.
        </p>
        
        <div className="flex items-center justify-center gap-x-6">
          <Link to="/cadastro" className="rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 text-md font-semibold text-white shadow-xl shadow-purple-500/30 hover:opacity-95 transition-all transform hover:-translate-y-0.5">
            Experimentar Grátis
          </Link>
          <Link to="/produto" className="text-md font-semibold leading-6 text-slate-300 hover:text-cyan-400 flex items-center gap-1 transition-colors">
            Ver Recursos <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;