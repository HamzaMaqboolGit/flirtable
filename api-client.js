(function(){
  const state={loading:false,error:null,health:null};
  async function request(path,options){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),10000);state.loading=true;state.error=null;try{const response=await fetch(path,{credentials:'include',...options,signal:controller.signal,headers:{'Content-Type':'application/json',...(options&&options.headers||{})}});const body=await response.json().catch(()=>({}));if(!response.ok){const error=new Error(body?.error?.message||`Request failed (${response.status})`);error.status=response.status;error.code=body?.error?.code;throw error}return body}finally{clearTimeout(timer);state.loading=false}}
  async function health(){const value=await request('/api/health');state.health=value;return value}
  window.flirraApi={request,health,state,isSetupRequired:()=>state.health&&!state.health.database?.connected};
})();
