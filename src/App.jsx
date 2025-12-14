import './App.css'
import {BrowserRouter as Router, Routes, Route} from "react-router";
import PostsList from './pages/PostsList';
import UsersList from './pages/UsersList';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router basename='/f8-React-Day-40'>
      <Navigation/>
      <Routes>
        <Route index element={<PostsList/>}/>
        <Route path="/users" element={<UsersList/>}/>
      </Routes>
    </Router>
  )
}

export default App
