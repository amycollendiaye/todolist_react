import react  from 'react'
import { Link } from 'react-router-dom'
  export default  function Button ({data})
  {
     const {id,name,type,classels
      
     }=data

    return     (
        <div> 
            <button  type={type} id={id} className={classe}  >{name } </button>

        </div>
    )

  }