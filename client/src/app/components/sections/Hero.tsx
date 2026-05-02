export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden"
    >
      {/* Background glow subtil */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-gray-900" />

      {/* Glow orange décoratif */}
      <div className="absolute w-[500px] h-[500px] bg-accent/20 blur-[120px] rounded-full top-20 left-1/2 -translate-x-1/2" />

      <div className="relative max-w-3xl px-6 animate-fadeIn">

        {/* Titre */}
        <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">
          Des vêtements de qualité  
          <span className="text-accent"> pour votre style quotidien</span>
        </h1>

        {/* Sous titre */}
        <p className="mt-6 text-muted text-lg leading-relaxed font-semibold">
          Découvrez une sélection de produits soigneusement choisis avec un
          système de commande simple et paiement via Mobile Money.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">

          {/* Primary CTA */}
          <a
            href="#products"
            className="bg-accent hover:bg-accentHover text-white px-8 py-3 rounded-full font-medium shadow-glow transition"
          >
            Découvrir les produits
          </a>

          {/* Secondary CTA */}
          <a
            href="#contact"
            className="border border-border text-text px-8 py-3 rounded-full hover:bg-surface transition"
          >
            Nous contacter
          </a>

        </div>
      </div>
    </section>
  )
}