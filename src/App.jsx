import { useEffect, useState } from "react";

const App = ()=>{
  let [sec, setSec] = useState(0);
  let [min, setMin] = useState(0);
  let [hour, setHour] = useState(0);
  let [start, setStart] = useState(true)

  let intervalId = null;
  useEffect(()=>{
   if(start){
    intervalId = setInterval(()=>{
    setSec((prev) => prev + 1);
   },1000)
   }
   return () => {
    clearInterval(intervalId)
   } 
  },[start])

  function reset(){
    setStart(false)
    setSec(0)
  }

  return (
    <div>
      <div >
        <span>{hour}  </span>
        <span>{min}  </span>
        <span>{sec}  </span>
      </div>
      <div>
        <span onClick={()=>setStart(true)}>Statrt  </span>
        <span onClick={()=>setStart(false)}>Stop  </span>
        <span onClick={reset}>Reset  </span>
      </div>
    </div>
  )
}

export default App;