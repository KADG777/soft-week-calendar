export {};declare global{interface Window{electronAPI?:{minimize:()=>void;close:()=>void;togglePin:()=>Promise<boolean>;resizeStart:(corner:string,x:number,y:number)=>void;resizeMove:(x:number,y:number)=>void;resizeEnd:()=>void}}}

