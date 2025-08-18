import Link from "next/link";


interface Label {
    title : string , 
    href : string 
}

export default function TestComponent({ num }: { num: number }) {

  const labels: [Label ,Label , Label , Label] = [{title : "블로그" ,
    href : "/"
  }, {title : "태그" ,
      href : "/tags" 
  } , {title : "프로젝트" ,
    href : "/projects" 
} ,{title : "GitHub" ,
    href : "https://github.com/xodyd123" 
}];

const result = labels.map((item, index) => {
    const isActive = num === index;
    const className = `border-b border-gray-200${isActive ? " text-blue-400" : ""}`;
  
    return (
      <li key={index} className={`${className} h-10`}>
        <Link href={item.href}>
          {item.title}
        </Link>
      </li>
    );
  });

  return <>{result}</>;
}
