"use client"

import { useState } from "react"
import { CartProvider } from "@/lib/cart-context"
import { Header } from "@/components/store/header"
import { Hero } from "@/components/store/hero"
import { ProductGrid } from "@/components/store/product-grid"
import { CartSidebar } from "@/components/store/cart-sidebar"
import { CheckoutForm } from "@/components/store/checkout-form"
import { Footer } from "@/components/store/footer"

function StoreContent() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const handleCheckout = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header onCartClick={() => setIsCartOpen(true)} />
      
      <main className="flex-1">
        <Hero />
        <ProductGrid />
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />

      <CheckoutForm
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  )
}

export default function Home() {
  return (
    <CartProvider>
      <StoreContent />
    </CartProvider>
  )
}
