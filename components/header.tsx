'use client'

import { getCurrentUserAction, logoutAction } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/useCartStore'
import { LogOut, ShoppingCart } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export function Header() {
  const [userName, setUserName] = useState('')
  const { getCartCount } = useCartStore()
  const cartCount = getCartCount()
  const router = useRouter()

  useEffect(() => {
    const loadUser = async () => {
      const user = await getCurrentUserAction()
      if (user) {
        setUserName(user.name)
      }
    }
    loadUser()
  }, [])

  const handleLogout = async () => {
    await logoutAction()
    router.push('/auth')
    router.refresh()
  }

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Loja Online</h1>
          <p className="text-sm text-muted-foreground">Olá, {userName}</p>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => router.push('/carrinho')}
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                {cartCount}
              </span>
            )}
          </Button>

          <Button variant="ghost" onClick={handleLogout}>
            <LogOut className="h-5 w-5 mr-2" />
            Sair
          </Button>
        </div>
      </div>
    </header>
  )
}
