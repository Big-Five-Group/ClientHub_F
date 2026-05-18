import { Link } from 'react-router-dom';

function Footer() {
  let data = new Date().getFullYear();

  return (
    <footer className="bg-[#07070a] border-t border-purple-950/60 text-slate-400 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-bold tracking-wider text-sm">
            CLIENTHUB
          </span>
          <p className="text-xs text-slate-500">&copy; {data} Todos os direitos reservados.</p>
        </div>
        
        <div className="flex gap-6 text-xs">
          <Link to="/produto" className="hover:text-slate-200 transition-colors">Funcionalidades</Link>
          <Link to="/sobre" className="hover:text-slate-200 transition-colors">Termos de Uso</Link>
          <Link to="/sobre" className="hover:text-slate-200 transition-colors">Privacidade</Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;