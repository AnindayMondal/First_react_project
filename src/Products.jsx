import React, { useState } from 'react'

function Products({naam}) {
  const [a, b] = useState(true);
  return (
    <div className='text-white w-full h-20 bg-zinc-900'>
      <h4 className={`${a === false ? "text-red-600" : "text-blue-600"}`}>{a === false ? "Hello" : "Hey"}</h4>
      <button onClick={()=>b(!a)} className='px-3 py-1 bg-red-500 rounded-md text-small m-2'>change</button>
    </div>
  )
}

export default Products