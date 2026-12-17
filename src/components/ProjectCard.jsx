import projects from '../data/project'

function ProjectCard(props) {
  return (
    <div className="bg-slate-500 p-3 rounded-lg shadow-lg">
      <img src={props.image} className="rounded w-full border-4 border-mauve-900 size-125" />
      <h3 className="text-xl font-bold mt-3">{props.title}</h3>
      <p className="text-sm text-rose-800">{props.date}</p>
      <p className="text-rose-800">{props.description}</p>
      <div className="flex gap-4 mt-2">
        <a href={props.link} className="text-blue-600 font-semibold">View project</a>
        <a href={props.repo} className="text-white font-semibold">Source code</a>
      </div>
    </div>
  )
}

export default ProjectCard
