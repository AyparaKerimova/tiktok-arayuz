import { Route, Routes } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import VideoLink from "./pages/VideoLink"
import SubmittedPage from "./pages/SubmittedPage"


function App() {


  return (
    <>
      <Routes>
        <Route index element={<LoginPage/>} />
        <Route path="/video-link" element={<VideoLink/>} />
        <Route path="/submitted" element={<SubmittedPage/>} />
      </Routes>
    </>
  )
}

export default App
