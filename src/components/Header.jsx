import React, { StrictMode } from 'react'
import styles from './style.module.css'

import { Link } from 'react-router-dom'
export default function Header() {
    return (
        <StrictMode>

            <header className={styles.h}>
                <h1>DailyDish</h1>

                <nav>
                    <ul>
                        <li><Link to="/Home"> Home </Link></li>
                        <li><Link to="/Recipes"> Recipes</Link></li>
                        <li><Link to="/Suggestions"> Suggestions</Link></li>
                        <li><Link to="/Feedback"> Feedback</Link></li>
                    </ul>
                </nav>
            </header>

        </StrictMode>
    )
}
