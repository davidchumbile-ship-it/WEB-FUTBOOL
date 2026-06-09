import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import PredictionForm from '../components/PredictionForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { Calendar, Clock } from 'lucide-react';

const MatchDetail = () => {
  const { id } = useParams();
  const [match, setMatch] = useState(null);
  const [myRooms, setMyRooms] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [mRes, rRes, pRes] = await Promise.all([
        api.get('/matches'),
        api.get('/rooms/my'),
        api.get('/predictions/my')
      ]);
      const found = mRes.data.data.find(m => m.id === parseInt(id));
      setMatch(found);
      setMyRooms(rRes.data.data);
      setPredictions(pRes.data.data.filter(p => p.match_id === parseInt(id)));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [id]);

  if (loading) return <LoadingSpinner fullScreen />;
  if (!match) return <div className="text-center py-20 text-gray-500">Partido no encontrado</div>;

  const date = new Date(match.match_date);
  const isUpcoming = match.status === 'upcoming';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-[#1a3a2a] to-[#2d5a42] rounded-2xl p-8 text-white mb-8">
        <div className="text-center mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FFD700] bg-white/10 px-3 py-1 rounded-full">{match.stage}</span>
        </div>
        <div className="flex justify-between items-center gap-6 mt-6">
          <div className="flex-1 flex flex-col items-center text-center">
            <img src={match.home_team_logo || `https://placehold.co/64x64/1a3a2a/FFD700?text=${(match.home_team_name || 'H').substring(0,2)}`} alt="" className="w-20 h-20 object-contain mb-3" />
            <span className="font-bold text-lg">{match.home_team_name}</span>
          </div>
          <div className="flex flex-col items-center">
            {match.status === 'finished' ? (
              <div className="text-4xl font-black text-[#FFD700] flex gap-3">
                <span>{match.home_score}</span>
                <span>-</span>
                <span>{match.away_score}</span>
              </div>
            ) : (
              <div className="text-3xl font-bold text-gray-400">VS</div>
            )}
            <div className="flex items-center gap-4 mt-4 text-sm text-gray-300">
              <div className="flex items-center gap-1"><Calendar size={14} /> {date.toLocaleDateString()}</div>
              <div className="flex items-center gap-1"><Clock size={14} /> {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center text-center">
            <img src={match.away_team_logo || `https://placehold.co/64x64/1a3a2a/FFD700?text=${(match.away_team_name || 'A').substring(0,2)}`} alt="" className="w-20 h-20 object-contain mb-3" />
            <span className="font-bold text-lg">{match.away_team_name}</span>
          </div>
        </div>
      </div>

      {isUpcoming && (
        <div className="mb-8">
          <PredictionForm
            match={match}
            rooms={myRooms}
            existingPrediction={predictions[0]}
            onSave={fetchData}
          />
        </div>
      )}

      {predictions.length > 0 && (
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="font-bold text-lg text-[#1a3a2a] mb-4">Mis Predicciones</h3>
          <div className="space-y-3">
            {predictions.map(p => (
              <div key={p.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="text-xl font-black text-[#1a3a2a]">{p.predicted_home} - {p.predicted_away}</div>
                </div>
                <div className="flex items-center gap-4">
                  {p.points_earned !== null && (
                    <span className="bg-[#FFD700] text-[#1a3a2a] px-3 py-1 rounded-full font-black text-sm">
                      {p.points_earned} pts
                    </span>
                  )}
                  {p.bonus_early && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">⏰ Anticipada</span>}
                  {p.bonus_streak && <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">🔥 Racha</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchDetail;
