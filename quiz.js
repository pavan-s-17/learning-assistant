const demoExtras={
 'What is a computer network?':[
  ['A network can let several devices use a shared printer.',['True','False'],0,'Sharing resources is a common purpose of a network.'],
  ['In a network, what is a node?',['A connected device','A type of password','A page in a browser'],0,'Nodes are devices participating in the network.'],
  ['Which is an example of a network resource that can be shared?',['A printer','A device wallpaper','A keyboard shortcut'],0,'A printer can be shared by multiple network devices.'],
  ['Which statement best describes a communication link?',['A path that carries data between nodes','A program that edits photos','A label for a user'],0,'Links provide paths for data to travel.'],
  ['Network protocols help devices follow common communication rules.',['True','False'],0,'Protocols define communication rules and message structure.'],
  ['Which pair of benefits is named in the lesson?',['Data exchange and resource sharing','Longer battery life and brighter screens','Faster typing and larger monitors'],0,'The lesson identifies exchanging data and sharing resources as core network benefits.'],
  ['A phone accessing an online website uses connected networks to:',['Exchange information','Change its screen size','Avoid using an address'],0,'Accessing a website involves sending and receiving information.']],
 'Network types: LAN and WAN':[
  ['Which example is a LAN?',['Home Wi-Fi','A global network spanning countries','A satellite orbit'],0,'A home Wi-Fi network covers a limited local area.'],
  ['Which example is WAN-scale?',['The internet','A single classroom network','A connection between a laptop and mouse'],0,'The internet spans large distances and connects networks.'],
  ['LAN stands for:',['Local area network','Linked address node','Large access number'],0,'LAN means local area network.'],
  ['A school network covering one building is generally local in scope.',['True','False'],0,'A building-sized network is a typical LAN.'],
  ['Which type connects networks across broad geographic areas?',['WAN','LAN','A single device'],0,'WANs connect over broad geographic distances.'],
  ['In the road analogy, highways connecting cities represent a:',['WAN','LAN','Single node'],0,'The analogy uses long-distance highways to represent WAN connections.'],
  ['The internet connects many independent networks.',['True','False'],0,'The internet is a network of interconnected networks.']],
 'How data travels':[
  ['Why is a large message split into packets?',['To send data as smaller units','To erase its destination','To avoid using protocols'],0,'Packet switching carries data in smaller units.'],
  ['A packet may include addressing information.',['True','False'],0,'Addressing information helps guide delivery.'],
  ['What do protocols define?',['Communication rules and formats','The color of network cables','The size of a screen'],0,'Protocols describe how devices communicate.'],
  ['In the book analogy, numbered pages help the receiver:',['Reassemble the message in order','Choose a different book','Remove the address'],0,'Numbering helps put the received pieces back in order.'],
  ['If a network route changes, packets may:',['Use another available path','Stop being data','Turn into addresses'],0,'Packets can be routed along different available paths.'],
  ['Which is the destination clue for packet delivery?',['An address','A wallpaper','A file icon'],0,'Addresses identify the packet destination.'],
  ['A video call can send many small packets continuously.',['True','False'],0,'The lesson uses a video call as an example of ongoing packet transmission.']]
};
export function buildQuestions(topic,count,difficulty='Medium'){
 const requested=Math.max(25,Math.min(50,Number(count)||30)),base=topic.questions||[],extras=(demoExtras[topic.title]||[]).map(([q,options,answer,why])=>({q,options,answer,why}));
 const facts=[...(topic.key||[]),...(topic.concepts||[]),...(topic.chapterContent||'').split(/(?<=[.!?])\s+|\n+/)].map(x=>String(x).trim().replace(/^[-*#\d.)\s]+/, '')).filter(x=>x.length>18&&x.length<700);
 const unique=[...new Set(facts)];
 const pool=topic.sourceType==='User source'?base:[...base,...extras];
 for(const fact of unique){
  const distractors=unique.filter(x=>x!==fact).slice(0,2);if(distractors.length<2)continue;
  const forms=difficulty==='Easy'?['According to this chapter, which statement is correct?','Which idea is stated in the chapter?']:difficulty==='Hard'?['Which conclusion is best supported by this chapter statement?','Which option preserves the precise meaning of this chapter point?']:['Which statement matches a key point in this chapter?','What does the chapter say about this idea?'];
  for(let n=0;n<forms.length;n++)pool.push({q:`${forms[n]} “${fact.slice(0,180)}${fact.length>180?'…':''}”`,options:[fact,distractors[(n)%distractors.length],distractors[(n+1)%distractors.length]],answer:0,why:`This point appears in the chapter: ${fact}`});
 }
 if(!pool.length){const fallback=unique[0]||topic.title;pool.push({q:`Which statement is directly supported by this chapter: “${fallback.slice(0,150)}”?`,options:[fallback,`The chapter contradicts ${fallback.slice(0,100)}`,`This chapter contains no information about ${topic.title}`],answer:0,why:'The answer is based on the chapter text.'});}
 const result=[];for(let i=0;i<requested;i++){const q=pool[i%pool.length];result.push({...q,q:i>=pool.length?`${q.q} (review ${Math.floor(i/pool.length)+1})`:q.q,options:[...q.options],answer:q.answer});}
 return result;
}
export function scoreQuiz(questions,answers){const correct=questions.reduce((n,q,i)=>n+(answers[i]===q.answer?1:0),0);return {correct,total:questions.length,percent:Math.round(correct/questions.length*100),missed:questions.map((q,i)=>answers[i]!==q.answer?{...q,index:i}:null).filter(Boolean)};}
