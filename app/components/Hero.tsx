"use client";

import Image from "next/image";

const Hero = ()=>{

  return <div className="h-screen grid place-items-center">
    
   <div>

    <div className="flex flex-col justify-center gap-y-3 font-light capitalize">

      <div className="flex justify-center items-center">

        <Image src="/ig1.jpeg" alt="Lgo" width={400} height={400} className="h-auto w-[160px]"/>
        <span className="absolutetracking-wider">This is a span</span>
<span>This is another span</span>
     
     
     
      </div>
      <h1>Nammee</h1>
      <p>I likeeeeeeeee</p>
    </div>
   </div>



  </div>
}


export default Hero
