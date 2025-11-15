import {useRef, useImperativeHandle } from 'react'

export default function ResultModal({ref,reset,targetTime,remaningTime}) {
const dialog=useRef()
    useImperativeHandle(ref, () => {
        return {
            open: () => {
                dialog.current.showModal();
            }
        }
    })
    
    const userLost=remaningTime<=0
    const formatedTimeRemaning=(remaningTime/1000).toFixed(2)
    const score= Math.round((1- remaningTime/(targetTime*1000))*100)
  return (
    <dialog ref={dialog} className='result-modal' >
        <h2>you  {userLost?"lost":`won and your score ${score}`}</h2>

        <p>the target time was <strong>{targetTime} seconds.</strong></p>
        <p>you stopped the timer with <strong>{formatedTimeRemaning} second left.</strong></p>
        <form method='dialog' onSubmit={reset}>
            <button>Close</button>
        </form>
    </dialog>
  )
}
