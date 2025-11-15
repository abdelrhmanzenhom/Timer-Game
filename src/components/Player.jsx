import { useRef, useState } from "react";

export default function Player() {

const [nameCached, setNameCached] = useState(null);
const playerName=useRef()


function handleClick() {
  setNameCached(playerName.current.value)
}
  return (
    <section id="player">
      <h2>Welcome {nameCached??"unkown entity"}</h2>
      <p>
        <input ref={playerName} type="text"  />
        <button onClick={handleClick}> Set Name</button>
      </p>
    </section>
  );
}
