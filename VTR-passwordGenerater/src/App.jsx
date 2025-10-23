import { useState, useCallback, useEffect, useRef } from 'react'

import './App.css'

function App() {
 const [lenght, setLenght] = useState(8)
 const [numberAllowed, setNumberAllowed] = useState(false)
 const [charAllowed, setCharAllowed] = useState(false)
 const [password, setPassword] = useState("")

 const passwordRef = useRef(null)

 const passwordGenerater = useCallback(() => {
  let pass = ""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if(numberAllowed) str += "0123466789"
  if(charAllowed) str += "!@#$%^&*-_+=[]{}~'"

  for(let i = 1; i <= lenght; i++) {
    let char  = Math.floor(Math.random() * str.length + 1)
    pass += str.charAt(char)

  }
  setPassword(pass)


 }, [lenght, numberAllowed, charAllowed, setPassword])

 const copyPasswordToClipboard = useCallback(() => {
  passwordRef.current?.select();
  passwordRef.current?.setselectionRange(0, 50)
  window.navigator.clipboard.writeText(password)
 },[password])

 useEffect(() => {
  passwordGenerater()
 }, [lenght, numberAllowed, charAllowed, passwordGenerater])


  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800'>
        <h1 className='text-white text-center my-3'>Password generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text"
          value={password}
          className='outline-none w-full py-1 px-3 '
          placeholder='password'
          readOnly
          ref={passwordRef}
          />
          <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
          onClick={copyPasswordToClipboard}>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex item-center gap-x-1'>
            <input type="range" 
            min={6}
            max={50}
            value={lenght}
            className='cursor-pointer'
            onChange={(e) => {setLenght(e.target.value)}}
            />
            <label>Lenght: {lenght}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
            defaultChecked={numberAllowed}
            id='numberInput'
            onClick={() => {
              setNumberAllowed((prev) => !prev);
            }} />
            <label htmlFor="numberInput">Number</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
            defaultChecked={charAllowed}
            id='characterInput'
            onClick={() => {
              setCharAllowed((prev) => !prev);
            }} />
            <label htmlFor="characterInput">Character</label>
          </div>

        </div>
      </div>

    </>
  )
}

export default App
