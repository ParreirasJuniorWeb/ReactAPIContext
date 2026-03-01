import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// criando o provider do context
import { CounterContextProvider } from "./context/CounterContextProvider";

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// 5 - contexto mais complexo
import { TitleColorContextProvider } from "./context/TitleColorContext";

import Home from "./routes/Home.jsx";
import Contact from "./routes/Contact.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterContextProvider>
      <TitleColorContextProvider>
        <RouterProvider router={router} />
      </TitleColorContextProvider>
    </CounterContextProvider>
  </StrictMode>,
);