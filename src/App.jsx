// import './App.css'
// import Header from './components/layout/Header'
// import Dashboard from './Pages/Dashboard'



// function App() {

//   return (
//     <>
//        <Dashboard/>
//     </>
//   )
// }

// export default App
import './App.css'
import Header from './components/layout/Header'
import Support from './components/Support/Support'
import Dashboard from './Pages/DashboardPage'
import{Route ,Link,Routes ,Router} from "react-router-dom"
import HeaderPage from './Pages/HeaderSideBar'
import TicketsPage from './Pages/TicketsPage'
import HomePage from './Pages/HomePage'
import DashboardPage from './Pages/DashboardPage'


function App() {

  return (
    <>
<HeaderPage/>
       <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/dashboard' element={<DashboardPage/>} />
        <Route path='/support' element={<Support/>} />
        <Route path='/tickets' element={<TicketsPage/>} />

       </Routes>
    </>
  )
}

export default App
