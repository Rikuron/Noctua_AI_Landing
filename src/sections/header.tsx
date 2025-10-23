export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-100 bg-opacity-80 backdrop-blur-sm z-10 shadow-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex flex-row items-center justify-center space-x-2">
          <img src='/logo512.png' alt='Noctua AI Logo' className='w-10 h-10' />
          <p className="text-2xl font-bold text-primary">Noctua AI</p>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out ">
            Resources
          </a>
          <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out ">
            Pricing
          </a>
          <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out ">
            Contact
          </a>
          <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out ">
            About
          </a>
          <a
            href="#"
            className="bg-primary/80 rounded-md px-4 py-2 text-white hover:bg-primary transition-colors duration-300 ease-in-out"
          >
            Sign in
          </a>
        </div>
      </nav>
    </header>
  )
}