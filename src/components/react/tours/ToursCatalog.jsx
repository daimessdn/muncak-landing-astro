import { useMemo, useState } from "react";
import TourFilter from "./TourFilter.jsx";
import PackageCard from "../cards/PackageCard.jsx";
import { packages } from "../../../data/packages.js";

const initialFilters = {
  sort: "lowPrice",
  discountOnly: false,
  tourType: "",
  minPrice: "",
  maxPrice: "",
};

export default function ToursCatalog() {
  const [draftFilters, setDraftFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const handleFieldChange = (field, value) => {
    setDraftFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    setAppliedFilters(draftFilters);
  };

  const handleReset = () => {
    setDraftFilters(initialFilters);
    setAppliedFilters(initialFilters);
  };

  const filteredPackages = useMemo(() => {
    return packages
      .filter((pkg) => {
        if (appliedFilters.discountOnly && !pkg.isDiscount) return false;
        if (
          appliedFilters.tourType &&
          pkg.tourType !== appliedFilters.tourType
        ) {
          return false;
        }
        if (
          appliedFilters.minPrice !== "" &&
          pkg.priceNumber < Number(appliedFilters.minPrice)
        ) {
          return false;
        }
        if (
          appliedFilters.maxPrice !== "" &&
          pkg.priceNumber > Number(appliedFilters.maxPrice)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) =>
        appliedFilters.sort === "highPrice"
          ? b.priceNumber - a.priceNumber
          : a.priceNumber - b.priceNumber,
      );
  }, [appliedFilters]);

  return (
    <div className="row">
      <div className="col-a-third">
        <TourFilter
          filters={draftFilters}
          onChange={handleFieldChange}
          onApply={handleApply}
          onReset={handleReset}
        />
      </div>

      <div className="col">
        {filteredPackages.length > 0 ? (
          <div id="product-row">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.slug} {...pkg} />
            ))}
          </div>
        ) : (
          <p>Tidak ada paket wisata yang sesuai dengan filter yang dipilih.</p>
        )}
      </div>
    </div>
  );
}
