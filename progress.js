export const defaults={courseId:'computer-networks',passingScore:80,quizLength:30,difficulty:'Medium',pace:'Balanced',theme:'Light',sources:[],currentTopic:0,completed:[],scores:{},attempts:{},weakConcepts:[],activity:[],streak:1};
export function loadState(){return {...defaults};}
export let state=loadState();let remotePersistence=false,saveTimer;
export function setRemotePersistence(enabled){remotePersistence=enabled;}
export function replaceState(value){state={...defaults,...(value||{})};window.dispatchEvent(new CustomEvent('statechange'));}
export function save(){window.dispatchEvent(new CustomEvent('statechange'));if(!remotePersistence)return;clearTimeout(saveTimer);saveTimer=setTimeout(()=>window.learnlyApi?.put('/api/state',{state}).catch(()=>window.dispatchEvent(new CustomEvent('saveerror'))),250);}
export async function flushSave(){clearTimeout(saveTimer);if(remotePersistence&&window.learnlyApi)await window.learnlyApi.put('/api/state',{state});}
export function update(patch){state={...state,...patch};save();}
export function addActivity(text){state.activity=[{text,date:new Date().toLocaleDateString(undefined,{month:'short',day:'numeric'})},...(state.activity||[])].slice(0,8);save();}
export function resetProgress(){state={...state,currentTopic:0,completed:[],scores:{},attempts:{},weakConcepts:[],activity:[]};save();}
