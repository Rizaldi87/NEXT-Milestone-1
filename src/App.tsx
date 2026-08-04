import { useLoaderData, useNavigation, useSearchParams } from "react-router-dom";
import type { catalogLoader } from "./api/catalog-api";
import BreadCrumb from "./components/BreadCrumb";
import FilterPane from "./components/FilterPane";
import ProductsTable from "./components/ProductsTable";

export default function App() {
  const { brands, products, mainCategories, subCategories } = useLoaderData<typeof catalogLoader>();

  const navigation = useNavigation();

  const isLoading = navigation.state === "loading";

  const [searchParams, setSearchParams] = useSearchParams();

  const brandMap = new Map(brands.map((b) => [b.id, b]));
  const subCategoryMap = new Map(subCategories.map((s) => [s.id, s]));
  const categoryMap = new Map(mainCategories.map((c) => [c.id, c]));

  const categoryId = searchParams.get("category") ?? "";
  const subCategoryId = searchParams.get("subcategory") ?? "";
  const brandId = searchParams.get("brand") ?? "";

  const selectedCategory = categoryMap.get(categoryId) ?? null;

  const selectedSubCategory = subCategoryMap.get(subCategoryId) ?? null;

  const selectedBrand = brandMap.get(brandId) ?? null;

  const filteredSubCategories = subCategories.filter((s) => !categoryId || s.categoryId === categoryId);

  const filteredBrands = brands.filter((b) => !subCategoryId || b.subCategoryId === subCategoryId);

  const filteredProducts = products.filter((product) => {
    const brand = brandMap.get(product.brandId);

    if (!brand) return false;

    const subCategory = subCategoryMap.get(brand.subCategoryId);

    if (!subCategory) return false;

    return (!brandId || product.brandId === brandId) && (!subCategoryId || brand.subCategoryId === subCategoryId) && (!categoryId || subCategory.categoryId === categoryId);
  });

  const handleCategoryChange = (id: string) => {
    const params = new URLSearchParams();

    if (id) {
      params.set("category", id);
    }

    setSearchParams(params);
  };

  const handleSubCategoryChange = (id: string) => {
    const params = new URLSearchParams();

    params.set("category", categoryId);

    if (id) {
      params.set("subcategory", id);
    }

    setSearchParams(params);
  };

  const handleBrandChange = (id: string) => {
    const params = new URLSearchParams();

    params.set("category", categoryId);
    params.set("subcategory", subCategoryId);

    if (id) {
      params.set("brand", id);
    }

    setSearchParams(params);
  };

  const resetFilter = () => {
    setSearchParams({});
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Breadcrumb */}

      <div>
        <h1 className="text-2xl font-bold">Product Catalog</h1>

        <BreadCrumb selectedCategory={selectedCategory} selectedSubCategory={selectedSubCategory} selectedBrand={selectedBrand} />
      </div>

      <button
        type="button"
        onClick={resetFilter}
        className="
          inline-flex items-center justify-center
          rounded-lg
          border border-red-700
          bg-red-600
          px-4 py-2
          text-sm font-medium text-white
          transition-colors duration-200
          hover:bg-red-500
          focus:outline-none
          focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-950
          active:bg-red-700
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        Reset Filter
      </button>

      {/* Filters */}

      <div className="grid grid-cols-3 gap-4">
        <FilterPane
          mainCategories={mainCategories}
          filteredSubCategories={filteredSubCategories}
          filteredBrands={filteredBrands}
          categoryId={categoryId}
          subCategoryId={subCategoryId}
          handleCategoryChange={handleCategoryChange}
          handleSubCategoryChange={handleSubCategoryChange}
          handleBrandChange={handleBrandChange}
          brandId={brandId}
        />
      </div>

      {/* Product */}
      <section>
        {isLoading ? (
          <div className="flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              {/* Spinner */}
              <div className="w-10 h-10 rounded-full border-4 border-gray-700 border-t-blue-500 animate-spin" />
              <span className="text-sm text-gray-500 tracking-widest uppercase animate-pulse">Loading...</span>
            </div>
          </div>
        ) : (
          <ProductsTable filteredProducts={filteredProducts} brandMap={brandMap} />
        )}
      </section>
    </div>
  );
}
