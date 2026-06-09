import { useState, useEffect } from 'react';
import api from '../api';
import RoomCard from '../components/RoomCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Plus, Hash } from 'lucide-react';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [myRooms, setMyRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [newRoom, setNewRoom] = useState({ name: '', is_public: true });
  const [joinCode, setJoinCode] = useState('');
  const [message, setMessage] = useState(null);
  const [tab, setTab] = useState('my');

  const fetchRooms = async () => {
    try {
      const [pubRes, myRes] = await Promise.all([
        api.get('/rooms'),
        api.get('/rooms/my')
      ]);
      setRooms(pubRes.data.data);
      setMyRooms(myRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRooms(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/rooms', newRoom);
      setMessage({ type: 'success', text: `Sala creada. Código de invitación: ${res.data.data.invite_code}` });
      setShowCreate(false);
      setNewRoom({ name: '', is_public: true });
      fetchRooms();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Error al crear sala' });
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    try {
      await api.post('/rooms/join', { invite_code: joinCode.toUpperCase() });
      setMessage({ type: 'success', text: '¡Te has unido a la sala!' });
      setShowJoin(false);
      setJoinCode('');
      fetchRooms();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Código inválido' });
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-3xl font-black text-[#1a3a2a]">Salas</h1>
        <div className="flex gap-3">
          <button onClick={() => { setShowJoin(!showJoin); setShowCreate(false); }} className="bg-white border-2 border-[#1a3a2a] text-[#1a3a2a] px-4 py-2 rounded-xl font-bold hover:bg-gray-50 transition flex items-center gap-2">
            <Hash size={18} /> Unirse con Código
          </button>
          <button onClick={() => { setShowCreate(!showCreate); setShowJoin(false); }} className="bg-[#1a3a2a] text-white px-4 py-2 rounded-xl font-bold hover:bg-[#25523b] transition flex items-center gap-2">
            <Plus size={18} /> Crear Sala
          </button>
        </div>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-xl font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {message.text}
        </div>
      )}

      {showCreate && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded-2xl shadow-lg mb-8 border">
          <h3 className="font-bold text-lg mb-4">Crear Nueva Sala</h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la Sala</label>
              <input type="text" required value={newRoom.name}
                onChange={(e) => setNewRoom({...newRoom, name: e.target.value})}
                className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition"
                placeholder="Mi Sala del Mundial" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
              <select value={newRoom.is_public}
                onChange={(e) => setNewRoom({...newRoom, is_public: e.target.value === 'true'})}
                className="w-full p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition">
                <option value="true">Pública</option>
                <option value="false">Privada</option>
              </select>
            </div>
          </div>
          <button type="submit" className="bg-[#1a3a2a] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#25523b] transition">
            Crear Sala
          </button>
        </form>
      )}

      {showJoin && (
        <form onSubmit={handleJoin} className="bg-white p-6 rounded-2xl shadow-lg mb-8 border">
          <h3 className="font-bold text-lg mb-4">Unirse con Código de Invitación</h3>
          <div className="flex gap-4">
            <input type="text" required value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              className="flex-1 p-3 border-2 rounded-xl focus:border-[#1a3a2a] outline-none transition uppercase tracking-widest text-center font-bold text-lg"
              placeholder="XXXXXXXX" maxLength={10} />
            <button type="submit" className="bg-[#1a3a2a] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#25523b] transition">
              Unirse
            </button>
          </div>
        </form>
      )}

      <div className="flex gap-2 mb-6 bg-white rounded-lg shadow-sm p-1 w-fit">
        <button onClick={() => setTab('my')} className={`px-4 py-2 rounded-md text-sm font-semibold transition ${tab === 'my' ? 'bg-[#1a3a2a] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
          Mis Salas ({myRooms.length})
        </button>
        <button onClick={() => setTab('public')} className={`px-4 py-2 rounded-md text-sm font-semibold transition ${tab === 'public' ? 'bg-[#1a3a2a] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
          Públicas ({rooms.length})
        </button>
      </div>

      {(tab === 'my' ? myRooms : rooms).length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(tab === 'my' ? myRooms : rooms).map(r => <RoomCard key={r.id} room={r} />)}
        </div>
      ) : (
        <p className="text-gray-500 italic text-center bg-white p-10 rounded-xl">
          {tab === 'my' ? 'No estás en ninguna sala aún.' : 'No hay salas públicas disponibles.'}
        </p>
      )}
    </div>
  );
};

export default Rooms;
