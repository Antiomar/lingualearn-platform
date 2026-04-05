/**
 * This is a community API route.
 * Handle forum posts, replies, and leaderboards.
 */
import { Router, type Request, type Response } from 'express'
import { supabaseAdmin } from '../../supabase/config.js'

const router = Router()

/**
 * Get forum threads
 * GET /api/community/forums
 */
router.get('/forums', async (req: Request, res: Response): Promise<void> => {
  try {
    const { language } = req.query

    let query = supabaseAdmin
      .from('forum_posts')
      .select('*, users(name)')

    if (language) {
      query = query.eq('language', language)
    }

    const { data: posts, error } = await query
      .order('created_at', { ascending: false })

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, posts })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Create forum thread
 * POST /api/community/forums
 */
router.post('/forums', async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    const { title, content, language } = req.body

    if (!token || !title || !content || !language) {
      res.status(400).json({ success: false, error: 'Missing required fields' })
      return
    }

    // Get user from token
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)

    if (authError) {
      res.status(401).json({ success: false, error: authError.message })
      return
    }

    // Create forum post
    const { data: post, error } = await supabaseAdmin
      .from('forum_posts')
      .insert({
        user_id: user.id,
        title,
        content,
        language
      })
      .select('*, users(name)')
      .single()

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(201).json({ success: true, post })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Get forum thread replies
 * GET /api/community/forums/:id/replies
 */
router.get('/forums/:id/replies', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params

    const { data: replies, error } = await supabaseAdmin
      .from('forum_replies')
      .select('*, users(name)')
      .eq('post_id', id)
      .order('created_at', { ascending: true })

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, replies })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Create forum reply
 * POST /api/community/forums/:id/replies
 */
router.post('/forums/:id/replies', async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    const { id } = req.params
    const { content } = req.body

    if (!token || !content) {
      res.status(400).json({ success: false, error: 'Missing required fields' })
      return
    }

    // Get user from token
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)

    if (authError) {
      res.status(401).json({ success: false, error: authError.message })
      return
    }

    // Create reply
    const { data: reply, error } = await supabaseAdmin
      .from('forum_replies')
      .insert({
        post_id: id,
        user_id: user.id,
        content
      })
      .select('*, users(name)')
      .single()

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(201).json({ success: true, reply })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Get leaderboard
 * GET /api/community/leaderboard
 */
router.get('/leaderboard', async (req: Request, res: Response): Promise<void> => {
  try {
    // Get users with their progress count
    const { data: leaderboard, error } = await supabaseAdmin
      .from('users')
      .select('id, name, language_preference, (select count(*) from progress where progress.user_id = users.id and progress.completed = true) as completed_modules')
      .order('completed_modules', { ascending: false })
      .limit(10)

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, leaderboard })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

export default router
