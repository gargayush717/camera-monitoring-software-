import React,{useState,useEffect} from "react"
import "bootstrap/dist/css/bootstrap.min.css"

export default function MyCams(){

const [view,setView]=useState("all")
const [alert,setAlert]=useState(false)
let video1="/videos/video1.mp4"

useEffect(()=>{
 var x = setTimeout(()=>{
    setAlert(true)
 },10000)
 return ()=>clearTimeout(x)
},[])

function showCams(){
 if(view=="cam1"){
  return <div className="col-12 mb-3">
  <video src={video1} className="w-100" autoPlay muted loop/>
  <p style={{textAlign:"center"}}>Camera 1</p></div>
 }
 else if(view=="cam2"){
  return <div className="col-12 mb-3">
  <video src={video1} className="w-100" autoPlay muted loop/>
  <p style={{textAlign:"center"}}>Camera 2</p></div>
 }
 else if(view=="two"){
  return <>
   {[1,2].map((a)=> <div className="col-md-6 mb-3" key={a}>
   <video src={video1} className="w-100" autoPlay muted loop/>
   <p style={{textAlign:"center"}}>Camera {a}</p></div>)}
  </>
 }
 else if(view=="four"){
  return <>
   {[1,2,3,4].map((n)=> <div className="col-md-6 mb-3" key={n}>
   <video src={video1} className="w-100" autoPlay muted loop/>
   <p style={{textAlign:"center"}}>Camera {n}</p></div>)}
  </>
 }
 else{
  return <>
   {[1,2,3,4,5,6].map((m)=> <div className="col-md-4 mb-3" key={m}>
   <video src={video1} className="w-100" autoPlay muted loop/>
   <p style={{textAlign:"center"}}>Camera {m}</p></div>)}
  </>
 }
}

return <div className="container mt-4">
<h3 style={{marginBottom:"15px"}}>Live Camera Feed</h3>
<div style={{marginBottom:"10px"}}>
<button className="btn btn-outline-primary me-2" onClick={()=>setView("cam1")}>Cam 1</button>
<button className="btn btn-outline-primary me-2" onClick={()=>setView("cam2")}>Cam 2</button>
<button className="btn btn-outline-primary me-2" onClick={()=>setView("two")}>2 cams</button>
<button className="btn btn-outline-primary me-2" onClick={()=>setView("four")}>4 cams</button>
<button className="btn btn-outline-primary me-2" onClick={()=>setView("all")}>All cams</button>
<a href="/dashboard" style={{float:"right"}} className="btn btn-success">Go Dashboard</a>
</div>

<div className="row">{showCams()}</div>

{alert? 
<div className="modal fade show" style={{display:"block",background:"rgba(0,0,0,0.5)"}}>
<div className="modal-dialog modal-dialog-centered">
<div className="modal-content">
<div className="modal-header bg-danger text-white">
<h5 className="modal-title">⚠ Security Alert</h5>
<button type="button" className="btn-close" onClick={()=>setAlert(false)}></button>
</div>
<div className="modal-body">
Some person is moving around at <b>Floor 2 - Server Room</b>
</div>
<div className="modal-footer">
<button className="btn btn-secondary" onClick={()=>setAlert(false)}>Close</button>
</div>
</div>
</div>
</div>
: null}

</div>
}
