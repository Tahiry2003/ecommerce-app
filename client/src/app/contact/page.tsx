export default function ContactPage() {
  return (
    <main className="bg-primary min-h-screen text-text pt-28 px-6">

      {/* Header */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-accent">
          Contactez-nous
        </h1>
        <p className="text-muted mt-3">
          Nous répondons rapidement à vos messages
        </p>
      </section>

      {/* Form */}
      <section className="mt-12 max-w-md mx-auto bg-surface border border-border p-6 rounded-2xl">

        <input
          className="w-full p-3 mb-4 bg-primary border border-border rounded-lg"
          placeholder="Votre nom"
        />

        <input
          className="w-full p-3 mb-4 bg-primary border border-border rounded-lg"
          placeholder="Votre email"
        />

        <textarea
          className="w-full p-3 mb-4 bg-primary border border-border rounded-lg"
          placeholder="Votre message"
        />

        <button className="w-full bg-accent hover:bg-accentHover text-white py-3 rounded-lg">
          Envoyer
        </button>

      </section>

    </main>
  )
}