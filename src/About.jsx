import { useState } from "react"

function About(){
    const[frm,setfrm]=useState({
        name:"",
        age:"",
        city:""
    })

    function datainsert(e){
        const{name,value}=e.target
        setfrm({...frm,[name]:value})
    }
    function datasubmit(e){
        localStorage.setItem('frm',JSON.stringify(frm))
        alert("data save localstorage")

    }


    return(<>

        <form onSubmit={datasubmit}>
            NAME: <input type="text" name="name" onChange={datainsert}/>
            AGE: <input type="number" name="age" onChange={datainsert}/>
            City: <input type="text" name="city" onChange={datainsert} />

            <input type="submit" value='submit' />
        </form>

    </>)
}
export default About