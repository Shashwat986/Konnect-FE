function App() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f6f2] px-5 py-12 text-[#153d35]">
      <div aria-hidden="true" className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#dfe9df]" />
      <div aria-hidden="true" className="absolute -bottom-40 -right-28 h-96 w-96 rounded-full bg-[#e8eee6]" />

      <section className="relative w-full max-w-xl rounded-3xl border border-[#e4e9e2] bg-white px-7 py-12 text-center shadow-[0_24px_80px_rgba(21,61,53,0.08)] sm:px-14 sm:py-16">
        <p className="mb-9 font-['Krona_One'] text-sm tracking-[0.18em] text-[#153d35]">
          KONNECT
        </p>

        <div aria-hidden="true" className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#edf3eb]">
          <span className="h-3 w-3 rounded-full bg-[#8da96b]" />
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#72877b]">
          Website status
        </p>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Development subscription ended
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#62736a]">
          This website is temporarily unavailable. Please contact your website
          administrator to restore access.
        </p>

        <div className="mx-auto mt-9 h-px w-16 bg-[#d8e2d6]" />
        <p className="mt-6 text-sm text-[#819087]">
          Thank you for your understanding.
        </p>
      </section>
    </main>
  )
}

export default App
