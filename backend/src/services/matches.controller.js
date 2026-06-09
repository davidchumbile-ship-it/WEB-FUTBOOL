const db = require('./index');
const scoringService = require('./scoring.service');

exports.getAll = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT m.*, 
             t1.name as home_team_name, t1.logo_url as home_team_logo, t1.country_code as home_team_code,
             t2.name as away_team_name, t2.logo_url as away_team_logo, t2.country_code as away_team_code
      FROM matches m
      JOIN teams t1 ON m.home_team_id = t1.id
      JOIN teams t2 ON m.away_team_id = t2.id
      ORDER BY m.match_date ASC
    `);
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  const { home_team_id, away_team_id, match_date, stage } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO matches (home_team_id, away_team_id, match_date, stage, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [home_team_id, away_team_id, match_date, stage, 'upcoming']
    );
    res.status(201).json({ data: result.rows[0], message: 'Partido creado correctamente.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.setResult = async (req, res) => {
  const { id } = req.params;
  const { home_score, away_score } = req.body;
  const client = await db.pool.connect();

  try {
    await client.query('BEGIN');

    const matchRes = await client.query(
      'UPDATE matches SET home_score = $1, away_score = $2, status = $3 WHERE id = $4 RETURNING *',
      [home_score, away_score, 'finished', id]
    );
    const match = matchRes.rows[0];

    if (!match) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Partido no encontrado.' });
    }

    const preds = await client.query('SELECT * FROM predictions WHERE match_id = $1', [id]);

    for (const pred of preds.rows) {
      const { points, bonus_early, bonus_streak } = await scoringService.calculatePoints(pred, match, client);

      await client.query(
        'UPDATE predictions SET points_earned = $1, bonus_early = $2, bonus_streak = $3 WHERE id = $4',
        [points, bonus_early, bonus_streak, pred.id]
      );

      await client.query(
        'UPDATE room_members SET total_points = total_points + $1 WHERE room_id = $2 AND user_id = $3',
        [points, pred.room_id, pred.user_id]
      );
    }

    await client.query('COMMIT');
    res.json({ message: 'Resultado procesado y puntos calculados con éxito.' });
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
};