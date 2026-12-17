import AboutCard from "../components/AboutCard";
import abouts from "../data/about";

function About() {
  return (
   <div className="bg-mauve-300 p-8">
  <h2 className=" bg-mauve-300 text-3xl font-bold mb-6">About Me</h2>
  <div className="grid grid-cols-3 gap-6 flex flex-col items-center justify-center min-h-screen">
  {abouts.map(about => (
    <AboutCard
      key={about.title}
      title={about.title}
      description={about.description}
      image={about.image}
    />
  ))}
  </div>
 </div>


  )
}

export default About


/* <div className="grid grid-cols-3 gap-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold">Hobbies</h3>
      <p className="text-gray-600 mt-2">Placeholder text.</p>
    </div>
    <div className="bg-white rounded-lg shadow p-6">...</div>
    <div className="bg-white rounded-lg shadow p-6">...</div>
  </div> */