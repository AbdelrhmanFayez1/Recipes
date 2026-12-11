import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Feedback from './pages/Feedback.jsx'
import Recipes from './pages/Recipes.jsx'
import Suggestions from './pages/Suggestions.jsx'
import SingleRecipes from './pages/SingleRecipe.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Layout from './pages/Layout.jsx'
import Recipe from './pages/Recipes.jsx'
import Suggestion from './pages/Suggestions.jsx'


let r = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <App />
      },
      {
        path: "Home",
        element: <Home />
      },
      {
        path: "Feedback",
        element: <Feedback />
      }, {
        path: "Recipes",
        element: <Recipes />
      },
      {
        path: "Suggestions",
        element: <Suggestions />
      },
      {
        path: "Recipes/:id",
        element: <SingleRecipes />
      }
    ],

    errorElement: <h2 style={{ color: "red" }}>error</h2>
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <RouterProvider router={r}>
      <App />
    </RouterProvider>
  </StrictMode>,
)
