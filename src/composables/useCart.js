import { ref, computed } from 'vue'

// Cart state - stored in localStorage for persistence
const cartItems = ref([])
const CART_STORAGE_KEY = 'website_cart'

// Load cart from localStorage on initialization
const loadCart = () => {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY)
    if (saved) {
      cartItems.value = JSON.parse(saved)
    }
  } catch (error) {
    console.error('Error loading cart:', error)
    cartItems.value = []
  }
}

// Save cart to localStorage
const saveCart = () => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems.value))
  } catch (error) {
    console.error('Error saving cart:', error)
  }
}

// Initialize cart on module load
loadCart()

export function useCart() {
  // Computed properties
  const cartCount = computed(() => {
    return cartItems.value.reduce((total, item) => total + item.quantity, 0)
  })

  const cartTotal = computed(() => {
    return cartItems.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  })

  // Add item to cart (requires authentication check externally)
  const addToCart = (product, options = {}) => {
    const { color = null, size = null, quantity = 1 } = options
    
    // Check if item already exists in cart (same product, color, size)
    const existingIndex = cartItems.value.findIndex(item => 
      item.id === product.id && 
      item.color === color && 
      item.size === size
    )

    if (existingIndex !== -1) {
      // Update quantity if item exists
      cartItems.value[existingIndex].quantity += quantity
    } else {
      // Add new item to cart
      cartItems.value.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image || null,
        category: product.category,
        color: color,
        size: size,
        quantity: quantity
      })
    }

    saveCart()
    return true
  }

  // Remove item from cart
  const removeFromCart = (index) => {
    cartItems.value.splice(index, 1)
    saveCart()
  }

  // Update item quantity
  const updateQuantity = (index, quantity) => {
    if (quantity <= 0) {
      removeFromCart(index)
    } else {
      cartItems.value[index].quantity = quantity
      saveCart()
    }
  }

  // Clear cart
  const clearCart = () => {
    cartItems.value = []
    saveCart()
  }

  // Get cart items
  const getCartItems = () => {
    return cartItems.value
  }

  return {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItems
  }
}

