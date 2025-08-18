import {create} from "zustand" ; 

type CheckState = {
    check : boolean ; 
    isChecked : (num? : number) => void 
    inital : () => void 
    page? : number  
    theme : boolean | null  
    switchTheme : (bol : boolean) => void 
    inputs : string 
    changeInputs : (str : string) => void 


} ;

export const useCounterStore = create<CheckState>((set) => ({
    page : 1 ,
    check : true , 
    theme : null ,
    inputs : "" , 
    isChecked : () => set((state) => ({
        check : !state.check ,
        // page :num  
    }))  ,
    inital : () => set(() => ( {check : true})),  

    switchTheme : (bol) => set(() => ({theme : bol})),
    
    changeInputs : (str) => set(()=> ({inputs : str}))
})) ;

