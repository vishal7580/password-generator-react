import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [password, setPassword] = useState('');
  const [length,setLength] = useState(1)
  const [number,setNumber] = useState(false)
  const [specialChar,setSpecialChar] = useState(false)

  const passwordRef = useRef(null) //input password reference

  const passwordGenerator = useCallback(()=>{
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if(number) {
      str += '0123456789'
    }
    if(specialChar){
      str += '!@#$%^&*(){}'
    }
    // returns a random number between min (inclusive) and max (exclusive)
    function getRandom(min, max) {
      return  Math.floor(Math.random() * (max - min) + min);
    }
    
    for (let i = 0; i < length; i++) {
      const randomIndex = getRandom(0,str.length);
      pass += str.charAt(randomIndex) 
    }
    setPassword(pass)
  },[number,specialChar,length]) //Re-create this function only when these changes

  useEffect(()=> {
    passwordGenerator()
    console.log('Pass Generated...')
  },[number,specialChar,length])

  function copyPassword(){
    navigator.clipboard.writeText(password)
    passwordRef.current.select()
    passwordRef.current.nextElementSibling.classList.add('bg-yellow-500')
    setTimeout(()=>{
      passwordRef.current.nextElementSibling.classList.remove('bg-yellow-500')
    },5000)
  }
  return (
    <div className='h-screen w-screen bg-slate-700 flex justify-center '>
      <div className='mt-10'>
        <p className='text-white font-bold text-center text-xl mb-3 tracking-wide uppercase'>Password Generator</p>
        <div className='passwordbar bg-sky-700 p-3 rounded-md flex justify-between'>
          <input type='text' className='p-2 w-full rounded-md focus:outline-none'
          value={password}
          readOnly={true}
          ref={passwordRef}
           />
          <button className='bg-cyan-500 rounded-md px-3 py-2 text-white ml-3 font-semibold'
          onClick={copyPassword}
          >copy</button>
        </div>

        <div className='flex gap-2 mt-3'>
          <div className='flex items-center gap-2'>
            <input 
            type='range'
             min={1} max={20} 
             value={length} id='length'
             onChange={(event)=> setLength(event.target.value)}
              />
            <label className='text-white' htmlFor='length'>length: {length}</label>
          </div>
          <div  className='flex items-center gap-1'>
            <label className='text-white' htmlFor='number'>number:</label>
            <input type='checkbox'
             checked={number}
             onChange={()=> setNumber((prev)=> !prev)}
              />
          </div>
          <div  className='flex items-center gap-1'>
            <label className='text-white' htmlFor='specialChar'>specialChar:</label>
            <input type='checkbox' 
            value={specialChar} id='specialChar'
            checked={specialChar}
             onChange={()=> setSpecialChar((prev)=> !prev)}
             />
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default App
