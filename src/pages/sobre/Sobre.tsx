import { useState } from 'react';
import eduardaImg from '../../assets/Eduarda.webp';
import jeanImg from '../../assets/Jean.webp';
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
    { id: "eduarda", nome: "Eduarda Aleixo", cargo: "POO", iniciais: "EA", foto: eduardaImg },
    { id: "jean", nome: "Jean Pedro", cargo: "Desenvolvedor e Tester", iniciais: "JP", foto: jeanImg },
    { id: "julio", nome: "Julio Aguiar", cargo: "Scrum Master", iniciais: "JA", foto: julioImg },
    { id: "lais", nome: "Laís Souza", cargo: "Desenvolvedora", iniciais: "LS", foto: laisImg },
    { id: "wadssa", nome: "Wadssa Wacemberg", cargo: "Documentação e Pesquisa", iniciais: "WW", foto: wadssaImg },
  ];

  const [errosImagem, setErrosImagem] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setErrosImagem((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 sm:py-16">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">Sobre o ClientHub</h2>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto px-2">
          Transformando a gestão de relacionamentos corporativos através de interfaces limpas e inteligentes.
        </p>
      </div>

      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-20 sm:mb-24">
        {valores.map((item, idx) => (
          <div key={idx} className="bg-[#161622] p-6 sm:p-8 rounded-2xl border border-purple-900/30 shadow-xl transition-all hover:border-purple-500/30 group">
            {}
            <div className={`w-3 h-3 rounded-full ${item.corMarcador} shadow-[0_0_10px_2px] mb-4 transition-transform group-hover:scale-125`} />
            
            <h3 className="text-lg sm:text-xl font-bold text-slate-200 mb-3">{item.titulo}</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {}
      <div className="border-t border-purple-950/60 pt-12 sm:pt-16">
        <h3 className="text-xl sm:text-2xl font-bold text-center text-white mb-10 sm:mb-12">Nossa Equipe</h3>
        
        {}
        <div className="flex flex-wrap items-start justify-center gap-6 sm:gap-8">
          {equipe.map((membro) => (
            <div key={membro.id} className="text-center group w-[130px] sm:w-[150px] flex-shrink-0">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 mx-auto mb-3 sm:mb-4 p-0.5 shadow-xl shadow-purple-500/10 group-hover:scale-105 transition-transform overflow-hidden">
                
                {membro.foto && !errosImagem[membro.id] ? (
                  <img 
                    src={membro.foto} 
                    alt={membro.nome} 
                    className="w-full h-full object-cover rounded-full bg-[#111119]"
                    onError={() => handleImageError(membro.id)}
                  />
                ) : (
                  <div className="w-full h-full bg-[#111119] rounded-full flex items-center justify-center text-lg sm:text-xl font-bold text-slate-200 tracking-wider">
                    {membro.iniciais}
                  </div>
                )}

              </div>
              
              <h4 className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors truncate px-1">
                {membro.nome}
              </h4>
              
              {}
              <p className="text-[10px] sm:text-[11px] text-purple-400 font-medium tracking-wide uppercase mt-1 leading-tight px-1">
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