"use client"

import { useState } from "react"
import { X, CreditCard, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "@/lib/cart-context"

interface CheckoutFormProps {
  isOpen: boolean
  onClose: () => void
}

interface FormData {
  name: string
  email: string
  address: string
  paymentMethod: string
}

interface FormErrors {
  name?: string
  email?: string
  address?: string
  paymentMethod?: string
}

const paymentMethods = [
  { id: "credit", label: "Tarjeta de Crédito" },
  { id: "debit", label: "Tarjeta de Débito" },
  { id: "paypal", label: "PayPal" },
  { id: "crypto", label: "Criptomonedas" },
]

export function CheckoutForm({ isOpen, onClose }: CheckoutFormProps) {
  const { total, items, clearCart } = useCart()
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    address: "",
    paymentMethod: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido"
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "El nombre debe tener al menos 3 caracteres"
    }

    if (!formData.email.trim()) {
      newErrors.email = "El correo electrónico es requerido"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Ingresa un correo electrónico válido"
    }

    if (!formData.address.trim()) {
      newErrors.address = "La dirección de envío es requerida"
    } else if (formData.address.trim().length < 10) {
      newErrors.address = "Ingresa una dirección completa"
    }

    if (!formData.paymentMethod) {
      newErrors.paymentMethod = "Selecciona un método de pago"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSuccess(true)

    // Clear cart after successful purchase
    setTimeout(() => {
      clearCart()
      setIsSuccess(false)
      setFormData({ name: "", email: "", address: "", paymentMethod: "" })
      onClose()
    }, 3000)
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg rounded-xl bg-card p-6 shadow-2xl">
        {isSuccess ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[oklch(0.7_0.2_150)]/10">
              <CheckCircle className="h-10 w-10 text-[oklch(0.7_0.2_150)]" />
            </div>
            <h2 className="text-2xl font-bold text-card-foreground">
              ¡Compra Exitosa!
            </h2>
            <p className="text-muted-foreground">
              Tu pedido ha sido procesado correctamente. Recibirás un correo con
              los detalles de tu compra.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold text-card-foreground">
                  Finalizar Compra
                </h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Cerrar formulario"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Order Summary */}
            <div className="mb-6 rounded-lg bg-muted p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {items.length} producto(s)
                </span>
                <span className="font-semibold text-card-foreground">
                  Total: ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-card-foreground">
                  Nombre completo <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Juan Pérez"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && (
                  <p className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-3 w-3" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-card-foreground">
                  Correo electrónico <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="juan@ejemplo.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && (
                  <p className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-3 w-3" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Address Field */}
              <div className="space-y-2">
                <Label htmlFor="address" className="text-card-foreground">
                  Dirección de envío <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="address"
                  type="text"
                  placeholder="Calle Principal 123, Ciudad, País"
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className={errors.address ? "border-destructive" : ""}
                />
                {errors.address && (
                  <p className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-3 w-3" />
                    {errors.address}
                  </p>
                )}
              </div>

              {/* Payment Method */}
              <div className="space-y-2">
                <Label className="text-card-foreground">
                  Método de pago <span className="text-destructive">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => handleChange("paymentMethod", method.id)}
                      className={`rounded-lg border p-3 text-left text-sm transition-all ${
                        formData.paymentMethod === method.id
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-card-foreground hover:border-primary/50"
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
                {errors.paymentMethod && (
                  <p className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-3 w-3" />
                    {errors.paymentMethod}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Procesando...
                  </span>
                ) : (
                  `Pagar $${total.toFixed(2)}`
                )}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
