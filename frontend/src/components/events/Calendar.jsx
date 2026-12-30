import { useState } from "react"
import { DayPicker, getDefaultClassNames } from "react-day-picker"
import { isSameMonth, startOfMonth } from "date-fns"
import "./Calendar.css"


const Calendar = ({ dates, selectedDate, setSelectedDate }) => {
  const defaultClassNames = getDefaultClassNames()

  const [slideClass, setSlideClass] = useState("")
  const month = startOfMonth(selectedDate)

  // dates are ordered newest first
  const goTo = (index, slide) => {
    const date = dates[index]
    if (!date) return
    // Only change the class with the month, otherwise the animation would replay within the same month
    if (!isSameMonth(date, selectedDate)) setSlideClass(slide)
    setSelectedDate(date)
  }

  const prevDate = () => goTo(dates.indexOf(selectedDate) + 1, "calendar-slide-prev")
  const nextDate = () => goTo(dates.indexOf(selectedDate) - 1, "calendar-slide-next")

  return (
    <div className="flex justify-center items-center gap-0 md:gap-4 md:h-120">
      <button onClick={prevDate}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-7 md:size-12 hover:text-fuchsia-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>

      <DayPicker
        key={month.getTime()} // Remount on month change so the animation always restarts
        mode="single"
        month={month}
        selected={selectedDate}
        onSelect={(d) => d && dates.includes(d) && setSelectedDate(d)}
        className={`custom-animate ${slideClass}`}
        classNames={{
          selected: "bg-fuchsia-500 text-zinc-200 rounded-full",
          month_caption: "flex justify-center items-center h-12 font-extrabold text-xl md:text-3xl md:mb-6 text-fuchsia-400",
          root: `${defaultClassNames.root} px-0 md:p-5 text-[18px] md:text-3xl user-select-none self-start text-zinc-300`,
          chevron: `${defaultClassNames.chevron} fill-slate-400`,
          day: `${defaultClassNames.day} text-[18px] md:text-[20px]`,
          day_button: `${defaultClassNames.day_button} h-10 w-10 sm:h-13 sm:w-13 rounded-full border-2 border-transparent md:w-16 md:h-16`,
        }}
      />

      <button onClick={nextDate}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-7 md:size-12 hover:text-fuchsia-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
};

export default Calendar
