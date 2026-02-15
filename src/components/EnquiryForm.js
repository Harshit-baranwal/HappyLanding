import {useState} from "react";
function EnquiryForm(){
 const[data,setData]=useState({name:"",email:"",message:""})
 const handleSubmit=(e)=>{
  e.preventDefault();
  if(!data.name||!data.email||!data.message){
   alert("All fields are required")
   return;
  }
  alert("Enquiry Submitted Successfully")
 }
 return(
  <form onSubmit={handleSubmit}>
   <h2>Enquiry Form</h2>
   <input type="text" placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
   <input type="email" placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
   <textarea placeholder="Message" onChange={(e)=>setData({...data,message:e.target.value})}/>
   <button>Submit</button>
  </form>
 )
}
export default EnquiryForm;