import HomeHero from "@/components/home_page_component/HomeHero";
import MatchCard from "@/components/home_page_component/MatchCard";

import SportCategory from "@/components/home_page_component/SportCategory";
import Image from "next/image";

const sampleMatch = {
  _id: "match-1",
  time: new Date().toISOString(),
  teamA: "Lions FC",
  teamB: "Falcons SC",
   teamALogo: "/manu.jpg",
   teamBLogo: "/bacelona.png",
  oddA: 1.85,
  oddB: 2.1,
  status: "upcoming",
  scoreA: 0,
  scoreB: 0,
};

export default function Home() {
  return (
    <div>
     
       <HomeHero />
       <SportCategory />
       <div className="p-4">
             <MatchCard match={sampleMatch} />
       </div>
    
    </div>
  );
}
