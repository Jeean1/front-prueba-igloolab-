
---

# Frontend Prueba Técnica – React + TypeScript

## Descripción

Frontend básico en **React + TypeScript** usando **Vite**, **Axios** y **Context API** para consumir un backend de productos.

---

## Instalación rápida

1. Clonar el repositorio:

```bash
git clone git@github.com:Jeean1/front-prueba-igloolab-.git
cd front
```

2. Instalar dependencias:

```bash
npm install
```

---

## Ejecutar el proyecto

```bash
npm run dev
```

* Abre `http://localhost:5173` en tu navegador.

---

## Configurar la URL del backend

* Edita la URL del API en `src/services/productApi.ts`:

```ts
const API_URL = "http://localhost:4000"; // Cambia al puerto de tu backend
```

* Esto permitirá que las llamadas Axios funcionen correctamente.

---

## Notas

* Todos los componentes usan **Context API** y están tipados con TypeScript.
* Ideal para probar localmente con el backend de productos.

---

