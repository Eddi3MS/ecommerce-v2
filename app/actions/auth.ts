'use server'

import { setCookie, getCookie, deleteCookie } from '@/lib/cookies'

export interface User {
  id: string
  name: string
  email: string
}

// Banco de dados simulado em memória
const usersDb: Array<{
  id: string
  name: string
  email: string
  password: string
}> = []

export async function registerAction(
  name: string,
  email: string,
  password: string
): Promise<{ success: boolean; error?: string }> {
  if (usersDb.find((u) => u.email === email)) {
    return { success: false, error: 'Email já cadastrado' }
  }

  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
  }

  usersDb.push(newUser)

  return { success: true }
}

export async function loginAction(
  email: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  const user = usersDb.find((u) => u.email === email && u.password === password)

  if (!user) {
    return { success: false, error: 'Email ou senha incorretos' }
  }

  const userData: User = {
    id: user.id,
    name: user.name,
    email: user.email,
  }

  await setCookie('currentUser', JSON.stringify(userData))

  return { success: true, user: userData }
}

export async function logoutAction() {
  await deleteCookie('currentUser')
}

export async function getCurrentUserAction(): Promise<User | null> {
  const userCookie = await getCookie('currentUser')
  return userCookie ? JSON.parse(userCookie) : null
}
