import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import logo from "./images/logo.png"
import hero from "./images/hero.jpg"
import game1 from "./images/game1.png"
import game2 from "./images/game2.png"
import game3 from "./images/game3.jpeg"
import game4 from "./images/game4.jpg"
import gold from "./images/gold.png"
import demon from "./images/demon.png"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='w-full h-full'>
        <div className='w-full h-[72px] bg-black flex fixed justify-center'>
          <img src={logo} alt="" width="100"/>
          <div className='w-[60%] h-[72px] bg-black flex justify-center'>
            <ul className='flex gap-[30px] text-amber-50 m-[20px] items-center pl-90'>
                <li><strong>CAREERS</strong></li>
                <li><strong>LICENSING</strong></li>
                <li><strong>PRESS</strong></li>
                <li><strong>FAQ</strong></li>
                <li><strong>FUN</strong></li>
                <li><strong>CONTACT</strong></li>
            </ul>
            </div>
        </div>
     
        <div className="h-[633px] w-[100%] bg-cover flex justify-center items-center bg-center" style={{ backgroundImage: `url(${hero})` }}>
         <div className='text-center'>
         <h1 className='text-5xl font-bold font-sans m-[8px]'>Imangi STUDIOS</h1>
            <p className='text-[20px]'>Creators of Temple Run</p>
       </div>
      </div>
      <h1 className='text-center flex justify-center font-bold text-5xl m-[50px]'>Our Games</h1>
      <div className='h-[911px] w-[100%] flex justify-center'>

<div className='h-[811px] w-[70%] justify-center grid grid-cols-2 grid-rows-2 gap-[90px]'>
  <div className="text-center">
 <img src={game1} className="rounded-2xl w-full" alt="" />  
 <h3 className="mt-6 text-2xl text-gray-600">Temple Run</h3>
 </div>
  <div className="text-center">
 <img src={game2} className="rounded-2xl w-full" alt="" />
 <h3 className="mt-6 text-2xl text-gray-600">Temple Run 2</h3>
</div>
<div className="text-center">
 <img src={game3} className="rounded-2xl w-full" alt="" />
 <h3 className="mt-6 text-2xl text-gray-600">Temple Run: Puzzle Adventure</h3>
 </div>
   <div className="text-center">
 <img src={game4} className="rounded-2xl w-full" alt="" />
 <h3 className="mt-6 text-2xl text-gray-600">Temple Run: Legends</h3>
</div>
</div>
</div>
<div className="h-[680px] w-[100%] flex items-center justify-center">
<div className='h-[580px] w-[70%] justify-center flex grid grid-cols-2 gap-16'>
<div m-0>
<h1 className='font-bold text-5xl mb-[30px]'>We Are <br/> Imangi Studios</h1>
<p><b>IN THE BEGINNING</b>… Imangi Studios was founded by husband and wife team Keith Shepherd and Natalia Luckyanova in 2008 with the goal of creating fun family-friendly games for everyone to enjoy! In 2011 the studio developed the mega-hit Temple Run and in 2013 developed another mega-hit Temple Run 2. Combined, these two games have been downloaded over 2.5 billion times. Imangi Studios has also developed Temple Run: Brave (with Pixar), Temple Run: Oz (with Disney), Max Adventure and Harbor Master.
</p>
<br />
<p><b>TODAY</b>: Imangi has grown out of its startup phase and entered into its next phase, one of growth. Imangi is now led by a team of industry veterans and focused on publishing successful games, developing new Temple Run games, and forming partnerships with other companies.</p>
<br />
<p>This focus on growth has seen Imangi expand in terms of its team size, but also its strategy and scope. Imangi is focused on growing and developing the Temple Run brand through a variety of opportunities including new mobile games (both runner and non-runner) and beyond. Imangi is developing a team and culture that reflects the Temple Run mantra of Fun, Wonder, Danger, and Adventure!</p>
</div>
<div className='w-[350px] h-[650px] m-0'>
  <img src={gold} alt="" />
</div>
</div>
</div>
<div className='w-[100%] h-[550px] flex bg-black justify-center mt-[50px]'>
  <div className='w-[70%] h-[550px] flex justify-center flex grid grid-cols-2 gap-16'>
    <div className="relative -top-[76px] -right-[0px] ml-0">
      <img src={demon} alt="" />
      </div>
      <div className='flex flex-col gap-5 text-white mt-[70px]'>
        <h3 className='text-amber-50 font-bold text-5xl'>Careers</h3>
        <p className='text-amber-50 mt-0'>Come join the most exciting team in the industry!</p>
     <button className="w-[110px] h-[40px] rounded-md bg-white text-gray-400 
hover:bg-black hover:text-white hover:border hover:border-white 
transition duration-300">
  See Careers
</button>
  </div>
  </div>
</div>
<div className='w-[100%] h-[60px] flex justify-center bg-black'>
  <p className='text-amber-50 flex justify-center'>COPYRIGHT © 2026 IMANGI STUDIOS, LLC. ALL RIGHTS RESERVED. | PRIVACY POLICY</p>
</div>
      </div>
    </>
  )
}

export default App
