const Foother = () => {
  return (
    <footer className="mt-10 bg-black text-white">
      <div className="mx-auto flex max-w-[1170px] flex-col items-center justify-between gap-3 px-5 py-6 sm:flex-row">
        <a href="/" className="text-xl font-bold">Exclusive</a>
        <p className="text-sm text-white/60">
          © {new Date().getFullYear()} Exclusive. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Foother