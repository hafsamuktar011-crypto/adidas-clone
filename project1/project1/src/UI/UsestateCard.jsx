import React, { useEffect, useState } from "react";
import CR7 from "../components/img/CR7.jpg";
import bellingham from "../components/img/bellingham.jpg";

function UseStateCard() {
  const [viewImg, setViewImg] = useState(null);
const [playerName, setPlayerName] = useState("Home");

 useEffect(() => {
  
    console.log("useeffect run");
    
  document.title = `Favorite Player: ${playerName}`;
}, [playerName]);


  const showCR7 = () => {
    setViewImg(CR7);
    setPlayerName("CR7")
  };

  const showBellingham = () => {
    setViewImg(bellingham);
    setPlayerName("bellingham")
   
  };

  const returnHome = () => {
    setViewImg(null);
    setPlayerName("home")
  };

  return (
    <div>
        <h1>USESTATE COMPONENT</h1>
        <h2>Favorite player:{playerName}</h2>
      <button onClick={showCR7}>CR7</button>
      <button onClick={showBellingham}>Bellingham</button>
      <button onClick={returnHome}>Hide</button>

      {viewImg && <img src={viewImg} alt="Player" width="250" />}
    </div>
  );
}

export default UseStateCard;