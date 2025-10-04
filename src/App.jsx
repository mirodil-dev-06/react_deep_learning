import React, { useState } from 'react'

const App = () => {
  const [ name, setName ] = useState("")
  const [ age, setAge ] = useState(0);
  return (
    <div>
      <input type="text" onChange={(e) => setName(e.target.value)}/>
      <input type="text" onChange={(e) => setAge(e.target.value)}/>
      <p>Hello my name is {name}, I'm {age} years old</p>
    </div>
  )
}

export default App