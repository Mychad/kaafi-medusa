// components/filter-radio-group.tsx
"use client"

import React from "react"

type Item = {
  value: string
  label: string
}

type FilterRadioGroupProps = {
  title?: React.ReactNode
  items: Item[]
  value: string
  handleChange: (value: any) => void
  "data-testid"?: string
}

const FilterRadioGroup = ({
  title,
  items,
  value,
  handleChange,
  "data-testid": dataTestId,
}: FilterRadioGroupProps) => {
  return (
    <div data-testid={dataTestId}>
      {title && <div className="mb-3 text-sm font-medium text-amber-900">{title}</div>}

      <div role="radiogroup" aria-label={typeof title === "string" ? title : "options"} className="flex flex-col gap-2">
        {items.map((item) => {
          const isChecked = value === (item.value as any)

          return (
            <label
              key={item.value}
              // role & aria provide extra clarity for custom radios
              role="radio"
              aria-checked={isChecked}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault()
                  handleChange(item.value as any)
                }
              }}
              className={[
                "flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 select-none",
                // base hover/focus
                "hover:bg-[#fff3d6] focus:outline-none focus:ring-2 focus:ring-amber-300",
                // subtle transform on hover
                "hover:translate-y-0.5",
                // checked state
                isChecked
                  ? "bg-[#fcefb1] border border-amber-400 shadow-sm text-amber-900 font-medium"
                  : "bg-white/80 border border-transparent text-amber-800",
              ].join(" ")}
            >
              <span className="flex items-center gap-3">
                {/* replace with your icon or keep text */}
                <span className="text-sm">{item.label}</span>
              </span>

              {/* custom radio indicator */}
              <span
                className={[
                  "w-5 h-5 rounded-full flex items-center justify-center transition-all duration-150",
                  isChecked ? "bg-amber-700" : "bg-white border border-amber-300",
                ].join(" ")}
                aria-hidden
              >
                {isChecked && (
                  <span className="block w-2 h-2 rounded-full bg-white" />
                )}
              </span>

              {/* real input is visually hidden but present for form semantics */}
              <input
                className="sr-only"
                type="radio"
                name="filter-radio-group"
                value={item.value}
                checked={isChecked}
                onChange={() => handleChange(item.value as any)}
                aria-hidden
              />
            </label>
          )
        })}
      </div>
    </div>
  )
}

export default FilterRadioGroup
