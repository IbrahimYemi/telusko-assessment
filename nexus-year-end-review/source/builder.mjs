import fs from 'node:fs/promises';
import path from 'node:path';
import {Presentation,PresentationFile} from '@oai/artifact-tool';
import {defineLayoutSlot,fillLayoutSlot,addSlideNumber} from '/Users/ibrahimsarafadeen/.codex/plugins/cache/openai-primary-runtime/presentations/26.1201.11735/skills/presentations/container_tools/native_layout_slots.mjs';
import {makeSpeakerNotesParagraphs,finalizePresentation} from '/Users/ibrahimsarafadeen/.codex/plugins/cache/openai-primary-runtime/presentations/26.1201.11735/skills/presentations/container_tools/artifact_tool_utils.mjs';

const DIR='/tmp/nexus-review';
const SKILL='/Users/ibrahimsarafadeen/.codex/plugins/cache/openai-primary-runtime/presentations/26.1201.11735/skills/presentations';
const E=JSON.parse(await fs.readFile(DIR+'/engine-aggregates.json','utf8'));
const S=JSON.parse(await fs.readFile(DIR+'/spreadsheets.json','utf8'));
const C={navy:'#102C46',blue:'#3B739C',red:'#D51C30',orange:'#F36E21',ink:'#23384A',muted:'#5A6D7D',light:'#F2F5F8',line:'#D8E1E8',white:'#FFFFFF',green:'#23785C',pale:'#EAF0F5'};
const P=Presentation.create({slideSize:{width:1280,height:720}});
P.theme.defaultFont='Arial';
P.theme.colorScheme={name:'Nexus Executive',themeColors:{accent1:C.navy,accent2:C.blue,accent3:C.red,accent4:C.orange,accent5:C.green,accent6:'#8FA6B7',bg1:C.white,bg2:C.light,tx1:C.navy,tx2:C.muted,dk1:'#000000',dk2:C.navy,lt1:C.white,lt2:C.light,hlink:C.blue,folHlink:C.blue}};
const NONE={style:'solid',fill:'none',width:0};
const txt=(s,name,text,x,y,w,h,pt=17,color=C.ink,bold=false,align='left')=>{const q=s.shapes.add({geometry:'textbox',name,position:{left:x,top:y,width:w,height:h},fill:'none',line:NONE});q.text=text;q.text.style={fontSize:pt+'pt',typeface:'Arial',color,bold,alignment:align,verticalAlignment:'top',autoFit:'none',insets:0};return q;};
const rect=(s,x,y,w,h,color,lineColor)=>s.shapes.add({geometry:'rect',position:{left:x,top:y,width:w,height:h},fill:color,line:lineColor?{style:'solid',fill:lineColor,width:1}:NONE});
const rule=(s,x,y,w,color=C.line,h=1)=>rect(s,x,y,w,h,color);
const ellipse=(s,x,y,d,color,stroke='none',sw=0)=>s.shapes.add({geometry:'ellipse',position:{left:x,top:y,width:d,height:d},fill:color,line:{style:'solid',fill:stroke,width:sw}});
const sources={rev:'Markov Games Master, monthly revenue report',target:'Markov Games Master, in-app revenue projections',ret:'Product prioritisation 2026, Overall numbers',api:'Markov Games Engine, November 2026 analytics',status:'Ibrahim, application status update, 6 December 2026',weekly:'Nexus Squad, weekly engineering delivery report, 9–13 November 2026'};
const urls={master:'https://docs.google.com/spreadsheets/d/1v1n_S7CDIqdugheAvVoAWyUPCnE95Bkw5qK8cKhtgFk/edit',product:'https://docs.google.com/spreadsheets/d/1j3ndJhjtu_P0POy0qHIaKek_YbYS0GBCfdB-AkVwcfg/edit',api:'https://markovgamesengine.com/api/v1'};
const noteSource=(sheet,range)=>`${urls.master}, worksheet ${sheet}, ${range}`;
const apiSource=(slug,params,route='/app/sessions/analytics')=>`${urls.api}${route}, app ${slug}, ${params}. Extracted 6 December 2026. App scope and channel are separate from player type.`;
const allNotes=[];const chartSources=[];const chartSlides=[];const tableSlides=[];
function notes(s,cues,ss){s.speakerNotes.text=makeSpeakerNotesParagraphs({cues,sources:ss});allNotes.push({slide:P.slides.items.length,cues,sources:ss});}
const master=P.masters.add('Nexus body master');
rect(master,0,0,12,720,C.red);

const symbolBytes=await fs.readFile('/tmp/nexus-assets/symbol.jpg');
const logoBytes=await fs.readFile('/tmp/nexus-assets/logo.jpg');
master.images.add({blob:symbolBytes.buffer.slice(symbolBytes.byteOffset,symbolBytes.byteOffset+symbolBytes.byteLength),contentType:'image/jpeg',fit:'contain',position:{left:64,top:663,width:24,height:27}});
addSlideNumber(master,{position:{left:1208,top:666,width:35,height:24},style:{fontSize:'10pt',typeface:'Arial',color:C.muted,alignment:'right',insets:0}});
const layout=P.layouts.add('Nexus results');layout.setParentLayoutId(master.id);
const titleSlot=defineLayoutSlot(layout,{name:'Title',type:'title',index:0,position:{left:64,top:66,width:1152,height:58},style:{fontSize:'32pt',typeface:'Arial',color:C.navy,bold:true,insets:0,autoFit:'none'}});
const subtitleSlot=defineLayoutSlot(layout,{name:'Subtitle',type:'subtitle',index:1,position:{left:64,top:132,width:1152,height:55},style:{fontSize:'16.5pt',typeface:'Arial',color:C.muted,insets:0,autoFit:'none'}});
const kickerSlot=defineLayoutSlot(layout,{name:'Brand kicker',type:'body',index:2,position:{left:64,top:24,width:850,height:24},style:{fontSize:'11pt',typeface:'Arial',color:C.muted,bold:true,insets:0}});
function slide(title,subtitle,source){const s=P.slides.add({layoutId:layout.id});s.background.fill=C.white;fillLayoutSlot(s,kickerSlot,'NEXUS SQUAD / 2026 REVIEW');fillLayoutSlot(s,titleSlot,title);fillLayoutSlot(s,subtitleSlot,subtitle);txt(s,'Source footnote','Source: '+source,104,660,1080,42,9.5,C.muted).text.italic=true;return s;}
function panel(s,title,x,y,w){txt(s,'Panel heading',title,x,y,w,30,17,C.navy,true);rule(s,x,y+38,w);}
function metric(s,value,label,x,y,w=340,detail='',color=C.navy){txt(s,'Metric',value,x,y,w,70,43,color,true);txt(s,'Metric label',label,x,y+80,w,52,17,C.navy,true);if(detail)txt(s,'Metric explanation',detail,x,y+143,w,86,16,C.muted);}
function point(s,n,title,body,x,y,w){txt(s,'Priority label',n,x,y,42,35,17,C.orange,true);txt(s,'Panel heading',title,x+53,y,w-53,44,21,C.navy,true);txt(s,'Action detail',body,x+53,y+56,w-53,108,17,C.ink);}
function table(s,values,x,y,width,height,colWidths,pt=16,alignNumbers=false){const t=s.tables.add({rows:values.length,columns:values[0].length,left:x,top:y,width,height,values,columnWidths:colWidths});t.styleOptions={headerRow:false,bandedRows:false};t.borders.assign({style:'solid',fill:C.white,width:1});for(let i=0;i<values.length;i++){t.rows[i].height=height/values.length;for(let j=0;j<values[0].length;j++){const c=t.getCell(i,j);c.fill=i===0?C.navy:(i%2?C.light:C.white);c.text.style={fontSize:pt+'pt',typeface:'Arial',color:i===0?C.white:C.ink,bold:i===0,insets:10,alignment:alignNumbers&&j>0?'right':'left',verticalAlignment:'middle'};}}tableSlides.push(P.slides.items.length);return t;}
function chart(s,type,categories,series,frame,source,opts={}){const c=s.charts.add(type,{position:frame,categories,series:series.map(v=>({...v,values:v.values.map(n=>Number(n.toPrecision(15))),valuesFormatCode:v.valuesFormatCode||opts.format||'0.0'})),hasLegend:series.length>1,legend:{position:'top',overlay:false,textStyle:{typeface:'Arial',fontSize:'13pt',color:C.ink}},chartFill:C.white,plotAreaFill:C.white,chartLine:NONE,plotAreaLine:NONE,barOptions:{direction:'column',grouping:'clustered',gapWidth:110},xAxis:{textStyle:{typeface:'Arial',fontSize:'12.5pt',color:C.ink},line:{style:'solid',fill:C.line,width:1},majorGridlines:null},yAxis:{min:0,textStyle:{typeface:'Arial',fontSize:'12pt',color:C.muted},numberFormatCode:opts.format||'0.0',line:NONE,majorGridlines:{style:'solid',fill:C.line,width:1}},dataLabels:{showValue:!!opts.labels,showSeriesName:false,showCategoryName:false,showLegendKey:false,showPercent:false,showBubbleSize:false,position:'outEnd',numberFormatCode:opts.format||'0.0',numberFormatSourceLinked:false,textStyle:{typeface:'Arial',fontSize:'13pt',color:C.navy,bold:true}},...opts});chartSources.push(source);chartSlides.push(P.slides.items.length);return c;}
const nf=n=>Math.round(n).toLocaleString('en-GB');const pct=n=>(100*n).toFixed(1)+'%';const mn=n=>'₦'+(n/1e6).toFixed(2)+'M';
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const revRows=S['MOM Rev 2026'].values;const rm=revRows[2].slice(1,12),rw=revRows[3].slice(1,12),rf=revRows[12].slice(1,12);
const rev25=S['MOM Rev 2025'].values;const w25=rev25[2].slice(1,12);const f25=rev25[9].slice(1,12).map(x=>typeof x==='number'?x:0);
const p=E.apps['2canplay'],f=E.apps['fifty-fifty'],th=E.apps['treasure-hunt'];
const ps=p.novComputed,fstats=f.novAnalytics.summary;

// 1. Cover: adapted Nexus identity, fully editable hub graphic.
{
const s=P.slides.add();s.background.fill=C.white;
rect(s,0,0,18,720,C.red);rect(s,742,0,538,720,C.navy);
s.images.add({blob:logoBytes.buffer.slice(logoBytes.byteOffset,logoBytes.byteOffset+logoBytes.byteLength),contentType:'image/jpeg',fit:'contain',position:{left:64,top:38,width:300,height:74}});
txt(s,'Kicker','NEXUS SQUAD',64,163,620,30,17,C.muted,true);
txt(s,'Title','2026 Year-End\nExecutive Review',64,216,640,167,44,C.navy,true);
txt(s,'Subtitle','Application performance and priorities',64,399,630,42,21,C.ink);
rect(s,64,467,56,5,C.orange);
txt(s,'Presenter','Ibrahim Opeyemi Sarafadeen',64,500,640,40,23,C.navy,true);
txt(s,'Role','Squad Lead / Engineering Lead\nNexus Squad, Squads 4 & 6',64,547,635,65,17,C.muted);
txt(s,'Date','6 December 2026',64,650,620,27,13,C.muted).text.italic=true;
ellipse(s,855,205,310,'none','#37576F',2);ellipse(s,890,240,240,'none','#66879F',2);ellipse(s,916,266,188,'#21445F');
txt(s,'Nexus mark','NEXUS',902,323,216,50,32,C.white,true,'center');txt(s,'Nexus subtitle','SQUADS 4 & 6',902,379,216,25,12,'#CEE0ED',false,'center');
for(const [x,y,c]of[[850,183,C.red],[1170,183,C.orange],[850,535,C.blue],[1170,535,C.blue]])ellipse(s,x-18,y-18,36,c,C.white,3);
txt(s,'Cover scope','2CanPlay     Fifty-Fifty\nTreasure Hunt     Ultimate Challenge',781,582,459,67,15,C.white,false,'center');
txt(s,'Coverage','JANUARY–NOVEMBER ACTUALS',780,662,460,24,11,'#CEE0ED',true,'center');
notes(s,['My review covers the four applications I lead in Nexus. I will show what we delivered, how the measurable products performed, and where we should focus next.','The historical financial story uses only the supplied spreadsheets. October-onward engine data adds a separate view of actual play, VAS mix and mobile adoption.'],['Design reference: Nexus Squad Weekly Engineering Delivery Report, week ending 02 October 2026. Adapted navy/red/orange palette, VDL identity and hub motif.','Reporting cutoff: 30 November 2026. Current release statuses: Ibrahim, 6 December 2026.']);
}

// 2. Opening outcome and decisions.
{
const s=slide('Web growth leads; mobile adoption needs focus','Three applications are live. Ultimate Challenge has completed development and is in TestFlight',sources.rev+'; '+sources.api+'; '+sources.status);
metric(s,mn(sum(rm)+sum(rw)+sum(rf)),'Reported in-app revenue',64,229,342,'January–November across 2CanPlay web/mobile and the Fifty-Fifty line');
metric(s,'49 / 5','November mobile active players',456,229,342,'2CanPlay / Fifty-Fifty, measured by recorded mobile sessions');
metric(s,'3 live','Applications in production',848,229,342,'2CanPlay, Fifty-Fifty and Treasure Hunt');
rule(s,64,500,1152);txt(s,'Executive priority','Prioritise mobile activation and validate VAS session outcomes',64,532,1120,48,24,C.navy,true);
txt(s,'Executive explanation','Keep Ultimate Challenge behind explicit QA and production readiness gates',64,588,1120,35,17,C.muted);
notes(s,['The revenue figure is a commercial view of the reported lines, including web. It is not mobile-only revenue or total VAS service revenue.','The release progress is real, but measured mobile adoption remains small. The next phase needs acquisition and retention ownership alongside engineering delivery.'],[noteSource('MOM Rev 2026','B3:L4 and B13:L13'),apiSource('2canplay and fifty-fifty','from=2026-11-01, to=2026-11-30, channel=mobile'),'Application release status supplied by Ibrahim in this conversation.']);
}

// 3. Scope and status.
{
const s=slide('Four applications, with distinct next priorities','Current portfolio status as confirmed on 6 December 2026',sources.status+'; Product prioritisation 2026, Product Status');
table(s,[['Application','Current position','Next management priority'],['2CanPlay','Live; engine migration completed','Rebuild mobile activation and repeat play'],['Fifty-Fifty','Web and mobile in production','Convert release into regular-player adoption'],['Treasure Hunt','In production; very small measured audience','Run a controlled acquisition pilot'],['Ultimate Challenge','Unity C#; development complete; TestFlight','Finish QA environment and production readiness']],64,219,1152,365,[228,422,502],16);
txt(s,'Status qualification','Ultimate Challenge has no production revenue or engagement baseline in this review',64,606,1152,30,17,C.muted);
notes(s,['The four products are at different stages, so they need different performance expectations. We should measure established products on adoption and economics, and measure Ultimate Challenge on release readiness until production begins.','Ibrahim’s current status update supersedes the spreadsheet’s older In Development label for Ultimate Challenge.'],[`${urls.product}, Product Status, rows 4–16, 62–71 and 91–93`,'Ibrahim: 2CanPlay mobile downtime 24 October–13 November due to engine migration; Fifty-Fifty mobile and Treasure Hunt in production; Ultimate Challenge in TestFlight, developer setting up internal QA and production environments.']);
}

// 4. YTD commercial snapshot.
{
const s=slide('Reported in-app revenue reached ₦15.64M','2CanPlay web contributes 75.5% of the reported commercial scope',sources.rev+'; January–November 2026');
panel(s,'Revenue by reported line (₦M)',64,210,700);
chart(s,'bar',['2CanPlay web','2CanPlay mobile','Fifty-Fifty'],[{name:'Revenue (₦M)',values:[sum(rw)/1e6,sum(rm)/1e6,sum(rf)/1e6],fill:C.navy}],{left:64,top:264,width:700,height:350},noteSource('MOM Rev 2026','B3:L4 and B13:L13'),{labels:true,format:'0.00',barOptions:{direction:'bar',grouping:'clustered',gapWidth:90}});
panel(s,'Like-for-like annual context',817,210,399);
txt(s,'YoY metric','+118.9%',817,282,399,70,38,C.navy,true);txt(s,'YoY label','2CanPlay web vs Jan–Nov 2025',817,359,399,65,17,C.ink);
txt(s,'YoY metric','+307.5%',817,450,399,70,38,C.navy,true);txt(s,'YoY label','Fifty-Fifty vs Jan–Nov 2025',817,528,399,65,17,C.ink);
notes(s,['2CanPlay web generated ₦11,812,910, mobile generated ₦3,254,900 and the Fifty-Fifty line generated ₦572,900. The sum is ₦15,640,710.','The 2025 comparable web figure is ₦5,397,078 and Fifty-Fifty is ₦140,598. 2CanPlay mobile launched in December 2025, so a Jan–Nov year-on-year growth percentage would be inappropriate.','Treasure Hunt has no supplied historical revenue series. Ultimate Challenge is pre-production. Fifty-Fifty’s spreadsheet line is not explicitly split into mobile and web, so it must not be labelled mobile revenue.'],[noteSource('MOM Rev 2026','B3:L4 and B13:L13'),noteSource('MOM Rev 2025','B3:L4 and B10:L10'),'Web share: 11,812,910 / 15,640,710. Year-on-year changes use the same Jan–Nov periods.']);
}

// 5. Half-year comparison.
{
const s=slide('H2 revenue pace diverged across products','Monthly averages make January–June comparable with July–November',sources.rev+'; raw totals and method in appendix');
panel(s,'Average monthly reported revenue (₦000)',64,210,730);
chart(s,'bar',['2CanPlay mobile','2CanPlay web','Fifty-Fifty'],[{name:'H1: Jan–Jun',values:[sum(rm.slice(0,6))/6e3,sum(rw.slice(0,6))/6e3,sum(rf.slice(0,6))/6e3],fill:C.navy},{name:'H2 to date: Jul–Nov',values:[sum(rm.slice(6))/5e3,sum(rw.slice(6))/5e3,sum(rf.slice(6))/5e3],fill:C.blue}],{left:64,top:258,width:730,height:366},noteSource('MOM Rev 2026','B3:L4 and B13:L13'),{format:'0.0',labels:true});
panel(s,'Change in monthly average',839,210,377);
for(const [i,v,l]of[[0,'−29.6%','2CanPlay mobile'],[1,'+46.8%','2CanPlay web'],[2,'+250.9%','Fifty-Fifty']]){txt(s,'Rate',v,839,270+i*115,377,58,32,C.navy,true);txt(s,'Rate label',l,839,330+i*115,377,34,16,C.muted);}
notes(s,['H1 spans six months and H2 spans five reported months. Comparing raw totals would penalise H2 simply for being shorter. These rates use monthly averages and do not forecast December.','H1 totals recompute from the monthly revenue worksheet. Other summary tabs give slightly different H1 figures, so they are not mixed into this comparison.','Monthly averages describe pace rather than a causal experiment. Launch timing, migration and channel mix affect the result.'],[noteSource('MOM Rev 2026','B3:L4 and B13:L13'),'H1 totals: mobile ₦2,051,000, web ₦5,314,000, Fifty-Fifty ₦146,000. H2 Jul–Nov totals: ₦1,203,900, ₦6,498,910, ₦426,900. Average = total / months. Change = H2 monthly average / H1 monthly average − 1.']);
}

// 6. Revenue targets.
{
const s=slide('November revenue reached 26–32% of target','2CanPlay’s target covers both web and mobile revenue',sources.target+'; November 2026');
panel(s,'Target attainment',64,210,660);
chart(s,'bar',['2CanPlay','Fifty-Fifty'],[{name:'Actual / target',values:[2600700/10000000,177800/550000],fill:C.blue}],{left:64,top:280,width:660,height:260},noteSource('Actual & Target','K4:M4 and K6:M6'),{labels:true,format:'0.0%',barOptions:{direction:'bar',grouping:'clustered',gapWidth:100},xAxis:{min:0,max:1,numberFormatCode:'0%',textStyle:{typeface:'Arial',fontSize:'12pt',color:C.muted},majorGridlines:{style:'solid',fill:C.line,width:1}},yAxis:{min:0,max:1,majorUnit:0.25,numberFormatCode:'0%',textStyle:{typeface:'Arial',fontSize:'12pt',color:C.muted},majorGridlines:{style:'solid',fill:C.line,width:1}}});
table(s,[['November','Actual','Target'],['2CanPlay','₦2.60M','₦10.00M'],['Fifty-Fifty','₦177.8K','₦550.0K']],768,251,448,237,[164,142,142],15,true);
txt(s,'Target implication','Agree the acquisition and retention assumptions behind the next targets',768,526,448,90,20,C.navy,true);
notes(s,['2CanPlay finished ₦7,399,300 below its ₦10M November target. Fifty-Fifty finished ₦372,200 below its ₦550K target.','These are spreadsheet projections/targets. The supplied material does not establish an approved operating budget or the acquisition spend needed to achieve them.','My recommendation is to agree targets jointly with Product and Growth, supported by an activation and repeat-use plan.'],[noteSource('Actual & Target','K4:M4 and K6:M6'),'2CanPlay actual 2,600,700 / 10,000,000 = 26.007%. Fifty-Fifty actual 177,800 / 550,000 = 32.3273%.']);
}

// 7. Retention.
{
const s=slide('Repeat use remains a priority for 2CanPlay','Reported retention snapshots compare H1 with the November year-to-date view',sources.ret+'; H1 and November snapshots, not H2 cohort retention');
panel(s,'DAU / MAU',64,210,618);
chart(s,'bar',['Web','Mobile'],[{name:'H1 snapshot',values:[0.0413,0.0287],fill:C.navy},{name:'November snapshot',values:[0.049,0.03],fill:C.blue}],{left:64,top:267,width:618,height:335},`${urls.product}, Overall numbers, D5:D6 and F5:F6`,{labels:true,format:'0.00%',yAxis:{min:0,max:0.06,numberFormatCode:'0%',textStyle:{typeface:'Arial',fontSize:'12pt',color:C.muted},majorGridlines:{style:'solid',fill:C.line,width:1}}});
panel(s,'D7 / D30 retention',732,210,484);
table(s,[['2CanPlay','H1','November'],['Web D7','0.51%','0.28%'],['Web D30','0.28%','0.24%'],['Mobile D7','1.34%','1.34%'],['Mobile D30','0.39%','0.38%']],732,268,484,285,[200,142,142],15,true);
txt(s,'Retention implication','Prioritise return-to-play experiments alongside acquisition',732,578,484,55,17,C.navy,true);
notes(s,['The snapshots show modest stickiness and very low long-term retention. A larger install or registered-user count will not solve repeat-use performance on its own.','These metrics come from the spreadsheet, not the new engine. The underlying cohort method is not specified, so they are presented as reported snapshots and are not recomputed as H2 retention.','Use segmented D7 cohorts for future experiments, with a shared event definition and cohort window agreed before launch.'],[`${urls.product}, Overall numbers, D5 and F5 for 2CanPlay web; D6 and F6 for mobile`,'Values reported as percentages in text cells. DAU/MAU is a stickiness measure, not D7 or D30 cohort retention.']);
}

// 8. Engagement scorecard.
{
const s=slide('November establishes a usable engagement baseline','Active players had at least one recorded started session during the month',sources.api+'; all recorded channels');
table(s,[['Application','Active players','Sessions','Sessions / active','Completed'],['2CanPlay',nf(ps.unique_players_count),nf(ps.total_sessions),(ps.total_sessions/ps.unique_players_count).toFixed(2),'10.6%'],['Fifty-Fifty',nf(fstats.unique_players_count),nf(fstats.total_sessions),(fstats.total_sessions/fstats.unique_players_count).toFixed(2),'16.2%'],['Treasure Hunt','4','9','2.25','9 of 9']],64,221,1152,283,[263,217,211,251,210],17,true);
point(s,'01','Measure actual play','Exclude migration-created and imported records from acquisition claims',64,541,555);
point(s,'02','Read outcomes by segment','Session completion is a technical status, with different VAS and regular patterns',673,541,543);
notes(s,['Player counts are unique within each application and month. We do not add them up and call the result unique people across the portfolio.','The player directory mixes current inventory and lifetime metrics with period activity. I use period-active players and the date-filtered analytics route, and do not call imported records new customer acquisition.','2CanPlay monthly session totals sum four nonoverlapping weekly requests because a single large monthly analytics request timed out. Active-player counts come from the full-month directory summary, not a sum of weekly unique users.','Treasure Hunt’s nine sessions cannot establish product-market fit or reliable quality rates.'],[apiSource('2canplay','November 1–7, 8–14, 15–21, 22–30; monthly active players from /app/players'),apiSource('fifty-fifty and treasure-hunt','from=2026-11-01, to=2026-11-30'),'Definition verified in GameSession::scopePlayed: started_at is not null. Completion = status completed / started sessions.']);
}

// 9. Segment reach vs activity.
{
const s=slide('VAS dominates reach; regular players add depth','November 2026, 2CanPlay and Fifty-Fifty across recorded channels',sources.api+'; classification uses is_vas_player');
panel(s,'Share of active players',64,210,550);panel(s,'Share of started sessions',666,210,550);
const base={labels:true,format:'0.0%',barOptions:{direction:'column',grouping:'stacked',overlap:100,gapWidth:120},dataLabels:{showValue:true,showSeriesName:false,showCategoryName:false,showPercent:false,showLegendKey:false,showBubbleSize:false,position:'center',numberFormatCode:'0.0%',numberFormatSourceLinked:false,textStyle:{typeface:'Arial',fontSize:'12pt',color:C.white,bold:true}},yAxis:{min:0,max:1,majorUnit:0.25,numberFormatCode:'0%',textStyle:{typeface:'Arial',fontSize:'12pt',color:C.muted},majorGridlines:{style:'solid',fill:C.line,width:1}}};
chart(s,'bar',['2CanPlay','Fifty-Fifty'],[{name:'VAS',values:[44870/45631,8467/8553],fill:C.navy},{name:'Regular',values:[761/45631,86/8553],fill:C.blue,dataLabels:{...base.dataLabels,showValue:false,textStyle:{typeface:'Arial',fontSize:'12pt',color:C.white,bold:true}}}],{left:64,top:263,width:550,height:340},apiSource('2canplay and fifty-fifty','November 2026; period-active players by player_type. 2CanPlay counts from /app/players full-month summary'),{...base,yAxis:{...base.yAxis,max:1.12}});
txt(s,'Regular player share','1.7%',212,311,60,24,12,C.blue,true,'center');txt(s,'Regular player share','1.0%',453,311,60,24,12,C.blue,true,'center');
chart(s,'bar',['2CanPlay','Fifty-Fifty'],[{name:'VAS',values:[149032/176165,16895/21473],fill:C.navy},{name:'Regular',values:[27133/176165,4578/21473],fill:C.blue}],{left:666,top:263,width:550,height:340},apiSource('2canplay and fifty-fifty','November 2026; started sessions by player_type'),base);
txt(s,'Base labels','Player bases: 45,631 / 8,553',64,616,550,25,12,C.muted);txt(s,'Base labels','Session bases: 176,165 / 21,473',666,616,550,25,12,C.muted);
notes(s,['2CanPlay regular players are 1.7% of active players but generate 15.4% of sessions. Fifty-Fifty regular players are 1.0% of active players but generate 21.3% of sessions.','VAS and regular describe player classification, while web/mobile describe channels. A VAS player can use mobile. These two dimensions must remain separate.','The tiny regular-player shares are labelled on the next slide with exact counts so they are not lost in the chart. Flags reflect the extraction-time classification, not a reconstructed historical classification timeline.'],[apiSource('2canplay','November 2026, player_type=vas and regular, /app/players'),apiSource('fifty-fifty','November 2026, analytics summary vas_players_count and regular_players_count'),'Player shares sum to 100% within each app. Session shares sum to 100% within each app.']);
}

// 10. Engagement depth, with instrumentation caveat.
{
const s=slide('Regular players record more repeat sessions','The VAS completion-status pattern needs validation before it becomes a product target',sources.api+'; November 2026');
panel(s,'Sessions per active player',64,210,654);
chart(s,'bar',['2CanPlay','Fifty-Fifty'],[{name:'VAS',values:[149032/44870,16895/8467],fill:C.navy},{name:'Regular',values:[27133/761,4578/86],fill:C.blue}],{left:64,top:264,width:654,height:350},apiSource('2canplay and fifty-fifty','November 2026; sessions / unique active players by classification. 2CanPlay active counts from /app/players full-month summary'),{labels:true,format:'0.0'});
panel(s,'Recorded completion status',766,210,450);
table(s,[['Application','VAS','Regular'],['2CanPlay','0.02%','68.8%'],['Fifty-Fifty','0.18%','75.2%']],766,269,450,215,[200,125,125],15,true);
txt(s,'Interpretation','Audit the VAS session lifecycle and event mapping before attributing these rates to customer experience',766,519,450,111,19,C.navy,true);
notes(s,['There is a clear difference in recorded session intensity. We should protect the high-engagement regular cohort while widening its reach.','Completion is status completed, not a direct measure of satisfaction, churn or payment success. VAS sessions may follow a different lifecycle or integration path. The evidence supports an instrumentation audit, not a claim that virtually every VAS customer failed.','2CanPlay recorded 33 VAS completed sessions out of 149,032 and 18,671 regular completed out of 27,133. Fifty-Fifty recorded 31 VAS completed out of 16,895 and 3,443 regular completed out of 4,578.','Regular player bases are 761 for 2CanPlay and 86 for Fifty-Fifty. These samples and channel mixes differ.'],[apiSource('2canplay and fifty-fifty','November 2026, total and player_type=regular'),'VAS completed = total completed − regular completed. 2CanPlay total completed 18,704; Fifty-Fifty total completed 3,474.']);
}

// 11. Channel-level mobile adoption.
{
const s=slide('Mobile usage remains a small share of activity','Both applications are live, but the engine records predominantly web play',sources.api+'; November 2026, channel=mobile');
table(s,[['Mobile channel','Active players','Sessions','Share of app sessions'],['2CanPlay','49','408','0.23%'],['Fifty-Fifty','5','31','0.14%']],64,227,1152,243,[327,245,245,335],20,true);
point(s,'01','Measure the activation funnel','Track store visits, installs, verified accounts and first completed game by build',64,514,554);
point(s,'02','Verify real-user adoption','Separate internal QA accounts and validate mobile channel tagging',673,514,543);
notes(s,['The five Fifty-Fifty mobile players are all classified regular. 2CanPlay mobile has nine VAS and forty regular active players.','These are recorded mobile-channel accounts, not app-store installs or confirmed external customers. The supplied analytics does not separately identify internal QA accounts.','Treasure Hunt exposes only web sessions in the current engine data, so no mobile-adoption claim is made for it.','Mobile session shares: 408/176,165 and 31/21,473. Users who play both web and mobile count in both channel audiences, so channel-active totals should not be summed.'],[apiSource('2canplay and fifty-fifty','from=2026-11-01, to=2026-11-30, channel=mobile'),'Channel tagging verified in dashboard HTTP integration: X-Request-Channel, plus separate player-type filters.']);
}

// 12. 2CanPlay mobile recovery.
{
const s=slide('2CanPlay mobile needs a recovery plan','Reported migration downtime: 24 October–13 November; first new-engine mobile session observed 17 November',sources.rev+'; '+sources.api+'; downtime supplied by Ibrahim');
panel(s,'Recorded mobile sessions, 17–30 November',64,210,710);
const trend=p.novMobile.activity_trend;
chart(s,'line',trend.map(x=>x.date.slice(8)),[{name:'Mobile sessions',values:trend.map(x=>x.sessions),line:{style:'solid',fill:C.red,width:3},marker:{symbol:'circle',size:5,fill:C.red}}],{left:64,top:268,width:710,height:328},apiSource('2canplay','November 2026, channel=mobile; daily activity trend'),{format:'0',hasLegend:false,lineOptions:{smooth:false}});
panel(s,'Reported mobile revenue',826,210,390);
table(s,[['2026','Revenue'],['September','₦292.0K'],['October','₦141.0K'],['November','₦30.9K']],826,269,390,263,[185,205],17,true);
txt(s,'Recovery context','November revenue is 89.4% below September',826,564,390,61,20,C.navy,true);
notes(s,['The outage is a user-confirmed operational fact. Monthly revenue alone cannot quantify revenue lost specifically to that outage because campaign activity, traffic and purchase behaviour also changed.','The restoration date supplied is 13 November, while the first mobile-channel session in the new engine is 17 November. That is a tracking observation, not proof the app remained unavailable through 16 November.','The new engine has no October mobile sessions. Pre-engine periods must not be interpreted as zero actual historical engagement.','Proposed recovery actions: verify install-to-play telemetry, reactivate existing customers, review purchase friction and monitor a clean 30-day cohort.'],[noteSource('MOM Rev 2026','J3:L3'),apiSource('2canplay','November 2026, channel=mobile'),'Ibrahim’s downtime statement: 24 October–13 November due to engine migration. Revenue change: 30,900 / 292,000 − 1.']);
}

// 13. Fifty-Fifty segment growth.
{
const s=slide('Fifty-Fifty growth is concentrated in VAS','October and November are both covered by this application’s new-engine data',sources.api+'; October and November 2026');
table(s,[['Active-player segment','October','November','Change'],['VAS','2,935','8,467','+188.5%'],['Regular','301','86','−71.4%'],['All players','3,236','8,553','+164.3%']],64,219,729,284,[300,137,137,155],17,true);
panel(s,'What this means',844,210,372);
txt(s,'Fifty-Fifty implication','Expand the regular audience while protecting its repeat play',844,274,372,132,24,C.navy,true);
txt(s,'Fifty-Fifty evidence','Regular sessions grew from 4,147 to 4,578 despite fewer active regular players',844,442,372,117,17,C.muted);
txt(s,'Fifty-Fifty mobile distinction','Mobile remains an early baseline: five recorded active players in November',64,554,729,71,20,C.navy,true);
notes(s,['The overall active-player increase looks strong, but segmentation changes the management decision. The increase comes from VAS, while the regular audience contracts.','Regular sessions rose 10.4% on a smaller player base. That can reflect a committed core, concentration in a few players, or internal/test activity. Validate the cohort before scaling spend.','Historical revenue for the Fifty-Fifty line was ₦180,100 in October and ₦177,800 in November, a 1.3% decline. Growing session volume did not translate automatically into higher reported revenue. This is an association, not a causal attribution.'],[apiSource('fifty-fifty','October 2026 and November 2026 analytics summaries'),noteSource('MOM Rev 2026','K13:L13'),'VAS change = 8,467/2,935−1. Regular change = 86/301−1. All-player change = 8,553/3,236−1.']);
}

// 14. Treasure Hunt early adoption.
{
const s=slide('Treasure Hunt needs an acquisition pilot','Production status is confirmed; current observed usage is too small to judge demand',sources.api+'; '+sources.status);
metric(s,'4','November active players',64,230,333,'All four are regular players');metric(s,'9','November started sessions',465,230,333,'All sessions use the web channel');metric(s,'7','October active players',866,230,333,'31 sessions in a partial observation window');
rule(s,64,510,1152);txt(s,'Pilot recommendation','Launch a small, measurable campaign before increasing investment',64,545,1152,45,24,C.navy,true);
txt(s,'Pilot measures','Measure external first-play conversion, D7 return and payment completion',64,601,1152,33,17,C.muted);
notes(s,['Treasure Hunt is in production, but we should be candid about the very small engine audience. Nine completed sessions out of nine in November is not evidence of broad quality or demand.','The first observed October session is on 27 October. Comparing the partial October window with November as a growth rate would be misleading.','No VAS sessions appear in October or November. No November app-scoped financial rows were returned. These observations do not establish total commercial revenue outside this engine.','A proposed pilot should identify external accounts separately from QA and agree acquisition spend only after the first-play funnel is visible.'],[apiSource('treasure-hunt','October 2026 and November 2026; November player classification regular'),apiSource('treasure-hunt','from=2026-11-01, to=2026-11-30, app_id=716fa5ff-af89-43d0-a58b-41e0c5b39eb0','/app/finance/report'),'User-confirmed production status, 6 December 2026.']);
}

// 15. Ultimate Challenge delivery readiness.
{
const s=slide('Ultimate Challenge is at the release gate','Unity C# development is complete; the build is in TestFlight',sources.status+'; latest user update supersedes older spreadsheet status');
table(s,[['Release gate','Current position','Evidence required to proceed'],['Development','Complete','Maintain the tested feature scope'],['Internal QA environment','Developer setting up','QA can install, access test services and run regression'],['Production environment','Preparation underway','Configuration, payments and monitoring checks pass'],['Production release','Pending readiness sign-off','QA acceptance and a staged release decision']],64,222,1152,365,[249,303,600],16.5);
txt(s,'Ultimate Challenge qualification','Production revenue and engagement are not yet applicable',64,609,1152,29,18,C.navy,true);
notes(s,['This is a delivery-readiness story rather than a commercial-performance story. Development is complete, and the developer is preparing the internal QA and production environments.','I recommend keeping release contingent on QA acceptance, a production smoke test and a rollback plan. These are proposed gates, not claims that those checks are already complete.','No production launch date was supplied. The deck does not invent a launch commitment or forecast revenue.'],['Ibrahim’s current statement: Unity C# application, development complete, TestFlight for deployment, developer setting up test environment for internal QA and preparing production app environment.','Ultimate Challenge does not appear in the supplied Markov Games production tenant app list.']);
}

// 16. Leadership and delivery.
{
const s=slide('Nexus strengthened the shared delivery platform','Documented contribution connects application releases with operational controls',sources.weekly+'; '+sources.status);
metric(s,'13','Production engine releases',64,229,338,'Documented during 9–13 November, not an annual release total');
table(s,[['Delivery area','Business relevance'],['Payout recovery and webhook handling','Clearer exception handling and operational visibility'],['Gameplay and leaderboard integrity','Controls for fair competition and reward eligibility'],['Tenant and player observability','Channel, player and session data for decisions'],['Release coordination and QA gates','Controlled progression toward application launch']],465,230,751,352,[342,409],16);
txt(s,'Leadership commitment','Carry the same discipline into adoption targets and outcome reviews',64,603,1152,34,22,C.navy,true);
notes(s,['My contribution spans the common engine and coordination across the four applications. The weekly report documents thirteen engine production releases during 9–13 November, including payout recovery, webhook hardening, gameplay integrity, security and dashboard visibility.','Those are delivery outputs and platform capabilities. We do not claim they caused a particular amount of revenue growth or saved a quantified number of hours without supporting measurements.','The current business priority is to connect release ownership with adoption, customer behaviour and commercial outcomes, in collaboration with Product and Growth.'],['Local source: accessories/weekly-updates/Nexus_Squad_Weekly_Engineering_Delivery_Report_Week_Ending_13_November_2026.docx, Executive brief, Shared Platform and Squad Contribution sections.','Current application statuses from Ibrahim, 6 December 2026.']);
}

// 17. Recommendations by app.
{
const s=slide('Focus the next cycle on measurable adoption','Recommended owners and measures below are proposals for leadership agreement',sources.rev+'; '+sources.api+'; Nexus recommendations');
table(s,[['Priority','Action','Proposed owner','Measure'],['2CanPlay mobile','Reactivate users and remove install-to-play friction','Nexus + Product + Growth','30-day mobile actives, purchase conversion, D7'],['Fifty-Fifty','Acquire regular players and validate the mobile funnel','Nexus + Product + Growth','Regular actives, first play, D7 by cohort'],['Treasure Hunt','Run a controlled external-user acquisition pilot','Product + Growth, supported by Nexus','Verified external actives, first-play conversion'],['Ultimate Challenge','Close QA and production readiness gates','Nexus + QA + DevOps','QA acceptance, smoke tests, release readiness'],['VAS measurement','Reconcile session states and commercial attribution','Nexus + Data + Finance','Validated completion mapping and segment economics']],64,223,1152,397,[201,387,242,322],15.5);
notes(s,['These actions follow the observed constraints: small mobile audiences, concentrated regular engagement, a tiny Treasure Hunt base and Ultimate Challenge release dependencies.','Owner labels are proposed functional responsibilities, not an assertion of an already approved staffing plan.','The VAS work should pair event validation with a commercial revenue view. In-app cash receipts and combined network payouts are not sufficient to claim contribution margin.'],['Recommendations based on the evidence shown on slides 4–16.','No financial benefit, acquisition budget or causal uplift is forecast in this deck.']);
}

// 18. Next-cycle milestones and executive decision.
{
const s=slide('Agree the next 90 days around clear gates','Proposed milestones start from the leadership decision date',sources.api+'; Nexus recommendations, not committed forecasts');
table(s,[['Window','Required outcome','Review evidence'],['First 30 days','Validate mobile/QA tagging and VAS session mapping','One reconciled activation and engagement scorecard'],['Days 31–60','Run a recovery experiment and a Treasure Hunt pilot','External-user conversion and D7 by cohort'],['Days 61–90','Scale, revise or stop each experiment','Repeat play and segment economics vs agreed thresholds']],64,222,1152,285,[213,505,434],17);
rect(s,64,548,1152,83,C.navy);txt(s,'Decision requested','Leadership decision',84,565,264,46,19,C.white,true);txt(s,'Decision requested detail','Protect QA capacity and agree joint adoption ownership before adding scope',369,564,825,55,21,C.white,true);
notes(s,['The request is to agree priorities and ownership. No new budget amount is proposed because the material does not include a validated acquisition cost or full VAS contribution model.','Within the first thirty days we should establish trustworthy event definitions and external-user cohorts. Then we can set numeric experiment thresholds jointly with Product and Growth.','Ultimate Challenge release timing should remain tied to QA and production acceptance rather than the calendar alone.'],['Recommended roadmap, based on reviewed application data and current release statuses.','All milestones are proposals relative to the decision date. They are not forecasts or previously approved commitments.']);
}

// 19. Appendix divider and source rules.
{
const s=slide('Appendix: evidence and reporting boundaries','Use these pages to answer questions about scope, definitions and calculations','Supplied spreadsheets; direct engine API; Nexus reporting materials');
point(s,'01','Historical performance','Only the supplied spreadsheets support pre-engine history and half-year comparisons',64,237,555);
point(s,'02','Engine engagement','October onward only. November provides a common complete month for the three measured apps',673,237,543);
point(s,'03','Commercial scope','Reported in-app revenue excludes a full VAS revenue or profitability assessment',64,445,555);
point(s,'04','Current delivery status','Ibrahim’s 6 December update governs current application release readiness',673,445,543);
notes(s,['The appendix makes the review auditable without crowding the main presentation. No pre-October engine totals are used to reconstruct history.','Data extraction happened on 6 December, so player inventory may include December registrations. Inventory and lifetime metrics are not used as November acquisition or retention claims.'],[urls.master,urls.product,urls.api,'Nexus Squad report baseline: week ending 02 October 2026.']);
}

// 20. Monthly historical source table.
{
const s=slide('Reported monthly in-app revenue','₦000, January–November 2026; December actuals are unavailable',sources.rev+'; raw source amounts rounded to ₦000 for display');
const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'];
const vals=[['Reported line',...months,'YTD'],['2CanPlay mobile',...rm.map(x=>(x/1000).toFixed(1)),(sum(rm)/1000).toFixed(1)],['2CanPlay web',...rw.map(x=>(x/1000).toFixed(1)),(sum(rw)/1000).toFixed(1)],['Fifty-Fifty',...rf.map(x=>(x/1000).toFixed(1)),(sum(rf)/1000).toFixed(1)]];
table(s,vals,64,244,1152,285,[202,...Array(11).fill(77),103],12.5,true);
txt(s,'Financial scope','Fifty-Fifty is the reported product line. The worksheet does not isolate mobile revenue',64,574,1152,62,19,C.navy,true);
notes(s,['These rows reproduce the monthly input series used for every historical revenue chart. Display rounding is to one decimal thousand naira, while calculations use the unrounded source values.','The workbook summary tabs contain different H1 figures for some products. The monthly report is the consistent calculation basis throughout this deck.','Treasure Hunt has no historical line in these sheets, and Ultimate Challenge is pre-production. Missing values are not filled with assumed zero revenue.'],[noteSource('MOM Rev 2026','A2:L4 and A13:L13')]);
}

// 21. Half-year arithmetic.
{
const s=slide('Half-year comparison uses monthly averages','H1 covers six months; H2 to date covers five months',sources.rev+'; recomputed directly from monthly inputs');
table(s,[['Reported line','H1 total','H2 Jul–Nov total','H1 avg / month','H2 avg / month'],['2CanPlay mobile','₦2,051,000','₦1,203,900','₦341,833','₦240,780'],['2CanPlay web','₦5,314,000','₦6,498,910','₦885,667','₦1,299,782'],['Fifty-Fifty','₦146,000','₦426,900','₦24,333','₦85,380']],64,235,1152,285,[260,210,240,221,221],15,true);
txt(s,'Formula','Change in pace = (H2 total ÷ 5) ÷ (H1 total ÷ 6) − 1',64,564,1152,44,22,C.navy,true);
notes(s,['The half-year average calculation intentionally uses six and five months. It is not an annual forecast or a like-for-like acquisition experiment.','H1 mobile ₦2,051,000/6 = ₦341,833.33. H2 mobile ₦1,203,900/5 = ₦240,780. The change is −29.5622%.','H1 web ₦5,314,000/6 = ₦885,666.67. H2 web ₦6,498,910/5 = ₦1,299,782. The change is +46.7575%.','H1 Fifty-Fifty ₦146,000/6 = ₦24,333.33. H2 ₦426,900/5 = ₦85,380. The change is +250.8767%.'],[noteSource('MOM Rev 2026','B3:L4 and B13:L13')]);
}

// 22. Exact engagement segments.
{
const s=slide('November engagement by player classification','Counts are app-level and do not deduplicate people across applications',sources.api+'; date-filtered started-session analytics');
table(s,[['Application / segment','Active players','Sessions','Completed','Sessions / active'],['2CanPlay VAS','44,870','149,032','33','3.32'],['2CanPlay regular','761','27,133','18,671','35.65'],['Fifty-Fifty VAS','8,467','16,895','31','2.00'],['Fifty-Fifty regular','86','4,578','3,443','53.23'],['Treasure Hunt regular','4','9','9','2.25']],64,223,1152,364,[327,207,207,207,204],16,true);
txt(s,'Completion definition','Completed means the session status is completed. It does not directly measure churn or satisfaction',64,609,1152,33,16,C.muted);
notes(s,['2CanPlay active players by classification come from the full-month filtered player-directory summaries. Session and completion counts reconcile across four nonoverlapping weekly analytics windows and the full-month regular filter.','2CanPlay active 44,870+761=45,631. Sessions 149,032+27,133=176,165. Completed 33+18,671=18,704.','Fifty-Fifty active 8,467+86=8,553. Sessions 16,895+4,578=21,473. Completed 31+3,443=3,474.','Treasure Hunt has zero VAS active players and sessions in November.'],[apiSource('2canplay','from=2026-11-01, to=2026-11-30, player_type=vas and regular, /app/players'),apiSource('2canplay','November weekly windows plus player_type=regular'),apiSource('fifty-fifty and treasure-hunt','November analytics summaries')]);
}

// 23. Coverage and limitations.
{
const s=slide('Coverage dates determine valid comparisons','First observed play marks data availability, not necessarily the commercial launch date',sources.api+'; supplied spreadsheets and user context');
table(s,[['Application / channel','First observed October–November play','Reporting treatment'],['Fifty-Fifty, combined channels','1 October 2026','October and November app-level comparison'],['2CanPlay, combined channels','26 October 2026','October is partial; no October growth claim'],['Treasure Hunt','27 October 2026','Very small audience; avoid growth-rate claims'],['2CanPlay mobile','17 November 2026','Post-migration measured usage only'],['Fifty-Fifty mobile','19 November 2026','Early mobile baseline; verify QA tagging']],64,217,1152,365,[315,375,462],15.5);
txt(s,'Coverage limit','No pre-engine engagement backfill, no annual retention reconstruction, and no inferred VAS margin',64,620,1152,29,16.5,C.navy,true);
notes(s,['First observed October play for Fifty-Fifty is present on 1 October. Its daily-trend endpoint returns at most thirty active dates, so October’s displayed activity trend is not used as a complete daily series.','2CanPlay’s first observed new-engine date is 26 October and Treasure Hunt’s is 27 October. These are observed data dates, not assertions that the engine integration began exactly then.','The user described some apps beginning engine usage on 1 October and others around 25 October. The deck uses actual observed coverage and avoids treating earlier missing records as zero historical activity.','The provided combined payout table includes all networks, while the in-app revenue series omits a full VAS revenue breakdown. Subtracting one from the other would not establish profitability.','Engine API NGN amounts are in minor units. No API finance amount replaces the spreadsheet’s historical revenue figures. App-specific finance requires an explicit app_id query filter, even with an X-App-ID header.'],[apiSource('2canplay, fifty-fifty and treasure-hunt','October and November analytics activity_trend; channel=mobile where stated'),noteSource('Payout Combined 2026','A4:L15'),'User context: new-engine usage began in October; historical data must come only from spreadsheets.']);
}

await fs.mkdir(DIR+'/build',{recursive:true});await fs.mkdir(DIR+'/output',{recursive:true});
await fs.writeFile(DIR+'/build/chart-sources.json',JSON.stringify(chartSources,null,2));
await fs.writeFile(DIR+'/build/presenter-notes.json',JSON.stringify(allNotes,null,2));
const candidate=DIR+'/build/candidate.pptx';await (await PresentationFile.exportPptx(P)).save(candidate);
console.log(JSON.stringify({stage:'exported',slides:P.slides.items.length,charts:chartSources.length,tables:tableSlides.length}));
for(let i=0;i<P.slides.items.length;i++){
 const s=P.slides.items[i];const blob=await s.export({format:'png',scale:1});await fs.writeFile(DIR+'/build/slide-'+String(i+1).padStart(2,'0')+'.png',new Uint8Array(await blob.arrayBuffer()));
 const l=await s.export({format:'layout'});await fs.writeFile(DIR+'/build/slide-'+String(i+1).padStart(2,'0')+'.layout.json',await l.text());
 console.log('Rendered slide '+(i+1));
}
const actualSources={};for(let i=0;i<chartSources.length;i++)actualSources['ppt/slides/charts/chart'+(i+1)+'.xml']=chartSources[i];
await fs.writeFile(DIR+'/build/requirements.json',JSON.stringify({requiredNativeChartOwnerSlides:[...new Set(chartSlides)],requiredNativeTableOwnerSlides:[...new Set(tableSlides)],chartSources:actualSources},null,2));
const result=await finalizePresentation({workspaceDir:DIR,candidatePath:candidate,finalPath:DIR+'/output/Nexus_Squad_2026_Year_End_Review_Final.pptx',pythonExecutable:'/Users/ibrahimsarafadeen/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3',integrityValidatorPath:SKILL+'/container_tools/inspect_presentation_package_integrity.py',layoutValidatorPath:SKILL+'/container_tools/inspect_presentation_layout_geometry.py',layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry',...[...new Set(tableSlides)].flatMap(n=>['--require-native-table-slide',String(n)])],fontPolicy:{basis:'design',families:['Arial']},requiredNativeChartOwnerSlides:[...new Set(chartSlides)],requiredNativeTableOwnerSlides:[...new Set(tableSlides)],materializeLiteralChartWorkbooks:true,chartSources:actualSources,verifyArtifactToolImport:true,receiptPath:DIR+'/build/validation.json'});
console.log(JSON.stringify(result));
