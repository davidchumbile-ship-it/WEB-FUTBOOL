import { Link } from 'react-router-dom';
import { Trophy, Target, Users, Zap, Star, Award } from 'lucide-react';

const Landing = () => (
  <div className="min-h-screen bg-gray-50">
    <div className="bg-gradient-to-br from-[#1a3a2a] via-[#2d5a42] to-[#1a3a2a] text-white py-24 px-4 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-[#FFD700] rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-20 w-48 h-48 border border-[#FFD700] rounded-full animate-bounce" style={{animationDuration: '3s'}}></div>
        <div className="absolute top-1/2 right-10 w-20 h-20 border border-white/30 rounded-full"></div>
      </div>
      <div className="max-w-4xl mx-auto relative z-10">
        <Trophy className="w-20 h-20 text-[#FFD700] mx-auto mb-6 animate-bounce" />
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">MUNDIAL PRODE</h1>
        <p className="text-xl md:text-2xl mb-10 text-gray-300 max-w-2xl mx-auto">Demuestra tus conocimientos, predice los resultados y conviértete en el campeón de tu grupo de amigos.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/register" className="bg-[#FFD700] text-[#1a3a2a] px-8 py-4 rounded-full font-black text-lg hover:scale-105 hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-300">Jugar Ahora</Link>
          <Link to="/login" className="border-2 border-white px-8 py-4 rounded-full font-black text-lg hover:bg-white hover:text-[#1a3a2a] transition-all duration-300">Iniciar Sesión</Link>
        </div>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto py-20 px-4 grid md:grid-cols-3 gap-12">
      <Feature icon={<Target className="text-[#1a3a2a] w-8 h-8" />} title="Haz tu Pronóstico" desc="Vota antes del pitazo inicial. Gana puntos por resultado exacto o ganador correcto." />
      <Feature icon={<Users className="text-[#1a3a2a] w-8 h-8" />} title="Crea Salas" desc="Compite en salas privadas con tus amigos o únete a las salas públicas." />
      <Feature icon={<Zap className="text-[#1a3a2a] w-8 h-8" />} title="Gana Bonus" desc="Predice con antelación o mantén una racha ganadora para multiplicar tus puntos." />
    </div>

    <div className="bg-[#1a3a2a] text-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-black text-center mb-12 text-[#FFD700]">Sistema de Puntuación</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ScoreRule icon={<Star />} points="5" title="Resultado Exacto" desc="Aciertas el marcador exacto" />
          <ScoreRule icon={<Award />} points="3" title="Ganador Correcto" desc="Aciertas quién gana o empate" />
          <ScoreRule icon={<Target />} points="2" title="Diferencia Goles" desc="Aciertas el margen de victoria" />
          <ScoreRule icon={<Zap />} points="+2" title="Bonus Racha" desc="3 aciertos consecutivos" />
          <ScoreRule icon={<Trophy />} points="+1" title="Anticipación" desc="Predices +24h antes del partido" />
        </div>
      </div>
    </div>
  </div>
);

const Feature = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
    <div className="bg-gray-100 w-16 h-16 flex items-center justify-center rounded-2xl mx-auto mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

const ScoreRule = ({ icon, points, title, desc }) => (
  <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/10">
    <div className="flex items-center gap-3 mb-3">
      <div className="text-[#FFD700]">{icon}</div>
      <span className="text-2xl font-black text-[#FFD700]">{points} pts</span>
    </div>
    <h4 className="font-bold mb-1">{title}</h4>
    <p className="text-gray-300 text-sm">{desc}</p>
  </div>
);

export default Landing;
