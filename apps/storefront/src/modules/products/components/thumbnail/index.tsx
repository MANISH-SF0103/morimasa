import { Container, clx } from "@modules/common/components/ui"
import Image from "next/image"
import React from "react"

type ThumbnailProps = {
  thumbnail?: string | null
  images?: { url?: string }[] | null
  size?: "small" | "medium" | "large" | "full" | "square"
  isFeatured?: boolean
  /** Show the second product image on hover (product grids only). */
  hoverSwap?: boolean
  className?: string
  alt?: string
  "data-testid"?: string
}

const imageSizes =
  "(max-width: 576px) 50vw, (max-width: 1024px) 33vw, (max-width: 1440px) 25vw, 360px"

const Thumbnail: React.FC<ThumbnailProps> = ({
  thumbnail,
  images,
  size = "small",
  isFeatured: _isFeatured,
  hoverSwap,
  className,
  alt = "",
  "data-testid": dataTestid,
}) => {
  const initialImage = thumbnail || images?.[0]?.url
  const secondImage = hoverSwap
    ? images?.map((i) => i.url).find((url) => url && url !== initialImage)
    : undefined

  return (
    <Container
      className={clx(
        "relative w-full overflow-hidden p-0 bg-brand-cream rounded-none shadow-none",
        className,
        {
          "aspect-[4/5]": size !== "square",
          "aspect-[1/1]": size === "square",
          "w-[180px]": size === "small",
          "w-[290px]": size === "medium",
          "w-[440px]": size === "large",
          "w-full": size === "full",
        }
      )}
      data-testid={dataTestid}
    >
      {initialImage ? (
        <>
          <Image
            src={initialImage}
            alt={alt}
            className={clx(
              "absolute inset-0 object-cover object-top transition duration-700 ease-out",
              secondImage
                ? "group-hover:opacity-0"
                : "group-hover:scale-[1.03]"
            )}
            draggable={false}
            quality={60}
            sizes={imageSizes}
            fill
          />
          {secondImage && (
            <Image
              src={secondImage}
              alt=""
              aria-hidden
              className="absolute inset-0 object-cover object-top opacity-0 transition duration-700 ease-out group-hover:opacity-100"
              draggable={false}
              quality={60}
              sizes={imageSizes}
              fill
            />
          )}
        </>
      ) : (
        <BrandPlaceholder small={size === "small" || size === "square"} />
      )}
    </Container>
  )
}

export const BrandPlaceholder = ({ small }: { small?: boolean }) => (
  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-brand-cream to-brand-blush">
    <span
      className={clx(
        "font-display italic text-brand-rose/60 select-none",
        small ? "text-3xl" : "text-7xl"
      )}
      aria-hidden
    >
      M
    </span>
  </div>
)

export default Thumbnail
