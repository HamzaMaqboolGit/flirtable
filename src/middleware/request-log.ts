import type {Request,Response,NextFunction} from 'express';
export function requestLog(req:Request,res:Response,next:NextFunction){const started=Date.now();res.on('finish',()=>console.info(JSON.stringify({event:'http_request',method:req.method,path:req.path,status:res.statusCode,durationMs:Date.now()-started})));next()}
