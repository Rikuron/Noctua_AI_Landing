export const Hero = () => {
  return (
    <main className="pt-32 pb-16 text-center">
      <div className="container mx-auto px-6 gap-y-4 flex flex-col items-center">
        <img src='/logo512.png' alt='Noctua AI Logo' className='w-1/4 h-1/4 mx-auto' />
        <h1 className="text-5xl md:text-6xl font-bold text-secondary mb-4">
          Welcome to Noctua AI
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
          Empowering the future with intelligent solutions. Discover how our
          advanced AI technology transforms the way you work, think, and innovate.
        </p>
        <button className="bg-primary text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-primary/80 cursor-pointer transition duration-300">
          Get Started
        </button>
      </div>
    </main>
  )
}