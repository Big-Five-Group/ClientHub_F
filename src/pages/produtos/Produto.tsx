import { useState } from 'react';

function Produto() {
  const [clientes] = useState([
    { id: 1, nome: "Carlos Henrique Silva", email: "carlos.silva@empresa.com", status: "Ativo", plano: "Premium" },
    { id: 2, nome: "Mariana Costa Ramos", email: "mariana.ramos@tech.io", status: "Ativo", plano: "Enterprise" },
    { id: 3, nome: "Roberto Alves Souza", email: "roberto@suporte.net", status: "Inativo", plano: "Basic" },
  ]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 sm:py-12">
      
      {}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Painel de Clientes</h2>
          <p className="text-sm text-slate-400">Gerencie cadastros, visualize status e controle fluxos operacionais.</p>
        </div>
        <button className="bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-purple-600/30 transition-all self-start sm:self-auto">
          + Adicionar Cliente
        </button>
      </div>

      {}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10">
        <div className="bg-[#161622] p-5 rounded-xl border border-purple-900/20 shadow-md">
          <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total de Clientes</p>
          <p className="text-2xl font-bold text-white mt-1">1,248</p>
        </div>
        <div className="bg-[#161622] p-5 rounded-xl border border-purple-900/20 shadow-md">
          <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Contas Ativas</p>
          <p className="text-2xl font-bold text-cyan-400 mt-1">1,180</p>
        </div>
        <div className="bg-[#161622] p-5 rounded-xl border border-purple-900/20 shadow-md">
          <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Taxa de Retenção</p>
          <p className="text-2xl font-bold text-pink-500 mt-1">98.4%</p>
        </div>
      </div>

      {}
      <div className="bg-[#161622] border border-purple-900/30 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-purple-900">
          
          {}
          <table className="w-full min-w-[850px] text-left border-collapse">
            <thead>
              <tr className="bg-[#12121c] border-b border-purple-950 text-xs font-bold uppercase tracking-wider text-slate-400">
                <th className="p-4 pl-6">Nome do Cliente</th>
                <th className="p-4">E-mail Corporativo</th>
                <th className="p-4">Plano</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950/40 text-sm text-slate-300">
              {clientes.map((cli) => (
                <tr key={cli.id} className="hover:bg-purple-950/10 transition-colors">
                  {}
                  <td className="p-4 pl-6 font-medium text-white whitespace-nowrap">{cli.nome}</td>
                  <td className="p-4 text-slate-400 whitespace-nowrap">{cli.email}</td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="bg-purple-900/30 text-purple-300 text-xs px-2.5 py-0.5 rounded-full border border-purple-800/40">
                      {cli.plano}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className={`text-xs font-semibold ${cli.status === 'Ativo' ? 'text-cyan-400' : 'text-slate-500'}`}>
                      ● {cli.status}
                    </span>
                  </td>
                  <td className="p-4 text-right pr-6 whitespace-nowrap">
                    <button className="text-xs font-medium text-cyan-400 hover:underline mr-4">Editar</button>
                    <button className="text-xs font-medium text-pink-500 hover:underline">Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}

export default Produto;