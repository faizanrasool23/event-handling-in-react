import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  //const [name, setName] = useState("Faizan")
  const [form, setForm] = useState({email:"", phone:"",password:""})

const handleclick= () =>{
alert( "you clicked the  button")
}
const handlemouseover = () =>{
alert( "Hi i  m a mouse over")
}
const handlechange = (e) =>{
//setName(e.target.value)
setForm({...form,[e.target.name]:e.target.value})
console.log(form)
}
  return (
    <>
     
     <div className="button">
      <button onClick={handleclick}>click me</button>
     </div>
     <div className="red" onMouseOver={handlemouseover}>
  Hi my box color is red
</div>
<input type="text"name='email' value={form.name} onChange={handlechange}/>
<input type="text"name='phone' value={form.phone} onChange={handlechange}/>
<input type="text"name='password' value={form.password} onChange={handlechange}/>
    </>
  )
}

export default App
