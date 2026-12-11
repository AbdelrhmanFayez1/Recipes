import React, { StrictMode } from 'react'
export default function Suggestions() {
  return (
    <StrictMode>
      <section className='Suggestions'>
    <div className="sug-gallery">
      <div className="sug-card">
        <img src="3.webp" alt="Car 1" />
        <h3>Chocolate Chip Cookies</h3>
        <p>FAV 1</p>
      </div>
      <div className="sug-card">
        <img src="5.webp" alt="Car 2" />
        <h3>Mango Salsa Chicken</h3>
        <p>FAV 2</p>
      </div>
      <div className="sug-card">
        <img src="11.webp" alt="Car 3" />
        <h3>Chicken Biryani</h3>
        <p>FAV 3</p>
      </div>
    </div>
    </section>
    </StrictMode>
  )
}