import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

// Auth state - stored in localStorage for persistence
const user = ref(null)
const isAuthenticated = ref(false)
const AUTH_STORAGE_KEY = 'website_auth'
const USERS_STORAGE_KEY = 'website_users'

// Load auth from localStorage on initialization
const loadAuth = () => {
  try {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY)
    if (saved) {
      const authData = JSON.parse(saved)
      user.value = authData.user
      isAuthenticated.value = !!authData.user
    }
  } catch (error) {
    console.error('Error loading auth:', error)
    user.value = null
    isAuthenticated.value = false
  }
}

// Save auth to localStorage
const saveAuth = () => {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({
      user: user.value,
      timestamp: Date.now()
    }))
  } catch (error) {
    console.error('Error saving auth:', error)
  }
}

// Get users from localStorage
const getUsers = () => {
  try {
    const saved = localStorage.getItem(USERS_STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.error('Error loading users:', error)
    return []
  }
}

// Save users to localStorage
const saveUsers = (users) => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
  } catch (error) {
    console.error('Error saving users:', error)
  }
}

// Initialize auth on module load
loadAuth()

export function useAuth() {
  const router = useRouter()

  // Register new user
  const register = (userData) => {
    const { name, email, password, phone, address } = userData
    
    // Validate input
    if (!name || !email || !password) {
      return { success: false, message: 'All required fields are missing' }
    }

    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' }
    }

    // Check if email already exists
    const users = getUsers()
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' }
    }

    // Create new user
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      password, // In production, this should be hashed
      phone: phone || '',
      address: address || '',
      createdAt: new Date().toISOString()
    }

    // Save user
    users.push(newUser)
    saveUsers(users)

    // Auto login after registration
    user.value = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    }
    isAuthenticated.value = true
    saveAuth()

    return { success: true, user: user.value }
  }

  // Login user
  const login = (email, password) => {
    const users = getUsers()
    const foundUser = users.find(u => u.email === email && u.password === password)

    if (!foundUser) {
      return { success: false, message: 'Invalid email or password' }
    }

    // Set user (without password)
    user.value = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email
    }
    isAuthenticated.value = true
    saveAuth()

    return { success: true, user: user.value }
  }

  // Logout user
  const logout = () => {
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem(AUTH_STORAGE_KEY)
    router.push('/')
  }

  // Get current user
  const getCurrentUser = () => {
    return user.value
  }

  // Check if authenticated
  const checkAuth = () => {
    return isAuthenticated.value
  }

  return {
    user,
    isAuthenticated,
    register,
    login,
    logout,
    getCurrentUser,
    checkAuth
  }
}

