"use client";

import { Header } from "@/components/Header";
import { Guitar } from "@/components/Guitar";
import { Footer } from "@/components/Footer";
import { useEffect, useReducer } from "react";
import { cartReducer, initialCartState } from "@/reducers/cart-reducer";

export default function Home() {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(state.cart));
    }
  }, [state.cart]);

  return (
    <>
      <Header cart={state.cart} dispatch={dispatch} />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {state.data.map((guitar) => (
            <Guitar key={guitar.id} guitar={guitar} dispatch={dispatch} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
