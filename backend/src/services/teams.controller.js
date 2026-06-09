const db = require('./index');

exports.getAll = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM teams ORDER BY name ASC');
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  const { name, country_code, logo_url } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO teams (name, country_code, logo_url) VALUES ($1, $2, $3) RETURNING *',
      [name, country_code, logo_url || null]
    );
    res.status(201).json({ data: result.rows[0], message: 'Equipo creado correctamente.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};