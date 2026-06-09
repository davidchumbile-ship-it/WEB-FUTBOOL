import { useState, useEffect } from 'react';
import api from '../api';
import MatchCard from '../components/MatchCard';
import RoomCard from '../components/RoomCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trophy, Target, Users } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState({ matches: [], rooms: [], predictions: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [mRes, rRes, pRes] = await Promise.all([
          api.get('/matches'),
          api.get('/rooms/my'),
          api.get('/predictions/my')
        ]);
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

  const totalPoints = data.predictions.reduce((sum, p) => sum + (p.points_earned || 0), 0);
  const correctPreds = data.predictions.filter(p => p.points_earned >= 3).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-[#1a3a2a] to-[#2d5a42] text-white rounded-2xl p-8 mb-10 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-[#FFD700]/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <h1 className="text-3xl font-black mb-2">¡Hola, {user?.username}! 👋</h1>
        <p className="text-gray-300">Aquí tienes un resumen de tu actividad</p>
        <div className="grid grid-cols-3 gap-4 mt-6">
          <StatCard icon={<Trophy />} value={totalPoints} label="Puntos totales" />
          <StatCard icon={<Target />} value={correctPreds} label="Aciertos" />
          <StatCard icon={<Users />} value={data.rooms.length} label="Salas" />
        </div>
      </div>

      <div className="mb-10">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-[#1a3a2a]">Próximos Partidos</h2>
          <Link to="/matches" className="text-sm font-bold text-green-700 hover:underline">Ver todos</Link>
        </div>
        {data.matches.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {data.matches.map(m => <MatchCard key={m.id} match={m} />)}
          </div>
        ) : (
          <p className="text-gray-500 italic bg-white p-6 rounded-xl text-center">No hay partidos próximos.</p>
        )}
      </div>

      <div>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-[#1a3a2a]">Mis Salas</h2>
          <Link to="/rooms" className="text-sm font-bold text-green-700 hover:underline">Unirse o Crear</Link>
        </div>
        {data.rooms.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.rooms.map(r => <RoomCard key={r.id} room={r} />)}
          </div>
        ) : (
          <p className="text-gray-500 italic bg-white p-6 rounded-xl text-center">No estás en ninguna sala aún. <Link to="/rooms" className="text-[#1a3a2a] font-bold underline">Únete a una</Link></p>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ icon, value, label }) => (
  <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
    <div className="text-[#FFD700] flex justify-center mb-2">{icon}</div>
    <div className="text-2xl font-black">{value}</div>
    <div className="text-xs text-gray-300">{label}</div>
  </div>
);

export default Dashboard;
