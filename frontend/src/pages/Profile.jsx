import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, Shield, Trophy } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../api';

const Profile = () => {
  const { user } = useAuth();
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    const fetchPreds = async () => {
      try {
        const res = await api.get('/predictions/my');
        setPredictions(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPreds();
  }, []);

  const totalPoints = predictions.reduce((s, p) => s + (p.points_earned || 0), 0);
  const totalPreds = predictions.length;
  const correct = predictions.filter(p => p.points_earned >= 3).length;
  const exact = predictions.filter(p => p.points_earned >= 5).length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-[#1a3a2a] to-[#2d5a42] p-8 text-center text-white">
          <div className="w-20 h-20 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-4 text-[#1a3a2a] text-3xl font-black">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-2xl font-black">{user?.username}</h1>
          <p className="text-gray-300 text-sm mt-1">{user?.role === 'admin' ? '⚡ Administrador' : '🏆 Jugador'}</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-2 gap-4 mb-8">
            <InfoCard icon={<Mail size={18} />} label="Email" value={user?.email} />
            <InfoCard icon={<Calendar size={18} />} label="Miembro desde" value={user?.created_at ? new Date(user.created_at).toLocaleDateString() : '-'} />
            <InfoCard icon={<Shield size={18} />} label="Rol" value={user?.role === 'admin' ? 'Administrador' : 'Jugador'} />
            <InfoCard icon={<Trophy size={18} />} label="Puntos totales" value={totalPoints} />
          </div>

          <h3 className="font-bold text-lg text-[#1a3a2a] mb-4">Estadísticas</h3>
          <div className="grid grid-cols-3 gap-4">
            <StatBox value={totalPreds} label="Predicciones" color="bg-blue-50 text-blue-700" />
            <StatBox value={correct} label="Aciertos" color="bg-green-50 text-green-700" />
            <StatBox value={exact} label="Exactos" color="bg-yellow-50 text-yellow-700" />
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, label, value }) => (
  <div className="bg-gray-50 p-4 rounded-xl">
    <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">{icon} {label}</div>
    <div className="font-semibold text-gray-800">{value}</div>
  </div>
);

const StatBox = ({ value, label, color }) => (
  <div className={`p-4 rounded-xl text-center ${color}`}>
    <div className="text-2xl font-black">{value}</div>
    <div className="text-xs font-medium">{label}</div>
  </div>
);

export default Profile;
