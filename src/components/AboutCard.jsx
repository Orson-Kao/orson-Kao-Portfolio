import abouts from "../data/about";

function AboutCard(props){
return(
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold">{props.title}</h3>
      <p className="text-gray-600 mt-2">{props.description}</p>
      <img src = {props.image} className ="bg-mauve-600 rounded-full p-3 m-6 w-60"/> 
    </div>
   
 


)

}

export default AboutCard