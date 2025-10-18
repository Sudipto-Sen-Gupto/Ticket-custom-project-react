

const Response = ({single,handleButton}) => {
    
    return (
        <div className='bg-white p-4 space-y-2 rounded-2xl'>
            <h1 className='text-center font-semibold'>{single.title}</h1>
            <button className='text-[20px] bg-[#02A53B] text-white w-full rounded-xl py-1' onClick={()=>handleButton(single)}>Complete</button>
        </div>
    );
};

export default Response;