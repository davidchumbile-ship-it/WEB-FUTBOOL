import { Link } from 'react-router-dom';
import { Trophy, Target, Users, Zap } from 'lucide-react';

const Landing = () => (
  <div className="min-h-screen bg-gray-50">
    <div className="bg-[#1a3a2a] text-white py-20 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <Trophy className="w-20 h-20 text-[#FFD700] mx-auto mb-6 animate-bounce" />
        <h1 className="text-5xl md:text-6xl font-black mb-6">MUNDIAL PRODE</h1>
        <p className="text-xl mb-10 text-gray-300">Demuestra tus conocimientos, predice los resultados y conviértete en el campeón de tu grupo de amigos.</p>
        <div className="flex justify-center gap-4">
          <Link to="/register" className="bg-[#FFD700] text-[#1a3a2a] px-8 py-3 rounded-full font-black text-lg hover:scale-105 transition">Jugar Ahora</Link>
          <Link to="/login" className="border-2 border-white px-8 py-3 rounded-full font-black text-lg hover:bg-white hover:text-[#1a3a2a] transition">Iniciar Sesión</Link>
        </div>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto py-20 px-4 grid md:grid-cols-3 gap-12">
      <Feature icon={<Target className="text-[#1a3a2a]"/>} title="Haz tu Pronóstico" desc="Vota antes del pitazo inicial. Gana puntos por resultado exacto o ganador." />
      <Feature icon={<Users className="text-[#1a3a2a]"/>} title="Crea Salas" desc="Compite en salas privadas con tus amigos o únete a las salas globales." />
      <Feature icon={<Zap className="text-[#1a3a2a]"/>} title="Gana Bonus" desc="Predice con antelación o mantén una racha ganadora para multiplicar tus puntos." />
    </div>
  </div>
);

const Feature = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
    <div className="bg-gray-100 w-16 h-16 flex items-center justify-center rounded-2xl mx-auto mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

export default Landing;