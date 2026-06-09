const db = require('./index'); // Ajustado a la ruta actual

exports.create = async (req, res) => {
  const { match_id, room_id, predicted_home, predicted_away } = req.body;

  try {
    // Validar que el partido no haya empezado
    const match = await db.query('SELECT match_date, status FROM matches WHERE id = $1', [match_id]);
    if (match.rows.length === 0) return res.status(404).json({ error: 'Partido no encontrado.' });

    if (match.rows[0].status !== 'upcoming' || new Date(match.rows[0].match_date) <= new Date()) {
      return res.status(400).json({ error: 'El partido ya ha comenzado o ha finalizado.' });
    }

    const result = await db.query(
      `INSERT INTO predictions (user_id, match_id, room_id, predicted_home, predicted_away)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id, match_id, room_id) 
       DO UPDATE SET predicted_home = $4, predicted_away = $5, predicted_at = NOW()
       RETURNING *`,
      [req.user.id, match_id, room_id, predicted_home, predicted_away]
    );

    res.json({ data: result.rows[0], message: 'Predicción guardada correctamente.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMy = async (req, res) => {
  const { room_id } = req.query;
  try {
    let query = 'SELECT * FROM predictions WHERE user_id = $1';
    const params = [req.user.id];

    if (room_id) {
      query += ' AND room_id = $2';
      params.push(room_id);
    }

    const result = await db.query(query, params);
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getByMatch = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM predictions WHERE match_id = $1', [req.params.matchId]);
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};