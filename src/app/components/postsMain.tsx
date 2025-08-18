"use client";
import { useEffect} from "react";
import { useCounterStore } from "@/store/useStore";
import MobileComponent from "./mobileComponent";

export default  function MainPost({ children , num }: { children?: React.ReactNode , num : number }) {
  const check = useCounterStore((state) => state.check);  

  const inital = useCounterStore((state) => state.inital) 

  
  useEffect(()=>{
    inital() ;
  } , [inital]) 

 

  return <>{check ? children  : <MobileComponent num={num}/>}</>;
}


