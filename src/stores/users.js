import { defineStore } from 'pinia'
import { Notify } from 'quasar'
import { ref, computed } from 'vue'
import { api, apiAuth } from '../boot/axios.js'
import { getAvatarUrl, AVATAR_PALETTES } from '@/utils/avatar.js'

export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const name = ref('')
  const account = ref('')
  const email = ref('')
  const phone = ref('')
  const cart = ref(0)
  const role = ref(0)
  const favorites = ref(0)

  const isLogin = computed(() => {
    return token.value.length > 0
  })

  const isAdmin = computed(() => {
    return role.value === 1
  })

  const avatar = computed(() => {
    return getAvatarUrl(account.value)
  })

  async function login (form) {
    try {
      const { data } = await api.post('/users/login', form)
      token.value = data.result.token
      name.value = data.result.name
      account.value = data.result.account
      email.value = data.result.email
      phone.value = data.result.phone
      cart.value = data.result.cart
      role.value = data.result.role
      favorites.value = data.result.favorites
    } catch (error) {
      console.log(error)
      Notify.create({
        position: 'top',
        message: error?.response?.data?.message || '發生錯誤',
        color: 'negative'
      })
    }
  }

  async function logout () {
    try {
      await apiAuth.delete('/users/logout')
      token.value = ''
      account.value = ''
      role.value = 0
      cart.value = 0
      Notify.create({
        position: 'top',
        message: '登出成功',
        color: 'secondary',
        avatar: getAvatarUrl(account.value, AVATAR_PALETTES.notify)

      })
      this.router.push('/')
    } catch (error) {
      console.log(error)
      Notify.create({
        position: 'top',
        message: error?.response?.data?.message || '發生錯誤',
        color: 'secondary'
      })
    }
  }

  const getUser = async () => {
    if (token.value.length === 0) return
    try {
      const { data } = await apiAuth.get('/users/me')
      name.value = data.result.name
      account.value = data.result.account
      email.value = data.result.email
      phone.value = data.result.phone
      cart.value = data.result.cart
      role.value = data.result.role
      favorites.value = data.result.favorites
    } catch (error) {
      logout()
    }
  }

  const editCart = async ({ _id, quantity, price, message }) => {
    if (token.value.length === 0) {
      Notify.create({
        position: 'top',
        message: '請先登入',
        color: 'negative',
        avatar: getAvatarUrl(account.value, AVATAR_PALETTES.notify)

      })
      this.router.push('/login')
      return
    }
    try {
      const { data } = await apiAuth.post('/users/cart', { p_id: _id, quantity: parseInt(quantity), price: parseInt(price) })
      cart.value = data.result
      Notify.create({
        position: 'top',
        message,
        color: 'secondary',
        avatar: getAvatarUrl(account.value, AVATAR_PALETTES.notify)
      })
    } catch (error) {
      console.log(error)
      Notify.create({
        position: 'top',
        message: error?.response?.data?.message || '發生錯誤',
        color: 'negative',
        avatar: getAvatarUrl(account.value, AVATAR_PALETTES.notify)
      })
    }
  }

  const checkout = async () => {
    try {
      await apiAuth.post('/shoppings')
      cart.value = 0
      Notify.create({
        position: 'top',
        message: '結帳成功',
        color: 'secondary',
        avatar: getAvatarUrl(account.value, AVATAR_PALETTES.notify)
      })
    } catch (error) {
      Notify.create({
        position: 'top',
        message: error?.response?.data?.message || '發生錯誤',
        color: 'negative',
        avatar: getAvatarUrl(account.value, AVATAR_PALETTES.notify)
      })
    }
  }

  return {
    token,
    name,
    account,
    email,
    phone,
    cart,
    role,
    favorites,
    isLogin,
    isAdmin,
    avatar,
    login,
    logout,
    getUser,
    editCart,
    checkout
  }
}, {
  persist: {
    key: 'user',
    paths: ['token']
  }
})
