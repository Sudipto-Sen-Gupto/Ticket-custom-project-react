import React from 'react';
import firstbg from '../../assets/vector1.png'

const Banner = ({countProgress,countResolve}) => {
    
    return (
        <div className='my-[20px] max-w-[1400px] mx-auto flex flex-col  gap-6 md:flex-row'>
            <div style={{ background: `linear-gradient(to right, rgba(99,46,227,1), rgba(159,98,242,1)), url(${firstbg}) `,
  backgroundBlendMode: 'overlay' }} className={` w-full md:w-1/2 h-[240px] bg-cover bg-center flex justify-center items-center text-center`}>
          <div>
                <h1 className=' text-white'>In progress</h1>
               <span className='text-white  text-4xl font-semibold'>{countProgress}</span>
          </div>
            </div>
            <div style={{ background: `linear-gradient(to right, rgba(84, 207, 104, 1), rgba(0, 130, 122, 1)), url(${firstbg})`,
  backgroundBlendMode: 'lighten' }}   className={` w-full  md:w-1/2 h-[240px] bg-cover bg-center flex justify-center items-center text-center` }>
            <div>
                <h1 className=' text-white'>Resolved</h1>
               <span className='text-white  text-4xl font-semibold'>{countResolve}</span>
          </div>
            </div>
        </div>
    );
};

export default Banner;