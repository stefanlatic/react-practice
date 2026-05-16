import { useState } from 'react';
import Card1 from '../utils/Card1'
import Card2 from '../utils/Card2'

function Dashboard() {
      const [counter, setCounter] = useState(0);
    
        const submit= () =>{
            setCounter(counter + 1);
        }
    
  return (

    <>
    <div className='dashboard'>
        <Card1 submit={submit}/>
        <Card2 counter={counter}/>
    </div>
    </>
    
  )
}

export default Dashboard