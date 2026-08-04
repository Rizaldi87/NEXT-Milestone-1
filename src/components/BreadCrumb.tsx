import type { MainCategory } from "../types/MainCategory";
import type { SubCategory } from "../types/SubCategory";
import type { Brand } from "../types/Brand";
type Props = {
  selectedCategory: MainCategory | null;
  selectedSubCategory: SubCategory | null;
  selectedBrand: Brand | null;
};

export default function BreadCrumb({ selectedCategory, selectedSubCategory, selectedBrand }: Props) {
  return (
    <div className="product-breadcrumb" aria-label="breadcrumb">
      <p>
        Home
        {selectedCategory && <> / {selectedCategory.name}</>}
        {selectedSubCategory && <> / {selectedSubCategory.name}</>}
        {selectedBrand && <> / {selectedBrand.name}</>}
      </p>
    </div>
  );
}
