
import './App.css'
import Navbar from './component/navbar/Navbar'
import Cards from './component/customdata/Cards'
import { Suspense } from 'react'

import Footer from './component/footer/Footer'
 import { ToastContainer } from 'react-toastify';

const url=async()=>{
  const data =await fetch('customData.json');
  const res=  await data.json();
  return res
}

const details=url() 

function App() {
 
  
  return (
    <>
      <Navbar></Navbar>
      
      <Suspense fallback={<div className='max-w-[1400px] flex justify-center gap-4 items-center'><p>Data loading</p><span class="loading loading-bars loading-xl"></span></div>}>
        <Cards details={details}   ></Cards>
      </Suspense>
        <Footer></Footer>
       <ToastContainer />
    </>
  )
}

export default App
