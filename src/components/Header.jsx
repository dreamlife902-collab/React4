const Header = () => {
  return (
    <header className="w-full border-b border-black/20">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-[140px] max-w-[1170px] items-end justify-between gap-8 px-5 pb-4 max-md:min-h-0 max-md:flex-wrap max-md:items-center max-md:gap-y-5 max-md:py-5"
      >
        <a href="/" className="shrink-0 text-2xl font-bold leading-none text-black">
          Exclusive
        </a>

        <ul className="flex items-center gap-12 text-base text-black max-md:order-3 max-md:w-full max-md:justify-center max-sm:gap-6">
          <li>
            <a href="/" className="transition-colors hover:text-black/60">Home</a>
          </li>
          <li>
            <a href="#contact" className="transition-colors hover:text-black/60">Contact</a>
          </li>
          <li>
            <a href="#about" className="transition-colors hover:text-black/60">About</a>
          </li>
          <li>
            <a href="#signup" className="transition-colors hover:text-black/60">Sign Up</a>
          </li>
        </ul>

        <input
          type="text"
          aria-label="Search products"
          placeholder="What are you looking for?"
        />
      </nav>
    </header>
  )
}

export default Header