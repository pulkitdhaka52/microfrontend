import React, { Suspense } from "react";
import { RouterProvider, createBrowserRouter, useNavigate } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";

const Navbar = React.lazy(() => import("app1/Navbar"));
const CardList = React.lazy(() => import("app1/CardList"));
const Footer = React.lazy(() => import("app2/Footer"));
const ProductDetails = React.lazy(() => import("app2/ProductDetails"));
const Cart = React.lazy(() => import("app1/Cart"));

// Wrapper for ProductDetails that injects navigate
function ProductDetailsWrapper() {
  const navigate = useNavigate();
  return <ProductDetails id={1} onNavigate={navigate} />;
}

const router = createBrowserRouter([
  { path: "/", element: <><Navbar /><CardList /><Footer/></> },
  { path: "/product/:id", element: <ProductDetailsWrapper /> },
  { path: "/cart", element: <Cart /> },
  { path: "*", element: <h2>Page Not Found</h2> }
]);

export default function App() {
  return (
    <Provider store={store}>
      <Suspense fallback={"loading..."}>
        <RouterProvider router={router} />
      </Suspense>
    </Provider>
  );
}
