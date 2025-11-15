import { useState } from "react"

function Psw(){
    const[pss,setpss]=useState('****')

    function psw1(){
        const pws=Math.random().toString(36).slice(2,7)
        setpss(pws)

    }

    return(<>
    <h1>{pss}</h1>
    <button onClick={psw1}>password</button>
    </>)
    
}
export default Psw