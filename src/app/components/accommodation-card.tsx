import { Star, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { Accommodation } from "./accommodations-data";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Props {
  item: Accommodation;
  nights: number;
  totalGuests: number;
  index?: number;
}

export function AccommodationCard({ item, nights, totalGuests, index = 0 }: Props) {
  const totalOriginal = item.originalPrice * nights * totalGuests;
  const totalDiscount = item.discountPrice * nights * totalGuests;

  const formatPrice = (n: number) => n.toLocaleString("ko-KR");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span className="text-xs" style={{ fontWeight: 600 }}>{item.rating}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span>{item.rating}</span>
          <span>({item.reviews}개 리뷰)</span>
        </div>

        <h3 className="text-gray-800" style={{ fontSize: "1rem", fontWeight: 600 }}>{item.name}</h3>

        <div className="flex items-center gap-1 text-xs text-gray-400">
          <MapPin className="w-3 h-3" />
          <span>{item.address}</span>
        </div>

        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-gray-400 line-through">₩{formatPrice(totalOriginal)}</span>
            <span className="text-[#DC2626]" style={{ fontSize: "1.125rem", fontWeight: 700 }}>
              ₩{formatPrice(totalDiscount)}
            </span>
          </div>
          <p className="text-[10px] text-gray-400 mt-0.5">
            {nights}박 · {totalGuests}명 기준
          </p>
        </div>

        <button className="mt-2 w-full py-2.5 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-xl text-sm transition-colors" style={{ fontWeight: 600 }}>
          상세보기 / 예약
        </button>
      </div>
    </motion.div>
  );
}