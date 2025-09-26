import { useEffect, useState } from 'react'



const Pokemon = () => {

    const [pokemonsData , setPokemonsData] = useState(null)
    const [loading , setLoading] = useState(false);
    const [error, setError] = useState(null);

    const DataUrl = "https://pokeapi.co/api/v2/pokemon/pikachu";

    
    async function fetchUrl(getUrl){

       setLoading(true)
      try{
      const response = await fetch(getUrl);
      const data = await response.json();
      console.log(data);
      if(data){
      setPokemonsData(data);
      setLoading(false)
      }
      
    }
    catch(e){
      console.log(e);
      setError(e.message);
      setLoading(false);
    }
  }

    useEffect(() =>{
        fetchUrl(DataUrl)
    },[])

    if(loading){
     return <div>Loading...</div>  
    }
    console.log(pokemonsData)
  return (
     <section>
      <header>
        <h1> Lets Catch Pokemon</h1>
      </header>
      <ul className='card-demo'> 
        { pokemonsData &&<li className='pokemon-card'>
          <figure>
            <img
              src={pokemonsData.sprites.other.dream_world.front_default}
              alt={pokemonsData.name}
            />
          </figure> 
            <h1>{pokemonsData.name.charAt(0).toUpperCase()+pokemonsData.name.slice(1)}</h1>
            <div className='grid-three-cols'>
              <p className='pokemon-info'>
                Height: <span> {pokemonsData.height}</span>
              </p>
              <p className='pokemon-info'>
                Weight: <span> {pokemonsData.weight}</span>
              </p>
              <p className='pokemon-info'>
                Speed: <span> {pokemonsData.stats[5].base_stat}</span>
              </p>
            </div>
          </li>}
      </ul>
    </section>
  )
}

export default Pokemon