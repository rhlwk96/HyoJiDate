import {AsyncLocalStorage} from 'node:async_hooks';
import {readFileSync,writeFileSync,renameSync} from 'node:fs';
const ctx=new AsyncLocalStorage();
const file=process.env.AI_BUDGET_FILE||'/tmp/hyojidate-ai-budget.json';
const limit=(k,d)=>{const v=process.env[k];if(v===undefined)return d;const n=Number(v);return Number.isFinite(n)&&n>=0?n:0;};
let state={month:'',day:'',spent:0,dayCalls:0,hours:[],ips:{}};let broken=false;
try{state=JSON.parse(readFileSync(file,'utf8'));if(!Array.isArray(state.hours)||!state.ips||!Number.isFinite(state.spent)||!Number.isFinite(state.dayCalls))throw Error();}catch(e){if(e.code!=='ENOENT')broken=true;}
export class BudgetError extends Error{constructor(message){super(message);this.name='BudgetError';}}
export function withAIRequest(ip,fn){return ctx.run({ip,charged:false},fn);}
export async function paidFetch(kind,url,options){
 const now=Date.now(),day=new Date(now+9*3600000).toISOString().slice(0,10),month=day.slice(0,7),c=ctx.getStore();
 if(broken||!c)throw new BudgetError('AI 비용 보호 기능이 요청을 차단했습니다.');
 if(state.month!==month){state.month=month;state.spent=0;}
 if(state.day!==day){state.day=day;state.dayCalls=0;state.ips={};}
 state.hours=state.hours.filter(t=>now-t<3600000);
 const cost=Math.ceil(1000000*limit(kind==='web'?'AI_WEB_RESERVE_USD':kind==='revise'?'AI_REVISE_RESERVE_USD':'AI_RANK_RESERVE_USD',kind==='web'?0.10:0.05));
 if(cost<=0||state.spent+cost>Math.floor(limit('AI_MONTHLY_BUDGET_USD',5)*1000000)||state.dayCalls>=limit('AI_DAILY_CALL_LIMIT',50)||state.hours.length>=limit('AI_HOURLY_CALL_LIMIT',20)||(!c.charged&&(state.ips[c.ip]||0)>=limit('AI_IP_DAILY_REQUEST_LIMIT',5)))throw new BudgetError('AI 사용 한도에 도달했습니다. 일반 장소 검색은 이용할 수 있습니다.');
 state.spent+=cost;state.dayCalls++;state.hours.push(now);if(!c.charged){state.ips[c.ip]=(state.ips[c.ip]||0)+1;c.charged=true;}
 try{writeFileSync(file+'.tmp',JSON.stringify(state),{mode:0o600});renameSync(file+'.tmp',file);}catch{broken=true;throw new BudgetError('AI 비용 기록 저장 실패로 호출을 차단했습니다.');}
 return fetch(url,options);
}
