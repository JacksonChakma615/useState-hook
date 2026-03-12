import { useState } from "react";
import "./App.css";

function App() {
  const [price, setPrice] = useState(15);
// 1: roules
  // const increasedline = () => {
  //   const NewPrice = price + 1;
  //   setPrice(NewPrice);
  // };

// 1: roules
  // const Dncreasedlin = () => {
  //   const NewPrice = price + 1;
  //   setPrice(NewPrice);
  // };

  return (
    // akta btn click korele  ui sob jaygai  update hobe ay jonno useState-hook use kora hoi  [mul khota holo ui update kora]
    <>
      <h1 className="text-4xl">Price : {price}</h1>
      <h2>Price : {price}</h2>
      <h3>Price :{price}</h3>
      <h4>Price : {price}</h4>
      <div className="flex items-center justify-center gap-4">
        {/* 2 roules */}
        <button onClick={()=>setPrice (price+1)} className=" border p-1">
           increase 
        </button>
        <button onClick={()=>setPrice(price-2)} className=" border p-1">Dncrease </button>
      </div>
      
    </>
  );
}

export default App;
