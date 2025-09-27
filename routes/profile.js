const express = require('express');
const supabase = require('../utils/supabase');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// GET /profile 
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', req.user.id)
      .single();

    if (error) throw error;

    res.json({
      success: true,
      data: data || null,
      message: data ? 'Profile found' : 'No profile found'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST /profile 
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, email, skills, bio, location } = req.body;

    const { data, error } = await supabase
      .from('profiles')
      .insert([{
        id: req.user.id,
        name,
        email,
        skills,
        bio,
        location
      }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      success: true,
      data,
      message: 'Profile created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// PUT /profile 
router.put('/', authenticateToken, async (req, res) => {
  try {
    const { name, email, skills, bio, location } = req.body;

    const { data, error } = await supabase
      .from('profiles')
      .update({
        name,
        email,
        skills,
        bio,
        location,
        updated_at: new Date().toISOString()
      })
      .eq('id', req.user.id)
      .select()
      .single();

    if (error) throw error;

    res.json({
      success: true,
      data,
      message: 'Profile updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// DELETE /profile 
router.delete('/', authenticateToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('id', req.user.id);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Profile deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;