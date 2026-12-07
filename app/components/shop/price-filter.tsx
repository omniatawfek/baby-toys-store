"use client";
import { useState } from "react";
import { Range } from "react-range";

type PriceFilterProps = {
  minPrice: number;
  maxPrice: number;
  onPriceChange: (min: number, max: number) => void;
};

const MIN = 0;
const MAX = 100;
const STEP = 1;

export default function PriceFilter({
  minPrice,
  maxPrice,
  onPriceChange,
}: PriceFilterProps) {
  const [values, setValues] = useState([minPrice, maxPrice]);
  return (
    <section className="space-y-5">
      <h2 className="text-lg font-bold">Filter by Price</h2>

      <Range
        values={values}
        step={STEP}
        min={MIN}
        max={MAX}
        onChange={setValues}
        onFinalChange={(values) => {
          onPriceChange(values[0], values[1]);
        }}
        renderTrack={({ props, children }) => (
          <div
            {...props}
            className="h-1.5 w-full rounded-full bg-gray-200"
            style={{
              ...props.style,
            }}
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{
                marginLeft: `${(minPrice / MAX) * 100}%`,
                width: `${((maxPrice - minPrice) / MAX) * 100}%`,
              }}
            />
            {children}
          </div>
        )}
        renderThumb={({ props, index }) => {
          const { key, ...thumbProps } = props;

          return (
            <div
              key={key}
              {...thumbProps}
              className="h-4 w-4 -translate-y-1/2 rounded-full border-2 border-primary bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label={index === 0 ? "Minimum price" : "Maximum price"}
            />
          );
        }}
      />

      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-gray-700">${minPrice}</span>

        <span className="font-medium text-gray-700">${maxPrice}</span>
      </div>
    </section>
  );
}
