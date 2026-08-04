import type { Product } from "../types/Product";
import type { Brand } from "../types/Brand";
type Props = {
  filteredProducts: Product[];
  brandMap: Map<string, Brand>;
};

export default function ProductsTable({ filteredProducts, brandMap }: Props) {
  return (
    <>
      <table className="w-full">
        <thead>
          <tr>
            <th>ID</th>
            <th>Brand</th>
            <th>Name</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((product) => {
            const brand = brandMap.get(product.brandId);

            return (
              <tr key={product.id}>
                <td>{product.id}</td>

                <td>{brand?.name}</td>

                <td>{product.name}</td>

                <td>Rp {product.price.toLocaleString("id-ID")}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
