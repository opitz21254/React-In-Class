import { useState } from "react";
import "./App.css";
import { ReverseText } from "./ReverseText";
import { getPokemon, type PokemonType } from "./pokemonApiService";
import { PokemonDisplay } from "./PokemonDisplay";

export default function App() {
  const [count, setCount] = useState(10);
  const [userInput, setUserInput] = useState("start");
  const [pokemon, setPokemon] = useState<PokemonType | undefined>();
  return (
    <>
    {undefined}
    {
      pokemon && <div>{pokemon.species.name}</div>
    }
      <button className="counter" onClick={() => setCount(15)}>
        Count is {count}
      </button>
      <input value={userInput} onChange={(e) => setUserInput(e.target.value)} />

      <ReverseText theText={userInput}></ReverseText>
      <ReverseText theText={userInput + userInput}></ReverseText>

      <button onClick={async () => {
        const apiPokemon = await getPokemon("pikachu");
        console.log(pokemon);
        setPokemon(apiPokemon)
      }}
      >
        Load a Pokemon
      </button>
      {/* <PokemonDisplay pokemon={pokemon}></PokemonDisplay> */}
      {pokemon && <PokemonDisplay pokemon={pokemon}></PokemonDisplay>}
    </>
  );
}