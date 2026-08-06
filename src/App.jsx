import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from './Components/Card'
const App = () => {

  const[userdata,setuserdata]=useState([])
  const[index,setindex] =useState(1)

  const getdata =async ()=>{
   const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
   setuserdata(response.data)
   
  
  }
   useEffect(function(){
     getdata()
   },[index])

  let printuserdata= <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2  -translate-y-1/2 font-semibold '>Loading...</h3>

  if(userdata.length>0)
  {
    printuserdata=userdata.map(function(elem,idx){

     return <div key={idx}>
      <Card elem={elem}/>
     </div>
      
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
     
       <div className='flex h-[82%] flex-wrap gap-4 p-2' >
         {printuserdata}
       </div>
       <div className='flex justify-center gap-6 items-center p-4'>
        <button 
        style={{opacity:index==1?0.5:1}}
        className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={()=>{
          if(index>1){
             setindex(index-1)
              setuserdata([])
          }
        }}>
          Prev
          </button>
          <h4>page {index}</h4>
        <button 
        className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        
        onClick={()=>{
          setuserdata([])
     setindex(index+1)
   
        }}
        >
        
          Next</button>
       </div>
    </div>
  )
}

export default App
