export default function AboutPage() {
  return (
    <main className="bg-primary min-h-screen text-text pt-28 px-6">

      {/* Title */}
      <section className="text-center">
        <h1 className="text-4xl font-bold">
          À propos de nous
        </h1>

        <p className="text-muted mt-4 max-w-2xl mx-auto">
          Nous sommes une boutique moderne spécialisée dans la vente de vêtements
          de qualité. Notre objectif est de proposer des produits stylés, accessibles
          et adaptés à tous les goûts.
        </p>
      </section>

      {/* Values */}
      <section className="mt-16 max-w-5xl mx-auto grid md:grid-cols-3 gap-6 text-center">

        <div className="p-6 bg-surface border border-border rounded-2xl">
          <h3 className="text-accent font-semibold">Qualité</h3>
          <p className="text-muted mt-2">Produits sélectionnés avec soin</p>
        </div>

        <div className="p-6 bg-surface border border-border rounded-2xl">
          <h3 className="text-accent font-semibold">Style</h3>
          <p className="text-muted mt-2">Design moderne et tendance</p>
        </div>

        <div className="p-6 bg-surface border border-border rounded-2xl">
          <h3 className="text-accent font-semibold">Service</h3>
          <p className="text-muted mt-2">Support client rapide et efficace</p>
        </div>

      </section>

    </main>
  )
}