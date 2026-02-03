import { useEffect, useState } from "react"
import Background from "./components/Background/Background";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";

const App = () => {
  const data = [
    { text1: "Dive in to", text2: "What You Love" },
    { text1: "Indulge", text2: "Your Passions" },
    { text1: "Give in to", text2: "your Passions" }
  ];

  const [heroCount, setheroCount] = useState(0);
  const [playStatus, setplayStatus] = useState(false);

  useEffect(() => {
    if (!playStatus) {
      const interval = setInterval(() => {
        setheroCount(prev => (prev + 1) % data.length);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [playStatus, data.length]);

  return (
    <div>
      <Background heroCount={heroCount} playStatus={playStatus} />
      <Navbar />
      <Hero
        heroCount={heroCount}
        setheroCount={setheroCount}
        playStatus={playStatus}
        setplayStatus={setplayStatus}
        data={data[heroCount]}
      />
    </div>
  );
}

export default App;
