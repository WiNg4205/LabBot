import { useData } from "../context/DataContext"
import { useState, useEffect } from "react"
import ResultsHeader from "../components/results/ResultsHeader"
import ResultsLeaderboard from "../components/results/ResultsLeaderboard"
import ResultsData from "../components/results/ResultsData"
import ResultsStreak from "../components/results/ResultsStreak"
import { useSearchParams } from "react-router-dom"


const Results = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [numGames, setNumGames] = useState(20) 
  const [hide, setHide] = useState(false)

  const data = useData()
  const gameType = searchParams.get("game") || "all"
  const games = data?.games.filter(g => gameType === "all" || g.game === gameType) ?? []
  games.sort((a, b) => new Date(b.date) - new Date(a.date))

  useEffect(() => {
    if (!searchParams.get("game")) setSearchParams("game=all", { replace: true })
  }, [searchParams, setSearchParams])

  return <>
    <div className="flex flex-col items-center w-full px-4 xl:w-6xl xl:px-0">
      <ResultsHeader selected={gameType} setSelected={setSearchParams} setNumGames={setNumGames} setHide={setHide}/>
      <div className="flex flex-col md:flex-row w-full">
        <div className="flex flex-col w-full md:w-[45%] md:mr-8">
          <ResultsLeaderboard gameType={gameType}/>
          <ResultsStreak selected={gameType} />
        </div>
        <ResultsData games={games} numGames={numGames} setNumGames={setNumGames} hide={hide} setHide={setHide}/>
      </div>
    </div>
  </>
}

export default Results
