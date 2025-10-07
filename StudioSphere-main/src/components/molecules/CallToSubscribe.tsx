export default function CallToSubscribe({ forBlog = false }: any) {
  return (
    <>
      {!forBlog ? (
        <div className="grid place-items-center gap-6 md:flex md:items-center md:justify-between rounded-xl bg-gradient-to-l from-primary1 to-primary2 w-full lg:w-[calc(100vw-16em)] md:h-40 mx-auto px-6 py-6 md:px-10 lg:px-20 shadow-lg">
          <div className="grid text-neutral2">
            <h1 className="text-lg md:text-3xl font-bold md:font-semibold font-roboto">
              Subscribe to our newsletter
            </h1>
            <span className="flex items-center text-sm font-semibold font-roboto">
              To get 10% discount on all products
              <span className="hidden md:flex ml-1.5"> & services</span>.
            </span>
          </div>
          <div className="flex items-center shadow-lg">
            <input
              type="text"
              name="email"
              placeholder="name@example.com"
              className="px-3 py-2 rounded-l-lg w-full md:w-60"
            />
            <button className="px-3 py-2 rounded-r-lg bg-neutral text-neutral2 font-semibold hover:bg-neutral-600 duration-75">
              <span className="hidden lg:block">Subscribe</span>
              <i className="fa fa-paper-plane block lg:hidden"></i>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 rounded-xl bg-gradient-to-l from-primary1 to-primary2 w-full px-6 py-6 shadow-lg">
          <div className="grid gap-1 text-neutral2">
            <span className="flex items-center text-sm font-semibold font-roboto">
              NEWSLETTER
            </span>
            <h1 className="text-lg md:text-3xl font-bold md:font-semibold font-roboto">
              Get all the latest posts delivered straight to your inbox.
            </h1>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              name="email"
              placeholder="name@example.com"
              className="px-3 py-2 rounded-lg w-full"
            />
            <button className="px-4 py-2 rounded-lg bg-neutral text-neutral2 font-semibold hover:bg-neutral-600 duration-75">
              <i className="fa fa-paper-plane block"></i>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
