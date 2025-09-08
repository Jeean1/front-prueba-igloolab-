import { useState } from "react";
import "./styles/App.css";
import { useProducts } from "./context/ProductContext";

function App() {
  const { products, addProduct, removeProduct } = useProducts();

  // Estado para el nuevo producto
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.description || !newProduct.price)
      return;

    addProduct({
      id: 0,
      name: newProduct.name as string,
      description: newProduct.description as string,
      price: newProduct.price ? parseFloat(newProduct.price) : 0,
    });

    setNewProduct({ name: "", description: "", price: "" });
  };

  const handleDelete = (id: number) => {
    removeProduct(id);
  };

  return (
    <div className="App--Container">
      {/* Crear Producto */}
      <div className="App--Container-item">
        <h1>Crear Producto</h1>
        <form onSubmit={handleSubmit} className="App--Form">
          <div className="App--Form-item ">
            <label>Nombre:</label>
            <input
              type="text"
              name="name"
              value={newProduct.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="App--Form-item ">
            <label>Descripción:</label>
            <textarea
              name="description"
              value={newProduct.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="App--Form-item ">
            <label>Precio:</label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={newProduct.price}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="App--Form-button">
            Agregar Producto
          </button>
        </form>
      </div>

      {/* Catálogo de Productos */}
      <div className="App--Container-item">
        <h1>Catálogo de Productos</h1>
        <table border={1} cellPadding={8} cellSpacing={0} width={"80%"}>
          <thead>
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td>0</td>
                <td
                  colSpan={4}
                  style={{ textAlign: "center", fontWeight: "bold" }}
                >
                  No hay productos disponibles. Crea uno nuevo.
                </td>
              </tr>
            ) : (
              <>
                {products.map((product, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{product?.name}</td>
                    <td>{product?.description}</td>
                    <td>${product?.price}</td>
                    <td>
                      <button onClick={() => handleDelete(product.id)}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
