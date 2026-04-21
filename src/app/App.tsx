import { useState, useMemo, useCallback, useEffect } from "react";
import { Navbar } from "./components/navbar";
import { SearchFilter } from "./components/search-filter";
import { AccommodationCard } from "./components/accommodation-card";
import { accommodations, isAvailableForDates } from "./components/accommodations-data";
import { differenceInCalendarDays } from "date-fns";
import { AnimatePresence } from "motion/react";

export default function App() {
  const [selectedRegion, setSelectedRegion] = useState("전체");
  const [searchQuery, setSearchQuery] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  // Pending dates: what user picks in the calendar (not yet applied)
  const [pendingCheckIn, setPendingCheckIn] = useState<Date>(new Date(2026, 3, 18));
  const [pendingCheckOut, setPendingCheckOut] = useState<Date>(new Date(2026, 3, 20));

  // Applied dates: what actually filters the results (after clicking 검색하기)
  const [appliedCheckIn, setAppliedCheckIn] = useState<Date>(new Date(2026, 3, 18));
  const [appliedCheckOut, setAppliedCheckOut] = useState<Date>(new Date(2026, 3, 20));

  // Track a key to force re-animation on search
  const [searchKey, setSearchKey] = useState(0);

  const appliedNights = Math.max(1, differenceInCalendarDays(appliedCheckOut, appliedCheckIn));
  const totalGuests = Math.max(1, adults + children);

  // Check if the user has changed dates but not yet searched
  const hasUnappliedDateChange =
    pendingCheckIn.getTime() !== appliedCheckIn.getTime() ||
    pendingCheckOut.getTime() !== appliedCheckOut.getTime();

  // Auto-apply: whenever pending dates change, sync them to applied
  useEffect(() => {
    setAppliedCheckIn(new Date(pendingCheckIn));
    setAppliedCheckOut(new Date(pendingCheckOut));
    setSearchKey((k) => k + 1);
  }, [pendingCheckIn, pendingCheckOut]);

  // Apply the search: move pending → applied (also usable by button)
  const handleSearch = useCallback(() => {
    setAppliedCheckIn(new Date(pendingCheckIn));
    setAppliedCheckOut(new Date(pendingCheckOut));
    setSearchKey((k) => k + 1);
  }, [pendingCheckIn, pendingCheckOut]);

  const filtered = useMemo(() => {
    const checkInDay = appliedCheckIn.getDate();
    const checkOutDay = appliedCheckOut.getDate();

    let list = accommodations.filter((a) =>
      isAvailableForDates(a, checkInDay, checkOutDay)
    );

    if (selectedRegion !== "전체") {
      list = list.filter((a) => a.region === selectedRegion);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.address.toLowerCase().includes(q) ||
          a.region.includes(q)
      );
    }
    return list;
  }, [selectedRegion, searchQuery, appliedCheckIn, appliedCheckOut]);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <SearchFilter
        selectedRegion={selectedRegion}
        onRegionChange={setSelectedRegion}
        adults={adults}
        children={children}
        onAdultsChange={setAdults}
        onChildrenChange={setChildren}
        pendingCheckIn={pendingCheckIn}
        pendingCheckOut={pendingCheckOut}
        onPendingCheckInChange={setPendingCheckIn}
        onPendingCheckOutChange={setPendingCheckOut}
        appliedCheckIn={appliedCheckIn}
        appliedCheckOut={appliedCheckOut}
        appliedNights={appliedNights}
        onSearch={handleSearch}
        hasUnappliedDateChange={hasUnappliedDateChange}
      />

      {/* Accommodation list */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <h2 className="text-gray-800 mb-1" style={{ fontSize: "1.375rem", fontWeight: 700 }}>
              {selectedRegion === "전체" ? "강원도" : selectedRegion} 주변의 인기 숙소
              <span className="text-[#2563EB] ml-2">({filtered.length}개)</span>
            </h2>
            <p className="text-sm text-gray-400">
              가격은 {appliedNights}박 · {totalGuests}명 기준입니다
            </p>
          </div>

          {/* Applied date badge */}
          <div className="flex items-center gap-2 bg-blue-50 text-[#2563EB] px-4 py-2 rounded-xl text-xs" style={{ fontWeight: 500 }}>
            <span>
              {appliedCheckIn.getMonth() + 1}/{appliedCheckIn.getDate()} — {appliedCheckOut.getMonth() + 1}/{appliedCheckOut.getDate()}
            </span>
            <span className="text-blue-300">|</span>
            <span>{appliedNights}박</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <div key={searchKey} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((item, idx) => (
              <AccommodationCard
                key={item.id}
                item={item}
                nights={appliedNights}
                totalGuests={totalGuests}
                index={idx}
              />
            ))}
          </div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">해당 날짜에 이용 가능한 숙소가 없습니다</p>
            <p className="text-sm mt-1">다른 날짜나 지역을 선택해 보세요</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 text-xs py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <p style={{ fontWeight: 600 }} className="text-white mb-1">
              강원숙소
            </p>
            <p>강원도 최고의 숙소 예약 플랫폼</p>
            <p className="mt-1">&copy; 2024 강원숙소. All rights reserved.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              이용약관
            </a>
            <a href="#" className="hover:text-white transition-colors">
              개인정보처리방침
            </a>
            <a href="#" className="hover:text-white transition-colors">
              고객센터
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}