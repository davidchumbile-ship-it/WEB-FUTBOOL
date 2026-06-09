import { Link } from 'react-router-dom';
import { Users, Lock, Globe } from 'lucide-react';

const RoomCard = ({ room }) => (
  <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
    <div>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg text-[#1a3a2a]">{room.name}</h3>
        {room.is_public ? <Globe size={16} className="text-blue-500" /> : <Lock size={16} className="text-gray-400" />}
      </div>
      <div className="flex items-center text-sm text-gray-500 gap-2 mb-4">
        <Users size={16} /> <span>{room.member_count || 0} miembros</span>
      </div>
    </div>
    <Link to={`/rooms/${room.id}`} className="block text-center bg-gray-50 text-[#1a3a2a] py-2 rounded-lg font-semibold hover:bg-[#1a3a2a] hover:text-white transition-all duration-300">
      Entrar a la Sala
    </Link>
  </div>
);

export default RoomCard;
