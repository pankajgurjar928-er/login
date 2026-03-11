import { useState } from "react"
import axios from "axios"
import Swal from "sweetalert2";


function Login(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const submit = async () => {

await axios.post("http://localhost:5000/register",{
 email,
 password
})
Swal.fire({
  title: "Success",
  text: "User data Saved",
  icon: "success",
  confirmButtonText: "OK" 
});

}

return(

<div className="flex justify-center items-center h-screen bg-gray-200">

<div className="bg-white p-8 rounded shadow w-80">

<h1 className="text-xl font-bold mb-4 text-center">
Register
</h1>

<input
className="border w-full p-2 mb-3"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
className="border w-full p-2 mb-3"
placeholder="Password"
type="password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
className="bg-blue-500 text-white w-full p-2 rounded"
onClick={submit}
>
Submit
</button>

</div>

</div>

)

}

export default Login