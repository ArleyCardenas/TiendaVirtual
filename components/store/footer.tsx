"use client"

import { Gamepad2, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Gamepad2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-card-foreground">
                PixelVault
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Tu tienda de confianza para productos digitales premium. Juegos,
              software y licencias al mejor precio.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-card-foreground">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2 text-sm">
              {["Inicio", "Productos", "Ofertas", "Blog", "FAQ"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 font-semibold text-card-foreground">
              Categorías
            </h3>
            <ul className="space-y-2 text-sm">
              {["Juegos", "Software", "Licencias", "Suscripciones", "Gift Cards"].map(
                (category) => (
                  <li key={category}>
                    <a
                      href="#"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {category}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold text-card-foreground">
              Contacto
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>soporte@pixelvault.com</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>123 Digital Avenue, Tech City, TC 12345</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} PixelVault. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
