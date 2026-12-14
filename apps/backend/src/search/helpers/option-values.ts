export type ProductOptionRow = {
  title?: string | null;
  values?: ({ value?: string | null } | null)[] | null;
} | null;

export type VariantOptionRow = {
  options?: ({ value?: string | null } | null)[] | null;
} | null;

/**
 * Flattens a product's options into `"<option title>:<value>"` entries, e.g.
 * `["Size:S", "Color:Red"]`. One field keeps the index simple; the storefront
 * splits on the first `:` to group the facet by option name.
 */
export function toOptionValues(
  options: ProductOptionRow[] | null | undefined,
  variants?: VariantOptionRow[] | null,
): string[] {
  // Options are shared across products, so an option can list values (e.g.
  // 3XL) that this product has no variant for. Only index values in use.
  const usedValues = variants
    ? new Set(
        variants.flatMap((variant) =>
          (variant?.options ?? [])
            .map((optionValue) => optionValue?.value?.trim())
            .filter((value): value is string => Boolean(value)),
        ),
      )
    : null;

  const flattened = (options ?? []).flatMap((option) => {
    const title = option?.title?.trim();

    if (!title) {
      return [];
    }

    return (option?.values ?? [])
      .map((optionValue) => optionValue?.value?.trim())
      .filter((value): value is string => Boolean(value))
      .filter((value) => !usedValues || usedValues.has(value))
      .map((value) => `${title}:${value}`);
  });

  // A value shared by several options would otherwise be counted twice.
  return Array.from(new Set(flattened));
}
