import { useEffect } from "react";
import { useState } from "react";

const ColorGenerate = () => {
  const [Clrtype, setClrType] = useState("hex");
  const [clr, setClr] = useState("#000000");

  const randomClr = (length) => {
    return Math.floor(Math.random() * length);
  };
  const generateHex = () => {
    const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexClr = "#";
    for (let i = 0; i < 6; i++) {
      hexClr += hex[randomClr(hex.length)];
    }
    console.log(hexClr);
    setClr(hexClr);
  };
  const generateRgb = () => {
    let r = randomClr(256);
    let g = randomClr(256);
    let b = randomClr(256);
    setClr(`rgb(${r},${g},${b})`);
  };
//   useEffect(()=>{
//     if(Clrtype==="rgb") generateRgb()
//     else generateHex()
//   },[Clrtype])
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-100">
      {/* Color Preview Button */}
      <button
        style={{ backgroundColor: clr }}
        className="w-64 h-60 rounded-xl text-white text-xl font-bold shadow-lg transition-all"
      >
        {clr}
      </button>

      {/* Controls */}
      <div className="flex gap-4">
        <button
          className="px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          onClick={Clrtype === "hex" ? generateHex : generateRgb}
        >
          Generate Random Color
        </button>

        <button
          className="px-5 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
          onClick={() => setClrType("hex")}
        >
          Generate Hex Code
        </button>

        <button
          className="px-5 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
          onClick={() => setClrType("rgb")}
        >
          Generate RGB Code
        </button>
      </div>
    </div>
  );
};

export default ColorGenerate;
