import AuthPage from "./components/auth/AuthPage.jsx";
import {useState} from "react"

function App() {
  const[user, setUser] = useState([])
  

  return <AuthPage 
  setUser={setUser}
  user={user}
  />;
}

export default App;