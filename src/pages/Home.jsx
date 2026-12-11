import React, { StrictMode } from 'react'
export default function Home() {
    return (
        <StrictMode>
            <section className="coock">
                <div className="info">
                    <h2>
                        DailyDish For You!
                    </h2>
                    <p>
                        DailyDish brings you recipes from all over — classic meals, trending dishes, and forgotten favorites. Each recipe is a way to remember great food before it disappears from the table.
                    </p>
                
                <button>
                    <a href="/Recipes">Recipes</a>
                </button>
                </div>
            </section>
        </StrictMode>
    )
}
