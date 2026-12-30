import Calendar from "../components/events/Calendar"
import EventData from "../components/events/EventData"
import { useData } from "../context/DataContext"
import { useMemo, useState } from "react"

const Events = () => {
  const data = useData()
  const outings = data?.outings
  const [pickedDate, setPickedDate] = useState(null)

  // Newest first
  const dates = useMemo(() => (outings ?? []).map(o => new Date(o.date)).reverse(), [outings])

  // Derived during render so the calendar and event details appear together on load
  const pickedIndex = dates.findIndex(d => d.getTime() === pickedDate?.getTime())
  const selectedIndex = Math.max(pickedIndex, 0) // Default to the latest outing
  const selectedDate = dates[selectedIndex]
  const outingNumber = dates.length - selectedIndex
  const selectedOuting = outings?.[outingNumber - 1]

  return (
    <div>
      {!data ? (
        <div className="flex items-center justify-center h-[80vh]">
          <div className="border-8 border-t-transparent border-white rounded-full size-12 animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center w-full gap-12 mt-[5vh] xl:flex-row xl:gap-24 xl:mt-[10vh]">
          {selectedOuting && (
            <>
              <Calendar dates={dates} selectedDate={selectedDate} setSelectedDate={setPickedDate} />
              <EventData selectedOuting={selectedOuting} outingNumber={outingNumber} />
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default Events
