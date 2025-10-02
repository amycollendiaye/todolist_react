import react  from 'react'
  export  default function Input({data})
 {
    const {id,name, value,placeholder,type,classe,onChange} =data;
     return (
         <div> 
             <input  value={value} class={classe}  type={type} placeholder={placeholder} name={name} id={id}  onChange={onChange}></input>
         </div>
     )
 }