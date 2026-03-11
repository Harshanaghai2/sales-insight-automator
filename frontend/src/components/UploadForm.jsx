/* eslint-disable no-unused-vars */
// import { useState } from "react"
// import axios from "axios"

// export default function UploadForm(){

// const [file,setFile]=useState(null)
// const [email,setEmail]=useState("")
// const [loading,setLoading]=useState(false)
// const [msg,setMsg]=useState("")

// const submit=async()=>{

// const formData=new FormData()
// formData.append("file",file)
// formData.append("email",email)

// setLoading(true)

// try{

// const res=await axios.post(
// "http://localhost:5000/api/upload",
// formData
// )

// setMsg(res.data.message)

// }catch(err){
// setMsg("Error uploading file")
// }

// setLoading(false)
// }

// return(
// <div>

// <input type="file" onChange={(e)=>setFile(e.target.files[0])}/>

// <input
// type="email"
// placeholder="Recipient Email"
// value={email}
// onChange={(e)=>setEmail(e.target.value)}
// />

// <button onClick={submit}>
// {loading?"Processing...":"Upload"}
// </button>

// <p>{msg}</p>

// </div>
// )
// }


import { useState } from "react"
import axios from "axios"

export default function UploadForm(){

const [file,setFile]=useState(null)
const [email,setEmail]=useState("")
const [loading,setLoading]=useState(false)
const [msg,setMsg]=useState("")
const [summary,setSummary]=useState("")

const submit=async()=>{

const formData=new FormData()
formData.append("file",file)
formData.append("email",email)

setLoading(true)

try{

const res=await axios.post(
"https://sales-insight-automator-qa19.onrender.com/api/upload",
formData
)

setMsg(res.data.message)
setSummary(res.data.summary)

}catch(err){
setMsg("Error uploading file")
}

setLoading(false)
}

return(
<div>

<h2>Sales Insight Automator</h2>

<input
type="file"
onChange={(e)=>setFile(e.target.files[0])}
/>

<br/><br/>

<input
type="email"
placeholder="Recipient Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<button onClick={submit}>
{loading ? "Processing..." : "Upload"}
</button>

<p>{msg}</p>

{summary && (
<div style={{
marginTop:"20px",
padding:"15px",
border:"1px solid #ccc",
borderRadius:"8px"
}}>
<h3>AI Generated Summary</h3>
<p>{summary}</p>
</div>
)}

</div>
)
}