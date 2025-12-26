import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import ShopPage from '../pages/ShopPage.vue'
import ServicesPage from '../pages/AboutmePage.vue'
import ContactPage from '../pages/ContactPage.vue'
import ProductDetailPage from '../pages/ProductDetailPage.vue'
import LoginPage from '../pages/LoginPage.vue'
import RegisterPage from '../pages/RegisterPage.vue'
import OrderPage from '../pages/OrderPage.vue'
import OrderHistoryPage from '../pages/OrderHistoryPage.vue'
import TrackingPage from '../pages/TrackingPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomePage
    },
    {
      path: '/shop',
      name: 'Shop',
      component: ShopPage
    },
    {
      path: '/product/:id',
      name: 'ProductDetail',
      component: ProductDetailPage
    },
    {
      path: '/services',
      name: 'Services',
      component: ServicesPage
    },
    {
      path: '/contact',
      name: 'Contact',
      component: ContactPage
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginPage
    },
    {
      path: '/register',
      name: 'Register',
      component: RegisterPage
    },
    {
      path: '/order',
      name: 'Order',
      component: OrderPage
    },
    {
      path: '/order-history',
      name: 'OrderHistory',
      component: OrderHistoryPage
    },
    {
      path: '/tracking',
      name: 'Tracking',
      component: TrackingPage
    }
  ]
})

export default router
