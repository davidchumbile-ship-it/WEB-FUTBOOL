import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import Leaderboard from '../components/Leaderboard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Copy, CheckCircle, Users, Lock, Globe, Crown } from 'lucide-react';

const RoomDetail = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await api.get(`/rooms/${id}`);
        setRoom(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  const copyCode = () => {
    navigator.clipboard.writeText(room.invite_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!room) return <div className="text-center py-20 text-gray-500">Sala no encontrada</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-[#1a3a2a] to-[#2d5a42] rounded-2xl p-8 text-white mb-8">
        <div className="flex items-center gap-3 mb-2">
          {room.is_public ? <Globe size={20} className="text-blue-300" /> : <Lock size={20} className="text-yellow-300" />}
          <span className="text-sm text-gray-300 uppercase tracking-wider">{room.is_public ? 'Sala Pública' : 'Sala Privada'}</span>
        </div>
        <h1 className="text-3xl font-black mb-4">{room.name}</h1>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Users size={18} />
            <span>{room.members?.length || 0} miembros</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-lg">
            <span className="text-sm text-gray-300">Código:</span>
            <span className="font-mono font-bold text-[#FFD700] tracking-widest">{room.invite_code}</span>
            <button onClick={copyCode} className="ml-2 hover:text-[#FFD700] transition">
              {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
            </button>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#1a3a2a] mb-4 flex items-center gap-2">
          <Crown className="text-[#FFD700]" /> Tabla de Posiciones
        </h2>
        {room.members && room.members.length > 0 ? (
          <Leaderboard members={room.members} />
        ) : (
          <p className="text-gray-500 italic text-center bg-white p-10 rounded-xl">No hay miembros aún.</p>
        )}
      </div>
    </div>
  );
};

export default RoomDetail;
