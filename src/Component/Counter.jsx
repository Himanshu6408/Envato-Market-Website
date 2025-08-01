import React, { useEffect, useState } from 'react'
import { IoMdContact } from "react-icons/io";
import { FaAward } from "react-icons/fa";
import { LuSignalHigh } from "react-icons/lu";
import { SlCup } from "react-icons/sl";

function Counter() {
   const EndPoint = 5000;
    const Endyear = 15;
    const Endhigh = 187;
    const EndCups = 348;
  
    const [counter, setCounter] = useState(0);
    const [Year, setYear] = useState(0);
    const [High, setHigh] = useState(0);
    const [Cups, setCups] = useState(0);
  useEffect(() => {
      const countchanger = () => {
        setTimeout(() => {
          const interval = setInterval(() => {
            setCounter((prevCount) => {
              if (prevCount >= EndPoint) {
                clearInterval(interval); // ✅ Stop when goal is reached
                return EndPoint;
              }
              return prevCount + 50;
            });
          }, 50);
        }, 1000); // starts after 5 seconds
      };
  
      countchanger();
    }, []);
  
    useEffect(() => {
      const countYear = () => {
        setTimeout(() => {
          const interval = setInterval(() => {
            setYear((prevCount) => {
              if (prevCount >= Endyear) {
                clearInterval(interval); // ✅ Stop when goal is reached
                return Endyear;
              }
              return prevCount + 1;
            });
          }, 100);
        }, 1000); // starts after 5 seconds
      };
  
      countYear();
    }, []);
    useEffect(() => {
      const counthigh = () => {
        setTimeout(() => {
          const interval = setInterval(() => {
            setHigh((prevCount) => {
              if (prevCount >= Endhigh) {
                clearInterval(interval); // ✅ Stop when goal is reached
                return Endhigh;
              }
              return prevCount + 1;
            });
          }, 20);
        }, 1000); // starts after 5 seconds
      };
  
      counthigh();
    }, []);
     useEffect(() => {
      const countCups = () => {
        setTimeout(() => {
          const interval = setInterval(() => {
            setCups((prevCount) => {
              if (prevCount >= EndCups) {
                clearInterval(interval); // ✅ Stop when goal is reached
                return EndCups;
              }
              return prevCount + 1;
            });
          }, 15);
        }, 1000); // starts after 5 seconds
      };
  
      countCups();
    }, []);
  return (
    <>
    <div className="flex items-center justify-around  py-10">
        <div className="flex flex-col items-center">
          <IoMdContact size={"2rem"} />
          <div className="font-bold text-2xl">{counter}</div>
          <h2 className="text-gray-500">Happy Clients</h2>
        </div>
        <div className="flex flex-col items-center">
          <FaAward size={"2rem"} />
          <div className="font-bold text-2xl">{Year}</div>
          <h2 className="text-gray-500">Years in Business</h2>
        </div>
        <div className="flex flex-col items-center">
          <LuSignalHigh size={"2rem"} />
          <div className="font-bold text-2xl">{High}</div>
          <h2 className="text-gray-500">High Score</h2>
        </div>
        <div className="flex flex-col items-center">
          <SlCup size={"2rem"} />
          <div className="font-bold text-2xl">{Cups}</div>
          <h2 className="text-gray-500">Cups of Coffee</h2>
        </div>
      </div>

    </>
  )
}

export default Counter
