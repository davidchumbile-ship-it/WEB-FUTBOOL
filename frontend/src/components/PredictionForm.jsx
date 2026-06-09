import { useState } from 'react';
import api from '../api';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';

const PredictionForm = ({ match, rooms, existingPrediction, onSave }) => {
  const [selectedRoom, setSelectedRoom] = useState(existingPrediction?.room_id || (rooms.length > 0 ? (rooms[0].id || rooms[0].room_id) : ''));
  const [homeScore, setHomeScore] = useState(existingPrediction?.predicted_home ?? 0);
  const [awayScore, setAwayScore] = useState(existingPrediction?.predicted_away ?? 0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRoom) return alert('Debes seleccionar una sala');
    
    setLoading(true);
    setMessage(null);
    try {
      await api.post('/predictions', {
        match_id: match.id,
        room_id: parseInt(selectedRoom),
        predicted_home: parseInt(homeScore),
        predicted_away: parseInt(awayScore)
      });
      setMessage({ type: 'success', text: '¡Predicción guardada!' });
      if (onSave) onSave();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Error al guardar' });
    } finally {
      setLoading(false);
    }
  };

  if (rooms.length === 0) {
    return (
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex gap-3 text-amber-800">
        <AlertCircle />
        <p>Debes unirte a una sala para poder hacer predicciones.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-inner border-2 border-dashed border-gray-200">
      <h3 className="font-bold text-lg mb-4 text-[#1a3a2a]">Tu Pronóstico</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Seleccionar Sala</label>
        <select 
          value={selectedRoom}
          onChange={(e) => setSelectedRoom(e.target.value)}
          className="w-full p-2 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-[#1a3a2a] outline-none"
          required
        >
          {rooms.map(r => (
            <option key={r.id || r.room_id} value={r.id || r.room_id}>{r.name}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center justify-center gap-6 mb-6">
        <div className="flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-1">Local</span>
          <input 
            type="number" min="0" value={homeScore}
            onChange={(e) => setHomeScore(e.target.value)}
            className="w-16 h-16 text-3xl text-center font-bold border-2 rounded-xl focus:border-[#FFD700] outline-none transition"
          />
        </div>
        <span className="text-2xl font-bold text-gray-300 mt-5">-</span>
        <div className="flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-1">Visitante</span>
          <input 
            type="number" min="0" value={awayScore}
            onChange={(e) => setAwayScore(e.target.value)}
            className="w-16 h-16 text-3xl text-center font-bold border-2 rounded-xl focus:border-[#FFD700] outline-none transition"
          />
        </div>
      </div>

      <button
        type="submit" disabled={loading}
        className="w-full bg-[#1a3a2a] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#25523b] disabled:opacity-50 transition"
      >
        <Save size={20} /> {loading ? 'Guardando...' : 'Guardar Predicción'}
      </button>

      {message && (
        <div className={`mt-3 flex items-center justify-center gap-2 text-sm font-medium ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
          {message.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          {message.text}
        </div>
      )}
    </form>
  );
};

export default PredictionForm;
