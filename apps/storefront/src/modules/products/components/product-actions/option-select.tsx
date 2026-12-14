import { HttpTypes } from "@medusajs/types"
import { clx } from "@modules/common/components/ui"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  name: string
  disabled: boolean
  /** When given, only values used by these variants are shown. */
  variants?: HttpTypes.StoreProductVariant[] | null
  "data-testid"?: string
}

// Apparel sizes in wearing order; anything else keeps its original order
const SIZE_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "2XL", "3XL", "4XL", "5XL", "FREE SIZE"]

const sizeRank = (value: string) => {
  const i = SIZE_ORDER.indexOf(value.trim().toUpperCase())
  return i === -1 ? Number.MAX_SAFE_INTEGER : i
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  name,
  "data-testid": dataTestId,
  disabled,
  variants,
}) => {
  const usedValues = variants
    ? new Set(
        variants.flatMap((v) =>
          (v.options ?? [])
            .filter((o) => o.option_id === option.id)
            .map((o) => o.value)
        )
      )
    : null

  const filteredOptions = (option.values ?? [])
    .map((v) => v.value)
    .filter((v) => !usedValues || usedValues.has(v))
    .map((v, i) => ({ v, i }))
    .sort((a, b) => sizeRank(a.v) - sizeRank(b.v) || a.i - b.i)
    .map(({ v }) => v)

  return (
    <fieldset className="flex flex-col gap-y-3" disabled={disabled}>
      <legend className="text-xs uppercase tracking-[0.16em] text-brand-ink mb-3">
        Select {title}
      </legend>
      <div
        className="flex flex-wrap gap-2"
        data-testid={dataTestId}
      >
        {filteredOptions.map((v) => {
          const id = `${name}-${v}`.replace(/[^A-Za-z0-9_-]/g, "-")
          return (
            <div key={v} className="min-w-[3rem]">
              <input
                type="radio"
                id={id}
                name={name}
                value={v}
                checked={v === current}
                onChange={() => updateOption(option.id, v)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className={clx(
                  "flex items-center justify-center cursor-pointer border text-sm h-11 px-3 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-plum peer-focus-visible:ring-offset-1 peer-disabled:cursor-not-allowed",
                  v === current
                    ? "bg-brand-plum border-brand-plum text-white"
                    : "bg-transparent border-brand-line text-brand-ink hover:border-brand-ink"
                )}
                data-testid="option-button"
              >
                {v}
              </label>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}

export default OptionSelect
