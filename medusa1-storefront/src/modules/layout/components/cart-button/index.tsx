"use client"

import { useState, useEffect } from "react"
import CartDropdown from "../cart-dropdown"
import { retrieveCart } from "@lib/data/cart"

export default function CartButton() {
  const [cart, setCart] = useState(null)

  useEffect(() => {
    retrieveCart()
      .then(setCart)
      .catch(() => null)
  }, [])

  return <CartDropdown cart={cart} />
}
