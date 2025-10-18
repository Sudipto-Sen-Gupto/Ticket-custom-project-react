import React from 'react';

const Resolve = ({single}) => {
    return (
        <div className='bg-blue-100 p-4 space-y-2 rounded-2xl text-center'>
           
             <h1 className='text-center font-semibold'>{single.title} </h1><span className='text-green-700 text-[20px] '>✔Resolved</span>
           
           
        </div>
    );
};

export default Resolve;