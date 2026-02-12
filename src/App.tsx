import { Guitar } from './components/Guitar.js'
import { Footer } from './components/Footer.js'
import { Header } from './components/Header.js'
import { Categories } from './components/Categories.js'
import { Featured } from './components/Featured.js'
import { useEffect, useReducer } from 'react'
import { cartReducer, initialCartState } from './reducers/cart-reducer.js'

function App() {
  const [state, dispatch] = useReducer(cartReducer, initialCartState)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart))
  }, [state.cart])

  return (
    <>
      <Header
        cart={state.cart}
        dispatch={dispatch}
      />

      <Categories />

      <Featured />

      <main className="container-xl mt-5 pb-5">
        <h2 className="section-title text-center text-uppercase">The <span className="neon-text">Collection</span></h2>

        <div className="row mt-5">
          {state.data.map(guitar => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              dispatch={dispatch}
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default App
