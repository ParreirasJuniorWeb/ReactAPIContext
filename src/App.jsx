import { Outlet } from 'react-router-dom';
import './App.css'
import Navbar from "./components/Navbar";

function App() {
  return (
    <dic className="App">
      <Navbar />
      <h1>Context API</h1>
      <Outlet />
    </dic>
  )
}

export default App;