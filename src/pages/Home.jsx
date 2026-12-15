import {useState} from 'react'

function Home() {
  const[clicks, setClicks] = useState(0)
  return (
    <div className="p-8 bg-yellow-100">
        <img src="images/me.jpeg" className= "w-40 rounded-full"/>
      <h1 className="text-5xl font-bold">Your Name</h1>
      <button onCLick = {()=> setClicks(clicks + 1)}>
        Clicked {clicks} times
      </button>
      <p className="text-xl">One sentence about you.</p>
    </div>


  )
}

export default Home
