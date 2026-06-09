const db = require('./index');

exports.create = async (req, res) => {
  const { name, is_public = true } = req.body;
  const invite_code = Math.random().toString(36).substring(2, 10).toUpperCase();

  try {
    const result = await db.query(
      'INSERT INTO rooms (owner_id, name, invite_code, is_public) VALUES ($1, $2, $3, $4) RETURNING *',
      [req.user.id, name, invite_code, is_public]
    );
    const room = result.rows[0];
    
    // El creador se une automáticamente
    await db.query('INSERT INTO room_members (room_id, user_id) VALUES ($1, $2)', [room.id, req.user.id]);
    
    res.status(201).json({ data: room });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPublic = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT r.*, COUNT(rm.id)::int as member_count 
      FROM rooms r 
      LEFT JOIN room_members rm ON r.id = rm.room_id 
      WHERE r.is_public = true 
      GROUP BY r.id 
      ORDER BY r.created_at DESC
    `);
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMy = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT r.*, rm.total_points, COUNT(rm2.id)::int as member_count
      FROM rooms r
      JOIN room_members rm ON r.id = rm.room_id AND rm.user_id = $1
      LEFT JOIN room_members rm2 ON r.id = rm2.room_id
      GROUP BY r.id, rm.total_points
      ORDER BY r.created_at DESC
    `, [req.user.id]);
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const room = await db.query('SELECT * FROM rooms WHERE id = $1', [req.params.id]);
    if (room.rows.length === 0) return res.status(404).json({ error: 'Sala no encontrada.' });

    const members = await db.query(`
      SELECT u.id as user_id, u.username, rm.total_points, rm.joined_at
      FROM room_members rm
      JOIN users u ON rm.user_id = u.id
      WHERE rm.room_id = $1
      ORDER BY rm.total_points DESC, u.username ASC
    `, [req.params.id]);

    res.json({ data: { ...room.rows[0], members: members.rows } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.join = async (req, res) => {
  const { invite_code } = req.body;
  try {
    const roomRes = await db.query('SELECT id FROM rooms WHERE invite_code = $1', [invite_code]);
    if (roomRes.rows.length === 0) return res.status(404).json({ error: 'Código de invitación inválido.' });

    const roomId = roomRes.rows[0].id;

    const memberCheck = await db.query('SELECT id FROM room_members WHERE room_id = $1 AND user_id = $2', [roomId, req.user.id]);
    if (memberCheck.rows.length > 0) return res.status(400).json({ error: 'Ya eres miembro de esta sala.' });

    await db.query(
      'INSERT INTO room_members (room_id, user_id) VALUES ($1, $2)',
      [roomId, req.user.id]
    );

    res.json({ message: 'Te has unido a la sala con éxito.', data: { room_id: roomId } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};