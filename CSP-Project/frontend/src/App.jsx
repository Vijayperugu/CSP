import Home from "./components/user/Home"
import Navabar from "./components/user/Navabar"
import MyComplaints from "./components/user/MyComplaints"
import RegisterComplaint from "./components/user/RegisterComplaint"
import Schemas from "./components/user/Schemas"
import TrackComplaint from "./components/user/TrackComplaint"
import GovernmentSchema from "./components/user/GovermentSchema"
import AuthFile from "./components/user/AuthFile"
import ProtectedRoute from "./components/user/ProtectedRoute"
import { Route,Routes } from "react-router-dom"

const App =()=>{

  return (

    <>
    <Navabar/>
    <Routes>
      <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/auth" element={<AuthFile />}/>
        <Route path="/register" element={<ProtectedRoute><RegisterComplaint /></ProtectedRoute>} />
        <Route path="/my-complaints" element={<ProtectedRoute><MyComplaints /></ProtectedRoute>} />
        <Route path="/schemes" element={<ProtectedRoute><Schemas /></ProtectedRoute>} />
        <Route path="/track" element={<ProtectedRoute><TrackComplaint /></ProtectedRoute>} />
        <Route path="/govt-schema" element={<ProtectedRoute><GovernmentSchema/></ProtectedRoute>}/>
    </Routes>




    {/* <Navabar />
    <Home/> */}
    </>
  )
}

export default App