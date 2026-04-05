/**
 * This is a progress API route.
 * Handle user progress tracking and achievements.
 */
import { Router, type Request, type Response } from 'express'
import { supabaseAdmin } from '../../supabase/config.js'

const router = Router()

/**
 * Get user progress
 * GET /api/progress
 */
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')

    if (!token) {
      res.status(401).json({ success: false, error: 'Missing authentication token' })
      return
    }

    // Get user from token
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)

    if (authError) {
      res.status(401).json({ success: false, error: authError.message })
      return
    }

    // Get user progress
    const { data: progress, error } = await supabaseAdmin
      .from('progress')
      .select('*')
      .eq('user_id', user.id)

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, progress })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Update user progress
 * POST /api/progress
 */
router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    const { courseId, moduleId, completed, score } = req.body

    if (!token || !courseId || !moduleId) {
      res.status(400).json({ success: false, error: 'Missing required fields' })
      return
    }

    // Get user from token
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)

    if (authError) {
      res.status(401).json({ success: false, error: authError.message })
      return
    }

    // Check if progress exists
    const { data: existingProgress } = await supabaseAdmin
      .from('progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('course_id', courseId)
      .eq('module_id', moduleId)
      .single()

    let result

    if (existingProgress) {
      // Update existing progress
      result = await supabaseAdmin
        .from('progress')
        .update({
          completed,
          score,
          last_accessed: new Date().toISOString()
        })
        .eq('id', existingProgress.id)
    } else {
      // Create new progress
      result = await supabaseAdmin
        .from('progress')
        .insert({
          user_id: user.id,
          course_id: courseId,
          module_id: moduleId,
          completed,
          score,
          last_accessed: new Date().toISOString()
        })
    }

    if (result.error) {
      res.status(400).json({ success: false, error: result.error.message })
      return
    }

    res.status(200).json({ success: true, message: 'Progress updated successfully' })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Get user achievements
 * GET /api/progress/achievements
 */
router.get('/achievements', async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')

    if (!token) {
      res.status(401).json({ success: false, error: 'Missing authentication token' })
      return
    }

    // Get user from token
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)

    if (authError) {
      res.status(401).json({ success: false, error: authError.message })
      return
    }

    // Get user achievements
    const { data: achievements, error } = await supabaseAdmin
      .from('achievements')
      .select('*')
      .eq('user_id', user.id)
      .order('earned_at', { ascending: false })

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, achievements })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

export default router
