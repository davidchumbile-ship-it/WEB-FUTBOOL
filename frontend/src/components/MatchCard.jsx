import { Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const MatchCard = ({ match }) => {
  const isFinished = match.status === 'finished';
  const date = new Date(match.match_date);

  return (
    <Link to={`/matches/${match.id}`} className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-1">
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-2 flex justify-between items-center border-b">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{match.stage}</span>
        <span className={`text-xs px-2 py-1 rounded-full font-bold ${isFinished ? 'bg-gray-200 text-gray-700' : 'bg-green-100 text-green-700'}`}>
          {isFinished ? 'Finalizado' : 'Próximo'}
        </span>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-center gap-4">
          <div className="flex-1 flex flex-col items-center text-center">
            <img src={match.home_team_logo || `https://placehold.co/40x40/1a3a2a/FFD700?text=${(match.home_team_name || 'H').substring(0,2)}`} alt="" className="w-12 h-12 object-contain mb-2" />
            <span className="font-bold text-gray-800 text-sm">{match.home_team_name}</span>
          </div>

          <div className="flex flex-col items-center min-w-[80px]">
            {isFinished ? (
              <div className="text-2xl font-black text-[#1a3a2a] flex gap-2">
                <span>{match.home_score}</span>
                <span>-</span>
                <span>{match.away_score}</span>
              </div>
            ) : (
              <div className="text-xl font-bold text-gray-400 italic">VS</div>
            )}
          </div>

          <div className="flex-1 flex flex-col items-center text-center">
            <img src={match.away_team_logo || `https://placehold.co/40x40/1a3a2a/FFD700?text=${(match.away_team_name || 'A').substring(0,2)}`} alt="" className="w-12 h-12 object-contain mb-2" />
            <span className="font-bold text-gray-800 text-sm">{match.away_team_name}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-50 flex justify-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1"><Calendar size={14}/> {date.toLocaleDateString()}</div>
          <div className="flex items-center gap-1"><Clock size={14}/> {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      </div>
    </Link>
  );
};

export default MatchCard;
