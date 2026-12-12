import React from "react";

export default function BuyPropertySkeleton() {
  return (
    <div className="bg-white rounded-[18px] sm:rounded-[28px] p-2.5 sm:p-4 border-2 border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between animate-pulse">
      <div>
        {/* Image placeholder */}
        <div className="w-full aspect-[16/11] sm:aspect-[4/3] rounded-[15px] sm:rounded-[20px] bg-gray-200 mb-3" />

        {/* Specs placeholder */}
        <div className="flex items-center justify-between mb-2">
          <div className="h-4 w-28 bg-gray-200 rounded-md" />
          <div className="h-4 w-16 bg-gray-200 rounded-full" />
        </div>

        {/* Title placeholder */}
        <div className="space-y-2 mb-3">
          <div className="h-5 w-4/5 bg-gray-200 rounded-md" />
          <div className="h-3.5 w-1/2 bg-gray-200 rounded-md" />
        </div>

        {/* Price placeholder */}
        <div className="h-6 w-1/3 bg-gray-200 rounded-md mb-3" />

        {/* Features bullet line placeholder */}
        <div className="h-3.5 w-full bg-gray-100 rounded-md mb-3" />
      </div>

      <div>
        {/* Divider */}
        <div className="w-full h-[1px] bg-gray-100 mb-3" />

        {/* Buttons */}
        <div className="flex items-center justify-between">
          <div className="h-9 w-28 bg-gray-200 rounded-full" />
          <div className="h-4 w-16 bg-gray-100 rounded-md" />
        </div>
      </div>
    </div>
  );
}
