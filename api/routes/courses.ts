/**
 * This is a courses API route.
 * Handle course-related operations like listing courses, getting course details, etc.
 */
import { Router, type Request, type Response } from 'express'
import { supabaseAdmin } from '../../supabase/config.js'

const router = Router()

/**
 * Get all courses
 * GET /api/courses
 */
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { language, level } = req.query

    let query = supabaseAdmin.from('courses').select('*')

    if (language) {
      query = query.eq('language', language)
    }

    if (level) {
      query = query.eq('level', level)
    }

    const { data: courses, error } = await query

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, courses })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Get course details
 * GET /api/courses/:id
 */
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params

    const { data: course, error } = await supabaseAdmin
      .from('courses')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      res.status(404).json({ success: false, error: 'Course not found' })
      return
    }

    res.status(200).json({ success: true, course })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Get course modules
 * GET /api/courses/:id/modules
 */
router.get('/:id/modules', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params

    const { data: modules, error } = await supabaseAdmin
      .from('modules')
      .select('*')
      .eq('course_id', id)
      .order('order', { ascending: true })

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, modules })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

export default router
