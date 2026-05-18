import eduardaImg from '../../assets/Eduarda.webp';
import gabrielImg from '../../assets/Gabriel.webp';
import jeanImg from '../../assets/Jean.jpg';
import julioImg from '../../assets/Julio.webp';
import laisImg from '../../assets/Lais.webp';
import wadssaImg from '../../assets/Wadssa.webp';

function Sobre() {
  const valores = [
    { 
      corMarcador: "bg-cyan-500 shadow-cyan-500/50", 
      titulo: "Missão", 
      desc: "Oferecer ferramentas de alta usabilidade que centralizam dados e dão autonomia operacional ao controle de clientes." 
    },
    { 
      corMarcador: "bg-purple-500 shadow-purple-500/50", 
      titulo: "Visão", 
      desc: "Tornar-se o ecossistema padrão de referência para equipes administrativas que buscam inteligência e agilidade corporativa." 
    },
    { 
      corMarcador: "bg-pink-500 shadow-pink-500/50", 
      titulo: "Valores", 
      desc: "Transparência radical, excelência em design técnico, arquitetura escalável e valorização do trabalho colaborativo." 
    }
  ];

  const equipe = [
    { nome: "Eduarda Aleixo", cargo: "Desenvolvedora", iniciais: "EA", foto: eduardaImg },
    { nome: "Gabriel Pereira", cargo: "Desenvolvedor", iniciais: "GP", foto: gabrielImg },
    { nome: "Jean Pedro", cargo: "Desenvolvedor", iniciais: "JP", foto: jeanImg },
    { nome: "Julio Aguiar", cargo: "Desenvolvedor", iniciais: "JA", foto: julioImg },
    { nome: "Laís Souza", cargo: "Desenvolvedora", iniciais: "LS", foto: laisImg },
    { nome: "Wadssa Wacemberg", cargo: "Desenvolvedora", iniciais: "WW", foto: wadssaImg },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Sobre o ClientHub</h2>
        <p className="text-slate-400 max-w-xl mx-auto">Transformando a gestão de relacionamentos corporativos através de interfaces limpas e inteligentes.</p>
      </div>

      {/* Grid de Missão, Visão e Valores (Sem emojis) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {valores.map((item, idx) => (
          <div key={idx} className="bg-[#161622] p-8 rounded-2xl border border-purple-900/30 shadow-xl transition-all hover:border-purple-500/30 group">
            {/* Marcador Minimalista Fluorescente */}
            <div className={`w-3 h-3 rounded-full ${item.corMarcador} shadow-[0_0_10px_2px] mb-4 transition-transform group-hover:scale-125`} />
            
            <h3 className="text-xl font-bold text-slate-200 mb-3">{item.titulo}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Seção da Equipe */}
      <div className="border-t border-purple-950/60 pt-16">
        <h3 className="text-2xl font-bold text-center text-white mb-12">Nossa Equipe</h3>
        
        {/* Alinhamento lado a lado com rolagem no mobile */}
        <div className="flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-6 overflow-x-auto md:overflow-visible pb-6 md:pb-0 snap-x scrollbar-none">
          {equipe.map((membro, idx) => (
            <div key={idx} className="text-center group min-w-[140px] flex-1 md:flex-initial snap-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 mx-auto mb-4 p-0.5 shadow-xl shadow-purple-500/10 group-hover:scale-105 transition-transform overflow-hidden">
                
                {membro.foto ? (
                  <img 
                    src={membro.foto} 
                    alt={membro.nome} 
                    className="w-full h-full object-cover rounded-full bg-[#111119]"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        const fallback = document.createElement('div');
                        fallback.className = "w-full h-full bg-[#111119] rounded-full flex items-center justify-center text-xl font-bold text-slate-200";
                        fallback.innerText = membro.iniciais;
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-[#111119] rounded-full flex items-center justify-center text-xl font-bold text-slate-200 tracking-wider">
                    {membro.iniciais}
                  </div>
                )}

              </div>
              <h4 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors whitespace-nowrap px-1">
                {membro.nome}
              </h4>
              <p className="text-[11px] text-purple-400 font-medium tracking-wide uppercase mt-1">
                {membro.cargo}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Sobre;