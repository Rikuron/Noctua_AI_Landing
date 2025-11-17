export const History = () => {
  return (
    <section className="py-12 sm:py-14 md:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-10 lg:gap-12">
          {/* Image Section */}
          <div className="lg:w-1/2 flex items-center justify-center order-2 lg:order-1">
            <img 
              src='/lav_logo.jpg' 
              alt='Lav Logo' 
              className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-lg shadow-md"
            />
          </div>
          
          {/* Text Content Section */}
          <div className="lg:w-1/2 order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-center lg:text-left">
              History of NOCTUA AI
            </h2>
            <div className="space-y-4 text-gray-600 text-left">
              <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                Founded in 2020, NOCTUA AI emerged from a vision to make artificial
                intelligence accessible, ethical, and transformative for
                businesses worldwide.
              </p>
              <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                Our journey began with a small team of passionate researchers who
                believed that AI could be a force for good. Today, we're proud
                to serve thousands of clients across multiple industries.
              </p>
              <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                Named after the owl genus symbolizing wisdom and insight, NOCTUA
                AI continues to push the boundaries of what's possible in machine
                learning, natural language processing, and intelligent
                automation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}