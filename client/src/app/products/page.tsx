export default function ProductsPage() {
  return (
    <main className="min-h-screen text-text pt-28 px-6">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-accent">
          Nos Produits
        </h1>
        <p className="text-muted mt-3">
          Découvrez notre sélection de vêtements premium
        </p>
      </section>

      {/* Grid produits */}
      <section className="mt-12 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-surface border border-border rounded-2xl p-6 hover:scale-105 transition">
          <h3 className="text-accent font-semibold">T-shirt Premium</h3>
          <p className="text-muted mt-2">Qualité supérieure, confort maximal</p>
          <p className="mt-4 font-bold">25 000 Ar</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 hover:scale-105 transition">
          <h3 className="text-accent font-semibold">Hoodie Street</h3>
          <p className="text-muted mt-2">Style urbain moderne</p>
          <p className="mt-4 font-bold">60 000 Ar</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 hover:scale-105 transition">
          <h3 className="text-accent font-semibold">Cargo Pants</h3>
          <p className="text-muted mt-2">Confort + style premium</p>
          <p className="mt-4 font-bold">55 000 Ar</p>
        </div>

      </section>

    </main>
  )
}