"use client"

import { ShoppingCart, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart, type Product } from "@/lib/cart-context"
import { useState } from "react"
import Image from "next/image"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1500)
  }

  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
      <CardHeader className="relative p-0">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <Badge className="absolute left-3 top-3 bg-primary/90 text-primary-foreground">
          {product.category}
        </Badge>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-lg font-semibold text-card-foreground">
          {product.name}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-muted-foreground">
          {product.description}
        </p>
        <p className="text-2xl font-bold text-primary">
          ${product.price.toFixed(2)}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleAddToCart}
          className={`w-full gap-2 transition-all duration-300 ${
            isAdded
              ? "bg-[oklch(0.7_0.2_150)] hover:bg-[oklch(0.65_0.2_150)] text-white"
              : ""
          }`}
          disabled={isAdded}
        >
          {isAdded ? (
            <>
              <Check className="h-4 w-4 animate-in zoom-in duration-200" />
              <span className="animate-in fade-in duration-200">¡Agregado!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" />
              Agregar al carrito
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
