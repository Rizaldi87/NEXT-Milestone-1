import type { Brand } from "../types/Brand";
import type { MainCategory } from "../types/MainCategory";
import type { SubCategory } from "../types/SubCategory";

type Props = {
  mainCategories: MainCategory[];
  filteredSubCategories: SubCategory[];
  filteredBrands: Brand[];
  categoryId: string;
  subCategoryId: string;
  handleCategoryChange: (id: string) => void;
  handleSubCategoryChange: (id: string) => void;
  handleBrandChange: (id: string) => void;
  brandId: string;
};

export default function FilterPane({ mainCategories, filteredSubCategories, filteredBrands, categoryId, subCategoryId, handleCategoryChange, handleSubCategoryChange, handleBrandChange, brandId }: Props) {
  return (
    <>
      <div>
        <label>Category</label>

        <select name="category" value={categoryId} onChange={(e) => handleCategoryChange(e.target.value)} className="w-full rounded border border-gray-700 bg-gray-100 px-3 py-2">
          <option value="">Select Category</option>

          {mainCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Sub Category</label>

        <select name="subcategory" value={subCategoryId} disabled={!categoryId} onChange={(e) => handleSubCategoryChange(e.target.value)} className="w-full rounded border border-gray-700 bg-gray-100 px-3 py-2">
          <option value="">Select Sub Category</option>

          {filteredSubCategories.map((sub) => (
            <option key={sub.id} value={sub.id}>
              {sub.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Brand</label>

        <select name="brand" value={brandId} disabled={!subCategoryId} onChange={(e) => handleBrandChange(e.target.value)} className="w-full rounded border border-gray-700 bg-gray-100 px-3 py-2">
          <option value="">Select Brand</option>

          {filteredBrands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
