
import TestComponent from "./testComponents";

export default function MobileComponent({num} : {num : number}) {
  return (
    <div className="ml-4 mt-4 mr-4 text-2xl ">
      <ul className="flex flex-col gap-4 text-2x">
        <TestComponent num={num}/>
      </ul>
    </div>
  );
}
