import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./WorkflowCalendar.css";

const weekdays = [
  { short: "Sun", full: "Sunday" },
  { short: "Mon", full: "Monday" },
  { short: "Tue", full: "Tuesday" },
  { short: "Wed", full: "Wednesday" },
  { short: "Thu", full: "Thursday" },
  { short: "Fri", full: "Friday" },
  { short: "Sat", full: "Saturday" },
];

type WorkflowCalendarProps = {
  selectionStep: "start" | "due" | null;
  selectedStartDate: Date | null;
  onDateSelect: (date: Date) => void;
};

export default function WorkflowCalendar({
  selectionStep,
  selectedStartDate,
  onDateSelect,
}: WorkflowCalendarProps) {
  const today = new Date();
  const [displayMonth, setDisplayMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const year = displayMonth.getFullYear();
  const month = displayMonth.getMonth();
  const monthLabel = new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(displayMonth);
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const days = Array.from({ length: cellCount }, (_, index) => {
    const day = index - firstWeekday + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });
  const weeks = Array.from({ length: cellCount / 7 }, (_, index) =>
    days.slice(index * 7, index * 7 + 7),
  );

  return (
    <section
      className="workflow-calendar"
      aria-label={`${monthLabel} calendar`}
    >
      <header className="workflow-calendar-header">
        <button
          type="button"
          className="workflow-calendar-nav-button"
          aria-label="Previous month"
          title="Previous month"
          onClick={() =>
            setDisplayMonth(
              (currentMonth) =>
                new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth() - 1,
                  1,
                ),
            )
          }
        >
          <FaChevronLeft aria-hidden="true" />
        </button>
        <h2 className="workflow-calendar-title" aria-live="polite">
          {monthLabel}
        </h2>
        <button
          type="button"
          className="workflow-calendar-nav-button"
          aria-label="Next month"
          title="Next month"
          onClick={() =>
            setDisplayMonth(
              (currentMonth) =>
                new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth() + 1,
                  1,
                ),
            )
          }
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      </header>
      <div className="workflow-calendar-grid" role="grid">
        <div className="workflow-calendar-weekdays" role="row">
          {weekdays.map((weekday) => (
            <div
              className="workflow-calendar-weekday"
              role="columnheader"
              key={weekday.full}
            >
              <abbr title={weekday.full}>{weekday.short}</abbr>
            </div>
          ))}
        </div>
        {weeks.map((week, weekIndex) => (
          <div className="workflow-calendar-week" role="row" key={weekIndex}>
            {week.map((day, dayIndex) => {
              const isToday =
                day !== null &&
                year === today.getFullYear() &&
                month === today.getMonth() &&
                day === today.getDate();
              const selectedDate = day ? new Date(year, month, day) : null;
              const dateTime = day
                ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                : undefined;
              const isSelectedStartDate =
                selectedDate !== null &&
                selectedStartDate !== null &&
                selectedDate.getTime() === selectedStartDate.getTime();
              const isBeforeStartDate =
                selectionStep === "due" &&
                selectedStartDate !== null &&
                selectedDate !== null &&
                selectedDate < selectedStartDate;
              const calendarDayClassName = [
                "workflow-calendar-day",
                isToday && "workflow-calendar-day-current",
                isSelectedStartDate && "workflow-calendar-day-selected",
                isToday &&
                  selectionStep === "start" &&
                  "workflow-calendar-day-current-selecting",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <div
                  className={calendarDayClassName}
                  role="gridcell"
                  aria-current={isToday ? "date" : undefined}
                  aria-label={day ? `${monthLabel} ${day}` : undefined}
                  key={`${weekIndex}-${dayIndex}`}
                >
                  {day &&
                    (selectionStep ? (
                      <button
                        type="button"
                        className="workflow-calendar-date-button"
                        aria-label={`Select ${selectedDate?.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })} as ${selectionStep} date`}
                        aria-pressed={isSelectedStartDate}
                        disabled={isBeforeStartDate}
                        onClick={() => selectedDate && onDateSelect(selectedDate)}
                      >
                        <time dateTime={dateTime}>{day}</time>
                      </button>
                    ) : (
                      <time dateTime={dateTime}>{day}</time>
                    ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
