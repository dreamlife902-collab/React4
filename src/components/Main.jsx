const ProductCard = ({ product }) => {
  const oldPrice = product.aksiya
    ? Math.round((product.price / (1 - Number.parseFloat(product.aksiya) / 100)) / 10) * 10
    : null

  return (
    <article>
      <div className="flex aspect-[1.08] flex-col overflow-hidden rounded bg-[#f5f5f5]">
        <div className="flex min-h-0 flex-1 items-center justify-center p-5">
          <img
            src={product.img}
            alt={product.name}
            className="h-1/2 w-1/2 object-contain"
          />
        </div>
        <button
          type="button"
          className="flex h-8 shrink-0 items-center justify-center bg-black text-xs text-white"
        >
          Add To Cart
        </button>
      </div>

      <h2 className="mt-3 text-sm font-medium text-black">{product.name}</h2>
      <div className="mt-2 flex items-center gap-3 text-sm">
        <span className="text-[#db4444]">${product.price}</span>
        {oldPrice && (
          <span className="text-black/50 line-through">${oldPrice}</span>
        )}
      </div>
    </article>
  )
}

const Main = ({ products }) => {
  return (
    <main className="mx-auto max-w-[1170px] px-5 py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-base font-medium text-black">Products</h1>
        <button
          type="button"
          className="rounded border border-black/30 px-8 py-3 text-sm font-medium text-black"
        >
          Move All To Bag
        </button>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}

export default Main
