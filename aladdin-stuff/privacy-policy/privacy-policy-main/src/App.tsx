import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Index from './page/Index'
import NotFound from './page/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Index />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
