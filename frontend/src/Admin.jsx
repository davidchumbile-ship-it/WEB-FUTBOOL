import { useState, useEffect } from 'react';
import api from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import { RefreshCw, CheckCircle } from 'lucide-react';

const Admin = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState({ teams: false, matches: false });

  useEffect(() => { fetchMatches(); }, []);

  const fetchMatches = async () => {
    try {
      const res = await api.get('/matches');
      setMatches(res.data.data.filter(m => m.status === 'upcoming'));
    } catch (err) { alert("Error al cargar partidos"); }
    finally { setLoading(false); }
  };

  const handleSync = async (type) => {
    setSyncing(prev => ({ ...prev, [type]: true }));
    try {
      await api.post(`/${type}/sync`);
      alert(`Sincronización de ${type} exitosa`);
      if (type === 'matches') fetchMatches();
    } catch (err) { alert("Error en sincronización"); }
    finally { setSyncing(prev => ({ ...prev, [type]: false })); }
  };

  const handleSetResult = async (matchId, home_score, away_score) => {
    try {
      await api.put(`/matches/${matchId}/result`, { home_score, away_score });
      alert("Resultado guardado y puntos calculados");
      fetchMatches();
    } catch (err) { alert("Error al guardar resultado"); }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black text-[#1a3a2a] mb-8">Panel de Administración</h1>
      
      <div className="flex gap-4 mb-12">
        <button 
          onClick={() => handleSync('teams')} disabled={syncing.teams}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 disabled:opacity-50"
        >
          <RefreshCw className={syncing.teams ? 'animate-spin' : ''} />
          {syncing.teams ? 'Sincronizando...' : 'Sincronizar Equipos'}
        </button>
        <button 
          onClick={() => handleSync('matches')} disabled={syncing.matches}
          className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-green-700 disabled:opacity-50"
        >
          <RefreshCw className={syncing.matches ? 'animate-spin' : ''} />
          {syncing.matches ? 'Sincronizando...' : 'Sincronizar Partidos'}
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6 border-b pb-4 text-gray-700">Cargar Resultados Reales</h2>
        <div className="space-y-6">
          {matches.length === 0 && <p className="text-gray-400 italic">No hay partidos pendientes de resultado.</p>}
          {matches.map(m => (
            <AdminMatchRow key={m.id} match={m} onSave={handleSetResult} />
          ))}
        </div>
      </div>
    </div>
  );
};

const AdminMatchRow = ({ match, onSave }) => {
  const [scores, setScores] = useState({ home: 0, away: 0 });

  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-gray-50 rounded-xl gap-4 border border-gray-100">
      <div className="flex-1 flex items-center justify-end gap-3 font-bold">
        <span>{match.home_team_name}</span>
        <img src={match.home_team_logo} className="w-8 h-8 object-contain" alt="" />
      </div>

      <div className="flex items-center gap-3">
        <input 
          type="number" min="0" value={scores.home}
          onChange={(e) => setScores(s => ({ ...s, home: e.target.value }))}
          className="w-12 h-12 text-center border-2 rounded-lg font-bold"
        />
        <span className="font-bold">-</span>
        <input 
          type="number" min="0" value={scores.away}
          onChange={(e) => setScores(s => ({ ...s, away: e.target.value }))}
          className="w-12 h-12 text-center border-2 rounded-lg font-bold"
        />
      </div>

      <div className="flex-1 flex items-center gap-3 font-bold">
        <img src={match.away_team_logo} className="w-8 h-8 object-contain" alt="" />
        <span>{match.away_team_name}</span>
      </div>

      <button 
        onClick={() => onSave(match.id, scores.home, scores.away)}
        className="bg-[#1a3a2a] text-[#FFD700] px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-black transition"
      >
        <CheckCircle size={18} /> Cerrar Partido
      </button>
    </div>
  );
};

export default Admin;