interface DeveloperProfileProps {
  name: string
  role: string
}

const DeveloperProfile = ({ name, role }: DeveloperProfileProps) => {
  return (
    <div className="flex flex-col items-center">
      <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-gray-300 rounded-full mb-3 sm:mb-4" />
      <h3 className="font-bold text-base sm:text-lg md:text-xl text-center px-2">{name}</h3>
      <p className="text-gray-400 text-sm sm:text-base text-center px-2">{role}</p>
    </div>
  )
}

export const Developers = () => {
  return (
    <section className="bg-gray-700 py-12 sm:py-16 md:py-20 text-white">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 px-4">
          Meet the Developers
        </h2>
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 justify-center max-w-6xl mx-auto">
          <DeveloperProfile name="Rose Andrea Kisol" role="Lead Engineer" />
          <DeveloperProfile name="Josh Eugenio" role="Lead Engineer" />
          <DeveloperProfile name="Cheyene Uy" role="Lead Engineer" />
          <DeveloperProfile name="Veejay Viovicente" role="Lead Engineer" />
          <DeveloperProfile name="Neil Sandrey Gomez" role="Lead Engineer" />
        </div>
      </div>
    </section>
  )
}