const db = require('./index');

exports.calculatePoints = async (prediction, actual, client) => {
  let points = 0;
  let bonus_early = false;
  let bonus_streak = false;

  const { predicted_home, predicted_away, predicted_at, user_id, room_id } = prediction;
  const { home_score, away_score, match_date } = actual;

  // Verificar predicción de último minuto (10 min antes) - solo puntos base
  const matchTime = new Date(match_date).getTime();
  const predictionTime = new Date(predicted_at).getTime();
  const isLastMinute = (matchTime - predictionTime) <= 10 * 60 * 1000;

  // Regla 1: Resultado exacto (5 puntos)
  if (predicted_home === home_score && predicted_away === away_score) {
    points += 5;
  } else {
    // Regla 2: Ganador correcto (3 puntos)
    const actualWinner = home_score > away_score ? 'home' : (away_score > home_score ? 'away' : 'draw');
    const predictedWinner = predicted_home > predicted_away ? 'home' : (predicted_away > predicted_home ? 'away' : 'draw');

    if (actualWinner === predictedWinner) {
      points += 3;

      // Regla 3: Diferencia de goles correcta (2 puntos)
      const actualDiff = Math.abs(home_score - away_score);
      const predictedDiff = Math.abs(predicted_home - predicted_away);
      if (actualDiff === predictedDiff && actualDiff > 0) {
        points += 2;
      }
    }
  }

  // Si es predicción de último minuto, solo retorna puntos base sin bonus
  if (isLastMinute) {
    return { points, bonus_early, bonus_streak };
  }

  // Regla 5: Predicción anticipada (+24h antes del partido = 1 punto extra)
  if (matchTime - predictionTime > 24 * 60 * 60 * 1000) {
    points += 1;
    bonus_early = true;
  }

  // Regla 4: Bonus por racha (cada 3 partidos consecutivos acertados = 2 puntos extra)
  const queryClient = client || db;
  const lastPreds = await queryClient.query(
    `SELECT points_earned FROM predictions 
     WHERE user_id = $1 AND room_id = $2 AND points_earned IS NOT NULL 
     ORDER BY predicted_at DESC LIMIT 2`,
    [user_id, room_id]
  );

  if (
    lastPreds.rows.length === 2 && 
    lastPreds.rows.every(p => p.points_earned >= 3) && 
    points >= 3
  ) {
    points += 2;
    bonus_streak = true;
  }

  return { points, bonus_early, bonus_streak };
};