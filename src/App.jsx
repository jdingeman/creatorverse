import { Routes, Route } from 'react-router';
import Layout from './components/Layout'
import AddCreator from './pages/AddCreator';
import EditCreator from './pages/EditCreator';
import ShowCreators from './pages/ShowCreators';
import ViewCreator from './pages/ViewCreator';
import NotFound from './pages/NotFound';
import './App.css'

function App() {

  return (
    <>
    <Layout>
      <Routes>
        <Route path='add-creator' element={<AddCreator />} />
        <Route path='edit-creator/:id' element={<EditCreator />} />
        <Route path='/' element={<ShowCreators />} />
        <Route path='view-creator/:id' element={<ViewCreator />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
    </>
  )
}

export default App
