
import {Route,Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
import CollectionPage from './pages/CollectionPage'
import { ToastContainer, toast } from 'react-toastify'
function App() {
 

  return (
   <div className =" min-h-screen text-white w-full bg-gray-950">
{/* <button className= "bg-green-400 px-4 py-2 m-5" onClick ={async ()=>{
  const data = await fetchPhotos('dog')
  console.log(data.results);}}>Get Photos</button>


  <button  className= "bg-green-400 px-4 py-2 m-5"
  onClick={async ()=>{
  const data = await fetchVideos('cat')
  console.log(data.videos);
  }}>Get Videos</button> */}
  <Navbar/>
  <Routes>
    <Route path ='/' element ={<HomePage/>}/>
     <Route path ='/collection' element ={<CollectionPage/>}/>
  </Routes>
 <ToastContainer/>
   </div>
  )
}

export default App
