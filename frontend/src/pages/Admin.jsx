import { useState, useEffect } from 'react';
import api from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import { CheckCircle, Plus, Trophy, Users as UsersIcon, Calendar } from 'lucide-react';

const Admin = () => {
  const [teams, setTeams] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('teams');

  const [teamForm, setTeamForm] = useState({ name: '', country_code: '', logo_url: '' });
  const [matchForm, setMatchForm] = useState({ home_team_id: '', away_team_id: '', match_date: '', stage: 'Grupos' });
  const [msg, setMsg] = useState(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [tRes, mRes] = await Promise.all([
        api.get('/teams'),
        api.get('/matches')
      ]);
      setTeams(tRes.data.data);
      setMatches(mRes.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    try {
      await api.post('/teams', teamForm);
      setMsg({ type: 'success', text: 'Equipo creado correctamente' });
      setTeamForm({ name: '', country_code: '', logo_url: '' });
      fetchData();
    } catch (err) { setMsg({ type: 'error', text: err.response?.data?.error || 'Error al crear equipo' }); }
  };

  const handleCreateMatch = async (e) => {
    e.preventDefault();
    try {
      await api.post('/matches', matchForm);
      setMsg({ type: 'success', text: 'Partido creado correctamente' });
      setMatchForm({ home_team_id: '', away_team_id: '', match_date: '', stage: 'Grupos' });
      fetchData();
    } catch (err) { setMsg({ type: 'error', text: err.response?.data?.error || 'Error al crear partido' }); }
  };

  const handleSetResult = async (matchId, home_score, away_score) => {
    try {
      await api.put(`/matches/${matchId}/result`, { 
        home_score: parseInt(home_score), 
        away_score: parseInt(away_score) 
      });
      setMsg({ type: 'success', text: 'Resultado guardado y puntos calculados' });
      fetchData();
    } catch (err) { setMsg({ type: 'error', text: 'Error al guardar resultado' }); }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  const upcomingMatches = matches.filter(m => m.status === 'upcoming');
  const stages = ['Grupos', 'Octavos', 'Cuartos', 'Semifinal', 'Final'];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black text-[#1a3a2a] mb-8">Panel de Administración</h1>

      {msg && (
        <div className={`mb-6 p-4 rounded-xl font-medium ${msg.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {msg.text}
        </div>
      )}

      <div className="flex gap-2 mb-8 bg-white rounded-lg shadow-sm p-1 w-fit">
        {[{key:'teams', label:'Equipos', icon:<UsersIcon size={16}/>}, {key:'matches', label:'Partidos', icon:<Calendar size={16}/>}, {key:'results', label:'Resultados', icon:<Trophy size={16}/>}].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition flex items-center gap-2 ${tab === t.key ? 'bg-[#1a3a2a] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {tab === 'teams' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-6 border-b pb-4 text-gray-700">Crear Equipo</h2>
            <form onSubmit={handleCreateTeam} className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
                <input type="text" required value={teamForm.name}
                  onChange={(e) => setTeamForm({...teamForm, name: e.target.value})}
                  className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition"
                  placeholder="Argentina" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Código País</label>
                <input type="text" value={teamForm.country_code}
                  onChange={(e) => setTeamForm({...teamForm, country_code: e.target.value})}
                  className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition"
                  placeholder="AR" maxLength={5} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL Escudo</label>
                <input type="url" value={teamForm.logo_url}
                  onChange={(e) => setTeamForm({...teamForm, logo_url: e.target.value})}
                  className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition"
                  placeholder="https://..." />
              </div>
              <div className="sm:col-span-3">
                <button type="submit" className="bg-[#1a3a2a] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#25523b] transition">
                  <Plus size={18} /> Crear Equipo
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-700">Equipos Registrados ({teams.length})</h2>
            {teams.length > 0 ? (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                {teams.map(t => (
                  <div key={t.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <img src={t.logo_url || `https://placehold.co/32x32/1a3a2a/FFD700?text=${(t.name || '?').substring(0,2)}`} alt="" className="w-8 h-8 object-contain" />
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-xs text-gray-400">{t.country_code || '-'}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 italic">No hay equipos registrados aún.</p>
            )}
          </div>
        </div>
      )}

      {tab === 'matches' && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-6 border-b pb-4 text-gray-700">Crear Partido</h2>
          <form onSubmit={handleCreateMatch} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Equipo Local *</label>
              <select required value={matchForm.home_team_id}
                onChange={(e) => setMatchForm({...matchForm, home_team_id: e.target.value})}
                className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition">
                <option value="">Seleccionar...</option>
                {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Equipo Visitante *</label>
              <select required value={matchForm.away_team_id}
                onChange={(e) => setMatchForm({...matchForm, away_team_id: e.target.value})}
                className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition">
                <option value="">Seleccionar...</option>
                {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha y Hora *</label>
              <input type="datetime-local" required value={matchForm.match_date}
                onChange={(e) => setMatchForm({...matchForm, match_date: e.target.value})}
                className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fase *</label>
              <select required value={matchForm.stage}
                onChange={(e) => setMatchForm({...matchForm, stage: e.target.value})}
                className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition">
                {stages.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="bg-[#1a3a2a] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#25523b] transition">
                <Plus size={18} /> Crear Partido
              </button>
            </div>
          </form>
        </div>
      )}

      {tab === 'results' && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-6 border-b pb-4 text-gray-700">Cargar Resultados Reales</h2>
          <div className="space-y-6">
            {upcomingMatches.length === 0 && <p className="text-gray-400 italic">No hay partidos pendientes de resultado.</p>}
            {upcomingMatches.map(m => (
              <AdminMatchRow key={m.id} match={m} onSave={handleSetResult} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const AdminMatchRow = ({ match, onSave }) => {
  const [scores, setScores] = useState({ home: 0, away: 0 });

  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-gray-50 rounded-xl gap-4 border border-gray-100">
      <div className="flex-1 flex items-center justify-end gap-3 font-bold">
        <span>{match.home_team_name}</span>
        <img src={match.home_team_logo || `https://placehold.co/32x32/1a3a2a/FFD700?text=${(match.home_team_name||'H').substring(0,2)}`} className="w-8 h-8 object-contain" alt="" />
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
        <img src={match.away_team_logo || `https://placehold.co/32x32/1a3a2a/FFD700?text=${(match.away_team_name||'A').substring(0,2)}`} className="w-8 h-8 object-contain" alt="" />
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
