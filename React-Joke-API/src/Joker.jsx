import { useState } from 'react'
import { useEffect } from 'react';
import "./Joker.css";

export default function Joker(){
    let [joke, setJoke] = useState({});
    const URL = "https://official-joke-api.appspot.com/random_joke";

    const getNewJoke = async () => {
        let response = await fetch(URL);
        let jsonResponse = await response.json();
        setJoke({setup: jsonResponse.setup , punchline: jsonResponse.punchline});
    };
    useEffect(()=>{ 
        async function getFirstJoke(){
        let response = await fetch(URL);
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        setJoke({setup: jsonResponse.setup , punchline: jsonResponse.punchline});
        }
        getFirstJoke();
    }, []);

    return(
        <div className="joke-container">
            <h3>😂 Joke Generator</h3>
            <div className="joke-card">
                <h2 className="setup">{joke.setup}</h2>
                <h2 className="punchline">{joke.punchline}</h2>
            </div>
            <button className="joke-btn" onClick={getNewJoke}>Get New Joke</button>
        </div>
    );
}
