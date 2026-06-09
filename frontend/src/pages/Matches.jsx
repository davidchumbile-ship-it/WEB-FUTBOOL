import { useState, useEffect } from 'react';
import api from '../api';
import MatchCard from '../components/MatchCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Filter } from 'lucide-react';

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const res = await api.get('/matches');
        setMatches(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;

  const filtered = filter === 'all' ? matches : matches.filter(m => m.status === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-3xl font-black text-[#1a3a2a]">Partidos del Mundial</h1>
        <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm p-1">
          <Filter size={16} className="text-gray-400 ml-2" />
          {['all', 'upcoming', 'finished'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
                filter === f ? 'bg-[#1a3a2a] text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {f === 'all' ? 'Todos' : f === 'upcoming' ? 'Próximos' : 'Finalizados'}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(m => <MatchCard key={m.id} match={m} />)}
        </div>
      ) : (
        <p className="text-gray-500 italic text-center bg-white p-10 rounded-xl">No hay partidos para mostrar.</p>
      )}
    </div>
  );
};

export default Matches;
