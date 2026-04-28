import { useEffect, useState } from 'react'
import Loading from "./components/Loading"
import Home from "./components/Home"

function App() {
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
      const timer = setTimeout(()=>{
        setLoading(false)
      },8000)
      return () => clearTimeout(timer)
    },[])

    return(
      <>
       {loading?<Loading/>:<Home/>}
      </>
    )
}

export default App
