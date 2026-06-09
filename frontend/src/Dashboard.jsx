import { useState, useEffect } from 'react';
import api from '../api';
import MatchCard from '../components/MatchCard';
import RoomCard from '../components/RoomCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [data, setData] = useState({ matches: [], rooms: [], predictions: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [mRes, rRes, pRes] = await Promise.all([
          api.get('/matches'),
          api.get('/rooms'),
          api.get('/predictions/my')
        ]);
        // Filtrar solo próximos partidos
        const upcoming = mRes.data.data.filter(m => m.status === 'upcoming').slice(0, 3);
        setData({ matches: upcoming, rooms: rRes.data.data.slice(0, 4), predictions: pRes.data.data });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-10">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-[#1a3a2a]">Próximos Partidos</h2>
          <Link to="/matches" className="text-sm font-bold text-green-700 hover:underline">Ver todos</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {data.matches.map(m => <MatchCard key={m.id} match={m} />)}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-[#1a3a2a]">Mis Salas</h2>
            <Link to="/rooms" className="text-sm font-bold text-green-700 hover:underline">Unirse o Crear</Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {data.rooms.map(r => <RoomCard key={r.id} room={r} />)}
            {data.rooms.length === 0 && <p className="text-gray-500 italic">No estás en ninguna sala aún.</p>}
          </div>
        </div>
        
        {/* Podrías añadir un widget de estadísticas aquí */}
      </div>
    </div>
  );
};

export default Dashboard;