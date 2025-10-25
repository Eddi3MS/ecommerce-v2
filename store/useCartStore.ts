import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Product } from '@/lib/products'

export interface CartItem extends Product {
  quantity: number
}

interface CartState {
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],

      addToCart: (product) => {
        const cart = [...get().cart]
        const existingItem = cart.find((item) => item.id === product.id)

        if (existingItem) {
          existingItem.quantity += 1
        } else {
          cart.push({ ...product, quantity: 1 })
        }

        set({ cart })
      },

      removeFromCart: (productId) => {
        const updatedCart = get().cart.filter((item) => item.id !== productId)
        set({ cart: updatedCart })
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId)
          return
        }

        const updatedCart = get().cart.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        )

        set({ cart: updatedCart })
      },

      clearCart: () => {
        set({ cart: [] })
      },

      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        )
      },

      getCartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0)
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
