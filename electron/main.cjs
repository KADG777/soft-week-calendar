const {app,BrowserWindow,ipcMain,screen}=require("electron");
const path=require("path");
let win;
function createWindow(){
 const area=screen.getPrimaryDisplay().workAreaSize;
 win=new BrowserWindow({width:Math.min(1180,area.width-60),height:Math.min(820,area.height-60),minWidth:480,minHeight:340,transparent:true,frame:false,resizable:true,alwaysOnTop:true,skipTaskbar:false,hasShadow:true,backgroundColor:"#00000000",webPreferences:{preload:path.join(__dirname,"preload.cjs"),contextIsolation:true,nodeIntegration:false}});
 win.setAlwaysOnTop(true,"floating");
 win.loadFile(path.join(__dirname,"..","dist-renderer","index.html"));
}
app.whenReady().then(()=>{if(app.isPackaged)app.setLoginItemSettings({openAtLogin:true,path:process.execPath});createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()})});
let resizeState=null;
ipcMain.on("resize:start",(_e,{corner,x,y})=>{if(!win)return;resizeState={corner,x,y,bounds:win.getBounds()}});
ipcMain.on("resize:move",(_e,{x,y})=>{if(!win||!resizeState)return;const s=resizeState,b=s.bounds,dx=x-s.x,dy=y-s.y;let left=b.x,top=b.y,width=b.width,height=b.height;if(s.corner.includes("e"))width=Math.max(480,b.width+dx);if(s.corner.includes("s"))height=Math.max(340,b.height+dy);if(s.corner.includes("w")){width=Math.max(480,b.width-dx);left=b.x+b.width-width}if(s.corner.includes("n")){height=Math.max(340,b.height-dy);top=b.y+b.height-height}win.setBounds({x:Math.round(left),y:Math.round(top),width:Math.round(width),height:Math.round(height)})});
ipcMain.on("resize:end",()=>{resizeState=null});ipcMain.on("window:minimize",()=>win?.minimize());
ipcMain.on("window:close",()=>win?.close());
ipcMain.handle("window:pin",()=>{const next=!win.isAlwaysOnTop();win.setAlwaysOnTop(next,"floating");return next});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit()});



