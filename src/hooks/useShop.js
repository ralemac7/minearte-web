// Sesión y carrito, adaptado de stores/auth.ts y stores/basket.ts del template de Tebex.
// En tiendas de Minecraft el "login" es crear el basket con el nombre de usuario.
import { useCallback, useEffect, useState } from 'react'
import * as tebex from '../lib/tebex'

const USER_KEY = 'minearte/tienda/usuario'
const BASKET_KEY = 'minearte/tienda/basket'

const read = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const store = (key, value) => {
  try {
    if (value) localStorage.setItem(key, value)
    else localStorage.removeItem(key)
  } catch {
    /* sin almacenamiento: la sesión dura lo que la pestaña */
  }
}

const returnUrl = (estado) => `${window.location.origin}/tienda/?pago=${estado}`

const newBasket = (username) =>
  tebex.createBasket({ username, completeUrl: returnUrl('completado'), cancelUrl: returnUrl('cancelado') })

export function useShop() {
  const [username, setUsername] = useState(() => read(USER_KEY))
  const [basket, setBasket] = useState(null)
  const [busy, setBusy] = useState(null) // id del package en curso, o 'login'
  const [error, setError] = useState('')

  const save = useCallback((next) => {
    setBasket(next)
    store(BASKET_KEY, next?.ident)
  }, [])

  // Recupera el carrito guardado. Tebex borra los baskets abandonados.
  const refresh = useCallback(async () => {
    const ident = read(BASKET_KEY)
    if (!ident) return null
    try {
      const current = await tebex.getBasket(ident)
      save(current.complete ? null : current)
      return current
    } catch (err) {
      if (err.status === 404 || err.message === 'Basket not found') save(null)
      else setError(err.message)
      return null
    }
  }, [save])

  useEffect(() => {
    if (tebex.TEBEX_TOKEN) refresh()
  }, [refresh])

  const run = async (key, action) => {
    setBusy(key)
    setError('')
    try {
      await action()
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setBusy(null)
    }
  }

  const login = (name) =>
    run('login', async () => {
      save(await newBasket(name))
      setUsername(name)
      store(USER_KEY, name)
    })

  const logout = () => {
    save(null)
    setUsername(null)
    store(USER_KEY, null)
    setError('')
  }

  const add = (pkg, variables) =>
    run(pkg.id, async () => {
      const current = basket && !basket.complete ? basket : await newBasket(username)
      save(current)
      save(await tebex.addPackage(current.ident, pkg.id, variables))
    })

  const remove = (packageId) =>
    run(packageId, async () => {
      save(await tebex.removePackage(basket.ident, packageId))
    })

  return { username, basket, busy, error, login, logout, add, remove, refresh, clearBasket: () => save(null) }
}
