"use client"
import { useCounterStore } from "@/store/useStore"


export default function InputCompoenent(){

    const inputs = useCounterStore((set) => set.inputs) ;
    const changeInputs = useCounterStore((set) => set.changeInputs);   




    return(
        <div className="ml-4 mr-4 flex items-center  rounded-2xl border-2  border-gray-200 py-6 relative top-4">
        <input onChange={e => changeInputs(e.target.value)} value={inputs} type="text" placeholder=" 포스트를 검색하세요" className="text-lg max-w-[620px] absolute left-9 bg-transparent focus:bg-transparent focus:outline-none"></input>
        <button onClick={() => changeInputs("")}  className="cursor-pointer absolute left-3">
          <svg
            width="16"
            height="16"
            viewBox="0 0 56.966 56.966"
            className="fill-blue-400"
          >
            <path
              xmlns="http://www.w3.org/2000/svg"
              d="M55.146,51.887L41.588,37.786c3.486-4.144,5.396-9.358,5.396-14.786c0-12.682-10.318-23-23-23s-23,10.318-23,23  
            
             s10.318,23,23,23c4.761,0,9.298-1.436,13.177-4.162l13.661,14.208c0.571,0.593,1.339,0.92,2.162,0.92  
             c0.779,0,1.518-0.297,2.079-0.837C56.255,54.982,56.293,53.08,55.146,51.887z M23.984,6c9.374,0,17,7.626,17,17s-7.626,17-17,17 
              s-17-7.626-17-17S14.61,6,23.984,6z"
            ></path>
          </svg>
        </button>
      </div>


    )
}