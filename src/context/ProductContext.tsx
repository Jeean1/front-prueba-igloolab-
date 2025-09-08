import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { productService } from "../services/productServices";

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
};

type ProductContextType = {
  products: Product[];
  addProduct: (p: Product) => Promise<void>;
  removeProduct: (id: number) => Promise<void>;
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    productService.getProducts().then(setProducts).catch(console.error);
  }, []);

  const addProduct = async (p: Product) => {
    const newProduct = await productService.addProduct(p);

    setProducts((prev) => [...prev, newProduct]);
  };

  const removeProduct = async (id: number) => {
    await productService.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, removeProduct }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx)
    throw new Error("useProducts debe usarse dentro de ProductProvider");
  return ctx;
}
