
import React, { useState } from 'react'
import Products from './Products'


function App() {
  var [a,b] = useState(1);
  return (
    <>
    <div className="w-full h-screen bg-zinc-700 p-4">
      <div className='w-44 h-32 rounded-xl bg-red-600 p-4 text-white'>
        <h3>{a}</h3>
        <button onClick={()=>b(a+1)} className='px-3 py-1 bg-green-500 rounded-md text-small m-2'>+1</button>
        <button onClick={()=>b(a-1)} className='px-3 py-1 bg-green-500 rounded-md text-small m-2'>-1</button>
      </div>
      <Products naam="value"/>
    </div>
    </>
  )
}

export default App