import { BrowserRouter, Route,Routes,Link } from "react-router-dom";
import PostPages from "./pages/Postpages";
import UsersPages from "./pages/UsersPages";


function App() {
    return (
      <BrowserRouter>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand" to='/'>react CRUD</Link>
            <div className="navbar-nav">
                <Link className="nav-link" to='/posts'>post</Link>
                <Link className="nav-link" to='/users'>users</Link>
            </div>
          </div> 
        </nav> 
        <Routes>
          <Route path="/" element={
            <div className="container py-5 text-center">
              <h1>Selamat Datang</h1>
              <p className="lead">Silahkan pilih menu</p>
            </div>
          }/>
            <Route path="/posts" element={<PostPages/>}/>
            <Route path="/Users" element={<UsersPages/>}/>
        </Routes>    
      </BrowserRouter>
    )
}

export default App