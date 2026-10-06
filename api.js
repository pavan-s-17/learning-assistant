let csrfToken='';
export function setCsrfToken(value){csrfToken=value||'';}
export async function api(path,options={}){
 const headers={...(options.body!==undefined?{'content-type':'application/json'}:{}),...(options.headers||{})};
 if(options.csrf!==false&&csrfToken&&options.method&&options.method!=='GET')headers['x-csrf-token']=csrfToken;
 let response;try{response=await fetch(path,{method:options.method||'GET',credentials:'same-origin',headers,body:options.body===undefined?undefined:JSON.stringify(options.body),signal:options.signal});}catch{throw new Error('Cannot reach the Learnly server. Check that it is running and try again.');}
 const result=await response.json().catch(()=>({}));if(!response.ok){const error=new Error(result.error?.message||`Request failed (${response.status}).`);error.status=response.status;error.code=result.error?.code;throw error;}return result;
}
export const get=(path)=>api(path);
export const post=(path,body,options={})=>api(path,{method:'POST',body,...options});
export const put=(path,body)=>api(path,{method:'PUT',body});
export const remove=(path)=>api(path,{method:'DELETE'});
export async function upload(path,file){const headers={'content-type':'application/octet-stream','x-file-name':encodeURIComponent(file.name)};if(csrfToken)headers['x-csrf-token']=csrfToken;let response;try{response=await fetch(path,{method:'POST',credentials:'same-origin',headers,body:file});}catch{throw new Error('Cannot reach the Learnly server. Check that it is running and try again.');}const result=await response.json().catch(()=>({}));if(!response.ok){const error=new Error(result.error?.message||`Request failed (${response.status}).`);error.status=response.status;error.code=result.error?.code;throw error;}return result;}
