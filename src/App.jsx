import Navbar from "./Components/Navbar/Navbar"
import Main from "./Components/Main/Main"
import videoBg from "./assets/video/bg-video.mp4"


function App() {

  return (
    <>
      <div className="container w-full">
        <video src={videoBg} loop autoPlay muted className="w-full overflow-hidden h-[100vh] object-cover brightness-75"></video>
        <div className="content max-w-[80vw] m-auto">
          <Navbar />
          <Main />
        </div>
      </div>
      
    </>
  )
}

export default App
