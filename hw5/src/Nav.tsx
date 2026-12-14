function Nav() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-6 py-4">
      <h2 className="text-lg font-normal text-gray-900">Company name</h2>

      <div className="flex gap-5 text-sm text-gray-700">
        <a href="#" className="underline hover:text-gray-900">Features</a>
        <a href="#" className="underline hover:text-gray-900">Enterprise</a>
        <a href="#" className="underline hover:text-gray-900">Support</a>
        <a href="#" className="underline hover:text-gray-900">Pricing</a>
      </div>
    </nav>
  )
}

export default Nav
