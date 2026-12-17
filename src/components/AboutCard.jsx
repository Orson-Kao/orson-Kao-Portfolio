import abouts from "../data/about";

function AboutCard(props){
return(
    <div className="bg-mist-700 rounded-lg shadow p-6">
      <h3 className="text-xl font-bold">{props.title}</h3>
      <p className="text-white mt-2">{props.description}</p>
      <img src = {props.image} className ="bg-mauve-600 rounded-full p-3 m-6 size-100"/> 
    </div>
   
 


)

}

export default AboutCard