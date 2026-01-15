import {BrowserRouter, Route, Routes} from 'react-router'
import SignUpPage from './pages/SignUpPage'
import SignInPage from './pages/SignInPage'
import TaskAppPage from './pages/TaskAppPage'
import {Toaster} from 'sonner'
import ProtectedRoute from './components/auth/ProtectedRoute'
function App() {
  
  return (
    <>
      <Toaster richColors/>
      <BrowserRouter>
        <Routes>
          {/* public route */}
          <Route path='/signup' element={<SignUpPage/>}></Route>
          <Route path='/signin' element={<SignInPage/>}></Route>

          {/* protected routes   */}
          <Route element={<ProtectedRoute/>}>

            <Route path='/' element={<TaskAppPage/>}></Route>
          </Route>
          
        </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
