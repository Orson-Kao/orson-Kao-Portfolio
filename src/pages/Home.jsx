import {useState} from 'react'

function Home() {
  const[clicks, setClicks] = useState(0)
  return (
    <div className="p-8 bg-mauve-300 align-items-center text-center flex flex-col items-center justify-center min-h-screen">
      
        <img src="images/orson.jpg" className= "w-60 rounded-full "/>
     
      <h1 className="text-5xl font-bold">Orson Kao</h1>
     
      <p className="text-xl">One sentence about you.</p>
    </div>


  )
}

export default Home
