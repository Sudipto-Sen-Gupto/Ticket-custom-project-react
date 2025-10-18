import React from 'react';
import { Calendar } from 'lucide-react';
import { Circle } from 'lucide-react';
const Card = ({datum,handleClick}) => {
    // console.log(datum);
   const {title,description,id,customer,priority,status,createdAt}=datum;
   const Priority=`${priority.toUpperCase()}`
    return (
        <div className='flex'>
            
            <div className='flex-2 py-6 px-3 shadow-lg bg-white rounded-2xl m-3' onClick={()=>handleClick(datum)}>
            <div className='flex justify-between '>
                <h1 className='text-2xl font-bold'>{title}</h1>
                <h1 className={`${status==="In Progress"?"bg-[#F8F3B9]":"bg-[#B9F8CF]"} px-3 rounded-2xl flex items-center`}> <Circle className={`${status==="In Progress"?"bg-[#FEBB0C]":" bg-[#02A53B]"} rounded-full outline-0 m-2`}></Circle>{status}</h1>
            </div>
            <div className='my-4'>
                <p>{description}</p>
            </div>
            <div className='flex justify-between'>
                <div className='mr-5 text-[20px] flex flex-col md:flex-row'>
                    <small className='mr-5'>#{id}</small>
                    <small className={priority==="High"?'text-[#F83044]':priority==="Low"?"text-[#02A53B]":'text-[#FEBB0C]'}>{Priority} PRIORITY</small>
                </div>
                <div className='mr-5 text-[20px] flex flex-col md:flex-row'>
                    <small className='mr-5'>{customer}</small>
                    <small className='flex'> <Calendar />{createdAt}</small>
                </div>
            </div>
        </div>
        </div>
    );
};

export default Card;