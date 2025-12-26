import { ref, computed } from 'vue'

// Orders state - stored in localStorage for persistence
const orders = ref([])
const ORDERS_STORAGE_KEY = 'website_orders'

// Load orders from localStorage on initialization
const loadOrders = () => {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY)
    if (saved) {
      orders.value = JSON.parse(saved)
    }
  } catch (error) {
    console.error('Error loading orders:', error)
    orders.value = []
  }
}

// Save orders to localStorage
const saveOrders = () => {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders.value))
  } catch (error) {
    console.error('Error saving orders:', error)
  }
}

// Initialize orders on module load
loadOrders()

export function useOrders() {
  // Create order from cart
  const createOrder = (cartItems, customerInfo = {}) => {
    const orderId = `ORD-${Date.now()}`
    const order = {
      id: orderId,
      items: cartItems.map(item => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        color: item.color,
        size: item.size,
        image: item.image
      })),
      total: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      status: 'pending', // pending, processing, shipped, delivered, cancelled
      trackingNumber: `TRK-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customerInfo: {
        name: customerInfo.name || 'Guest',
        email: customerInfo.email || '',
        address: customerInfo.address || ''
      }
    }
    
    orders.value.unshift(order)
    saveOrders()
    return order
  }

  // Get all orders
  const getAllOrders = () => {
    return orders.value
  }

  // Get order by ID
  const getOrderById = (orderId) => {
    return orders.value.find(order => order.id === orderId)
  }

  // Get order by tracking number
  const getOrderByTrackingNumber = (trackingNumber) => {
    return orders.value.find(order => order.trackingNumber === trackingNumber)
  }

  // Update order status
  const updateOrderStatus = (orderId, status) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.status = status
      order.updatedAt = new Date().toISOString()
      saveOrders()
    }
  }

  // Cancel order
  const cancelOrder = (orderId) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order && (order.status === 'pending' || order.status === 'processing' || order.status === 'shipped')) {
      order.status = 'cancelled'
      order.updatedAt = new Date().toISOString()
      saveOrders()
      return true
    }
    return false
  }

  // Get active orders (pending, processing, shipped)
  const getActiveOrders = () => {
    return orders.value.filter(o => o.status === 'pending' || o.status === 'processing' || o.status === 'shipped')
  }

  // Get delivered orders
  const getDeliveredOrders = () => {
    return orders.value.filter(o => o.status === 'delivered')
  }

  // Get orders count
  const ordersCount = computed(() => {
    return orders.value.length
  })

  // Get pending orders count
  const pendingOrdersCount = computed(() => {
    return orders.value.filter(o => o.status === 'pending' || o.status === 'processing').length
  })

  return {
    orders,
    createOrder,
    getAllOrders,
    getOrderById,
    getOrderByTrackingNumber,
    updateOrderStatus,
    cancelOrder,
    getActiveOrders,
    getDeliveredOrders,
    ordersCount,
    pendingOrdersCount
  }
}

