import { useAuth } from '../context/AuthContext';

const Leaderboard = ({ members }) => {
  const { user } = useAuth();
  const sorted = [...members].sort((a, b) => b.total_points - a.total_points);
  const maxPoints = sorted.length > 0 ? Math.max(...sorted.map(m => m.total_points), 1) : 1;

  return (
    <div className="overflow-hidden bg-white rounded-xl shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gradient-to-r from-[#1a3a2a] to-[#2d5a42]">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Pos</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Usuario</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-white uppercase tracking-wider">Puntos</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {sorted.map((member, index) => {
            const isMe = member.user_id === user?.id;
            const progress = (member.total_points / maxPoints) * 100;

            return (
              <tr key={member.user_id || index} className={`${isMe ? 'bg-yellow-50' : ''} hover:bg-gray-50 transition`}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? 'bg-[#FFD700] text-[#1a3a2a]' : 
                    index === 1 ? 'bg-gray-300 text-gray-700' :
                    index === 2 ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {index + 1}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">{member.username} {isMe && <span className="text-[#FFD700] font-bold">(Tú)</span>}</div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2">
                    <div className="bg-gradient-to-r from-[#1a3a2a] to-[#2d5a42] h-1.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-black text-[#1a3a2a]">
                  {member.total_points}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;
