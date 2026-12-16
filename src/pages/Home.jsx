import {useState} from 'react'

function Home() {
  // const[clicks, setClicks] = useState(0)
  return (
    
    <div className="p-8 bg-mauve-300 align-items-center text-center flex flex-col items-center justify-center min-h-screen">
      <div className ="bg-gradient-to-t from-mauve-300 to-mauve-600 p-3 rounded-lg shadow-lg">
        <img src="images/orsonHairDown.png" className= "w-60 bg-mauve-600 rounded-full p-3 m-6"/>
     
      <h1 className="text-5xl  font-bold">Orson Kao</h1>
     
      <p className="text-xl">This is my portfolio, <br></br> all of my work is here.<br></br> 
        Check me out! Thanks!

</p>
    </div>
</div>

  )
}

export default Home
