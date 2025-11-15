import  { useRef, useState } from 'react'
import ResultModal from './ResultModal'
export default function TimerChallenge({title,targetTime}) {
    const time=useRef()
    const dialog=useRef()
    const [timeLeft,setTimeLeft]=useState(targetTime*1000)
 const timeStarted= timeLeft>0&&timeLeft<targetTime*1000
 if(timeLeft<=0){
      clearInterval(time.current)
      dialog.current.open()
     


 }
 function resetTimeLeft(){
 setTimeLeft(targetTime*1000)
 }
    function startTimer(){
        time.current=setInterval(()=>{
            setTimeLeft((oldTime)=>{
                    return oldTime-10;
            })
        },10)
    
    }
    function stopTimer(){
        clearInterval(time.current)
         dialog.current.open()
      
    }
  return (
    <>  
      <ResultModal ref={dialog} reset={resetTimeLeft} targetTime={targetTime} remaningTime={timeLeft}/>
    <section className='challenge'>
        <h2>{title}</h2>
      
     
        <p className="challenge-time">
            {targetTime} second{targetTime>1?'s':''}
        </p>
        <p>
            <button onClick={timeStarted?stopTimer:startTimer}>
                {timeStarted?"stop":"Start Challenge"}
            </button>
        </p>
        <p className={timeStarted?"active":undefined}>
            {timeStarted?"Time is runinng":"timer is inactive"}
        </p>
    </section>
    </>
  )
}
