import React, { use, useState } from 'react';
import Banner from '../banner/Banner';
import Card from '../card/Card';
import Response from '../response/Response';
import { toast } from 'react-toastify';
import Resolve from '../resolve/Resolve';
const Cards = ({details}) => {
    const data=use(details)
    // console.log(data);
    
    const[response,setResponse]=useState([]);
    const [resolve,setResolve]=useState([])
    const handleClick=(prog)=>{ 
        const isExist=response.find(f=>f.id==prog.id);
        if(isExist){
          toast("The ticket is already under progression");
         
          return;
               }
                
                toast(`${prog.title} add for completion`)
              const spread=[...response,prog]
       setResponse(spread)   
    }
      const handleButton=(res)=>{
             const resolved=[...resolve,res];
            setResolve(resolved)
            toast(`${res.title} Resolved`)

            const vanish=response.filter(f=>f.id!==res.id);
           setResponse(vanish)

      }
    return (
       <div>
        <Banner countProgress={response.length} countResolve={resolve.length}></Banner>
       <h1 className='max-w-[1400px] mx-auto text-3xl font-bold '>Customer Tickets</h1>
         <div className='max-w-[1400px] mx-auto p-3 my-5 bg-gray-100 md:grid grid-cols-12  '>
            
              <div className='md:col-span-10 md:grid grid-cols-2 '>
                {
            data.map(datum=><Card key={datum.id} datum={datum} handleClick={handleClick} ></Card>)
           }
             
           </div>
           <div className= 'space-y-[20px] md:col-span-2 p-4'>
                 <div>
                    <h1 className='text-2xl font-bold'>Task Status</h1>
                    <div className='space-y-4'> {
                      response.length!==0?
                   response.map(singleProg=><Response key={singleProg.id} single={singleProg} handleButton={handleButton}> </Response>): <h1 className='my-4'>Select a ticket to add to Task Status</h1>
                     
                  }</div>
                    </div>
                  <div>
                    <h1 className='text-2xl font-bold'>Resolve Task</h1>
                    <div className='space-y-5'>
                      { resolve.length!==0?
                        resolve.map(singleRes=><Resolve key={singleRes.id} single={singleRes}></Resolve>): <h1 className='my-4'>No resolved tasks yet.</h1>
                      }
                    </div>
                  </div>
                 
           </div>

        </div>
       </div>
    );
};

export default Cards;