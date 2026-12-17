export type Location='fortress'|'battlefield'|'desert'|'village'|'forest'|'court'|'river'|'treasury'|'jewel'|'map'|'harbor'|'ruins';
export type Scene={id:number,narration:string,location:Location,time:'day'|'sunset'|'night',action:'march'|'battle'|'observe'|'gather',camera:'orbit'|'push'|'crane'|'tracking',duration:number,seed:number};
const hash=(s:string)=>{let x=2166136261;for(const c of s)x=Math.imul(x^c.charCodeAt(0),16777619);return x>>>0};
const rules:[Location,RegExp][]=[['map',/नक्श|मानचित्र|\bmap\b/i],['jewel',/कोहिनूर|दरिया-ए-नूर|मयूर सिंहासन|diamond|jewel/i],['treasury',/खजान|खज़ान|राजकोष|संदूक|treasury/i],['harbor',/बंदरगाह|जहाज|harbor|ship/i],['ruins',/उजड़|उजड़|वीरान|सुनसान गल|नरसंहार|टूटी दुकान|तबाही/i],['court',/court|darbar|throne|दरबार|सिंहासन|महल|palace/i],['fortress',/fort|castle|किला|किले|गढ़|प्राचीर/i],['river',/river|नदी|नर्मदा|नाव|boat/i],['desert',/\bdesert\b|रेगिस्तान|सहरा|रेत|\bsand\b/i],['forest',/forest|जंगल|वन|tree/i],['village',/village|city|market|गांव|गाँव|बाजार|शहर/i],['battlefield',/battle|war|army|युद्ध|जंग|सेना|सैनिक/i]];
export function parseStory(input:string,minimum=8):Scene[]{const text=input.replace(/^\s*#{1,6}.*$/gm,'').replace(/\*\*/g,'').trim();if(!text)return [];const marks=[...text.matchAll(/(?:^|\n)\s*(?:Scene|सीन|दृश्य)\s*(?:#|:|\.|-)?\s*(\d+)\s*[:.\-–]?\s*/gim)];const chunks=marks.length?marks.map((m,i)=>text.slice((m.index||0)+m[0].length,marks[i+1]?.index??text.length).trim()).filter(Boolean):text.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean);return chunks.map((narration,i)=>{const seed=hash(narration+i);return{id:i+1,narration,location:rules.find(([,re])=>re.test(narration))?.[0]||'village',time:/sunrise|sunset|dawn|सुबह|शाम|सूर्यास्त/i.test(narration)?'sunset':/night|रात/i.test(narration)?'night':'day',action:/attack|fight|clash|हमला|लड़|तलवार/i.test(narration)?'battle':/march|चल|सेना|घुड़सवार/i.test(narration)?'march':/look|watch|देख/i.test(narration)?'observe':'gather',camera:(['orbit','push','crane','tracking'] as const)[seed%4],duration:Math.max(minimum,Math.min(30,Math.round(narration.split(/\s+/).length/2.4))),seed};});}
export const demo=`Scene 1: In 1526 at sunrise, the army marched across the dusty battlefield of Panipat. Thousands of banners moved in the wind.

Scene 2: The commander stood on the ramparts of a sandstone fortress and watched the approaching army.

Scene 3: Inside the royal court the king gathered advisers near the throne to discuss the coming battle.

Scene 4: At sunset, cavalry soldiers crossed the river under a copper sky.

Scene 5: At night, the travelers marched across the silent desert.`;
export const timecode=(v:number)=>`${String(Math.floor(v/60)).padStart(2,'0')}:${String(Math.floor(v%60)).padStart(2,'0')}`;
