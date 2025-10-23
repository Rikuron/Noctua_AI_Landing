export const History = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 flex items-center justify-center">
            <img src='/lav_logo.jpg' alt='Lav Logo' className="w-80 h-80 rounded-lg shadow-md" />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold mb-4">History of NOCTUA AI</h2>
            <p className="text-gray-600 mb-4">
              Founded in 2020, NOCTUA AI emerged from a vision to make artificial
              intelligence accessible, ethical, and transformative for
              businesses worldwide.
            </p>
            <p className="text-gray-600 mb-4">
              Our journey began with a small team of passionate researchers who
              believed that AI could be a force for good. Today, we're proud
              to serve thousands of clients across multiple industries.
            </p>
            <p className="text-gray-600">
              Named after the owl genus symbolizing wisdom and insight, NOCTUA
              AI continues to push the boundaries of what's possible in machine
              learning, natural language processing, and intelligent
              automation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}