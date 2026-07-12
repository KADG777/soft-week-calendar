const {contextBridge,ipcRenderer}=require("electron");
contextBridge.exposeInMainWorld("electronAPI",{minimize:()=>ipcRenderer.send("window:minimize"),close:()=>ipcRenderer.send("window:close"),togglePin:()=>ipcRenderer.invoke("window:pin"),resizeStart:(corner,x,y)=>ipcRenderer.send("resize:start",{corner,x,y}),resizeMove:(x,y)=>ipcRenderer.send("resize:move",{x,y}),resizeEnd:()=>ipcRenderer.send("resize:end")});

