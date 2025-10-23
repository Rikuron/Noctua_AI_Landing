interface DeveloperProfileProps {
  name: string
  role: string
}

const DeveloperProfile = ({ name, role }: DeveloperProfileProps) => {
  return (
    <div className="flex flex-col items-center">
      <div className="w-32 h-32 bg-gray-300 rounded-full mb-4" />
      <h3 className="font-bold text-lg">{name}</h3>
      <p className="text-gray-400">{role}</p>
    </div>
  )
}

export const Developers = () => {
  return (
    <section className="bg-gray-700 py-20 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">Meet the Developers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 justify-center">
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