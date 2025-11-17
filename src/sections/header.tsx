import { useState } from 'react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-100 bg-opacity-80 backdrop-blur-sm z-10 shadow-md">
      <nav className="container mx-auto px-4 sm:px-6 py-3 md:py-4 flex justify-between items-center">
        {/* Logo and brand */}
        <div className="flex flex-row items-center justify-center space-x-2">
          <img src='/logo512.png' alt='Noctua AI Logo' className='w-8 h-8 md:w-10 md:h-10' />
          <p className="text-xl md:text-2xl font-bold text-primary">Noctua AI</p>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out">Resources</a>
          <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out">Pricing</a>
          <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out">Contact</a>
          <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out">About</a>
          <a href="#" className="bg-primary/80 rounded-md px-4 py-2 text-white hover:bg-primary transition-colors duration-300 ease-in-out">Sign in</a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <a href="#" className="bg-primary/80 rounded-md px-3 py-1.5 text-white hover:bg-primary transition-colors duration-300 ease-in-out text-sm">Sign in</a>
          <button 
            className="text-secondary p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-2 flex flex-col space-y-3">
            <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out py-2">Resources</a>
            <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out py-2">Pricing</a>
            <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out py-2">Contact</a>
            <a href="#" className="text-secondary/55 hover:text-secondary transition-colors duration-300 ease-in-out py-2">About</a>
          </div>
        </div>
      )}
    </header>
  )
}