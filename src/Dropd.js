import React, { useState } from 'react'
import {App as Dropdown} from './dropdown/App'

const Dropd = () => {
    const [first, setFirst] = useState(true)
  return (
    <div><button onClick={() => {setFirst(first === true  ? false :true)}}>sfsffs</button>
    
    
    {first === true ? <>sfdsdf</> : <Dropdown data={[{"type":"heading","data":"","styles":{}}]} onClose={(e) => {setFirst(true); console.log(e)}} onSave={(e) => {console.log(e); setFirst(true)}} name={"Editor"} />}
    </div>
  )
}

export default Dropd