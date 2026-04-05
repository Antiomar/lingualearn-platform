/**
 * This is a user authentication API route.
 * Handle user registration, login, token management, etc.
 */
import { Router, type Request, type Response } from 'express'
import { supabaseAdmin } from '../../supabase/config.js'

const router = Router()

/**
 * User Registration
 * POST /api/auth/register
 */
router.post('/register', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, name, languagePreference, proficiencyLevel } = req.body

    if (!email || !password || !name || !languagePreference || !proficiencyLevel) {
      res.status(400).json({ success: false, error: 'Missing required fields' })
      return
    }

    // Create user in Supabase Auth
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true
    })

    if (authError) {
      res.status(400).json({ success: false, error: authError.message })
      return
    }

    // Create user profile in users table
    const { error: profileError } = await supabaseAdmin
      .from('users')
      .insert({
        id: authUser.user.id,
        email,
        name,
        language_preference: languagePreference,
        proficiency_level: proficiencyLevel,
        is_premium: false
      })

    if (profileError) {
      res.status(400).json({ success: false, error: profileError.message })
      return
    }

    res.status(201).json({ success: true, user: authUser.user })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * User Login
 * POST /api/auth/login
 */
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      res.status(400).json({ success: false, error: 'Missing email or password' })
      return
    }

    const { data, error } = await supabaseAdmin.auth.admin.signInWithEmail(
      email,
      password
    )

    if (error) {
      res.status(401).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, user: data.user, session: data.session })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Get Current User
 * GET /api/auth/me
 */
router.get('/me', async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')

    if (!token) {
      res.status(401).json({ success: false, error: 'Missing authentication token' })
      return
    }

    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token)

    if (error) {
      res.status(401).json({ success: false, error: error.message })
      return
    }

    // Get user profile
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single()

    if (profileError) {
      res.status(404).json({ success: false, error: 'User profile not found' })
      return
    }

    res.status(200).json({ success: true, user: { ...user, ...profile } })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * User Logout
 * POST /api/auth/logout
 */
router.post('/logout', async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')

    if (!token) {
      res.status(401).json({ success: false, error: 'Missing authentication token' })
      return
    }

    const { error } = await supabaseAdmin.auth.admin.revokeUserSessions(token)

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, message: 'Logged out successfully' })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

/**
 * Reset Password
 * POST /api/auth/reset-password
 */
router.post('/reset-password', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body

    if (!email) {
      res.status(400).json({ success: false, error: 'Missing email' })
      return
    }

    const { error } = await supabaseAdmin.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/login`
    })

    if (error) {
      res.status(400).json({ success: false, error: error.message })
      return
    }

    res.status(200).json({ success: true, message: 'Password reset email sent successfully' })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

export default router
