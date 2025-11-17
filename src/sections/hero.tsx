export const Hero = () => {
  return (
    <main className="pt-20 pb-12 md:pt-32 md:pb-16 text-center">
      <div className="container mx-auto px-4 sm:px-6 gap-y-4 flex flex-col items-center">
        <img 
          src='/logo512.png' 
          alt='Noctua AI Logo' 
          className='w-1/2 sm:w-2/5 md:w-1/4 mx-auto max-w-[200px]' 
        />
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-secondary mb-4 px-4">
          Welcome to Noctua AI
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-6 md:mb-8 px-4 sm:px-6">
          Empowering the future with intelligent solutions. Discover how our
          advanced AI technology transforms the way you work, think, and innovate.
        </p>
        <button className="bg-primary text-white font-semibold py-3 px-6 sm:px-8 rounded-lg shadow-md hover:bg-primary/80 cursor-pointer transition duration-300 text-sm sm:text-base">
          Get Started
        </button>
      </div>
    </main>
  )
}