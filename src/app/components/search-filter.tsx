import { useState, useRef, useEffect } from "react";
import { Calendar, Search, ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isBefore,
  isAfter,
} from "date-fns";
import { ko } from "date-fns/locale";

const regions = ["전체", "속초", "강릉", "양양"];
const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

interface SearchFilterProps {
  selectedRegion: string;
  onRegionChange: (region: string) => void;
  adults: number;
  children: number;
  onAdultsChange: (n: number) => void;
  onChildrenChange: (n: number) => void;
  // Pending = what user picks in the calendar (not yet applied)
  pendingCheckIn: Date;
  pendingCheckOut: Date;
  onPendingCheckInChange: (d: Date) => void;
  onPendingCheckOutChange: (d: Date) => void;
  // Applied = what's actually filtering
  appliedCheckIn: Date;
  appliedCheckOut: Date;
  appliedNights: number;
  onSearch: () => void;
  hasUnappliedDateChange: boolean;
}

function MiniCalendar({
  currentMonth,
  onPrevMonth,
  onNextMonth,
  checkIn,
  checkOut,
  onSelectDate,
  selectingCheckOut,
  hoveredDate,
  onHoverDate,
}: {
  currentMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  checkIn: Date;
  checkOut: Date;
  onSelectDate: (d: Date) => void;
  selectingCheckOut: boolean;
  hoveredDate: Date | null;
  onHoverDate: (d: Date | null) => void;
}) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart);
  const calEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  // When selecting checkout, show preview range on hover
  const previewEnd =
    selectingCheckOut && hoveredDate && isAfter(hoveredDate, checkIn)
      ? hoveredDate
      : checkOut;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={onPrevMonth}
          className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-gray-500" />
        </button>
        <span
          className="text-sm text-gray-800"
          style={{ fontWeight: 600 }}
        >
          {format(currentMonth, "yyyy년 M월", { locale: ko })}
        </span>
        <button
          onClick={onNextMonth}
          className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {dayNames.map((d, idx) => (
          <div
            key={d}
            className={`text-center text-[11px] py-1 ${
              idx === 0
                ? "text-red-400"
                : idx === 6
                  ? "text-blue-400"
                  : "text-gray-400"
            }`}
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day, i) => {
          const inMonth = isSameMonth(day, currentMonth);
          const isCheckIn = isSameDay(day, checkIn);
          const isCheckOut = isSameDay(day, previewEnd);
          const isInRange =
            isAfter(day, checkIn) && isBefore(day, previewEnd);
          const disabled = !inMonth;
          const isHovered =
            hoveredDate && isSameDay(day, hoveredDate) && !disabled;
          const dayOfWeek = day.getDay();

          return (
            <button
              key={i}
              disabled={disabled}
              onClick={() => !disabled && onSelectDate(day)}
              onMouseEnter={() => !disabled && onHoverDate(day)}
              onMouseLeave={() => onHoverDate(null)}
              className={`
                relative h-9 rounded-lg text-xs transition-all duration-150
                ${disabled ? "text-gray-200 cursor-default" : "cursor-pointer"}
                ${isCheckIn ? "bg-[#2563EB] text-white shadow-sm" : ""}
                ${isCheckOut && !isCheckIn ? "bg-[#2563EB] text-white shadow-sm" : ""}
                ${isInRange && !isCheckIn && !isCheckOut ? "bg-blue-50 text-[#2563EB]" : ""}
                ${!isCheckIn && !isCheckOut && !isInRange && !disabled && isHovered ? "bg-[#DBEAFE] text-[#1D4ED8] scale-110 shadow-sm" : ""}
                ${!isCheckIn && !isCheckOut && !isInRange && inMonth && !isHovered ? (dayOfWeek === 0 ? "text-red-400" : dayOfWeek === 6 ? "text-blue-400" : "text-gray-700") : ""}
              `}
              style={{ fontWeight: isCheckIn || isCheckOut ? 700 : 400 }}
            >
              {day.getDate()}
              {isCheckIn && (
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 text-[8px] text-blue-200">
                  IN
                </span>
              )}
              {isCheckOut && !isCheckIn && (
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 text-[8px] text-blue-200">
                  OUT
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SearchFilter({
  selectedRegion,
  onRegionChange,
  adults,
  children,
  onAdultsChange,
  onChildrenChange,
  pendingCheckIn,
  pendingCheckOut,
  onPendingCheckInChange,
  onPendingCheckOutChange,
  appliedCheckIn,
  appliedCheckOut,
  appliedNights,
  onSearch,
  hasUnappliedDateChange,
}: SearchFilterProps) {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectingCheckOut, setSelectingCheckOut] = useState(false);
  const [calMonth, setCalMonth] = useState(startOfMonth(pendingCheckIn));
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const calRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (calRef.current && !calRef.current.contains(e.target as Node)) {
        setShowCalendar(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelectDate = (day: Date) => {
    if (!selectingCheckOut) {
      onPendingCheckInChange(day);
      if (
        !isBefore(day, pendingCheckOut) ||
        isSameDay(day, pendingCheckOut)
      ) {
        const next = new Date(day);
        next.setDate(next.getDate() + 1);
        onPendingCheckOutChange(next);
      }
      setSelectingCheckOut(true);
    } else {
      if (isBefore(day, pendingCheckIn) || isSameDay(day, pendingCheckIn)) {
        onPendingCheckInChange(day);
        const next = new Date(day);
        next.setDate(next.getDate() + 1);
        onPendingCheckOutChange(next);
        setSelectingCheckOut(true);
      } else {
        onPendingCheckOutChange(day);
        setSelectingCheckOut(false);
        setShowCalendar(false);
        // Auto-apply search when checkout date is selected
        setTimeout(() => onSearch(), 0);
      }
    }
  };

  const formatDate = (d: Date) => format(d, "yyyy.MM.dd EEE", { locale: ko });

  const pendingNights = Math.max(
    1,
    Math.round(
      (pendingCheckOut.getTime() - pendingCheckIn.getTime()) /
        (1000 * 60 * 60 * 24)
    )
  );

  return (
    <section className="relative bg-[#FFF8F0]">
      {/* Decorative wave/mountain SVG */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="absolute bottom-0 left-0 w-full h-24 text-[#F0E6D6] opacity-50"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
          />
        </svg>
        <svg
          className="absolute bottom-6 left-0 w-full h-20 text-[#D4E8F7] opacity-30"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            d="M0,80 C360,20 720,100 1080,40 C1260,10 1380,50 1440,30 L1440,100 L0,100 Z"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h2
          className="text-center text-gray-800 mb-2"
          style={{ fontSize: "1.5rem", fontWeight: 700 }}
        >
          강원도에서 특별한 숙소를 찾아보세요
        </h2>
        <p className="text-center text-gray-500 mb-6 text-sm">
          산과 바다가 함께하는 힐링 여행
        </p>

        {/* Region chips */}
        <div className="flex justify-center gap-2 mb-6">
          {regions.map((r) => (
            <button
              key={r}
              onClick={() => onRegionChange(r)}
              className={`px-5 py-2 rounded-full text-sm transition-all ${
                selectedRegion === r
                  ? "bg-[#2563EB] text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#2563EB] hover:text-[#2563EB]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Date / guests / search */}
        <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-3xl mx-auto">
          {/* Date - with calendar popover */}
          <div className="relative flex-1" ref={calRef}>
            <button
              onClick={() => {
                setShowCalendar(!showCalendar);
                setSelectingCheckOut(false);
                setCalMonth(startOfMonth(pendingCheckIn));
              }}
              className={`flex items-center gap-2 w-full px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                hasUnappliedDateChange
                  ? "bg-blue-50 ring-2 ring-[#2563EB]/30"
                  : "bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <Calendar className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span className="text-sm text-gray-700 whitespace-nowrap">
                {formatDate(appliedCheckIn)} — {formatDate(appliedCheckOut)}
              </span>
              <span className="text-xs text-gray-400 ml-1">
                ({appliedNights}박)
              </span>
            </button>

            {/* Unapplied change badge */}
            {hasUnappliedDateChange && !showCalendar && (
              <div className="absolute -top-2 -right-2 bg-[#F97316] text-white text-[10px] px-2 py-0.5 rounded-full shadow-md" style={{ fontWeight: 600 }}>
                날짜 변경됨
              </div>
            )}

            {showCalendar && (
              <div className="absolute top-full left-0 sm:left-auto sm:right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 z-[9999] w-[320px]">
                {/* Check-in / Check-out indicator */}
                <div className="flex items-center gap-3 mb-4 text-xs">
                  <div
                    className={`flex-1 text-center py-2.5 rounded-xl transition-all ${
                      !selectingCheckOut
                        ? "bg-blue-50 text-[#2563EB] ring-2 ring-[#2563EB]"
                        : "bg-gray-50 text-gray-500"
                    }`}
                  >
                    <div className="text-[10px] text-gray-400 mb-0.5">
                      체크인
                    </div>
                    <div style={{ fontWeight: 600 }}>
                      {format(pendingCheckIn, "M.dd(EEE)", { locale: ko })}
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-gray-300 text-lg">→</span>
                    <span
                      className="text-[10px] text-[#2563EB]"
                      style={{ fontWeight: 600 }}
                    >
                      {pendingNights}박
                    </span>
                  </div>
                  <div
                    className={`flex-1 text-center py-2.5 rounded-xl transition-all ${
                      selectingCheckOut
                        ? "bg-blue-50 text-[#2563EB] ring-2 ring-[#2563EB]"
                        : "bg-gray-50 text-gray-500"
                    }`}
                  >
                    <div className="text-[10px] text-gray-400 mb-0.5">
                      체크아웃
                    </div>
                    <div style={{ fontWeight: 600 }}>
                      {format(pendingCheckOut, "M.dd(EEE)", { locale: ko })}
                    </div>
                  </div>
                </div>

                {/* Calendar grid */}
                <MiniCalendar
                  currentMonth={calMonth}
                  onPrevMonth={() => setCalMonth(subMonths(calMonth, 1))}
                  onNextMonth={() => setCalMonth(addMonths(calMonth, 1))}
                  checkIn={pendingCheckIn}
                  checkOut={pendingCheckOut}
                  onSelectDate={handleSelectDate}
                  selectingCheckOut={selectingCheckOut}
                  hoveredDate={hoveredDate}
                  onHoverDate={setHoveredDate}
                />

                {/* Helper text */}
                <div className="mt-3 pt-3 border-t border-gray-100 text-center text-xs text-gray-400">
                  {selectingCheckOut
                    ? "체크아웃 날짜를 선택하세요"
                    : "체크인 날짜를 선택하세요"}
                </div>
              </div>
            )}
          </div>

          {/* Guests */}
          <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-500">성인</span>
              <button
                onClick={() => onAdultsChange(Math.max(1, adults - 1))}
                className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs hover:bg-gray-300"
              >
                −
              </button>
              <span
                className="text-sm w-5 text-center"
                style={{ fontWeight: 600 }}
              >
                {adults}
              </span>
              <button
                onClick={() => onAdultsChange(adults + 1)}
                className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs hover:bg-gray-300"
              >
                +
              </button>
            </div>
            <div className="w-px h-5 bg-gray-300" />
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-500">아동</span>
              <button
                onClick={() => onChildrenChange(Math.max(0, children - 1))}
                className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs hover:bg-gray-300"
              >
                −
              </button>
              <span
                className="text-sm w-5 text-center"
                style={{ fontWeight: 600 }}
              >
                {children}
              </span>
              <button
                onClick={() => onChildrenChange(children + 1)}
                className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs hover:bg-gray-300"
              >
                +
              </button>
            </div>
          </div>

          {/* Search button */}
          <button
            onClick={() => {
              onSearch();
              setShowCalendar(false);
            }}
            className={`flex items-center justify-center gap-2 px-6 py-3 text-white rounded-xl transition-all shrink-0 shadow-md ${
              hasUnappliedDateChange
                ? "bg-[#F97316] hover:bg-[#EA580C] animate-pulse"
                : "bg-[#2563EB] hover:bg-[#1D4ED8]"
            }`}
          >
            <Search className="w-4 h-4" />
            <span className="text-sm">검색하기</span>
          </button>
        </div>
      </div>
    </section>
  );
}