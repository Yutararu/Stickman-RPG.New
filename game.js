const cv=document.getElementById('c'),g=cv.getContext('2d'),W=960,H=540;cv.width=W;cv.height=H;
const K={},pressed={};
addEventListener('keydown',e=>{const ae=document.activeElement;if(ae&&/^(INPUT|TEXTAREA)$/.test(ae.tagName))return;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code))e.preventDefault();
 if(MN&&MN.cap!=null){capKey(e.code);return}
 const c=state=='play'?(RM[e.code]||e.code):e.code;if(!K[c])pressed[c]=1;K[c]=1});
addEventListener('keyup',e=>{K[e.code]=0;K[RM[e.code]||e.code]=0});

/* ===== データ定義 ===== */
const WP={
 sword:{n:'ブレード',t:'m',d:10,cd:.35,r:60},
 laser:{n:'レーザーライフル',t:'p',d:6,cd:.3,sp:700,col:'#0ff',life:1},
 staff:{n:'アークロッド',t:'p',d:9,cd:.45,sp:420,col:'#c6f',life:1.2,big:1},
 bow:{n:'コンポジットボウ',t:'p',d:12,cd:.5,sp:650,col:'#ec8',life:1.5,g:300,ar:1},
 axe:{n:'ヒートアックス',t:'m',d:20,cd:.7,r:75},
 shotgun:{n:'ブラスターショットガン',t:'p',d:6,cd:.65,sp:620,col:'#fb4',life:.3,pel:5,spr:55},
 dagger:{n:'エーテルダガー',t:'m',d:7,cd:.26,r:52},
 pistol:{n:'ピストル',t:'p',d:5,cd:.22,sp:760,col:'#ffe9a8',life:.9},
 sniper:{n:'スナイパーライフル',t:'p',d:28,cd:.9,sp:1300,col:'#fff',life:1.2,pi:1}
};
const JOBS={
 scout:{n:'スカウト',acc:'#4df',hp:100,atk:1,spd:240,w:['sword','laser']},
 mage:{n:'エーテルユーザー',acc:'#c6f',hp:80,atk:1.1,spd:220,w:['dagger','staff']},
 archer:{n:'スナイパー',acc:'#ec8',hp:85,atk:1,spd:250,w:['pistol','sniper']},
 axe:{n:'ブレイカー',acc:'#f93',hp:140,atk:1.2,spd:200,w:['axe','shotgun']}
};
let LW=4000,GOAL=3850;
const PL=[];
const ET={w:{w:26,h:30,hp:30,exp:3,cr:2},f:{w:24,h:20,hp:20,exp:4,cr:3},t:{w:26,h:34,hp:45,exp:6,cr:4},r:{w:26,h:34,hp:42,exp:6,cr:4},h:{w:38,h:48,hp:120,exp:12,cr:8},n:{w:24,h:36,hp:38,exp:6,cr:4},d:{w:28,h:20,hp:28,exp:5,cr:4},p:{w:32,h:32,hp:60,exp:8,cr:5},j:{w:30,h:30,hp:34,exp:6,cr:4},c:{w:34,h:26,hp:70,exp:8,cr:5},s:{w:44,h:22,hp:46,exp:8,cr:5},u:{w:28,h:28,hp:40,exp:5,cr:4},k:{w:34,h:30,hp:62,exp:9,cr:6},b:{w:50,h:70,hp:200,exp:30}};

/* ===== 状態 ===== */
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const P={x:60,y:300,w:20,h:44,vx:0,vy:0,kb:0,dir:1,hp:100,job:'scout',wi:0,cds:[0,0],acd:0,at:0,inv:0,exp:0,lv:1,sx:30,ph:0,wx:{}};
for(const k in WP)P.wx[k]={lv:1,x:0};
const LV={};for(const k in JOBS)LV[k]={lv:1,exp:0};
Object.defineProperty(P,'lv',{get:()=>LV[P.job].lv,configurable:true});
Object.defineProperty(P,'exp',{get:()=>LV[P.job].exp,configurable:true});Object.defineProperty(P,'cds',{get:()=>cdArr(WID()),configurable:true});P.cb=0;P.cbt=0;P.cs=0;P.dg=0;P.dgc=0;P.dd=1;
const J=()=>JOBS[P.job],WID=()=>J().w[P.wi%J().w.length],mhp=()=>J().hp+(P.lv-1)*10;
let E=[],PR=[],EB=[],FX=[],TX=[],msg={s:'',t:0},state='title',T=0,gain=0,res=[],PT=[],hs=0,shk=0,TR=[],AR=null,TB=null,TF=new Set(),PQ=[],BTN=null,MN=null,TI=0,RM={},HS=false,CLs=0,TS=0,FADE=null,HQ=[],WG={},CDS={},CR=0,crg=0,crLast=0,SKU=new Set(),SLT={},RDY={},PCD=[0,0],PCDW='',PDG=0,OV=0,HBT=0;
const say=s=>msg={s,t:2.8};
/* ワールド1マップ（t: n通常 m中ボス b ボス d道場 / rw: 道場の報酬役職） */
const wk=n=>n.w||1;
const NODES=[
 {id:'T1',l:'T-1',n:'基本操作',x:150,y:420,t:'n',w:'T',tut:1,nw:1},
 {id:'T2',l:'T-2',n:'戦闘訓練',x:370,y:340,t:'n',w:'T',pre:'T1',tut:1,lk:1},
 {id:'T3',l:'T-3',n:'スキル入門',x:590,y:260,t:'n',w:'T',pre:'T2',tut:1},
 {id:'T4',l:'T-4',n:'実地訓練',x:810,y:180,t:'n',w:'T',pre:'T3',tut:1},
 {id:'1-1',l:'1-1',n:'崩落区画',x:149,y:452,t:'n',pre:'T4'},
 {id:'1-2',l:'1-2',n:'錆びた高架',x:262,y:381,t:'n',pre:'1-1'},
 {id:'1-3',l:'1-3',n:'地下水路',x:445,y:381,t:'n',pre:'1-2'},
 {id:'1-4',l:'1-4',n:'封鎖ゲート',x:654,y:381,t:'n',pre:'1-3'},
 {id:'M1',l:'中ボス',n:'ガードユニット',x:654,y:296,t:'m',pre:'1-4'},
 {id:'1-5',l:'1-5',n:'廃工場',x:445,y:246,t:'n',pre:'M1'},
 {id:'1-6',l:'1-6',n:'旧市街',x:572,y:149,t:'n',pre:'1-5'},
 {id:'D1',l:'道場',n:'旧訓練施設',x:760,y:132,t:'d',pre:'1-6',rw:'axe'},
 {id:'1-7',l:'1-7',n:'管制塔',x:386,y:112,t:'n',pre:'1-6'},
 {id:'B1',l:'ボス',n:'制圧機構',x:160,y:112,t:'b',pre:'1-7'},
 {id:'2-1',l:'2-1',n:'森の入口',x:110,y:120,t:'n',w:2,pre:'B1'},
 {id:'2-2',l:'2-2',n:'苔むした遺構',x:110,y:250,t:'n',w:2,pre:'2-1'},
 {id:'2-3',l:'2-3',n:'湖畔の観測所',x:110,y:390,t:'n',w:2,pre:'2-2'},
 {id:'2-4',l:'2-4',n:'蔷の回廊',x:270,y:330,t:'n',w:2,pre:'2-3'},
 {id:'M2',l:'中ボス',n:'守護機械の庭',x:430,y:400,t:'m',w:2,pre:'2-4'},
 {id:'2-5',l:'2-5',n:'太陽光発電跡',x:480,y:250,t:'n',w:2,pre:'M2'},
 {id:'2-6',l:'2-6',n:'滝の谷',x:640,y:170,t:'n',w:2,pre:'2-5'},
 {id:'D2',l:'道場',n:'旧魔導研究棟',x:830,y:130,t:'d',w:2,pre:'2-6',rw:'mage'},
 {id:'2-7',l:'2-7',n:'大樹の研究塔',x:520,y:90,t:'n',w:2,pre:'2-6'},
 {id:'B2',l:'ボス',n:'中枢AIの根',x:330,y:170,t:'b',w:2,pre:'2-7'},
 {id:'3-1',l:'3-1',n:'水没区画の入口',x:850,y:110,t:'n',w:3,pre:'B2'},
 {id:'3-2',l:'3-2',n:'沈んだ高架',x:710,y:160,t:'n',w:3,pre:'3-1'},
 {id:'3-3',l:'3-3',n:'水底の地下鉄',x:560,y:110,t:'n',w:3,pre:'3-2'},
 {id:'3-4',l:'3-4',n:'浮遊する瓦礫街',x:410,y:160,t:'n',w:3,pre:'3-3'},
 {id:'M3',l:'中ボス',n:'排水ポンプ場',x:250,y:220,t:'m',w:3,pre:'3-4'},
 {id:'3-5',l:'3-5',n:'水族館跡',x:390,y:300,t:'n',w:3,pre:'M3'},
 {id:'3-6',l:'3-6',n:'沈没商業街',x:560,y:300,t:'n',w:3,pre:'3-5'},
 {id:'D3',l:'道場',n:'水中訓練施設',x:700,y:240,t:'d',w:3,pre:'3-6',rw:'archer'},
 {id:'3-7',l:'3-7',n:'深層発電所',x:560,y:395,t:'n',w:3,pre:'3-6'},
 {id:'B3',l:'ボス',n:'海底中枢',x:390,y:395,t:'b',w:3,pre:'3-7'}];
const nodeOf=id=>NODES.find(n=>n.id==id),OWN={scout:1},ORD=['scout'],CL={};
let cur=null,sel=NODES[0];
const open=n=>!n.pre||CL[n.pre];
/* ステージ地形：g=地面[x,幅,高さ(省略=460)] p=浮き足場[x,y,幅] e=敵[種類,x] */
const STG={
'1-1':{len:3300,g:[[0,900],[1030,700],[1860,1440]],p:[[500,370,140],[1300,360,150]],e:[['w',500],['w',1200],['w',1500],['w',2300],['f',2000],['t',2800]]},
'1-2':{len:3600,g:[[0,500],[620,300],[1050,250],[1420,300],[1850,250],[2230,300],[2660,940]],p:[[650,350,120],[1480,340,140],[2280,330,140],[3000,340,150]],e:[['w',300],['w',700],['w',1480],['w',2300],['f',900],['f',1700],['f',2400],['f',3100],['t',2800],['t',3300]]},
'1-3':{len:3800,g:[[0,600],[720,300],[1150,200],[1480,500],[2110,250],[2490,300],[2920,880]],p:[[250,360,140],[800,350,120],[1200,340,100],[1600,360,140],[1750,280,140],[2150,350,140],[2550,360,140],[3000,350,150],[3250,280,120]],e:[['w',400],['w',900],['w',1600],['w',2200],['w',3000],['f',1200],['f',2000],['f',2700],['f',3400],['t',1800],['t',3500]]},
'1-4':{len:3800,g:[[0,600,460],[600,500,400],[1100,500,340],[1600,500,400],[2100,600,460],[2800,1000,460]],p:[[900,300,140],[1400,240,150],[2300,360,140],[3100,350,140]],e:[['w',400],['w',800],['w',1300],['w',1800],['w',2400],['w',3200],['f',1000],['f',2000],['f',3000],['t',1500],['t',3400]]},
'M1':{len:2200,g:[[0,700],[820,1400]],p:[[400,360,140],[1200,340,150]],e:[['w',600],['f',1000],['w',1300],['t',1500]]},
'1-5':{len:3800,g:[[0,500],[620,250],[980,300],[1400,350],[1870,300],[2290,300],[2710,300],[3130,670]],p:[[300,360,120],[700,350,100],[800,270,100],[1050,350,140],[1500,330,120],[1560,250,100],[2000,340,140],[2400,350,140],[2450,270,120],[2850,350,140],[3300,350,140]],e:[['w',400],['w',1100],['w',1500],['w',2000],['w',2400],['w',3000],['w',3400],['f',800],['f',1700],['f',2600],['f',3300],['t',1300],['t',2200],['t',2900]]},
'1-6':{len:4000,g:[[0,800],[920,600],[1650,500],[2280,700],[3100,900]],p:[[400,350,140],[1050,360,130],[1300,290,130],[1750,350,140],[2000,280,140],[2450,350,140],[2700,290,140],[3300,350,140],[3600,300,140]],e:[['w',500],['w',1000],['w',1800],['w',2400],['w',3200],['w',3500],['f',700],['f',1500],['f',2300],['f',3000],['f',3700],['t',1200],['t',2600],['t',3400]]},
D1:{len:3000,g:[[0,3000]],p:[[400,360,140],[800,300,140],[1200,360,140],[1600,300,140],[2000,360,140],[2400,300,140]],e:[['w',600],['w',1000],['w',1400],['w',1800],['w',2200],['w',2600],['f',900],['f',1700],['f',2500],['t',1300],['t',2100]]},
'1-7':{len:4200,g:[[0,500],[620,300],[1050,300],[1480,300],[1910,300],[2340,300],[2770,300],[3200,1000]],p:[[350,370,120],[700,350,120],[760,270,100],[1100,350,140],[1550,340,120],[1600,260,100],[2000,350,140],[2400,350,140],[2450,270,100],[2850,350,140],[3350,350,140],[3700,300,140]],e:[['w',400],['w',700],['w',1100],['w',1500],['w',2000],['w',2400],['w',2800],['w',3300],['w',3700],['f',900],['f',1700],['f',2600],['f',3100],['f',3900],['t',1200],['t',1900],['t',2900],['t',3500],['t',4000]]},
B1:{len:2600,g:[[0,800],[920,1700]],p:[[350,360,140],[1300,340,160],[1700,340,160]],e:[['w',500],['f',1200],['t',1500]]}};
/* 後半の地形（xは後半開始位置からの相対座標） */
const STH={
'1-1':{len:3300,g:[[0,500],[500,280,400],[780,280,340],[1060,250,400],[1310,350],[1780,300],[2190,200,400],[2390,250,340],[2640,660]],p:[[300,350,120],[600,300,120],[900,250,120],[1400,350,140],[1850,340,140],[2450,250,120],[2800,350,150],[3000,300,120]],e:[['w',300],['w',650],['w',1150],['w',1400],['w',1850],['w',2250],['w',2750],['w',3100],['f',700],['f',1600],['f',2300],['f',3000],['t',950],['t',2500],['t',3200]]},
'1-2':{len:3600,g:[[0,500],[1100,400],[2300,350],[3000,600]],p:[[620,380,100],[800,340,100],[980,380,100],[1620,370,100],[1800,330,100],[1980,290,100],[2160,340,100],[2780,370,100],[2900,340,100]],e:[['w',300],['w',1200],['w',1350],['w',2400],['w',3200],['f',700],['f',1000],['f',1700],['f',1900],['f',2800],['f',3400],['t',1400],['t',3100]]},
'1-3':{len:3800,g:[[0,400],[520,160],[800,360],[1230,160],[1500,420],[2040,160],[2330,140],[2600,1200]],p:[[200,360,140],[800,370,150],[1530,370,200],[2650,380,120],[2820,310,160],[3050,380,120],[3300,350,160]],e:[['w',200],['w',880],['w',1600],['w',2700],['w',3300],['f',600],['f',1100],['f',1800],['f',2300],['f',3000],['f',3500],['t',900],['t',1650],['t',2900],['t',3500]]},
'1-4':{len:3800,g:[[0,400,460],[400,300,400],[700,300,340],[1000,500,280],[1500,300,340],[1800,300,400],[2100,400,460],[2620,1180,460]],p:[[200,350,120],[500,310,120],[1100,190,140],[1300,190,140],[2200,350,140],[3000,350,150],[3300,330,140]],e:[['w',300],['w',600],['w',900],['w',1200],['w',1600],['w',1900],['w',2200],['w',3000],['w',3400],['f',500],['f',1100],['f',2000],['f',2800],['f',3500],['t',1250],['t',2300],['t',3200],['t',3600]]},
M1:{len:2200,g:[[0,500],[620,300],[1050,300],[1480,720]],p:[[700,350,120],[1150,340,140],[1800,350,140]],e:[['w',300],['w',800],['w',1200],['w',1700],['f',400],['f',1000],['f',1600],['t',1500],['t',1900]]},
'1-5':{len:3800,g:[[0,450],[570,250],[950,250],[1330,250],[1710,250],[2090,250],[2470,250],[2850,950]],p:[[300,360,100],[480,300,500],[1100,300,400],[1600,300,400],[2100,300,500],[2720,300,300],[3100,360,100]],e:[['w',400],['w',700],['w',1200],['w',1700],['w',2300],['w',3000],['w',3300],['f',900],['f',1500],['f',2000],['f',2600],['f',3200],['t',600],['t',1400],['t',2400],['t',3500]]},
'1-6':{len:4000,g:[[0,500,460],[620,220,400],[950,220,340],[1280,260,400],[1640,300,460],[2060,220,400],[2400,220,340],[2730,220,280],[3060,200,340],[3340,660,460]],p:[[250,350,120],[1000,250,100],[1700,350,140],[2780,190,100],[3500,340,140]],e:[['w',300],['w',700],['w',1350],['w',1800],['w',2150],['w',3400],['w',3700],['f',600],['f',1200],['f',1900],['f',2500],['f',3100],['f',3600],['t',1050],['t',2450],['t',3400],['t',3800]]},
D1:{len:3000,g:[[0,800],[930,600],[1660,1340]],p:[[300,380,160],[520,300,120],[1000,380,200],[1100,300,100],[1250,380,160],[1800,380,200],[1900,300,120],[2300,380,160],[2500,300,100]],e:[['w',200],['w',1100],['w',1400],['w',1800],['w',2200],['w',2700],['f',500],['f',1300],['f',2100],['f',2600],['t',1000],['t',2000],['t',2800]]},
'1-7':{len:4200,g:[[0,400,460],[520,260,400],[900,260,340],[1280,260,280],[1660,500,220],[2280,260,280],[2660,260,340],[3040,260,400],[3420,780,460]],p:[[250,350,120],[600,310,100],[1750,130,140],[2000,130,140],[3500,350,140],[3800,330,140]],e:[['w',300],['w',620],['w',1000],['w',1400],['w',1800],['w',2000],['w',2350],['w',2750],['w',3150],['w',3600],['f',800],['f',1500],['f',2200],['f',2900],['f',3300],['f',3900],['t',1700],['t',2100],['t',2800],['t',3500],['t',4000]]},
B1:{len:2600,g:[[0,600],[730,300],[1160,300],[1590,300],[2020,580]],p:[[780,350,140],[1200,340,140],[1650,330,140],[2100,350,140]],e:[['w',300],['w',850],['w',1700],['w',2300],['f',500],['f',1300],['f',1900],['t',1250],['t',2200],['t',2450]]}};
STG.T1={len:1500,g:[[0,700],[830,670]],p:[[1000,380,120],[1200,320,120]],e:[],h:{len:1760,g:[[0,500],[650,1110]],p:[],e:[]}};
STG.T2={len:2400,g:[[0,600],[730,500],[1360,440],[1930,470]],p:[[800,370,140],[1500,380,120]],e:[['w',500],['w',900],['w',1200],['w',1500],['w',1700],['w',2100],['w',2300]],h:{len:2400,g:[[0,500],[630,400],[1160,500],[1790,610]],p:[[700,370,140],[1250,370,140],[1900,380,140]],e:[['w',400],['f',800],['w',900],['f',1300],['w',1500],['w',1900],['f',2100]]}};
STG.T3={len:1500,g:[[0,700],[830,670]],p:[[1000,380,120]],e:[['w',500],['w',1000],['w',1300]],h:{len:1500,g:[[0,600],[730,770]],p:[[900,370,120]],e:[['f',400],['w',900],['f',1100]]}};
STG.T4={len:1100,g:[[0,700],[830,270]],p:[[400,380,120]],e:[['w',500],['w',900]],h:{len:1100,g:[[0,600],[720,380]],p:[],e:[['w',300],['f',500],['w',850]]}};
const TUT={
T1:[{x:30,t:['移動','← → / A D キーで左右に移動できます','右にあるゴールの旗を目指しましょう']},
 {x:540,t:['ジャンプ','Space / W / ↑ キーでジャンプ','穴に落ちるとダメージを受けます']},
 {x:1830,t:['回避','Shift キーで、短い距離を無敵状態で素早く移動','ジャンプ中に回避すると、広い穴を越えられます']}],
T2:[{x:30,t:['攻撃（ブレード）','J キーで攻撃。連打 / 長押しで3段コンボ','3段目は強力なフィニッシャーです']},
 {x:300,t:['敵の出現','敵にはHPがあり、攻撃で倒せます','敵は避けて進むこともできます']},
 {x:420,t:['敵の攻撃','敵は攻撃する前に、赤い「！」と赤い範囲で予告します','触れただけではダメージを受けません。予告を見て、回避やジャンプでかわしましょう']},
 {x:1650,t:['空中攻撃（ブレード）','ジャンプ中に J キーで、空中専用の攻撃が出ます','剣は、体ごと一回転して周囲の敵をまとめて斬ります','空中攻撃は、ジャンプ1回につき1度だけ使えます']},
 {x:3500,t:['空中攻撃（レーザーライフル）','ジャンプ中に J キーで、前方の斜め下へ 2 連射します','下にいる敵や、足場の上の敵を狙うのに便利です']},
 {x:2430,f:()=>{P.wi=1},t:['射撃（レーザーライフル）','銃に持ち替えました。J キーで射撃','3発目は3方向に同時発射されます']},
 {x:3000,t:['飛行する敵','空中の敵も出てきます','銃なら離れた位置から安全に倒せます']}],
T3:[{x:30,t:['スキル','K / L キーでスキルを発動できます','強力な技ですが、使うとクールダウン（再使用までの待ち時間）が必要です']},
 {x:300,t:['スキルを使ってみよう','K：スロット1のスキル　L：スロット2のスキル','敵に向けて、使ってみましょう']},
 {x:1530,t:['スキルは武器ごと','Q キーで武器を切り替えると、その武器のスキルが使えます','クールダウンも、武器ごとに別々に進みます']},
 {x:2200,t:['スキルスロット','各武器にスキルスロットが2つあり、K / L に対応しています','好きなスキルをセットして、戦い方を変えられます']},
 {x:2700,f:()=>SEEN.add('sk2'),t:['スキルツリー','ステージクリアで、倒した敵に応じたCRを獲得できます','Tabメニューの「スキルツリー」で、CRを使って新しいスキルを解放できます','解放したスキルはスロットにセットして使います（チュートリアルでは CR は獲得できません）']}],
T4:[{x:30,t:['実地訓練','ここまでの操作を使って、ゴールを目指しましょう','Q キーで武器（剣 / 銃）を切り替えられます']}]};
/* ===== W2 ステージ自動生成（ステージごとに固定シード） ===== */
const MK2={w:'n',f:'d',t:'p'};
function gen2(seed,len,cf){let s=seed>>>0;const R=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296},
 pick=m=>{const k=Object.keys(m);let r=R()*k.reduce((a,b)=>a+m[b],0);for(const b of k){r-=m[b];if(r<0)return MK2[b]||b}return MK2[k[0]]||k[0]};
 const g=[[0,520,460]],p=[],e=[];let x=520,y=460;
 while(x<len-760){const gap=R()<cf.gp?90+Math.floor(R()*41):0;let ny=y;if(R()<cf.st){ny=y+(R()<.5?-60:60);ny=Math.max(280,Math.min(460,ny))}
  const sx=x+gap;let w=Math.round(260+R()*cf.w);if(sx+w>len-700)w=len-700-sx;if(w<200)break;g.push([sx,w,ny]);
  if(w>340&&R()<cf.pd)p.push([sx+Math.round(40+R()*(w-200)),ny-(80+Math.floor(R()*20)),100+Math.round(R()*50)]);
  const n=Math.round(cf.en*w/1000+R()*.8);for(let i=0;i<n;i++)e.push([pick(cf.mix),sx+50+Math.round(R()*(w-100))]);x=sx+w;y=ny}
 const sx=x+(R()<cf.gp?110:0),fw=len-sx;g.push([sx,fw,460]);
 for(let i=0,n=Math.round(cf.en*fw/1000);i<n;i++)e.push([pick(cf.mix),sx+80+Math.round(R()*Math.max(60,fw-160))]);
 return{len,g,p,e}}
const CF2=(gp,st,pd,en,mix,w=380)=>({gp,st,pd,en,mix,w});
const W2S=[['2-1',3200,3400,CF2(.3,.3,.5,4.5,{w:3,f:2,r:2}),CF2(.4,.4,.5,5,{w:3,f:2,r:3,t:1})],
 ['2-2',3400,3600,CF2(.5,.35,.4,5,{w:3,r:3,f:2,t:1}),CF2(.45,.5,.5,5.5,{w:2,r:3,h:1,f:2})],
 ['2-3',3400,3800,CF2(.65,.3,.6,4.5,{w:2,f:4,r:2}),CF2(.6,.4,.6,5,{f:4,r:3,t:1,w:2})],
 ['2-4',3600,3800,CF2(.3,.7,.5,5.5,{w:3,r:3,t:1,h:1}),CF2(.35,.7,.4,6,{r:3,h:2,t:2,w:2})],
 ['M2',2200,2400,CF2(.4,.4,.5,4,{w:3,r:3,f:2}),CF2(.4,.4,.5,4,{r:3,h:1,f:2})],
 ['2-5',3800,4000,CF2(.2,.2,.7,6,{w:2,r:4,f:3,t:1},500),CF2(.3,.3,.6,6.5,{r:4,h:1,f:3,t:2},500)],
 ['2-6',3800,4000,CF2(.6,.6,.5,5.5,{r:3,f:3,h:1,w:2}),CF2(.55,.6,.5,6,{r:3,f:3,h:2,t:1})],
 ['D2',3000,3000,CF2(.25,.3,.7,5,{w:3,r:3,f:2}),CF2(.3,.4,.7,5.5,{r:3,f:3,h:1,t:1})],
 ['2-7',4000,4200,CF2(.5,.5,.6,6.5,{r:4,h:2,f:3,t:2}),CF2(.5,.6,.6,7,{r:4,h:2,f:3,t:2})],
 ['B2',2400,2600,CF2(.4,.4,.5,5,{r:3,h:2,f:2,t:1}),CF2(.4,.4,.5,5,{r:3,h:2,f:2,t:2})]];
W2S.forEach(([id,a,b,ca,cb],i)=>{STG[id]={...gen2(1000+i*17,a,ca),h:gen2(7000+i*31,b,cb)}});
const W3S=[['3-1',3400,3600,CF2(.5,.35,.5,5,{j:3,c:3,u:2}),CF2(.5,.4,.5,5.5,{j:3,c:3,s:2,u:1})],
 ['3-2',3600,3800,CF2(.55,.4,.5,5.5,{s:3,j:3,c:2}),CF2(.5,.5,.6,6,{s:3,c:2,k:1,u:2})],
 ['3-3',3600,3800,CF2(.6,.3,.6,5.5,{c:3,u:3,j:2,k:1}),CF2(.6,.4,.6,6,{c:3,k:2,j:3})],
 ['3-4',3600,4000,CF2(.7,.5,.6,6,{j:4,s:3,u:2}),CF2(.65,.6,.6,6.5,{j:4,s:3,k:1,u:2})],
 ['M3',2200,2400,CF2(.4,.4,.5,4,{c:3,j:3,u:2}),CF2(.4,.4,.5,4,{c:3,s:2,k:1})],
 ['3-5',3800,4000,CF2(.4,.3,.7,6,{s:3,j:3,c:2,k:1},500),CF2(.45,.4,.7,6.5,{s:3,j:3,k:2,u:2},500)],
 ['3-6',3800,4000,CF2(.55,.6,.5,6,{c:3,k:3,j:2,u:2}),CF2(.5,.6,.5,6.5,{c:3,k:3,s:2,u:2})],
 ['D3',3000,3000,CF2(.3,.3,.7,5,{j:3,c:3,s:2}),CF2(.3,.4,.7,5.5,{c:3,k:2,s:2,u:2})],
 ['3-7',4000,4200,CF2(.5,.5,.6,7,{k:3,s:3,c:3,j:3,u:2}),CF2(.5,.6,.6,7.5,{k:3,s:3,c:3,j:3,u:3})],
 ['B3',2400,2600,CF2(.4,.4,.5,5,{k:2,s:3,c:2,j:2}),CF2(.4,.4,.5,5,{k:3,s:3,c:2,u:2})]];
W3S.forEach(([id,a,b,ca,cb],i)=>{STG[id]={...gen2(3000+i*23,a,ca),h:gen2(9000+i*37,b,cb)}});
for(const k in STH)STG[k].h=STH[k];
/* ===== 各ステージのギミック配置（W1〜W3は一部のステージに軽く）===== */
const GMT={
 '1-3':[{t:'crumble',x:800,y:350,w:120},{t:'crumble',x:1200,y:340,w:100},{t:'crumble',x:1750,y:280,w:140},{t:'crumble',x:3000,y:350,w:150}],
 '1-5':[{t:'move',x:1230,y:380,w:100,dx:190,dy:0,sp:70},{t:'move',x:2120,y:380,w:100,dx:190,dy:0,sp:70}],
 '1-6':[{t:'spring',x:500},{t:'spring',x:2400}],
 '2-3':[{t:'spring',x:700},{t:'spring',x:1600},{t:'hazard',x:2050,w:150}],
 '2-5':[{t:'hazard',x:800,w:140},{t:'hazard',x:2100,w:160},{t:'hazard',x:2450,w:140}],
 '2-6':[{t:'crumble',x:1458,y:312,w:146},{t:'crumble',x:2523,y:311,w:141},{t:'move',x:2900,y:360,w:120,dx:300,dy:0,sp:70}],
 '3-2':[{t:'flow',x:680,y:260,w:280,h:200,fx:-150},{t:'flow',x:2400,y:260,w:300,h:200,fx:130}],
 '3-4':[{t:'flow',x:700,y:200,w:350,h:200,fx:-150},{t:'crumble',x:745,y:314,w:138},{t:'crumble',x:1971,y:253,w:148}],
 '3-6':[{t:'flow',x:700,y:260,w:320,h:200,fx:-150},{t:'crumble',x:1474,y:309,w:114},{t:'crumble',x:2409,y:256,w:133}]
};
for(const id in GMT){if(STG[id])STG[id].gm=GMT[id]}
function build(s,bz){PL.length=0;const L=s.len,h=s.h;
 s.g.forEach(([x,w,y=460])=>PL.push({x,y,w,h:600-y,g:1}));
 s.p.forEach(([x,y,w])=>PL.push({x,y,w,h:16}));
 h.g.forEach(([x,w,y=460])=>PL.push({x:L+x,y,w,h:600-y,g:1}));
 h.p.forEach(([x,y,w])=>PL.push({x:L+x,y,w,h:16}));
 GM.length=0;(s.gm||[]).forEach(a=>gmAdd(a,0));(h.gm||[]).forEach(a=>gmAdd(a,L));
 LW=L+h.len;AR=null;
 if(bz){AR={x:LW,on:0,done:0};PL.push({x:LW,y:460,w:1200,h:140,g:1},{x:LW+250,y:350,w:140,h:16},{x:LW+520,y:340,w:140,h:16});LW+=1100}
 GOAL=LW-150}
function spawn(n){E=[];const s=STG[n.id];build(s,n.t=='m'||n.t=='b');const sc=1+Math.max(0,NODES.indexOf(n)-3)*.12*(n.t=='d'?1.5:1);
 [...s.e,...s.h.e.map(([k,x])=>[k,x+s.len])].forEach(([k,x])=>{
  const d=ET[k],h=Math.round(d.hp*sc);
  E.push({k,x,y:['f','d','j','s','u'].includes(k)?320:200,vx:0,vy:0,...d,hp:h,mhp:h,exp:Math.round(d.exp*sc*13)/10,cr:d.cr,dir:-1,cd:1,t:Math.random()*6,by:320,fl:0})});
 if(n.t=='m'||n.t=='b'){const h=Math.round((n.t=='b'?400:200)*(n.hpm||(wk(n)==3?2.6:wk(n)==2?1.8:1)));E.push({k:'b',x:LW-350,y:300,vx:0,vy:0,...ET.b,sk:n.sk||{M1:1,B1:2,M2:3,B2:4,M3:5,B3:6}[n.id],hp:h,mhp:h,exp:n.t=='b'?104:52,cr:n.t=='b'?50:25,dir:-1,cd:2,t:0,by:0,fl:0})}}
function start(n){saveGame();P.od=P.ev=P.jd=0;JT=0;cur=n;P.pj=P.job;if(n.rw){P.job=n.rw;const ks=Object.keys(OWN).filter(k=>OWN[k]&&k!=n.rw&&LV[k]),av=ks.length?Math.max(1,Math.round(ks.reduce((a,k)=>a+LV[k].lv,0)/ks.length)):1;if(LV[n.rw]&&LV[n.rw].lv<av)LV[n.rw]={lv:av,exp:0}}if(n.tut)P.job='scout';P.wi=0;P.hp=mhp();P.x=60;P.y=300;P.sx=30;P.vx=P.vy=P.kb=0;P.inv=0;P.dg=0;P.dgc=0;P.aa=null;P.ax=0;
 TF=new Set();TB=null;HQ=[];WG={};CDS={};PCD=[0,0];PDG=0;RDY={};crg=0;gain=0;res=[];PR=[];EB=[];FX=[];TX=[];spawn(n);TRP.length=0;state='play';LB.h.stage.forEach(f=>f(n));say(n.l+'  '+n.n);gmIntro();
 if(!n.tut){const ns=SEEN.has('sk2')?[]:[1];
  if(ns.length){SEEN.add('sk2');pop(['スキルシステム','K / L キーで、装備中のスキルを発動できます','スキルは武器ごとに用意されています。Tabメニューの「スキルツリー」で、クリアで貯まるCRを使って解放し、スロットにセットできます'],'play')}
  if(n.id=='3-1'&&!SEEN.has('w3')){SEEN.add('w3');pop(['WORLD 3  水没都市','滝の谷や湖畔の観測所から川を下った先に、水に沈んだ巨大な都市が広がっていた','水中での活動に特化したロボットたちが、いまも都市を巡回している'],'play')}
  if(n.id=='2-1'&&!SEEN.has('w2')){SEEN.add('w2');pop(['WORLD 2  森の遺構','荒廃都市区を抜けた先は、かつて近未来の施設だった場所。いまは自然に飲み込まれている','ここに残る警備ロボットは、今も侵入者を排除しようとしている'],'play')}
  if(n.t=='m'&&!SEEN.has('boss')){SEEN.add('boss');pop(['ボス戦','ステージの最後にボスの部屋があります','部屋に入ると入口と出口の扉が閉まり、ボスを倒すまで出られません','ボスは弾を撃ち、動きも激しくなります。回避を使いこなしましょう'],'play')}}}
function toMap(){if(cur&&(cur.rw||cur.tut))P.job=P.pj;P.wi=0;P.hp=mhp();if(cur){sel=cur}else{const nx=NODES.find(n=>open(n)&&!CL[n.id]);if(nx)sel=nx}state='map';
 if(CL['1-6']&&!SEEN.has('dojo')){SEEN.add('dojo');pop(['道場が開放されました','道場では、その場で貸し出される役職でステージに挑みます','クリアすると、その役職が正式に開放されます','開放した役職は、マップ画面で変更できます'],'map')}}
function mapUpd(){if(pressed.KeyT){openMenu(3);return}const dx=(pressed.ArrowRight||pressed.KeyD?1:0)-(pressed.ArrowLeft||pressed.KeyA?1:0),dy=(pressed.ArrowDown||pressed.KeyS?1:0)-(pressed.ArrowUp||pressed.KeyW?1:0);
 navStage(dx,dy);
 ['Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9'].forEach((c,j)=>{const k=ORD[j];if(pressed[c]){if(k){P.job=k;P.wi=0;P.hp=Math.min(P.hp,mhp());say('役職：'+J().n)}else say('未開放の役職です（道場で開放）')}});
 if(pressed.KeyE){WS=Math.max(0,WORLDS.findIndex(w=>w.k==wk(sel)));state='world';return}
 if(pressed.KeyQ&&ORD.length>1){P.job=ORD[(ORD.indexOf(P.job)+1)%ORD.length];P.wi=0;P.hp=Math.min(P.hp,mhp());say('役職：'+J().n)}
 if(pressed.Enter||pressed.Space||pressed.KeyJ){se('ok');go(()=>start(sel))}}
cv.addEventListener('click',e=>{const[x,y]=cpos(e);if(iconClick(x,y))return;if(state=='over'){if(T-OV>1.2)go(()=>{toMap();saveGame()});return}
 if(state=='clear'){go(()=>{toMap();saveGame()});return}if(state=='mode'){modeClick(x,y);return}if(state=='tut'){if(BTN&&x>BTN[0]&&x<BTN[0]+BTN[2]&&y>BTN[1]&&y<BTN[1]+BTN[3])resume();return}if(state=='title'){const it=titleItems();it.forEach((m,i)=>{if(x>W/2-130&&x<W/2+130&&y>300+i*52&&y<342+i*52){TI=i;titleGo(m[0])}});return}
 if(state=='menu'){if(MN.cap!=null)return;if(MN.cl)return;if(x<100||x>860||y<50||y>480){MN.cl=T;return}const ts=tabs();ts.forEach((t,ti)=>{if(x>124+ti*148&&x<264+ti*148&&y>76&&y<114){MN.tab=t;MN.i=0;MN.tt=T}});if(MN.tab==3){skillClick(x,y);return}
  let idx=-1;if(MN.tab==0)idx=Math.floor((y-140)/(Object.keys(JOBS).length>4?50:76));else if(MN.tab==1){const r=Math.floor((y-140)/38);idx=x>=480?(r>=0&&r<7?8+r:-1):(r>=0&&r<8?r:-1)}else idx=Math.floor((y-140)/(MN.tab==2?46:58));
  if(y>=140&&idx>=0&&idx<mnCount()&&x>124&&x<836){MN.i=idx;mnAct(0)}return}
 if(state=='world'){WORLDS.forEach((w,i)=>{if(Math.hypot(w.x-x,w.y-y)<36){if(WS==i)worldGo();else WS=i}});return}
 if(state!='map')return;if(x>700&&x<944&&y>300&&y<340){openMenu(3);return}
 const nn=Object.keys(JOBS).length,sp=nn>4?25:34,hh=nn>4?22:28,y0=nn>4?372:382;if(x>712&&x<932&&y>y0&&y<y0+nn*sp){const i=Math.floor((y-y0)/sp),k=ORD[i];if(k&&(y-y0)%sp<hh){P.job=k;P.wi=0;P.hp=Math.min(P.hp,mhp());say('役職：'+J().n);saveGame()}return}
 const n=NODES.find(n=>open(n)&&wk(n)==wk(sel)&&Math.hypot(n.x-x,n.y-y)<30);if(n){if(sel==n){se('ok');go(()=>start(n))}else{sel=n;se('move')}}});
P.hp=mhp();

/* ===== 戦闘 ===== */
const calc=(b,id)=>Math.round(b*J().atk*(1+.08*(P.lv-1)));
function award(){const L=LV[P.job];L.exp+=Math.round(gain);res=[];let n=expNeed(L.lv);
 const l0=L.lv;while(L.exp>=n){L.exp-=n;L.lv++;n=expNeed(L.lv)}if(L.lv>l0)res.push('PLV '+L.lv+' に上昇！');
 crLast=Math.round(crg);CR+=crLast;crg=0;
 WG={};P.hp=mhp()}
function dmgE(e,d,id,q){if(e.dead)return;const cr=!q&&Math.random()<.1;d=Math.max(1,Math.round(d*(.88+Math.random()*.24)*(cr?1.5:1)*(e.mk>0&&!q?(e.mkm||1.3):1)));LB.h.dmg.forEach(f=>{d=f(e,d,id)||d});e.hp-=d;e.fl=.1;e.hb=3;if(!q)se(cr?'crit':'hit');TX.push({x:e.x+e.w/2,y:e.y,s:d+(cr?'!':''),t:.7,c:cr});spk(e.x+e.w/2,e.y+e.h/2,cr?12:5,cr?'#fff':J().acc);if(!q){hs=cr?.07:.025;if(cr)shk=5}
 const big=cr||d>=e.mhp*.3;if(!q){e.st=['w','f','r','n','d','j','s'].includes(e.k)?(big?.3:.15):0;e.kx=0}
 ;
 if(e.hp<=0){e.dead=1;se('kill');if(!cur.tut){gain+=e.exp;crg+=e.cr||0}}}
function spk(x,y,n,c){n=Math.round(n*[0,.5,1][CFG.q]);for(let i=0;i<n;i++){const a=Math.random()*6.28,s=80+Math.random()*180;PT.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,t:.3+Math.random()*.2,T:.5,c})}}
function combo(){const w=WP[WID()],id=WID(),s=P.cb%3;P.cb++;P.cbt=.6;P.cs=s;
 if(w.t=='m'){P.acd=w.cd*(s==2?1.4:.75);melee(s==2?1.9:s==1?1.15:1,w.r*(s==2?1.35:1),id,s,id=='dagger'?1:0);P.acd=Math.max(P.acd,P.ad*.8)}
 else{P.acd=w.cd*(s==2?1.3:.75);
  if(s<2)shoot({...w,d:w.d*(s?1.15:1)});
  else if(id=='laser'){for(let i=-1;i<=1;i++)shoot({...w,d:w.d*.9,vy:i*70})}
  else if(id=='bow'){shoot({...w,d:w.d*1.6,pi:1,sp:w.sp*1.3});shoot({...w,d:w.d*.8,vy:-50})}
  else if(id=='pistol'){for(let i=-1;i<=1;i++)shoot({...w,d:w.d*1.1,vy:i*50})}
  else if(id=='shotgun'){shoot({...w,pel:9,spr:42,d:w.d*1.3});P.kb=-P.dir*260}
  else shoot({...w,d:w.d*2,big:1,pi:1,sp:w.sp*.8});
  if(s==2)shk=3;if(P.od>0)P.acd*=.5;if(P.job=='archer')P.cbt=P.acd+.6}}
function melee(m,r,id=WID(),s=0,fast=0){se('swing');const b={x:P.dir>0?P.x+P.w:P.x-r,y:P.y-6,w:r,h:P.h+12},d=calc(WP[id].d*m,id);
 P.at=P.ad=fast?.3:s==2?.62:.42;P.cs=s;const dr=P.dir,px=P.x,py=P.y,ac=J().acc,fire=()=>{FX.push({k:'s',s,c:ac,x:dr>0?px+P.w:px,y:py+22,dir:dr,r,t:.26,T:.26});
 if(s==2){FX.push({k:'w',c:ac,x:px+10+dr*r*.5,y:py+P.h,r:r*.9,t:.3,T:.3});shk=4}
 E.forEach(e=>hit(b,e)&&dmgE(e,d,id))};if(fast)fire();else HQ.push({t:P.ad*.52,f:fire,c:1})}
function burst(r,m){se('burst');const id=WID(),d=calc(WP[id].d*m,id),cx=P.x+10,cy=P.y+22;P.at=P.ad=.35;FX.push({k:'c',x:cx,y:cy,r,c:J().acc,t:.4,T:.4});FX.push({k:'w',c:J().acc,x:cx,y:P.y+P.h,r:r*1.1,t:.4,T:.4});shk=5;
 E.forEach(e=>Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<r+e.w/2&&dmgE(e,d,id))}
function shoot(o){if(o.pel){se('shotgun');for(let i=0;i<o.pel;i++)shoot({...o,pel:0,_q:1,vy:(i-(o.pel-1)/2)*o.spr,sp:o.sp*(.9+Math.random()*.2)});return}const id=WID();if(!o._q)se(o.sp>1000?'snipe':'shot');P.at=P.ad=.24;spk(P.x+10+P.dir*18,P.y+18,3,o.col);
 PR.push({x:P.x+10+P.dir*14,y:P.y+18,vx:P.dir*o.sp,vy:o.vy||0,g:o.g||0,d:calc(o.d,id),id,col:o.col,life:o.life,pi:o.pi,big:o.big,ar:o.ar,kn:o.kn,stun:o.stun,h:new Set()})}
let JT=0;function justDodge(){JT=.55;P.dgc=0;P.inv=Math.max(P.inv,.6);for(let i=0;i<2;i++)if(P.cds)P.cds[i]=Math.max(0,P.cds[i]-1);FX.push({k:'c',x:P.x+10,y:P.y+22,r:90,c:'#fff',t:.4,T:.4});FX.push({k:'c',x:P.x+10,y:P.y+22,r:55,c:J().acc,t:.3,T:.3});TX.push({x:P.x+10,y:P.y-18,s:'JUST DODGE!',t:1,c:1});se('ok');shk=2}
function hurt(d){if(state!='play')return;if(P.dg>0){if(!P.jd){P.jd=1;justDodge()}return}if(P.inv>0)return;P.hp-=d;se('hurt');P.inv=.9;P.kb=-P.dir*250;P.vy=-250;if(P.hp<=0)die()}
function die(){if(state!='play')return;se('over');state='over';OV=T;LB.h.end.forEach(f=>f('over'));award();P.hp=0;P.od=0;setTimeout(saveGame,0)}

/* ===== 物理 ===== */
function phys(e,dt){e.vy=Math.min(e.vy+1800*dt,900);
 e.x+=e.vx*dt;for(const q of PL)if(hit(e,q)){if(e.vx>0)e.x=q.x-e.w;else if(e.vx<0)e.x=q.x+q.w;e.hitW=1}
 e.y+=e.vy*dt;e.gnd=0;for(const q of PL)if(hit(e,q)){if(e.vy>0){e.y=q.y-e.h;e.gnd=1;e.plat=q}else e.y=q.y+q.h;e.vy=0}}

/* ===== 更新 ===== */
function upd(dt){T+=dt;if(FADE&&FADE.ph==0)return;
 if(msg.t>0)msg.t-=dt;
 if(state=='title'){titleUpd();return}
 if(state=='mode'){modeUpd();return}
 if(state=='over'){if((T-OV>4.5)||(T-OV>1.2&&(pressed.Enter||pressed.Space||pressed.KeyJ)))go(()=>{toMap();saveGame()});return}
 if(state=='menu'){menuUpd();return}
 if(state=='world'){worldUpd();return}
 if((state=='map'||state=='play')&&(pressed.Tab||(state=='map'&&pressed.Escape))){openMenu();return}
 if(state=='map'){mapUpd();return}
 if(state=='tut'){if(pressed.Enter||pressed.Space)resume();return}
 if(pressed.Escape&&state=='play'){openMenu();return}
 if(state=='clear'){if(pressed.KeyR||pressed.Enter)go(()=>{toMap();saveGame()});return}
 const mv=(K.ArrowRight||K.KeyD?1:0)-(K.ArrowLeft||K.KeyA?1:0);
 P.vx=mv*J().spd+P.kb;P.kb*=Math.pow(.01,dt);if(mv)P.dir=mv;P.ph+=Math.abs(mv)*dt*14;
 if((pressed.ShiftLeft||pressed.ShiftRight)&&P.dgc<=0&&P.dg<=0){P.dg=.2;P.dgc=.8;P.jd=0;se('dodge');P.dd=mv;P.dv=mv?0:((K.ArrowDown||K.KeyS?1:0)-(K.ArrowUp||K.KeyW?1:0));P.at=0;HQ=HQ.filter(h=>!h.c);P.aa=null;spk(P.x+10,P.y+P.h,6,'#ccc')}
 if(P.dg>0){P.dg-=dt;P.vx=P.dd*700;P.kb=0;if(P.dv)P.vy=P.dv<0?-260:320;if(CFG.q>1&&P.dd)FX.push({k:'g',c:J().acc,x:P.x+10,y:P.y+22,dir:P.dd,t:.25,T:.25})}
 if((pressed.Space||pressed.ArrowUp||pressed.KeyW)&&P.gnd){P.vy=-640;se('jump')}
 if(pressed.KeyQ&&!cur.lk)P.wi++;
 for(const k in CDS){CDS[k][0]-=dt;CDS[k][1]-=dt}P.acd-=dt;P.at-=dt;P.inv-=dt;P.dgc-=dt;if(P.hp>0&&P.hp/mhp()<=.25){HBT-=dt;if(HBT<=0){HBT=.85;se('beat')}}else HBT=0;
 {const wid=WID(),a=cdArr(wid);if(PCDW==wid)for(let i=0;i<2;i++)if(PCD[i]>0&&a[i]<=0)RDY['s'+i]=T;PCDW=wid;PCD=[a[0],a[1]];if(PDG>0&&P.dgc<=0)RDY.d=T;PDG=P.dgc}
 HQ.forEach(h=>h.t-=dt);{const rd=HQ.filter(h=>h.t<=0);HQ=HQ.filter(h=>h.t>0);rd.forEach(h=>h.f())}
 P.cbt-=dt;if(P.cbt<=0)P.cb=0;if(P.od>0){P.od-=dt;if(P.ev&&Math.random()<dt*36)PT.push({x:P.x+Math.random()*P.w,y:P.y+P.h-4,vx:(Math.random()-.5)*40,vy:-80-Math.random()*120,t:.5,T:.5,c:Math.random()<.5?'#0ff':'#fff'})}
 if(K.KeyJ&&P.acd<=0&&P.dg<=0&&!cur.nw&&!P.aa){if(P.gnd||!airAtk())combo()}
 ['KeyK','KeyL'].forEach((c,i)=>{const s=skSlot(WID(),i);if(pressed[c]&&s&&P.cds[i]<=0&&P.dg<=0&&!cur.nw){P.cds[i]=s.cd;se('skill');s.f()}});
 phys(P,dt);if(P.x<0)P.x=0;if(P.gnd&&P.plat.g)P.sx=P.plat.x+30;aaUpd(dt);if(P.gnd&&!P.aa)P.ax=0;
 if(P.y>700){P.hp-=15;if(P.hp<=0)die();else{P.x=P.sx;P.y=300;P.vy=0;P.inv=1}}
 PR=PR.filter(p=>{(p.tr=p.tr||[]).push([p.x,p.y]);if(p.tr.length>7)p.tr.shift();p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
  if(p.hm){let bt=null,bd=520;for(const e of E)if(!e.dead&&!p.h.has(e)){const dd=Math.hypot(e.x+e.w/2-p.x,e.y+e.h/2-p.y);if(dd<bd){bd=dd;bt=e}}if(bt){const sp=Math.hypot(p.vx,p.vy),want=Math.atan2(bt.y+bt.h/2-p.y,bt.x+bt.w/2-p.x),ca=Math.atan2(p.vy,p.vx);let df=want-ca;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;const na=ca+Math.max(-p.hm*dt,Math.min(p.hm*dt,df));p.vx=Math.cos(na)*sp;p.vy=Math.sin(na)*sp}}
  if(PL.some(q=>hit({x:p.x-3,y:p.y-3,w:6,h:6},q))){spk(p.x,p.y,4,p.col);if(p.wv)FX.push({k:'w',c:p.col,x:p.x,y:p.y,r:50,t:.3,T:.3});return false}
  for(const e of E)if(!e.dead&&!p.h.has(e)&&hit({x:p.x-4,y:p.y-4,w:8,h:8},e)){p.h.add(e);dmgE(e,p.d,p.id);if(p.stun&&!['h','p','t','b','k','u','c'].includes(e.k)){e.st=Math.max(e.st||0,.9);e.kx=0;e.atk=null}if(p.ch>0){const t=E.filter(x=>!x.dead&&!p.h.has(x)&&x!==e).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(t&&Math.hypot(t.x-p.x,t.y-p.y)<340){p.ch--;const sp=Math.hypot(p.vx,p.vy)||600,an=Math.atan2(t.y+t.h/2-p.y,t.x+t.w/2-p.x);p.vx=Math.cos(an)*sp;p.vy=Math.sin(an)*sp;p.hm=Math.max(p.hm||0,8);p.life=Math.max(p.life,.6);return true}return false}if(!p.pi)return false}
  return p.life>0});
 E.forEach(e=>{if(e.dead)return;e.t+=dt;e.fl-=dt;e.cd-=dt;e.hb-=dt;const dx=P.x-e.x,ad=Math.abs(dx);eUpd(e,dt,dx,ad);});
 E=E.filter(e=>!e.dead);coreFrame(dt);
 EB=EB.filter(b=>{b.vy+=(b.g||0)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;if(b.bomb&&(hit({x:b.x-4,y:b.y-4,w:8,h:8},P)||PL.some(q=>hit({x:b.x-3,y:b.y-3,w:6,h:6},q)))){boom(b);return false}
  if(hit({x:b.x-4,y:b.y-4,w:8,h:8},P)){hurt(b.dm||8);return false}
  return b.t>0&&!PL.some(q=>hit({x:b.x-3,y:b.y-3,w:6,h:6},q))});
 FX.forEach(f=>f.t-=dt);FX=FX.filter(f=>f.t>0);PT.forEach(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt});PT=PT.filter(p=>p.t>0);
 TX.forEach(t=>{t.t-=dt;t.y-=30*dt});TX=TX.filter(t=>t.t>0);
 if(cur.tut&&TUT[cur.id])for(const k of TUT[cur.id])if(!TF.has(k)&&P.x>k.x){TF.add(k);TB=k;k.s=null;if(k.f)k.f();state='tut';break}
 if(AR&&!AR.on&&!AR.done&&P.x>AR.x+70){AR.on=1;E=E.filter(e=>e.k=='b');EB=[];PL.push({x:AR.x,y:0,w:24,h:460,door:1},{x:AR.x+870,y:0,w:24,h:460,door:1});say('扉が閉ざされた！ボスを倒せ');shk=6}
 if(AR&&AR.on&&!E.some(e=>e.k=='b')){AR.on=0;AR.done=1;for(let i=PL.length-1;i>=0;i--)if(PL[i].door)PL.splice(i,1);say('扉が開いた！')}
 if(P.x>GOAL){if(E.some(e=>e.k=='b')){P.x=GOAL;if(msg.t<=0)say('ボスを倒せ！')}else{state='clear';CL[cur.id]=1;LB.h.end.forEach(f=>f('clear'));award();P.od=0;setTimeout(saveGame,0);CLs=T;se('clear');if(cur.rw){OWN[cur.rw]=1;if(!ORD.includes(cur.rw))ORD.push(cur.rw);say('')}}}}

/* ===== 描画 ===== */
const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#4a352c');bg.addColorStop(1,'#1d2229');
/* ===== 背景テーマ ===== */
const TH={
'1-1':{s:['#4a352c','#1d2229'],b:'#262b32',pf:'#3b434d',pt:'#6f7d8c',k:'city'},
'1-2':{s:['#5a3a3a','#20222a'],b:'#2b2a32',pf:'#4a3f3b',pt:'#c0703c',k:'bridge'},
'1-3':{s:['#0d2a30','#071418'],b:'#10353a',pf:'#2a4046',pt:'#4a9a9a',k:'sewer'},
'1-4':{s:['#1a2338','#0b0e18'],b:'#1d2433',pf:'#39414f',pt:'#7a8aa6',k:'gate'},
'M1':{s:['#3a1418','#12080a'],b:'#2a1216',pf:'#44282c',pt:'#e55',k:'arena'},
'1-5':{s:['#5a3a1a','#1c1410'],b:'#2c2018',pf:'#4a3a2c',pt:'#d8933a',k:'factory'},
'1-6':{s:['#1a2030','#0e1218'],b:'#1f2430',pf:'#3a3f4a',pt:'#6a7a8a',k:'town'},
D1:{s:['#103020','#08140e'],b:'#0f2a1c',pf:'#2a4a38',pt:'#6fd89a',k:'dojo'},
'1-7':{s:['#10203a','#060a14'],b:'#13213a',pf:'#26364f',pt:'#4aa8ff',k:'tower'},
B1:{s:['#401018','#0a0406'],b:'#2a0c12',pf:'#3a1c24',pt:'#ff4a5a',k:'core'}};
TH.T1={s:['#0f2438','#07101c'],b:'#102a40',pf:'#24405c',pt:'#5ac8ff',k:'dojo'};TH.T2={s:['#1a2338','#0b0e18'],b:'#1d2433',pf:'#39414f',pt:'#7a8aa6',k:'gate'};TH.T3={s:['#10203a','#060a14'],b:'#13213a',pf:'#26364f',pt:'#4aa8ff',k:'tower'};TH.T4={s:['#4a352c','#1d2229'],b:'#262b32',pf:'#3b434d',pt:'#6f7d8c',k:'city'};
TH['2-1']={s:['#2a4a3a','#0f1f1a'],b:'#173026',pf:'#2e3d2a',pt:'#7fbf6a',k:'forest1'};TH['2-2']={s:['#324a44','#10201c'],b:'#243a34',pf:'#38453d',pt:'#8fb58a',k:'ruins'};TH['2-3']={s:['#3a5a78','#142030'],b:'#1c3a4a',pf:'#344a50',pt:'#7fc4d4',k:'lake'};TH['2-4']={s:['#1a3a2a','#08140e'],b:'#12281d',pf:'#2a3a30',pt:'#6fcf8a',k:'vines'};TH.M2={s:['#2a3a2a','#120c0c'],b:'#1d2a1d',pf:'#3a3a2c',pt:'#e55',k:'arena2'};TH['2-5']={s:['#6a9ac0','#2a4a3a'],b:'#2a3a46',pf:'#4a4a40',pt:'#c8d46a',k:'solar'};TH['2-6']={s:['#2f5a6a','#0e1e24'],b:'#223a3a',pf:'#3a4640',pt:'#9ad8d0',k:'falls'};TH.D2={s:['#2a1a4a','#0c0818'],b:'#241640',pf:'#40305a',pt:'#c690ff',k:'dojo2'};TH['2-7']={s:['#1a3a30','#06120e'],b:'#10281f',pf:'#2a3a2a',pt:'#5fe0b0',k:'tree'};TH.B2={s:['#10282e','#050c10'],b:'#0e2428',pf:'#20363a',pt:'#4adfff',k:'core2'};
TH['3-1']={s:['#3a6a78','#10242c'],b:'#1d3a44',pf:'#2e464c',pt:'#7fd0d8',k:'flood1'};TH['3-2']={s:['#0f4a63','#041620'],b:'#0d3446',pf:'#26485a',pt:'#6ad0f0',k:'sunk'};TH['3-3']={s:['#0c2a3a','#030c14'],b:'#0b2230',pf:'#223e4c',pt:'#5ae0d0',k:'metro'};TH['3-4']={s:['#165a78','#06202e'],b:'#0f3a50',pf:'#2a5064',pt:'#8ae0ff',k:'debris'};TH.M3={s:['#1a3a48','#140808'],b:'#18303a',pf:'#3a4448',pt:'#ff7a4a',k:'pump'};TH['3-5']={s:['#0e5a78','#05222f'],b:'#0c3c52',pf:'#2c5468',pt:'#9ae8ff',k:'aqua'};TH['3-6']={s:['#1a2a58','#060a1c'],b:'#141f48',pf:'#2e3a64',pt:'#ff7ad8',k:'shop'};TH.D3={s:['#0a3a5a','#031018'],b:'#0a2c44',pf:'#1f4a68',pt:'#7ae8ff',k:'dojo3'};TH['3-7']={s:['#04141e','#010608'],b:'#08202c',pf:'#16303c',pt:'#4af0ff',k:'deep'};TH.B3={s:['#02101c','#000306'],b:'#061a2c',pf:'#12303f',pt:'#6a9cff',k:'abyss'};
function bubbles(n){if(CFG.q<1)return;g.fillStyle='rgba(200,240,255,.35)';for(let i=0;i<n;i++){g.beginPath();g.arc((i*97+Math.sin(T*.7+i)*14)%W,H-((i*53+T*(20+i%5*8))%(H+20)),1.5+i%3,0,7);g.fill()}}
function fish(n,c,y0,sp){if(CFG.q<1)return;g.fillStyle=c;for(let i=0;i<n;i++){const x=((i*211+T*(sp+i%4*10))%(W+80))-40,y=y0+(i*47)%160+Math.sin(T*2+i)*6;g.beginPath();g.ellipse(x,y,9,4,0,0,7);g.fill();g.beginPath();g.moveTo(x-8,y);g.lineTo(x-15,y-4);g.lineTo(x-15,y+4);g.fill()}}
function shafts(a){g.fillStyle='rgba(160,230,255,'+a+')';for(let i=0;i<5;i++){const x=40+i*210+Math.sin(T*.3+i)*20;g.beginPath();g.moveTo(x,0);g.lineTo(x+60,0);g.lineTo(x+170,H);g.lineTo(x+80,H);g.fill()}}
function trees(cam,f,st,col,h0,h1,tw){lay(cam,f,st,(x,i,r)=>{const h=h0+r*(h1-h0);g.fillStyle=col;g.fillRect(x+st/2-tw/2,460-h,tw,h+80);g.beginPath();g.ellipse(x+st/2,460-h,st*.38+r*20,h*.25+14,0,0,7);g.fill()})}
const MG={};function mist(y,c){const mk=y+'|'+c;let gr=MG[mk];if(!gr){gr=MG[mk]=g.createLinearGradient(0,y-60,0,y+80);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,c);gr.addColorStop(1,'rgba(0,0,0,0)')}g.fillStyle=gr;g.fillRect(0,y-60,W,140)}
function flies(n,c){if(CFG.q<1)return;g.fillStyle=c;for(let i=0;i<n;i++){const x=(i*173+Math.sin(T*.6+i)*40)%W,y=200+(i*89)%240+Math.sin(T*1.3+i*2)*14;g.globalAlpha=.4+.4*Math.sin(T*3+i);g.beginPath();g.arc(x,y,2,0,7);g.fill()}g.globalAlpha=1}
function rays(c){g.fillStyle=c;for(let i=0;i<5;i++){const x=120+i*190+Math.sin(T*.3+i)*20;g.beginPath();g.moveTo(x,0);g.lineTo(x+60,0);g.lineTo(x+170,H);g.lineTo(x+90,H);g.fill()}}
function lay(cam,f,st,fn){const a=Math.floor(cam*f/st);for(let i=a-1;i<a+W/st+2;i++)fn(i*st-cam*f,i,((i*2654435761)>>>0)%100/100)}
function drawBG(cam){const th=TH[cur.id],k=th.k,B=th.b;
 if(!th.gr){th.gr=g.createLinearGradient(0,0,0,H);th.gr.addColorStop(0,th.s[0]);th.gr.addColorStop(1,th.s[1])}
 g.fillStyle=th.gr;g.fillRect(0,0,W,H);if(CFG.q==0)return;
 if(k=='city'){g.fillStyle='rgba(200,96,42,.25)';g.beginPath();g.arc(700,300,120,0,7);g.fill();
  g.fillStyle=B;lay(cam,.4,170,(x,i,r)=>{const h=120+r*180,w=90+r*50;g.beginPath();g.moveTo(x,540);g.lineTo(x,460-h);g.lineTo(x+w*.45,460-h-20*r);g.lineTo(x+w,460-h+14);g.lineTo(x+w,540);g.fill()})}
 else if(k=='town'){g.fillStyle='#dfe6f0';g.beginPath();g.arc(780,90,32,0,7);g.fill();
  lay(cam,.4,140,(x,i,r)=>{const h=70+r*70,w=80+r*30;g.fillStyle=B;g.fillRect(x,470-h,w,h+70);g.beginPath();g.moveTo(x-6,470-h);g.lineTo(x+w/2,470-h-30);g.lineTo(x+w+6,470-h);g.fill();if(r>.4){g.fillStyle='rgba(240,190,80,.55)';g.fillRect(x+14,490-h,10,14)}});
  g.fillStyle='rgba(120,140,170,.12)';g.fillRect(0,380,W,120)}
 else if(k=='bridge'){g.fillStyle=B;lay(cam,.2,120,(x,i,r)=>g.fillRect(x,380-r*110,70,200));
  g.fillStyle='#34302f';lay(cam,.6,300,x=>g.fillRect(x,170,46,400));
  g.fillStyle='#5a3f35';g.fillRect(0,160,W,16);g.strokeStyle='#5a3f35';g.lineWidth=3;g.beginPath();lay(cam,.6,60,x=>{g.moveTo(x,176);g.lineTo(x+30,230);g.lineTo(x+60,176)});g.stroke()}
 else if(k=='sewer'){g.fillStyle=B;lay(cam,.5,240,x=>g.fillRect(x,0,34,H));
  g.fillStyle='#1c4a50';g.fillRect(0,40,W,14);g.fillRect(0,68,W,8);g.fillStyle='#2a6a70';lay(cam,.5,120,x=>g.fillRect(x,36,6,44));
  lay(cam,.5,240,x=>{g.fillStyle='rgba(120,255,220,.10)';g.beginPath();g.arc(x+17,100,80,0,7);g.fill();g.fillStyle='#bff';g.fillRect(x+12,90,10,6)});
  g.fillStyle='rgba(30,130,140,.6)';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=20)g.lineTo(x,500+Math.sin(x*.03+T*2+cam*.01)*4);g.lineTo(W,H);g.fill()}
 else if(k=='gate'){g.fillStyle='#8aa';for(let i=0;i<30;i++)g.fillRect((i*97)%W,(i*53)%260,2,2);
  lay(cam,.5,700,x=>{g.fillStyle=B;g.fillRect(x,110,60,430);g.fillStyle='#caa030';g.fillRect(x,110,60,12)});
  for(let j=0;j<2;j++){const a=Math.sin(T*.8+j*2)*.5,ox=200+j*500;g.fillStyle='rgba(180,220,255,.08)';g.beginPath();g.moveTo(ox,0);g.lineTo(ox+Math.tan(a-.15)*540,540);g.lineTo(ox+Math.tan(a+.15)*540,540);g.fill()}
  g.fillStyle='#2a3344';lay(cam,.6,50,x=>g.fillRect(x,400,3,70));g.fillRect(0,418,W,2)}
 else if(k=='arena'){lay(cam,.5,260,x=>{g.fillStyle=B;g.fillRect(x,0,50,H);g.fillStyle='#c93';for(let y=20;y<H;y+=60)g.fillRect(x,y,50,14)});
  g.fillStyle='rgba(255,40,40,'+(.05+.05*Math.sin(T*4))+')';g.fillRect(0,0,W,H)}
 else if(k=='factory'){lay(cam,.35,300,(x,i,r)=>{g.fillStyle=B;g.fillRect(x,170+r*40,50,300);g.fillStyle='rgba(190,160,130,.16)';for(let j=0;j<3;j++){g.beginPath();g.arc(x+25+Math.sin(T+j+i)*10,150+r*40-j*34,16+j*5,0,7);g.fill()}});
  g.fillStyle='#3a2c20';g.fillRect(0,100,W,14);
  lay(cam,.5,380,(x,i)=>{g.save();g.translate(x+100,280);g.rotate(T*.5*(i%2?1:-1));g.strokeStyle='#4a3a2c';g.lineWidth=8;g.beginPath();g.arc(0,0,44,0,7);for(let j=0;j<8;j++){g.moveTo(Math.cos(j*.785)*44,Math.sin(j*.785)*44);g.lineTo(Math.cos(j*.785)*58,Math.sin(j*.785)*58)}g.stroke();g.restore()})}
 else if(k=='dojo'){g.strokeStyle='rgba(111,216,154,.16)';g.lineWidth=1;g.beginPath();lay(cam,.3,60,x=>{g.moveTo(x,0);g.lineTo(x,H)});for(let y=60;y<H;y+=60){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();
  lay(cam,.5,320,x=>{g.fillStyle='#1c4a34';g.fillRect(x,40,54,150);g.fillStyle='#6fd89a';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('武',x+27,100)});
  g.strokeStyle='#4aa87a';g.lineWidth=4;lay(cam,.7,500,x=>{g.beginPath();g.moveTo(x,462);g.lineTo(x,370);g.moveTo(x-20,390);g.lineTo(x+20,390);g.stroke();g.beginPath();g.arc(x,358,10,0,7);g.stroke()})}
 else if(k=='tower'){lay(cam,.3,600,(x,i)=>{g.fillStyle=B;g.fillRect(x,70,30,470);g.fillStyle=Math.sin(T*3+i)>0?'#f44':'#611';g.beginPath();g.arc(x+15,64,5,0,7);g.fill()});
  lay(cam,.5,110,(x,i,r)=>{g.fillStyle='#17294a';g.fillRect(x,200,70,300);for(let j=0;j<6;j++){g.fillStyle=(Math.floor(T*2+i*3+j*r*5)%3)?'#2af':'#164';g.fillRect(x+10,214+j*40,8,6);g.fillRect(x+24,214+j*40,30,3)}})}
 else if(k=='forest1'){trees(cam,.2,90,'#1d3a2c',150,260,10);rays('rgba(255,230,150,.05)');lay(cam,.3,900,x=>{g.fillStyle='#2a3a3a';g.fillRect(x+300,200,40,260);g.fillRect(x+420,230,40,230);g.fillRect(x+290,190,180,14)});trees(cam,.45,140,B,220,340,16);mist(420,'rgba(160,220,190,.10)');flies(14,'#cf8')}
 else if(k=='ruins'){lay(cam,.35,200,(x,i,r)=>{const h=140+r*200,w=100+r*60;g.fillStyle=B;g.fillRect(x,460-h,w,h+80);g.fillStyle='rgba(0,0,0,.35)';for(let yy=460-h+20;yy<440;yy+=44)for(let xx=x+14;xx<x+w-20;xx+=34)g.fillRect(xx,yy,16,24);g.fillStyle='#3a7040';g.fillRect(x,460-h,w,6+r*8);g.strokeStyle='#3c6b3c';g.lineWidth=3;g.beginPath();g.moveTo(x+12,460-h);g.bezierCurveTo(x+4,460-h+40,x+24,460-h+70,x+10,460-h+110+r*60);g.stroke()});mist(440,'rgba(170,220,200,.12)');flies(8,'#cfa')}
 else if(k=='lake'){g.fillStyle='rgba(60,110,140,.55)';g.fillRect(0,300,W,H);lay(cam,.15,260,(x,i,r)=>{g.fillStyle='#1f3a4a';g.beginPath();g.moveTo(x,300);g.lineTo(x+130,240-r*50);g.lineTo(x+260,300);g.fill()});lay(cam,.3,900,x=>{g.fillStyle='#1c2e3a';g.fillRect(x+500,150,14,150);g.fillRect(x+470,140,74,12);g.beginPath();g.arc(x+507,140,22,Math.PI,0);g.fill()});g.strokeStyle='rgba(200,235,255,.18)';g.lineWidth=2;for(let i=0;i<9;i++){const yy=312+i*22;g.beginPath();for(let x=0;x<=W;x+=24)g.lineTo(x,yy+Math.sin(x*.05+T*1.5+i)*2);g.stroke()}lay(cam,.8,40,(x,i,r)=>{g.strokeStyle='#2f5a45';g.lineWidth=2;g.beginPath();g.moveTo(x,500);g.lineTo(x+r*6-3,470-r*20);g.stroke()});mist(310,'rgba(190,225,240,.14)')}
 else if(k=='vines'){lay(cam,.5,260,(x,i,r)=>{g.fillStyle=B;g.fillRect(x,100+r*40,50,H);g.fillRect(x-12,96+r*40,74,14)});g.fillStyle='#07120d';g.beginPath();g.moveTo(0,0);for(let x=0;x<=W;x+=40)g.lineTo(x,40+((x*7)%5)*10);g.lineTo(W,0);g.fill();rays('rgba(200,255,200,.06)');lay(cam,.6,90,(x,i,r)=>{g.strokeStyle='#2f5a35';g.lineWidth=3;g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x+Math.sin(T+i)*8,70+r*80,x+Math.sin(T*.8+i)*10,100+r*160);g.stroke();g.fillStyle='#3d7a45';g.beginPath();g.arc(x+Math.sin(T*.8+i)*10,100+r*160,5,0,7);g.fill()});flies(10,'#9fe')}
 else if(k=='arena2'){lay(cam,.5,300,(x,i)=>{g.fillStyle=B;g.fillRect(x,180,40,300);g.fillStyle='rgba(255,80,70,'+(.5+.4*Math.sin(T*3+i))+')';g.beginPath();g.arc(x+20,176,9,0,7);g.fill()});trees(cam,.25,120,'#0f1a12',200,300,12);g.fillStyle='rgba(255,60,50,'+(.04+.04*Math.sin(T*4))+')';g.fillRect(0,0,W,H);mist(430,'rgba(150,200,150,.08)')}
 else if(k=='solar'){g.fillStyle='rgba(255,240,180,.8)';g.beginPath();g.arc(760,110,40,0,7);g.fill();lay(cam,.12,320,(x,i,r)=>{g.fillStyle='#3a5a4a';g.beginPath();g.ellipse(x+160,420,220,70+r*40,0,Math.PI,0);g.fill()});for(let i=0;i<4;i++){g.fillStyle='rgba(255,255,255,.55)';const x=((i*300+T*8)%(W+240))-120;g.beginPath();g.ellipse(x,70+i*28,70,16,0,0,7);g.fill()}lay(cam,.4,150,(x,i,r)=>{g.save();g.translate(x+60,430);g.rotate(-.3+r*.2);g.fillStyle=r>.7?'#2a3646':'#2f4a6a';g.fillRect(-46,-34,92,40);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;g.beginPath();g.moveTo(-46,-14);g.lineTo(46,-14);g.moveTo(0,-34);g.lineTo(0,6);g.stroke();g.restore();g.fillStyle='#444';g.fillRect(x+58,432,5,40)})}
 else if(k=='falls'){lay(cam,.3,400,(x,i,r)=>{g.fillStyle=B;g.fillRect(x,120+r*100,150,H)});lay(cam,.45,360,(x,i)=>{g.fillStyle='rgba(190,230,240,.3)';g.fillRect(x+40,40,26,440);g.fillStyle='rgba(255,255,255,.4)';for(let q=0;q<8;q++)g.fillRect(x+44+((q*7)%18),((T*160+q*60)%440)+40,2,24)});mist(470,'rgba(230,250,255,.2)');flies(6,'#bff')}
 else if(k=='dojo2'){g.strokeStyle='rgba(200,130,255,.14)';g.lineWidth=1;g.beginPath();lay(cam,.3,60,x=>{g.moveTo(x,0);g.lineTo(x,H)});for(let y=60;y<H;y+=60){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();lay(cam,.5,300,(x,i)=>{g.strokeStyle='rgba(200,130,255,.4)';g.lineWidth=2;g.beginPath();g.arc(x+100,240,54,T*.4+i,T*.4+i+4);g.stroke();g.beginPath();g.arc(x+100,240,32,-T*.6+i,-T*.6+i+3);g.stroke();g.fillStyle='rgba(200,130,255,.7)';const by=Math.sin(T*2+i)*6;g.beginPath();g.moveTo(x+100,214+by);g.lineTo(x+108,226+by);g.lineTo(x+100,238+by);g.lineTo(x+92,226+by);g.fill()});lay(cam,.6,200,(x,i,r)=>{g.strokeStyle='rgba(90,160,90,.6)';g.lineWidth=3;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+20,80+r*60,x+6,140+r*90);g.stroke()})}
 else if(k=='tree'){lay(cam,.3,520,(x,i,r)=>{g.fillStyle=B;g.fillRect(x+160,0,120,H);g.strokeStyle='rgba(120,255,200,.45)';g.lineWidth=2;for(let j=0;j<3;j++){g.beginPath();g.moveTo(x+180+j*35,H);g.lineTo(x+185+j*35+Math.sin(T+j)*3,0);g.stroke()}g.fillStyle='rgba(255,230,150,.55)';for(let j=0;j<5;j++)g.fillRect(x+190+(j%2)*40,120+j*60,12,16)});lay(cam,.5,160,(x,i,r)=>{g.fillStyle='#0f2a1f';g.beginPath();g.ellipse(x+80,20,100,50+r*30,0,0,7);g.fill()});mist(430,'rgba(120,240,190,.10)');flies(16,'#7fe')}
 else if(k=='flood1'){g.fillStyle=B;lay(cam,.3,170,(x,i,r)=>{const h=150+r*170;g.fillRect(x,330-h,70+r*40,h);g.fillStyle='rgba(255,230,160,.25)';for(let yy=330-h+16;yy<310;yy+=34)g.fillRect(x+12,yy,10,14);g.fillStyle=B});g.fillStyle='rgba(30,100,120,.68)';g.fillRect(0,330,W,H);g.strokeStyle='rgba(200,240,250,.35)';g.lineWidth=2;g.beginPath();for(let x=0;x<=W;x+=20)g.lineTo(x,330+Math.sin(x*.04+T*1.6+cam*.01)*3);g.stroke();lay(cam,.6,200,(x,i,r)=>{g.fillStyle='rgba(8,24,30,.55)';g.fillRect(x,330+r*20,40+r*30,10)});mist(325,'rgba(190,230,235,.12)');bubbles(10)}
 else if(k=='sunk'){shafts(.07);lay(cam,.5,300,(x,i,r)=>{g.fillStyle=B;g.fillRect(x,120+r*60,46,H)});g.fillStyle=B;g.fillRect(0,170,W,20);g.fillStyle='rgba(120,220,255,.25)';g.fillRect(0,166,W,3);lay(cam,.8,200,(x,i,r)=>{g.fillStyle='#071c28';g.fillRect(x,470-r*8,44,18);g.fillRect(x+8,458-r*8,26,12)});fish(8,'rgba(150,220,255,.25)',120,40);bubbles(24)}
 else if(k=='metro'){lay(cam,.5,240,(x,i,r)=>{g.fillStyle=B;g.fillRect(x,0,34,H);g.fillStyle='rgba(120,255,230,'+(.4+.4*Math.sin(T*3+i))+')';g.fillRect(x+40,110,22,6);g.fillStyle='rgba(120,255,230,.08)';g.beginPath();g.arc(x+51,113,50,0,7);g.fill()});g.fillStyle=B;g.fillRect(0,0,W,50);g.fillStyle='#10303c';g.fillRect(0,60,W,12);g.fillStyle='rgba(30,110,130,.4)';g.fillRect(0,440,W,H);g.strokeStyle='rgba(180,230,240,.2)';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();for(let x=0;x<=W;x+=24)g.lineTo(x,448+i*14+Math.sin(x*.05+T*1.4+i)*2);g.stroke()}bubbles(18)}
 else if(k=='debris'){lay(cam,.2,200,(x,i,r)=>{g.fillStyle='#0a2c3e';g.beginPath();g.moveTo(x,H);g.lineTo(x+30+r*20,280-r*120);g.lineTo(x+90,H);g.fill()});shafts(.06);lay(cam,.5,170,(x,i,r)=>{g.save();g.translate(x+40,160+((i*47)%200)+Math.sin(T*.8+i)*10);g.rotate(Math.sin(T*.4+i)*.3);g.fillStyle=B;g.fillRect(-24,-14,48,28);g.fillStyle='rgba(120,220,255,.2)';g.fillRect(-18,-8,10,8);g.restore()});bubbles(30);fish(6,'rgba(150,220,255,.2)',200,30)}
 else if(k=='pump'){lay(cam,.4,420,(x,i)=>{g.save();g.translate(x+120,250);g.rotate(T*.8*(i%2?1:-1));g.strokeStyle='#2c4452';g.lineWidth=14;for(let j=0;j<6;j++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(j*1.047)*90,Math.sin(j*1.047)*90);g.stroke()}g.beginPath();g.arc(0,0,96,0,7);g.stroke();g.restore()});g.fillStyle=B;g.fillRect(0,60,W,26);g.fillRect(0,110,W,12);g.strokeStyle='rgba(180,230,250,.35)';g.lineWidth=2;lay(cam,.5,120,(x,i)=>{for(let j=0;j<3;j++){const yy=((T*180+i*70+j*90)%320)+122;g.beginPath();g.moveTo(x+j*6,yy);g.lineTo(x+j*6,yy+18);g.stroke()}});g.fillStyle='rgba(255,60,40,'+(.04+.04*Math.sin(T*4))+')';g.fillRect(0,0,W,H);bubbles(14)}
 else if(k=='aqua'){lay(cam,.4,300,x=>{g.strokeStyle='rgba(170,235,255,.25)';g.lineWidth=6;g.beginPath();g.arc(x+150,H,200,Math.PI,0);g.stroke()});g.strokeStyle='rgba(200,245,255,.08)';g.lineWidth=3;for(let i=0;i<10;i++){g.beginPath();for(let x=0;x<=W;x+=30)g.lineTo(x,60+i*44+Math.sin(x*.03+T*1.2+i)*12);g.stroke()}const wx=((T*14)%(W+500))-250;g.fillStyle='rgba(2,20,35,.45)';g.beginPath();g.ellipse(wx,150,170,38,0,0,7);g.fill();g.beginPath();g.moveTo(wx-160,150);g.lineTo(wx-215,120);g.lineTo(wx-215,180);g.fill();fish(14,'rgba(200,245,255,.3)',230,50);lay(cam,.7,70,(x,i,r)=>{g.strokeStyle='#d86a8a';g.lineWidth=4;g.beginPath();g.moveTo(x,500);g.lineTo(x+(r-.5)*14,470-r*30);g.stroke()});bubbles(20)}
 else if(k=='shop'){lay(cam,.45,210,(x,i,r)=>{const cols=['#ff5ad8','#5af0ff','#ffd24a','#7aff9a'],col=cols[i&3],fk=((T*3+i)%7)<.2;g.fillStyle=B;g.fillRect(x,200+r*60,150,H);g.fillStyle=col;g.globalAlpha=fk?.2:.8;g.fillRect(x+20,226+r*60,100,10);g.fillRect(x+30,250+r*60,60,6);g.globalAlpha=1;g.fillStyle='rgba(255,230,160,.2)';g.fillRect(x+16,290+r*60,24,30);g.fillRect(x+60,290+r*60,24,30)});mist(440,'rgba(120,150,255,.1)');shafts(.03);bubbles(22)}
 else if(k=='dojo3'){g.strokeStyle='rgba(120,230,255,.14)';g.lineWidth=1;g.beginPath();lay(cam,.3,60,x=>{g.moveTo(x,0);g.lineTo(x,H)});for(let y=60;y<H;y+=60){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();lay(cam,.5,300,(x,i)=>{g.strokeStyle='rgba(120,230,255,.4)';g.lineWidth=2;g.beginPath();g.arc(x+100,240,54,T*.4+i,T*.4+i+4);g.stroke();g.beginPath();g.arc(x+100,240,32,-T*.6+i,-T*.6+i+3);g.stroke();const by=Math.sin(T*2+i)*6;g.fillStyle='rgba(120,230,255,.6)';g.beginPath();for(let j=0;j<6;j++){const a=j*1.047;g.lineTo(x+100+Math.cos(a)*10,226+by+Math.sin(a)*10)}g.closePath();g.fill()});bubbles(20)}
 else if(k=='deep'){lay(cam,.4,160,(x,i,r)=>{g.strokeStyle='rgba(60,240,255,'+(.25+.2*Math.sin(T*2+i))+')';g.lineWidth=3;g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();g.fillStyle=B;g.fillRect(x-14,160+r*100,28,H)});lay(cam,.55,320,(x,i)=>{g.fillStyle=B;g.fillRect(x+60,180,110,300);const p=.4+.4*Math.sin(T*2+i);g.fillStyle='rgba(70,240,255,'+p+')';g.beginPath();g.arc(x+115,230,16,0,7);g.fill();g.fillRect(x+70,300,90,4)});flies(24,'#7ff');bubbles(10)}
 else if(k=='abyss'){g.save();g.translate(W/2,230);const pu=Math.sin(T*2.2);g.fillStyle='rgba(100,150,255,'+(.1+.05*pu)+')';g.beginPath();g.arc(0,0,150,0,7);g.fill();g.strokeStyle='rgba(140,190,255,.5)';g.lineWidth=3;for(let i=0;i<3;i++){const a0=T*(.3+i*.15)*(i%2?-1:1);g.beginPath();g.arc(0,0,66+i*34,a0,a0+3.4);g.stroke()}g.fillStyle='#cfe0ff';g.beginPath();g.arc(0,0,24,0,7);g.fill();g.fillStyle='#021';g.beginPath();g.ellipse(0,0,6+pu*2,18,0,0,7);g.fill();g.restore();lay(cam,.4,240,(x,i,r)=>{g.strokeStyle='#0d3a5a';g.lineWidth=6;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+30,120,x-30,260,x+10,H);g.stroke()});for(let i=0;i<5;i++){const jx=((i*230+T*10)%(W+100))-50,jy=100+(i*67)%260+Math.sin(T+i)*14;g.fillStyle='rgba(120,180,255,.18)';g.beginPath();g.ellipse(jx,jy,22,16,0,Math.PI,0);g.fill()}shafts(.03);bubbles(16)}
 else if(k=='core2'){trees(cam,.2,110,'#0b1c20',160,260,12);g.save();g.translate(W/2,230);const pu=Math.sin(T*2.5);g.fillStyle='rgba(60,230,255,'+(.12+.06*pu)+')';g.beginPath();g.arc(0,0,130,0,7);g.fill();g.strokeStyle='rgba(60,230,255,.55)';g.lineWidth=3;for(let i=0;i<3;i++){const a0=T*(.4+i*.2)*(i%2?-1:1);g.beginPath();g.arc(0,0,60+i*34,a0,a0+3.6);g.stroke()}g.fillStyle='#8cf';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.fillStyle='#023';g.beginPath();g.ellipse(0,0,6+pu*2,16,0,0,7);g.fill();g.restore();lay(cam,.45,200,(x,i,r)=>{g.strokeStyle='#1f5a3a';g.lineWidth=4;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+30,200+r*80,x-10,H);g.stroke()});mist(440,'rgba(80,220,230,.08)')}
 else{g.fillStyle=B;lay(cam,.4,300,x=>g.fillRect(x,0,40,H));g.save();g.translate(W/2,230);g.fillStyle='rgba(255,60,80,'+(.2+.08*Math.sin(T*3))+')';g.beginPath();g.arc(0,0,90,0,7);g.fill();g.fillStyle='#ff4a5a';g.beginPath();g.arc(0,0,24,0,7);g.fill();g.fillStyle='#200';g.beginPath();g.arc(0,0,10,0,7);g.fill();
  g.strokeStyle='rgba(255,80,100,.5)';g.lineWidth=3;g.beginPath();g.arc(0,0,130,0,7);g.stroke();g.rotate(T*.3);g.beginPath();for(let j=0;j<12;j++){g.moveTo(Math.cos(j*.5236)*130,Math.sin(j*.5236)*130);g.lineTo(Math.cos(j*.5236)*160,Math.sin(j*.5236)*160)}g.stroke();g.restore()}}

/* ===== キャラクター描画 ===== */
function wpn(id,x,y,a,d){g.save();g.translate(x,y);g.scale(d,1);g.rotate(-a);g.lineCap='round';const ac=J().acc,f=P.at>0;if(LB.wd[id]){LB.wd[id](g,ac,f);g.restore();return}
 if(id=='sword'){g.strokeStyle='#8a6a4a';g.lineWidth=3;g.beginPath();g.moveTo(-3,0);g.lineTo(6,0);g.stroke();g.strokeStyle=ac;g.beginPath();g.moveTo(6,-5);g.lineTo(6,5);g.stroke();g.strokeStyle='#e8fbff';g.lineWidth=2.5;g.beginPath();g.moveTo(7,0);g.lineTo(34,0);g.stroke();g.strokeStyle=ac;g.lineWidth=1;g.beginPath();g.moveTo(9,-2);g.lineTo(32,-2);g.stroke()}
 else if(id=='laser'){g.fillStyle='#667';g.fillRect(-14,-3,32,6);g.fillStyle=ac;g.fillRect(18,-1.5,12,3);g.fillStyle='#99a';g.fillRect(4,-6,6,3);g.fillStyle='#445';g.fillRect(-2,3,4,6);if(f){g.fillStyle='#fff';g.beginPath();g.arc(32,0,5,0,7);g.fill()}}
 else if(id=='staff'){g.strokeStyle='#a89';g.lineWidth=3;g.beginPath();g.moveTo(-12,0);g.lineTo(28,0);g.stroke();const r=5+Math.sin(T*6)+(f?3:0);g.fillStyle=ac;g.beginPath();g.arc(32,0,r,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;g.beginPath();g.arc(32,0,r+4,0,7);g.stroke()}
 else if(id=='bow'){g.strokeStyle='#c9a46a';g.lineWidth=3;g.beginPath();g.arc(-6,0,18,-1,1);g.stroke();const ex=-6+18*Math.cos(1),ey=18*Math.sin(1);g.strokeStyle='#ddd';g.lineWidth=1;g.beginPath();g.moveTo(ex,-ey);g.lineTo(f?ex:-12,0);g.lineTo(ex,ey);g.stroke();if(!f){g.strokeStyle=ac;g.lineWidth=2;g.beginPath();g.moveTo(-12,0);g.lineTo(22,0);g.stroke()}}
 else if(id=='pistol'){g.fillStyle='#556';g.fillRect(-3,-3,18,5);g.fillStyle='#aab';g.fillRect(12,-2.5,10,3.5);g.fillStyle='#443';g.beginPath();g.moveTo(-3,2);g.lineTo(3,2);g.lineTo(1,10);g.lineTo(-5,10);g.fill();g.fillStyle=ac;g.fillRect(14,-4.5,2,2);if(f){g.fillStyle='#fff6c0';g.beginPath();g.moveTo(22,-5);g.lineTo(32,0);g.lineTo(22,4);g.fill()}}
 else if(id=='sniper'){g.fillStyle='#4a4f5a';g.fillRect(-16,-3,24,6);g.fillStyle='#8a8f9a';g.fillRect(8,-2,32,3.5);g.fillStyle='#223';g.fillRect(0,-8,16,5);g.fillStyle='#7ff';g.fillRect(14,-7,2,3);g.fillStyle='#665';g.beginPath();g.moveTo(-16,0);g.lineTo(-8,3);g.lineTo(-10,9);g.lineTo(-18,6);g.fill();if(f){g.fillStyle='#fff';g.beginPath();g.arc(42,0,6,0,7);g.fill()}}
 else if(id=='dagger'){g.fillStyle='#4a3a6a';g.fillRect(-5,-1.6,10,3.2);g.fillStyle=ac;g.fillRect(4,-5,3,10);g.globalAlpha=.85;g.fillStyle=ac;g.beginPath();g.moveTo(7,-3.5);g.lineTo(30,0);g.lineTo(7,3.5);g.closePath();g.fill();g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=1.2;g.beginPath();g.moveTo(8,0);g.lineTo(28,0);g.stroke()}
 else if(id=='shotgun'){g.fillStyle='#5a4a3a';g.fillRect(-14,-3,16,7);g.fillStyle='#889';g.fillRect(2,-4,30,3.5);g.fillRect(2,0,30,3.5);g.fillStyle='#664';g.fillRect(10,-1,10,5);g.fillStyle=ac;g.fillRect(30,-4,3,7.5);if(f){g.fillStyle='#ffd24a';g.beginPath();g.moveTo(33,-8);g.lineTo(50,0);g.lineTo(33,8);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.arc(36,0,4,0,7);g.fill()}}
 else{g.strokeStyle='#8a6a4a';g.lineWidth=3.5;g.beginPath();g.moveTo(-14,0);g.lineTo(28,0);g.stroke();g.fillStyle='#cdd';g.strokeStyle=ac;g.lineWidth=1.5;g.beginPath();g.moveTo(20,-2);g.lineTo(24,-14);g.lineTo(34,-10);g.lineTo(34,8);g.lineTo(24,12);g.closePath();g.fill();g.stroke()}
 g.restore()}
/* ===== 空中攻撃 ===== */
const expNeed=lv=>Math.round(90*Math.pow(1.35,lv-1));
function emblem(k,x,y,r){const ac=JOBS[k].acc,u=r/20;g.save();g.translate(x,y);if(LB.em[k]){LB.em[k](g,u,ac);g.restore();return}
 const bg2=g.createRadialGradient(0,-6*u,2*u,0,0,r);bg2.addColorStop(0,'#22324f');bg2.addColorStop(1,'#0a101c');g.fillStyle=bg2;g.beginPath();g.arc(0,0,r,0,7);g.fill();
 g.strokeStyle=ac;g.lineWidth=Math.max(1.5,2.2*u);g.beginPath();g.arc(0,0,r-1.2*u,0,7);g.stroke();
 g.lineCap='round';g.lineJoin='round';g.fillStyle=ac;g.strokeStyle=ac;g.lineWidth=2*u;
 if(k=='scout'){g.strokeStyle='#e8fbff';g.lineWidth=2.4*u;g.beginPath();g.moveTo(-8*u,9*u);g.lineTo(8*u,-9*u);g.stroke();g.strokeStyle=ac;g.lineWidth=2*u;g.beginPath();g.moveTo(-9*u,3*u);g.lineTo(-3*u,9*u);g.stroke();g.lineWidth=3*u;g.beginPath();g.moveTo(-11*u,-7*u);g.lineTo(9*u,7*u);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(9.5*u,7.4*u,1.6*u,0,7);g.fill()}
 else if(k=='mage'){g.beginPath();g.moveTo(0,-11*u);g.lineTo(7*u,0);g.lineTo(0,11*u);g.lineTo(-7*u,0);g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.2*u;g.beginPath();g.moveTo(0,-11*u);g.lineTo(0,11*u);g.moveTo(-7*u,0);g.lineTo(7*u,0);g.stroke();g.strokeStyle=ac;g.lineWidth=1.4*u;g.beginPath();g.ellipse(0,0,12*u,4*u,-.5,0,7);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(9*u,-9*u,1.6*u,0,7);g.fill()}
 else if(k=='archer'){emblemSn(u,ac)}
 else if(k=='archer_old'){g.beginPath();g.arc(-8*u,0,15*u,-1.05,1.05);g.stroke();g.strokeStyle='#e8fbff';g.lineWidth=1*u;const bx=-8*u+15*u*Math.cos(1.05),by=15*u*Math.sin(1.05);g.beginPath();g.moveTo(bx,-by);g.lineTo(bx,by);g.stroke();g.lineWidth=1.8*u;g.beginPath();g.moveTo(-9*u,0);g.lineTo(11*u,0);g.stroke();g.fillStyle='#e8fbff';g.beginPath();g.moveTo(14*u,0);g.lineTo(9*u,-3*u);g.lineTo(9*u,3*u);g.fill();g.strokeStyle=ac;g.lineWidth=1.4*u;g.beginPath();g.moveTo(-9*u,0);g.lineTo(-12*u,-3*u);g.moveTo(-9*u,0);g.lineTo(-12*u,3*u);g.stroke()}
 else{g.strokeStyle='#cbb08a';g.lineWidth=2.6*u;g.beginPath();g.moveTo(-8*u,11*u);g.lineTo(6*u,-9*u);g.stroke();g.fillStyle=ac;g.strokeStyle='#fff';g.lineWidth=1.2*u;g.beginPath();g.moveTo(2*u,-12*u);g.lineTo(12*u,-9*u);g.lineTo(11*u,2*u);g.lineTo(5*u,-3*u);g.closePath();g.fill();g.stroke()}
 g.restore()}
/* ===== スキルツリー（武器ごと・3系統×2段階） ===== */
const WNAME={T:'TUTORIAL  訓練シミュレーター',1:'WORLD 1  荒廃都市区',2:'WORLD 2  森の遺構',3:'WORLD 3  水没都市'};
function moss(e){g.fillStyle='rgba(96,170,76,.85)';g.fillRect(e.x+2,e.y,e.w*.5,4);g.beginPath();g.arc(e.x+e.w*.72,e.y+e.h*.5,4,0,7);g.fill();g.strokeStyle='#4c8f46';g.lineWidth=2;g.beginPath();g.moveTo(e.x+e.w*.3,e.y+4);g.quadraticCurveTo(e.x+e.w*.2,e.y+e.h*.5,e.x+e.w*.35,e.y+e.h*.8);g.stroke()}
WP.dagger.tr=[
 {n:'シャドウブリンク',d:'最寄りの敵の前へ瞬間移動して斬る。敵がいなければ前進',cd:2.5,c1:0,c2:80,f:l=>{shBlink(l==2?240:200,l==2?1.5:1);if(l==2)HQ.push({t:.2,f:()=>shBlink(240,1.5)})}},
 {n:'連刃',d:'魔刃で素早く連続斬り',cd:3,c1:40,c2:100,f:l=>{const n=l==2?6:4,m=l==2?1.4:1,dr=P.dir,ac=J().acc;P.at=P.ad=.4;P.cs=0;for(let i=0;i<n;i++)HQ.push({t:i*.07,f:()=>{const px=P.x,py=P.y,b={x:dr>0?px+P.w:px-72,y:py-6,w:72,h:P.h+12},d=calc(WP.dagger.d*1.3*m,'dagger');FX.push({k:'s',s:i%2,c:ac,x:dr>0?px+P.w:px,y:py+22,dir:dr,r:72,t:.2,T:.2});E.forEach(e=>hit(b,e)&&dmgE(e,d,'dagger'))}})}},
 {n:'ライフドレイン',d:'周囲を斬り、命中数に応じてHPを回復',cd:5,c1:60,c2:120,f:l=>{const r=l==2?115:95,cx=P.x+10,cy=P.y+22,d=calc(WP.dagger.d*2*(l==2?1.5:1),'dagger');let n=0;P.at=P.ad=.35;P.cs=2;FX.push({k:'c',x:cx,y:cy,r,c:'#c6f',t:.35,T:.35});shk=3;E.forEach(e=>{if(!e.dead&&Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<r+e.w/2){dmgE(e,d,'dagger');n++}});if(n){const h=Math.min(n,4)*(l==2?7:5);P.hp=Math.min(mhp(),P.hp+h);TX.push({x:P.x+10,y:P.y-8,s:'HP+'+h,t:.8,c:0})}}}];
const WORLDS=[
 {k:'T',s:'TW',n:'訓練シミュレーター',d:'操作を学ぶ、仮想の訓練空間',x:100,y:130,c:'#4aa8ff'},
 {k:1,s:'W1',n:'荒廃都市区',d:'崩壊した市街地。組織の無人兵器が徘徊している',x:240,y:255,c:'#ff9a4a'},
 {k:2,s:'W2',n:'森の遺構',d:'自然に飲まれた旧研究施設。守護ロボットが今も動く',x:110,y:430,c:'#5fcf7a'},
 {k:3,s:'W3',n:'水没都市',d:'水に沈んだ巨大都市。水中用ロボットが潜んでいる',x:410,y:440,c:'#4ab0ff'},{k:4,s:'W4',n:'？？？',d:'',x:420,y:135,c:'#8a94a8'},{k:5,s:'W5',n:'？？？',d:'',x:640,y:80,c:'#8a94a8'},{k:6,s:'W6',n:'？？？',d:'',x:680,y:215,c:'#8a94a8'},{k:7,s:'W7',n:'？？？',d:'',x:860,y:395,c:'#8a94a8'}];
const wOpen=k=>k=='T'||(LB.wu[k]&&!!CL[LB.wu[k]])||(k==1&&!!CL['T4'])||(k==2&&!!CL['B1'])||(k==3&&!!CL['B2']);
const wProg=k=>{const a=NODES.filter(n=>wk(n)==k);return[a.filter(n=>CL[n.id]).length,a.length]};
let WS=0;
function worldGo(){const w=WORLDS[WS];if(!wOpen(w.k))return se('ng'),say('このワールドはまだ開放されていません');const ns=NODES.filter(n=>wk(n)==w.k&&open(n));sel=ns.find(n=>!CL[n.id])||ns[ns.length-1];state='map';se('ok')}
function worldUpd(){const dx=(pressed.ArrowRight||pressed.KeyD?1:0)-(pressed.ArrowLeft||pressed.KeyA?1:0),dy=(pressed.ArrowDown||pressed.KeyS?1:0)-(pressed.ArrowUp||pressed.KeyW?1:0);
 {const d=dx>0?'r':dx<0?'l':dy>0?'d':dy<0?'u':null;if(d){const c=WORLDS[WS],t=assignDirs([WS-1,WS+1].filter(i=>i>=0&&i<WORLDS.length).map(i=>({t:i,dx:WORLDS[i].x-c.x,dy:WORLDS[i].y-c.y})))[d];if(t!=null){WS=t;se('move')}}}
 if(pressed.Escape||pressed.KeyE){state='map';return}
 if(pressed.Enter||pressed.Space||pressed.KeyJ)worldGo()}
function wIcon(w,o){const x=w.x,y=w.y;g.lineCap='round';
 if(!o){g.strokeStyle='#778';g.lineWidth=3;g.beginPath();g.arc(x,y-6,7,Math.PI,0);g.stroke();g.fillStyle='#778';g.fillRect(x-10,y-4,20,16);return}
 if(w.k=='T'){g.strokeStyle='#fff';g.lineWidth=1.5;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(x-16,y+i*10);g.lineTo(x+16,y+i*10);g.moveTo(x+i*10,y-16);g.lineTo(x+i*10,y+16);g.stroke()}}
 else if(w.k==1){g.fillStyle='#ffd9a0';g.beginPath();g.arc(x+8,y-8,6,0,7);g.fill();g.fillStyle='#1a2030';[[-16,8,12],[-8,18,12],[2,12,9],[10,16,8]].forEach(([dx,h,ww])=>g.fillRect(x+dx,y+14-h,ww,h))}
 else if(w.k==3){g.fillStyle='#bfe8ff';[[-14,10,9],[-4,16,10],[8,12,8]].forEach(([dx,h,ww])=>g.fillRect(x+dx,y+12-h,ww,h));g.strokeStyle='#4ab0ff';g.lineWidth=2.5;g.beginPath();for(let i=-16;i<=16;i+=4)g.lineTo(x+i,y+4+Math.sin(i*.5+T*3)*3);g.stroke()}
 else{g.fillStyle='#5a3d22';g.fillRect(x-3,y+2,6,14);g.fillStyle='#4fcf6a';g.beginPath();g.arc(x,y-6,11,0,7);g.arc(x-9,y+1,8,0,7);g.arc(x+9,y+1,8,0,7);g.fill()}}
function drawWorld(){const bgG=g.createRadialGradient(W/2,H/2,60,W/2,H/2,640);bgG.addColorStop(0,'#13213d');bgG.addColorStop(1,'#04060c');g.fillStyle=bgG;g.fillRect(0,0,W,H);
 for(let i=0;i<70;i++){g.globalAlpha=.2+.35*Math.abs(Math.sin(T*.8+i));g.fillStyle='#cfe';g.fillRect((i*127.3)%W,(i*71.7)%H,1.6,1.6)}g.globalAlpha=1;
 g.strokeStyle='rgba(120,160,255,.06)';g.lineWidth=1;g.beginPath();for(let x=0;x<W;x+=48){g.moveTo(x,0);g.lineTo(x,H)}for(let y=0;y<H;y+=48){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();
 g.strokeStyle='rgba(120,160,255,.08)';for(let i=1;i<4;i++){g.beginPath();g.ellipse(W/2,H/2,i*170,i*95,-.25,0,7);g.stroke()}
 for(let i=0;i<WORLDS.length-1;i++){const a=WORLDS[i],b=WORLDS[i+1],o=wOpen(b.k);g.strokeStyle=o?'rgba(255,255,255,.6)':'rgba(255,255,255,.16)';g.lineWidth=o?3:2;g.setLineDash(o?[]:[5,8]);g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo((a.x+b.x)/2+(i%2?34:-34),(a.y+b.y)/2-26,b.x,b.y);g.stroke();g.setLineDash([])}
 const cw=WORLDS.findIndex(x=>x.k==wk(sel));
 WORLDS.forEach((w,i)=>{const o=wOpen(w.k),on=i==WS,[c,t]=wProg(w.k),r=34;
  if(on){g.fillStyle='rgba(255,210,74,.14)';g.beginPath();g.arc(w.x,w.y,r+14+Math.sin(T*4)*3,0,7);g.fill()}
  const gr=g.createRadialGradient(w.x-10,w.y-12,4,w.x,w.y,r);gr.addColorStop(0,o?w.c:'#3a4254');gr.addColorStop(1,o?'#0c1626':'#10151f');g.fillStyle=gr;g.beginPath();g.arc(w.x,w.y,r,0,7);g.fill();
  g.strokeStyle=on?'#ffd24a':o?w.c:'#445';g.lineWidth=on?4:2.5;g.beginPath();g.arc(w.x,w.y,r,0,7);g.stroke();
  if(o&&t){g.strokeStyle='#6fe3a8';g.lineWidth=4;g.beginPath();g.arc(w.x,w.y,r+7,-Math.PI/2,-Math.PI/2+6.283*c/t);g.stroke()}
  wIcon(w,o);g.textAlign='center';g.fillStyle=o?'#fff':'#778';g.font='bold 15px sans-serif';g.fillText(w.s,w.x,w.y+r+20);if(o&&c==0&&w.k!='T'&&i!=cw){g.fillStyle='#ff6b6b';g.font='bold 12px sans-serif';g.fillText('NEW',w.x+r+8,w.y-r+6)}
  if(i==cw){const by=Math.sin(T*5)*3;g.fillStyle='#ffd24a';g.beginPath();g.moveTo(w.x,w.y-r-10+by);g.lineTo(w.x-7,w.y-r-22+by);g.lineTo(w.x+7,w.y-r-22+by);g.fill();g.font='bold 10px sans-serif';g.fillText('NOW',w.x,w.y-r-26+by)}});
 const w=WORLDS[WS],o=wOpen(w.k),[c,t]=wProg(w.k);g.save();g.translate(0,44);pn(724,14,222,160);g.textAlign='left';g.fillStyle=o?w.c:'#778';g.font='bold 20px sans-serif';g.fillText(w.s,740,44);g.fillStyle='#fff';g.font='bold 14px sans-serif';g.fillText(o?w.n:'COMING SOON',740,66);
 g.fillStyle='#9fb3d1';g.font='12px sans-serif';const ls=o?(w.d.match(/.{1,13}/g)||[]):[w.k==1?'開放条件：チュートリアルをクリア':w.k==2?'開放条件：W1のボスを撃破':w.k==3?'開放条件：W2のボスを撃破':'今後のアップデートで追加予定'];
 ls.forEach((s,i)=>g.fillText(s,740,88+i*17));if(o){g.fillStyle='#6fe3a8';g.fillText('進行 '+c+' / '+t,740,148);g.fillStyle='#ffd24a';g.fillText(w.k==2?'解放役職：エーテルユーザー':w.k==3?'解放役職：スナイパー':'Enter で入る',740,166-2)}
 g.restore();g.textAlign='left';pn(16,14,230,50);g.fillStyle='#fff';g.font='bold 18px sans-serif';g.fillText('WORLD MAP',32,40);g.fillStyle='#9fb3d1';g.font='11px sans-serif';g.fillText('行き先を選択',32,56);
 g.fillStyle='#7f94b5';g.font='11px sans-serif';g.textAlign='left';g.fillText('←→↑↓ 見た目の方向へ移動　Enter 入る　E / Esc 戻る',16,532);banner(486)}
/* ===== 右上アイコン・タブレット操作・操作選択 ===== */
let MI=0;const TST={x:0,y:0,up:0},TBN={},TPS={},SK0={cx:120,cy:420,r:72};
function iconsOn(){return state=='play'||state=='map'||state=='world'||(state=='menu'&&MN&&MN.back!='title')}
function gearIcon(x,y,r){g.save();g.translate(x,y);g.fillStyle='#e8f0ff';g.beginPath();for(let i=0;i<8;i++){const b=i*Math.PI/4,p=[[b-.2,r*.74],[b-.12,r],[b+.12,r],[b+.2,r*.74]];p.forEach(([a,rad],j)=>{const px=Math.cos(a)*rad,py=Math.sin(a)*rad;if(i==0&&j==0)g.moveTo(px,py);else g.lineTo(px,py)})}g.closePath();g.fill();g.fillStyle='#16213a';g.beginPath();g.arc(0,0,r*.36,0,7);g.fill();g.restore()}
function globeIcon(x,y,r){g.save();g.translate(x,y);g.strokeStyle='#e8f0ff';g.lineWidth=1.6;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.beginPath();g.ellipse(0,0,r*.45,r,0,0,7);g.stroke();g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.moveTo(-r*.87,-r*.5);g.lineTo(r*.87,-r*.5);g.moveTo(-r*.87,r*.5);g.lineTo(r*.87,r*.5);g.stroke();g.restore()}
function drawIcons(){if(!iconsOn())return;
 [[W-76,30,0],[W-30,30,1]].forEach(([x,y,k])=>{const on=k?(state=='menu'&&MN.tab==1&&!MN.cl):state=='world';g.save();if(!k&&state=='play')g.globalAlpha=.45;g.beginPath();g.arc(x,y,19,0,7);g.fillStyle=on?'rgba(47,127,214,.9)':'rgba(8,14,26,.75)';g.fill();g.strokeStyle=on?'#8ad4ff':'rgba(255,255,255,.35)';g.lineWidth=1.6;g.stroke();k?gearIcon(x,y,11):globeIcon(x,y,10);g.restore()})}
function iconClick(x,y){if(!iconsOn())return false;
 if(Math.hypot(x-(W-30),y-30)<22){se('ok');if(state=='menu'){if(MN.cap!=null||MN.cl)return true;if(MN.tab==1)MN.cl=T;else{MN.tab=1;MN.i=0;MN.tt=T}}else openMenu(1);return true}
 if(Math.hypot(x-(W-76),y-30)<22){se('ok');const toW=()=>{WS=Math.max(0,WORLDS.findIndex(w=>w.k==wk(sel)));state='world'};
  if(state=='world')state='map';else if(state=='map')toW();else if(state=='play')say('ステージ中はワールド選択を開けません（メニューの「マップへ戻る」から）');
  else if(state=='menu'){if(MN.back=='play')say('ステージ中はワールド選択を開けません');else{const b=MN.back;closeMenu();if(b=='map')toW()}}return true}
 return false}
function modeUpd(){if(pressed.ArrowLeft||pressed.KeyA)MI=1;if(pressed.ArrowRight||pressed.KeyD)MI=0;if(pressed.Escape){state='title';TS=T;return}
 if(pressed.Enter||pressed.Space||pressed.KeyJ){CFG.tab=MI;saveCfg();go(newGame)}}
function modeClick(x,y){const v=x>=110&&x<=450?1:x>=490&&x<=830?0:-1;if(y>=160&&y<=400&&v>=0){MI=v;CFG.tab=v;saveCfg();go(newGame)}}
function drawMode(){const sc=cur;cur={id:'1-1'};drawBG(T*50);cur=sc;g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,0,W,H);g.textAlign='center';g.fillStyle='#fff';g.font='bold 26px sans-serif';g.fillText('操作方法を選んでください',W/2,90);g.fillStyle='#9fb3d1';g.font='13px sans-serif';g.fillText('あとから、設定タブでも切り替えられます',W/2,118);
 [[1,'タップ操作','画面をタップして操作します','左下のスティックで移動、右側のボタンで攻撃・スキル'],[0,'パソコン操作','キーボードで操作します','矢印キー / WASD で移動、J で攻撃']].forEach(([v,t,d1,d2],i)=>{const x=110+i*380,on=MI==v;pn(x,160,340,240,on?.92:.6,16);if(on){g.strokeStyle='#4aa8ff';g.lineWidth=3;rr(x,160,340,240,16);g.stroke()}
  g.strokeStyle='#e8f0ff';g.lineWidth=2.5;g.fillStyle='#e8f0ff';
  if(v){rr(x+110,208,120,80,12);g.stroke();g.beginPath();g.arc(x+150,248,14,0,7);g.stroke();g.beginPath();g.arc(x+150,248,5,0,7);g.fill();g.beginPath();g.arc(x+200,238,9,0,7);g.stroke();g.beginPath();g.arc(x+212,262,9,0,7);g.stroke()}
  else{rr(x+100,218,140,64,10);g.stroke();for(let r=0;r<3;r++)for(let c=0;c<7;c++){if(r==2&&c>0&&c<6)continue;g.fillRect(x+112+c*17,228+r*16,12,10)}g.fillRect(x+130,260,80,10)}
  g.fillStyle='#fff';g.font='bold 20px sans-serif';g.fillText(t,x+170,332);g.fillStyle='#9fb3d1';g.font='12px sans-serif';g.fillText(d1,x+170,356);g.fillText(d2,x+170,376)});
 g.fillStyle='#7f94b5';g.font='12px sans-serif';g.fillText('← → 選択　Enter 決定　Esc 戻る（タップでも選べます）',W/2,H-26)}
const TBT={atk:[880,440,52],jump:[775,478,38],k:[790,372,36],l:[885,338,36],dodge:[690,430,34],wpn:[700,360,26]};
function touchRole(x,y){if(Math.hypot(x-SK0.cx,y-SK0.cy)<SK0.r*1.5)return'stick';for(const r in TBT){const b=TBT[r];if(cur.nw&&(r=='atk'||r=='k'||r=='l'||r=='wpn'))continue;if(Math.hypot(x-b[0],y-b[1])<b[2]+8)return r}return null}
function tAct(r,ph,x,y){
 if(r=='stick'){if(ph==0){K.ArrowLeft=0;K.ArrowRight=0;TST.x=0;TST.y=0;TST.up=0;return}const dx=(x-SK0.cx)/SK0.r,dy=(y-SK0.cy)/SK0.r,m=Math.hypot(dx,dy)||1,k=m>1?1/m:1;TST.x=dx*k;TST.y=dy*k;K.ArrowLeft=TST.x<-.3?1:0;K.ArrowRight=TST.x>.3?1:0;if(TST.y<-.6&&!TST.up){pressed.Space=1;TST.up=1}if(TST.y>-.35)TST.up=0;return}
 if(ph==1){TBN[r]=1;if(r=='atk'){K.KeyJ=1;pressed.KeyJ=1}else if(r=='k')pressed.KeyK=1;else if(r=='l')pressed.KeyL=1;else if(r=='dodge')pressed.ShiftLeft=1;else if(r=='jump')pressed.Space=1;else if(r=='wpn')pressed.KeyQ=1}
 else{TBN[r]=0;if(r=='atk')K.KeyJ=0}}
function cpos(e){const r=cv.getBoundingClientRect(),sc=Math.min(r.width/W,r.height/H),ox=(r.width-W*sc)/2,oy=(r.height-H*sc)/2;return[(e.clientX-r.left-ox)/sc,(e.clientY-r.top-oy)/sc]}
cv.addEventListener('pointerdown',e=>{if(!CFG.tab||state!='play')return;const[x,y]=cpos(e),r=touchRole(x,y);if(!r)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}TPS[e.pointerId]=r;tAct(r,1,x,y)});
cv.addEventListener('pointermove',e=>{if(TPS[e.pointerId]=='stick'){const[x,y]=cpos(e);tAct('stick',1,x,y)}});
const pup=e=>{const r=TPS[e.pointerId];if(!r)return;delete TPS[e.pointerId];tAct(r,0)};cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);
function drawTouch(){if(!CFG.tab||state!='play')return;g.save();const s=SK0,ac=J().acc,w=WP[WID()];
 g.beginPath();g.arc(s.cx,s.cy,s.r,0,7);g.fillStyle='rgba(255,255,255,.10)';g.fill();g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=3;g.stroke();
 g.fillStyle='rgba(255,255,255,.5)';[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{g.beginPath();g.moveTo(s.cx+dx*(s.r-8),s.cy+dy*(s.r-8));g.lineTo(s.cx+dx*(s.r-20)-dy*7,s.cy+dy*(s.r-20)+dx*7);g.lineTo(s.cx+dx*(s.r-20)+dy*7,s.cy+dy*(s.r-20)-dx*7);g.fill()});
 g.fillStyle='rgba(120,190,255,.75)';g.beginPath();g.arc(s.cx+TST.x*s.r*.7,s.cy+TST.y*s.r*.7,28,0,7);g.fill();
 const btn=(r,label,sub,cd,mx,lock)=>{const b=TBT[r];if(!b||(cur.nw&&(r=='atk'||r=='k'||r=='l'||r=='wpn')))return;const[x,y,rd]=b,on=TBN[r];
  g.beginPath();g.arc(x,y,rd,0,7);g.fillStyle=on?'rgba(120,190,255,.6)':lock?'rgba(255,255,255,.06)':'rgba(255,255,255,.16)';g.fill();g.strokeStyle=lock?'rgba(255,255,255,.2)':r=='atk'?ac:'rgba(255,255,255,.55)';g.lineWidth=r=='atk'?4:2.5;g.stroke();
  if(cd>0){g.save();g.beginPath();g.arc(x,y,rd-1,0,7);g.clip();g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x-rd,y-rd,rd*2,rd*2*Math.min(1,cd/mx));g.restore();g.fillStyle='#fff';g.font='bold '+(rd>40?22:18)+'px sans-serif';g.textAlign='center';g.fillText(cd.toFixed(1),x,y+7)}
  else{const ls=(r=='k'||r=='l')?nm2(label,4):[label];g.fillStyle=lock?'#778':'#fff';g.textAlign='center';if(ls.length>1){g.font='bold 11px sans-serif';g.fillText(ls[0],x,y-6,rd*1.8);g.fillText(ls[1],x,y+7,rd*1.8);if(sub){g.font='10px sans-serif';g.fillStyle='#cfe0ff';g.fillText(sub,x,y+22,rd*1.7)}}else{g.font='bold '+(rd>40?18:13)+'px sans-serif';g.fillText(label,x,y+(sub?-1:5),rd*1.7);if(sub){g.font='10px sans-serif';g.fillStyle='#cfe0ff';g.fillText(sub,x,y+13,rd*1.7)}}}
  {const fl=RDY[{k:'s0',l:'s1',dodge:'d'}[r]];if(fl&&T-fl<.7&&Math.floor((T-fl)*10)%2==0){g.beginPath();g.arc(x,y,rd,0,7);g.strokeStyle='#5fe0ff';g.lineWidth=4;g.stroke();g.fillStyle='rgba(95,224,255,.3)';g.fill()}}};
 btn('atk','攻撃',nm2(w.n,4)[0],0,1,0);
 [0,1].forEach(i=>{const sk=skSlot(WID(),i);btn(i?'l':'k',sk?sk.n:'—',i?'L':'K',sk?P.cds[i]:0,sk?sk.cd:1,!sk)});
 btn('jump','JUMP','',0,1,0);btn('dodge','回避','',P.dgc,.8,0);btn('wpn','武器','Q',0,1,0);
 if(!cur.nw){const st=P.cbt>0&&P.cb>0?((P.cb-1)%3)+1:0;for(let i=0;i<3;i++){g.fillStyle=i<st?ac:'rgba(255,255,255,.25)';g.beginPath();g.arc(866+i*14,440-62,4,0,7);g.fill()}}
 g.restore()}
const BR={'ダッシュスラッシュ':4,'ライジングスラッシュ':5,'チャージショット':4,'ラピッドファイア':4,'スプレッドショット':5,'プラズマバースト':4,'サンダーストライク':4,'トリプルショット':4,'スピンクラッシュ':3,'グラウンドブレイク':5,'ゼロ距離ブラスト':4,'ダブルバレル':3,'スラッグショット':4,'ブリンクスタブ':4,'レーザーライフル':4,'ブラスターショットガン':5,'コンポジットボウ':6,'ヒートアックス':4,'エーテルダガー':4,'アークボルト':3,'レインアロー':3,'クイックドロウ':4,'バックステップショット':7,'ヘッドショット':3,'ダブルスナイプ':3,'スナイパーライフル':5};
function nm2(n,t=6){if(n.length<=t)return[n];const b=n.replace('・改',''),i=BR[b]||Math.ceil(b.length/2);return[n.slice(0,i),n.slice(i)]}
/* ===== 敵の攻撃システム（予告→判定→硬直、接触ダメージなし） ===== */
const EA={w:[.5,.16,.55,1.3],n:[.35,.22,.6,1.1],h:[.75,.22,.9,1.7],f:[.55,.5,.7,1.9],b:[.6,.2,.7,1.6],bv:[.45,.05,.6,1.6],bq:[.55,.05,.6,1.5],bz:[.5,.8,.5,1.8],r:[.55,.05,.6,2.2],t:[.55,.05,.5,1.7],d:[.5,.05,.8,2.2],p:[.65,.05,.7,2.6],j:[.6,.3,.7,2],c:[.6,.2,.8,1.7],s:[.5,.6,.8,2],u:[.5,.25,.8,1.5],k:[.7,.05,.6,2.4]};
const bA=(e,an,sp,o)=>EB.push({x:e.x+e.w/2,y:e.y+e.h*.4,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,t:4,...o}),aA=e=>Math.atan2(P.y+20-(e.y+e.h*.4),P.x+10-(e.x+e.w/2)),rg=(e,n,o,sp)=>{for(let i=0;i<n;i++)bA(e,o+i*6.2832/n,sp)};
const BP={1:['ring','burst'],2:['bombs','lines'],3:['lob','ring12'],4:['spiral','cannon'],5:['pillar','sweep'],6:['ring2','beam']};
const BA={
 g:(e,a,d,cx)=>{for(let i=0;i<2;i++)EB.push({x:cx+d*30,y:e.y+e.h-8,vx:d*(240+i*100),vy:0,t:2.6,dm:10});shk=3},
 z:(e,a,d)=>{e.vy=-720;a.vx=d*Math.min(330,Math.abs(P.x-e.x)*.9)},
 ring:e=>rg(e,8,.2,210),
 burst:e=>[0,.2,.4].forEach(t=>_h(t,()=>e.dead||bA(e,aA(e),300))),
 bombs:e=>{const gy=e.y+e.h;for(let i=0;i<4;i++){const x=P.x+10+(i-1.5)*90;FX.push({k:'w',c:'#f55',x,y:gy,r:40,t:.7,T:.7});EB.push({x,y:20,vx:0,vy:80,g:600,t:4,bomb:1})}},
 lines:(e,a,d)=>{const gy=e.y+e.h,sk=Math.floor(Math.random()*3);[8,50,95].forEach((h,i)=>i!=sk&&EB.push({x:e.x+e.w/2,y:gy-h,vx:d*300,vy:0,t:3}))},
 lob:(e,a,d,cx)=>{for(let i=0;i<3;i++){const T=1+i*.25,gv=700,tx=P.x+10-cx,ty=P.y+20-e.y;EB.push({x:cx,y:e.y+10,vx:tx/T,vy:(ty-.5*gv*T*T)/T,g:gv,t:4,bomb:1})}},
 ring12:e=>rg(e,12,0,150),
 spiral:e=>{for(let i=0;i<14;i++)_h(i*.1,()=>e.dead||bA(e,i*.55,200))},
 cannon:e=>{[-.12,.12].forEach(o=>bA(e,aA(e)+o,200,{tp:1,dm:14,t:6}))},
 pillar:e=>{const gy=e.y+e.h;[-110,0,110].forEach(o=>{const x=P.x+10+o;FX.push({k:'w',c:'#f55',x,y:gy,r:44,t:.8,T:.8});_h(.8,()=>{if(e.dead)return;FX.push({k:'l',c:'#7fe8ff',x,y:gy,t:.3,T:.3,sd:1});FX.push({k:'c',x,y:gy-20,r:50,c:'#7fe8ff',t:.3,T:.3});shk=4;if(Math.abs(P.x+10-x)<44&&P.y+P.h>gy-120)hurt(14)})})},
 sweep:e=>{const y=e.y+e.h-8;[-1,1].forEach(s=>EB.push({x:P.x+10+s*380,y,vx:-s*260,vy:0,t:3,dm:10}))},
 ring2:e=>{rg(e,16,0,200);_h(.35,()=>e.dead||rg(e,16,.2,200))},
 beam:(e,a,d,cx)=>{const y=e.y+e.h*.55;FX.push({k:'x',v:0,c:'#f55',x:cx,y,dir:d,r:700,t:.55,T:.55});_h(.55,()=>{if(e.dead)return;FX.push({k:'x',v:0,c:'#fff',x:cx,y,dir:d,r:700,t:.3,T:.3});shk=4;if((P.x+10-cx)*d>0&&Math.abs(P.y+22-y)<32)hurt(16)})}};
function EAof(e,a){return EA[e.k=='b'&&a?(a.m=='v'?'bv':a.m=='z'?'bz':a.m&&a.m!='s'?'bq':'b'):e.k]}
function eBox(e,dir){const k=e.k;
 if(k=='w')return{x:dir>0?e.x+e.w-4:e.x-26,y:e.y,w:30,h:e.h};
 if(k=='n')return{x:dir>0?e.x:e.x-60,y:e.y,w:e.w+60,h:e.h};
 if(k=='h')return{x:dir>0?e.x-20:e.x-60,y:e.y-8,w:e.w+80,h:e.h+14};
 if(k=='b')return{x:e.x-70,y:e.y,w:e.w+140,h:e.h+10};
 if(k=='f')return{x:e.x-3,y:e.y-3,w:e.w+6,h:e.h+6};
 if(k=='j')return{x:e.x-40,y:e.y-34,w:e.w+80,h:e.h+68};
 if(k=='c')return{x:dir>0?e.x+e.w-6:e.x-34,y:e.y-4,w:40,h:e.h+8};
 if(k=='s')return{x:e.x-4,y:e.y-4,w:e.w+8,h:e.h+8};
 if(k=='u')return{x:e.x-34,y:e.y-34,w:e.w+68,h:e.h+68};
 return null}
function eTele(e,dir){const k=e.k;if(k=='n')return{x:dir>0?e.x:e.x-130,y:e.y,w:e.w+130,h:e.h};if(k=='b')return e.atk.m=='s'?eBox(e,dir):null;if(k=='f')return null;if(k=='s')return{x:dir>0?e.x:e.x-384,y:e.y,w:e.w+384,h:e.h};return eBox(e,dir)}
function boom(b){FX.push({k:'c',x:b.x,y:b.y,r:56,c:'#ff9a4a',t:.3,T:.3});spk(b.x,b.y,8,'#fc8');shk=3;if(Math.hypot(P.x+10-b.x,P.y+22-b.y)<58)hurt(12)}
function eWind(e,a,dt,dx){const k=e.k,A=EAof(e,a);if(k=='b'&&a.m&&a.m!='s'&&a.m!='v'&&!a.tf){a.tf=1;FX.push({k:'c',x:e.x+e.w/2,y:e.y+e.h/2,r:70,c:'#ff4a4a',t:A[0],T:A[0]});FX.push({k:'w',c:'#f55',x:e.x+e.w/2,y:e.y+e.h,r:90,t:A[0],T:A[0]})}if(a.t<A[0]*.6)e.dir=Math.sign(dx)||e.dir;a.dir=e.dir;if(k=='f')e.y-=34*dt;else if(!['d','j','s','u'].includes(k)){e.vx=0;phys(e,dt)}}
function eStart(e,a){const k=e.k,dir=a.dir,cx=e.x+e.w/2,mx=cx+dir*14;if(['r','t','k','p','d'].includes(k)||(k=='b'&&a.m=='v'))se('eshot');else se('eswing');
 const aim=(my,sp)=>{const an=Math.atan2(P.y+20-my,P.x+10-mx);EB.push({x:mx,y:my,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,t:4})};
 if(k=='w'||k=='n'||k=='c'||(k=='b'&&a.m=='s'))FX.push({k:'s',s:0,c:'#ff6a5a',x:dir>0?e.x+e.w:e.x,y:e.y+e.h/2,dir,r:k=='b'?90:46,t:.2,T:.2});
 if(k=='r')aim(e.y+16,250);else if(k=='t')aim(e.y+14,290);
 else if(k=='b'&&a.m=='v'){for(let i=-1;i<=1;i++){const an=Math.atan2(P.y+20-e.y-30,P.x+10-cx)+i*.25;EB.push({x:e.x+25,y:e.y+30,vx:Math.cos(an)*240,vy:Math.sin(an)*240,t:4})}}
 else if(k=='d')EB.push({x:cx,y:e.y+e.h,vx:0,vy:60,g:900,t:4,bomb:1});
 else if(k=='p'){const T2=1,gv=700,tx=P.x+10-mx,ty=P.y+20-(e.y+8);EB.push({x:mx,y:e.y+8,vx:tx/T2,vy:(ty-.5*gv*T2*T2)/T2,g:gv,t:3,bomb:1})}
 else if(k=='f'){const an=Math.atan2(P.y+22-(e.y+e.h/2),P.x+10-cx);a.vx=Math.cos(an)*430;a.vy=Math.sin(an)*430}
 else if(k=='j'||k=='u'){FX.push({k:'c',x:cx,y:e.y+e.h/2,r:70,c:'#7fe8ff',t:.3,T:.3});shk=2}
 else if(k=='k'){const an=Math.atan2(P.y+20-(e.y+14),P.x+10-mx);EB.push({x:mx,y:e.y+14,vx:Math.cos(an)*210,vy:Math.sin(an)*210,t:6,tp:1,dm:11})}
 else if(k=='h'){FX.push({k:'w',c:'#ffb36b',x:cx+dir*30,y:e.y+e.h,r:70,t:.3,T:.3});shk=3;spk(cx+dir*40,e.y+e.h,6,'#fc8')}
 else if(k=='b'&&a.m=='s'){FX.push({k:'w',c:'#ff8a6a',x:cx,y:e.y+e.h,r:110,t:.35,T:.35});shk=5}else if(k=='b'&&BA[a.m])BA[a.m](e,a,dir,cx)}
function eStrike(e,a,dt){const k=e.k,dir=a.dir;
 if(k=='w'||k=='n'){const sp=k=='w'?300:560;e.vx=(e.gnd&&!groundAhead(e,dir))?0:dir*sp;phys(e,dt)}
 else if(k=='f'){e.x+=a.vx*dt;e.y+=a.vy*dt;const gy=groundY(e.x+e.w/2,e.y);if(e.y>gy-e.h)e.y=gy-e.h}
 else if(k=='b'&&a.m=='z'){e.vx=a.vx;phys(e,dt);if(!a.sl&&a.t>.2&&e.gnd){a.sl=1;const cx=e.x+e.w/2;FX.push({k:'c',x:cx,y:e.y+e.h-10,r:130,c:'#ff8a6a',t:.35,T:.35});FX.push({k:'w',c:'#ff8a6a',x:cx,y:e.y+e.h,r:140,t:.35,T:.35});shk=7;if(Math.abs(P.x+10-cx)<120&&P.y+P.h>e.y+e.h-50)hurt(14);[-1,1].forEach(s=>EB.push({x:cx,y:e.y+e.h-8,vx:s*260,vy:0,t:1.8,dm:10}))}}
  else if(k=='s'){e.x=Math.max(0,Math.min(LW-e.w,e.x+dir*640*dt))}
 else if(k!='d'&&k!='j'&&k!='u'){e.vx=0;phys(e,dt)}
 const b=(['w','n','h','f','c','j','s','u'].includes(k)||(k=='b'&&a.m=='s'))?eBox(e,dir):null;
 if(b&&!a.hit&&hit(b,P)){a.hit=1;hurt({w:10,n:11,h:15,f:9,b:16,c:12,j:9,s:12,u:10}[k])}}
function eRec(e,a,dt){const k=e.k;if(['f','d','j','s','u'].includes(k))e.y+=(e.by-e.y)*Math.min(1,dt*5);else{e.vx=0;phys(e,dt)}}
function eUpd(e,dt,dx,ad){const k=e.k,d0=Math.sign(dx)||1;if(e.ac==null)e.ac=1;e.ac-=dt;if(LB.ai[e.k]){LB.ai[e.k](e,dt,dx,ad);return}
 if(e.st>0){e.st-=dt;e.atk=null;e.kx*=Math.pow(.02,dt);if(['f','d','j','s','u'].includes(k))e.x+=e.kx*dt;else{e.vx=e.kx;e.hitW=0;phys(e,dt)}return}
 if(k=='b'&&!AR.on){e.vx=0;phys(e,dt);return}
 const a=e.atk;
 if(a){a.t+=dt;const A=EAof(e,a);
  if(a.k=='wind'){eWind(e,a,dt,dx);if(a.t>=A[0]){a.k='strike';a.t=0;a.hit=0;eStart(e,a)}}
  else if(a.k=='strike'){eStrike(e,a,dt);if(a.t>=A[1]){a.k='rec';a.t=0}}
  else{eRec(e,a,dt);if(a.t>=A[2]){e.atk=null;e.ac=A[3]}}
  return}
 const cdx=Math.abs(P.x+10-(e.x+e.w/2)),cdy=Math.abs(P.y+22-(e.y+e.h/2)),bg=m=>{e.atk={k:'wind',t:0,m:m||0,dir:e.dir}},
  go=sp=>{if(e.gnd&&sp&&k!='b'&&!groundAhead(e,Math.sign(sp))){sp=0;e.edge=1}e.vx=sp;phys(e,dt);if(e.edge){e.hitW=1;e.edge=0}if(e.y>700){if(k=='b'){e.x=LW-350;e.y=300;e.vy=0}else e.dead=1}};
 if(k=='w'){if(ad<260)e.dir=d0;else if(e.hitW)e.dir*=-1;e.hitW=0;go(e.dir*(ad<260?90:50));if(cdx<64&&cdy<48&&e.ac<=0)bg()}
 else if(k=='n'){if(ad<420)e.dir=d0;else if(e.hitW)e.dir*=-1;e.hitW=0;go(e.dir*(ad<420?(cdx>110?125:30):50));if(cdx<175&&cdx>60&&cdy<48&&e.ac<=0)bg()}
 else if(k=='h'){if(ad<320)e.dir=d0;else if(e.hitW)e.dir*=-1;e.hitW=0;go(e.dir*(ad<320?40:22));if(cdx<95&&cdy<60&&e.ac<=0)bg()}
 else if(k=='r'){if(ad<460)e.dir=d0;else if(e.hitW)e.dir*=-1;e.hitW=0;go(ad>230?e.dir*55:ad<150?-e.dir*45:0);if(ad<480&&e.ac<=0)bg()}
 else if(k=='b'){if(ad<600)e.dir=d0;else if(e.hitW)e.dir*=-1;e.hitW=0;go(e.dir*70);if(e.gnd&&Math.random()<dt*.5)e.vy=-550;if(e.ac<=0){const po=['v','g','z',...(BP[e.sk]||[])];if(cdx<130&&cdy<80&&Math.random()<.6)bg('s');else if(ad<640)bg(po[Math.floor(Math.random()*po.length)])}}
 else if(k=='f'){if(ad<420){e.x+=Math.sign(dx)*80*dt;e.by+=(P.y-70-e.by)*dt*.6}e.dir=d0;e.y=e.by+Math.sin(e.t*3)*25;if(ad<340&&e.ac<=0)bg()}
 else if(k=='j'){e.dir=d0;if(ad<500){e.x+=Math.sign(dx)*55*dt;e.by+=(P.y-30-e.by)*dt*.5}e.y=e.by+Math.sin(e.t*2.5)*14;if(cdx<95&&cdy<95&&e.ac<=0)bg()}
 else if(k=='c'){if(ad<300)e.dir=d0;else if(e.hitW)e.dir*=-1;e.hitW=0;go(e.dir*(ad<300?55:35));if(cdx<70&&cdy<50&&e.ac<=0)bg()}
 else if(k=='s'){if(ad<520){e.dir=d0;e.x+=d0*70*dt;e.by+=(P.y-e.by)*dt*.5}else{e.x+=e.dir*45*dt;if(Math.random()<dt*.15)e.dir*=-1}e.y=e.by+Math.sin(e.t*2)*8;if(ad<380&&Math.abs(P.y-e.y)<70&&e.ac<=0)bg()}
 else if(k=='u'){e.y=e.by+Math.sin(e.t*1.8)*10;e.dir=d0;if(cdx<115&&cdy<115&&e.ac<=0)bg()}
 else if(k=='d'){e.dir=d0;if(Math.abs(dx)>40)e.x+=Math.sign(dx)*95*dt;e.by+=(Math.max(110,Math.min(340,P.y-120))-e.by)*dt*1.2;e.y=e.by+Math.sin(e.t*3)*10;if(Math.abs(dx)<70&&e.ac<=0)bg()}
 else{e.vx=0;phys(e,dt);e.dir=d0;if((k=='t'&&ad<450&&e.ac<=0)||(k=='p'&&ad<540&&ad>130&&e.ac<=0)||(k=='k'&&ad<560&&e.ac<=0))bg()}}
function withPose(e,fn){const a=e.atk;if(!a){fn();return}const dir=a.dir||e.dir,px=e.x+e.w/2,py=e.y+e.h,A=EAof(e,a),r=a.k=='wind'?Math.min(1,a.t/A[0]):0;
 g.save();g.translate(px,py);if(a.k=='wind'){g.rotate(-dir*.18*r);g.scale(1+.06*r,1-.14*r);g.translate(-dir*5*r,0)}else if(a.k=='strike'){g.rotate(dir*.12);g.scale(1.14,.92);g.translate(dir*8,0)}
 g.translate(-px,-py);fn();g.restore()}
function drawTele(e){const a=e.atk;if(!a||a.k!='wind')return;const A=EAof(e,a),r=Math.min(1,a.t/A[0]),cx=e.x+e.w/2,dir=e.dir,k=e.k;
 g.save();g.fillStyle='rgba(255,60,50,'+(.1+.22*r)+')';g.strokeStyle='rgba(255,80,60,'+(.35+.4*r)+')';g.lineWidth=2;
 const b=eTele(e,dir);if(b){g.fillRect(b.x,b.y,b.w,b.h);g.strokeRect(b.x,b.y,b.w,b.h)}
 if(k=='r'||k=='t'||(k=='b'&&a.m=='v')){const mx=cx+dir*14,my=e.y+(k=='t'?14:16),an=Math.atan2(P.y+20-my,P.x+10-mx);g.beginPath();g.moveTo(mx,my);g.lineTo(mx+Math.cos(an)*200*r,my+Math.sin(an)*200*r);g.stroke()}
 if(k=='p'){const gy=groundY(P.x+10,P.y+P.h);g.beginPath();g.ellipse(P.x+10,gy,36,8,0,0,7);g.stroke()}
 if(k=='d'){const gy=groundY(cx,e.y+e.h);g.beginPath();g.moveTo(cx,e.y+e.h);g.lineTo(cx,gy);g.stroke()}
 if(k=='f'){g.beginPath();g.moveTo(cx,e.y+e.h/2);g.lineTo(P.x+10,P.y+22);g.stroke()}
 g.fillStyle='#ff4a3a';g.font='bold 16px sans-serif';g.textAlign='center';g.fillText('!',cx,e.y-14-Math.abs(Math.sin(T*14))*3);g.restore()}
function eBar(e){if(e.k=='b')return;
 if(e.hb>0){const al=Math.min(1,e.hb),w=e.w+10,x=e.x-5,y=e.y-12,v=e.hp/e.mhp;g.globalAlpha=al;g.fillStyle='rgba(0,0,0,.65)';rr(x-1,y-1,w+2,7,3);g.fill();const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'#ff5a4a');gr.addColorStop(1,v>.5?'#ffd24a':'#ff9a4a');g.fillStyle=gr;rr(x,y,Math.max(2,w*v),5,2.5);g.fill();g.globalAlpha=1}
 if(e.st>0){g.fillStyle='#ffe066';for(let i=0;i<3;i++){const an=T*10+i*2.09;g.beginPath();g.arc(e.x+e.w/2+Math.cos(an)*10,e.y-8+Math.sin(an)*3,2,0,7);g.fill()}}}
function groundAhead(e,dir){const px=dir>0?e.x+e.w+4:e.x-4,fy=e.y+e.h;return PL.some(q=>px>=q.x&&px<=q.x+q.w&&q.y>=fy-8&&q.y<=fy+10)}
let AC=null;const SEL={};
function acx(){if(AC===null){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){AC=0}}if(AC&&AC.state=='suspended')AC.resume();return AC}
let SEN=0;function tone(f0,f1,d,type,v,dl,bus){const a=acx();if(!a||SEN>24)return;SEN++;const t=a.currentTime+(dl||0),o=a.createOscillator(),gn=a.createGain();o.onended=()=>SEN--;o.type=type||'square';o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(bus||a.destination);o.start(t);o.stop(t+d+.03)}
function noise(d,v,f,dl,hp){const a=acx();if(!a)return;const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),da=b.getChannelData(0);for(let i=0;i<n;i++)da[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;const fl=a.createBiquadFilter();fl.type=hp?'highpass':'lowpass';fl.frequency.value=f;const gn=a.createGain(),t=a.currentTime+(dl||0);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(gn);gn.connect(a.destination);s.start(t)}
let ECB=null;
function echoBus(){const a=acx();if(!a)return null;if(ECB)return ECB;const inp=a.createGain(),dl=a.createDelay(1),fb=a.createGain(),lp=a.createBiquadFilter(),out=a.createGain();dl.delayTime.value=.5;fb.gain.value=.5;lp.type='lowpass';lp.frequency.value=3200;out.gain.value=.75;inp.connect(a.destination);inp.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(out);out.connect(a.destination);return ECB=inp}
function se(k){const m=[0,.35,.7,1][CFG.se??2];if(!m)return;const gap={hit:.035,crit:.05,kill:.06,swing:.05,shot:.04,eswing:.1,eshot:.1,move:.03}[k]||0,now=performance.now()/1000;if(SEL[k]&&now-SEL[k]<gap)return;SEL[k]=now;const v=x=>x*m;
 switch(k){
 case'swing':noise(.12,v(.2),1800,0,1);tone(520,180,.1,'triangle',v(.08));break;
 case'eswing':noise(.1,v(.1),1200,0,1);break;
 case'shot':tone(900,200,.09,'square',v(.09));noise(.06,v(.1),3000,0,1);break;
 case'snipe':tone(1400,80,.3,'sawtooth',v(.14));noise(.25,v(.2),2000,0,1);break;
 case'shotgun':noise(.22,v(.32),900);tone(170,50,.2,'sawtooth',v(.2));break;
 case'burst':tone(200,700,.25,'sawtooth',v(.11));noise(.25,v(.14),600);break;
 case'skill':tone(300,900,.18,'sawtooth',v(.1));tone(600,1200,.14,'triangle',v(.06),.05);break;
 case'hit':tone(240,90,.08,'square',v(.13));noise(.05,v(.12),2500,0,1);break;
 case'crit':tone(240,90,.08,'square',v(.14));tone(1200,1800,.12,'triangle',v(.1),.02);noise(.07,v(.14),3000,0,1);break;
 case'kill':tone(300,60,.22,'sawtooth',v(.12));noise(.16,v(.12),1200);break;
 case'hurt':tone(180,55,.28,'sawtooth',v(.22));noise(.22,v(.22),700);break;
 case'eshot':tone(520,240,.12,'sawtooth',v(.06));break;
 case'jump':tone(300,620,.1,'square',v(.05));break;
 case'dodge':noise(.14,v(.12),900,0,1);tone(700,300,.12,'triangle',v(.05));break;
 case'move':tone(660,0,.05,'square',v(.05));break;
 case'ok':{const b=echoBus();tone(1568,0,.07,'triangle',v(.12),0,b);tone(2093,0,.6,'sine',v(.15),.07,b);tone(1047,0,.5,'sine',v(.06),.07,b);break}
 case'back':tone(420,260,.1,'triangle',v(.07));break;
 case'ng':tone(200,140,.14,'square',v(.07));break;
 case'buy':tone(520,0,.07,'square',v(.07));tone(660,0,.07,'square',v(.07),.07);tone(880,0,.12,'square',v(.07),.14);break;
 case'open':tone(380,760,.12,'triangle',v(.06));break;
 case'clear':[523,659,784,1047].forEach((f,i)=>tone(f,0,.2,'square',v(.08),i*.1));break;
 case'over':tone(440,90,1,'sawtooth',v(.16));noise(.6,v(.1),500,.1);break;
 case'beat':tone(75,45,.13,'sine',v(.28));tone(70,42,.13,'sine',v(.22),.17);break}}
function drawOver(){const tt=T-OV,p=eo(Math.min(1,tt/.6)),a=t0=>Math.min(1,Math.max(0,(tt-t0)/.3));
 g.fillStyle='rgba(18,0,0,'+(.78*p)+')';g.fillRect(0,0,W,H);g.save();g.globalAlpha=p;g.textAlign='center';
 g.fillStyle='#ff4a4a';g.font='bold 70px sans-serif';g.fillText('GAME OVER',W/2,200-(1-p)*24);
 g.globalAlpha=p*a(.7);g.fillStyle='#fff';g.font='bold 18px sans-serif';g.fillText(cur&&cur.tut?'チュートリアルでは経験値とCRは入りません':'ここまでの獲得　EXP +'+Math.round(gain)+'　CR +'+crLast,W/2,262);
 g.globalAlpha=p*a(1);g.fillStyle='#ffd24a';g.font='bold 16px sans-serif';let yy=300;res.forEach(s=>{g.fillText(s,W/2,yy);yy+=24});
 g.globalAlpha=p*a(1.2)*(.6+.4*Math.sin(T*4));g.fillStyle='#fff';g.font='14px sans-serif';g.fillText('Enter / タップでステージ選択へ',W/2,H-90);g.restore()}
let RS=1;
function fitRes(){const cap=[1,1.6,2.5][CFG.q??2],r=(Math.min(innerWidth/W,innerHeight/H)*(window.devicePixelRatio||1))||1,n=Math.max(1,Math.min(cap,r));if(Math.abs(n-RS)<.02&&cv.width==Math.round(W*RS))return;RS=n;cv.width=Math.round(W*RS);cv.height=Math.round(H*RS)}
addEventListener('resize',fitRes);
const BG={},BGF={title:['Title.mp3'],w1:['World1.mp3'],boss1:['Boss1.mp3','Boss.mp3']};
function bgmTrack(){if(state=='title'||state=='mode'||(state=='menu'&&MN&&MN.back=='title'))return'title';const inS=state=='play'||(state=='tut'&&TB&&TB.back!='map')||(state=='menu'&&MN&&MN.back=='play')||state=='clear';if(!inS||!cur||cur.tut||wk(cur)!=1)return null;return(cur.t=='m'||cur.t=='b')?'boss1':'w1'}
function bgmTick(dt){if(typeof document!='undefined'&&document.hidden){for(const k in BG){const a=BG[k];if(a&&a.el&&!a.el.paused)a.el.pause()}return}const want=bgmTrack(),base=[0,.25,.5,.8][CFG.bg??2];
 for(const k in BGF){let a=BG[k];if(!a){if(want!=k)continue;try{a=BG[k]={el:new Audio(BGF[k][0]),v:0,i:0};a.el.loop=true;a.el.volume=0;a.el.addEventListener('error',()=>{if(++a.i<BGF[k].length){a.el.src=BGF[k][a.i];a.el.load()}else a.dead=1})}catch(e){delete BG[k];continue}}
  if(a.dead)continue;const tg=want==k?base:0;a.v+=(tg-a.v)*Math.min(1,dt*3);a.el.volume=Math.max(0,Math.min(1,a.v));
  if(want==k&&a.el.paused){const p=a.el.play();if(p&&p.catch)p.catch(()=>{})}else if(want!=k&&a.v<.01&&!a.el.paused){a.el.pause();a.el.currentTime=0}}}
function cdArr(id){return CDS[id]||(CDS[id]=[0,0])}
const SKC={};
function SKN(w){if(SKC[w])return SKC[w];const o=[];WP[w].tr.forEach((b,i)=>{o.push({id:w+'.'+i+'.1',n:b.n,cost:b.c1,cd:b.cd,desc:b.d,f:()=>b.f(1)});o.push({id:w+'.'+i+'.2',n:b.n2||b.n+'・改',cost:b.c2,cd:Math.round(b.cd*85)/100,desc:b.d2||b.d+'（強化版）',f:()=>{b.f(2);evFx(w,i)}})});return SKC[w]=o}
const _r=(c,r,t,x,y)=>FX.push({k:'c',x:x??P.x+10,y:y??P.y+22,r,c,t,T:t}),_w=(c,r,t,x)=>FX.push({k:'w',c,x:x??P.x+10,y:P.y+P.h,r,t,T:t}),_g=(c,x,t)=>FX.push({k:'g',c,x,y:P.y+22,dir:P.dir,t,T:.5}),_h=(t,f)=>HQ.push({t,f}),_p=(x,y,n,c,sx,sy,up=0)=>{for(let i=0;i<n;i++)PT.push({x,y,vx:(Math.random()-.5)*sx,vy:(Math.random()-.5)*sy-up,t:.4+Math.random()*.3,T:.7,c})};
const EVF={
 sword0:()=>{const d=P.dir;for(let k=1;k<=5;k++)_g('#6cf',P.x+10-d*k*24,.2+k*.06);FX.push({k:'x',v:0,c:'#fff',x:P.x+10,y:P.y+22,dir:d,r:220,t:.25,T:.25});_p(P.x+10,P.y+30,16,'#6cf',200,80)},
 sword1:()=>{const d=P.dir;FX.push({k:'u',c:'#ffd24a',x:d>0?P.x+P.w:P.x,y:P.y+40,dir:d,t:.5,T:.5,R:175});_h(.15,()=>{_r('#fff',90,.35,P.x+10,P.y-50);_p(P.x+10,P.y-60,24,'#ffd24a',160,100,160)})},
 sword2:()=>{[.08,.2,.32,.44].forEach((t,i)=>_h(t,()=>{_r(i%2?'#ffd24a':'#fff',70+i*10,.25,P.x+10+P.dir*(i%2?0:40),P.y+22);_p(P.x+10,P.y+22,8,'#6cf',260,260)}))},
 laser0:()=>{P.ev=1;_r('#0ff',80,.5);_w('#0ff',90,.6)},
 laser1:()=>{const d=P.dir,bx=P.x+10;[160,260,360].forEach((o,i)=>_h(.45+i*.2,()=>{_w('#fff',130,.4,bx+d*o);_p(bx+d*o,P.y+P.h-10,18,'#0ff',120,60,260)}))},
 laser2:()=>{for(let i=0;i<9;i++)_h(i*.25,()=>_r('#0ff',48,.35))},
 dagger0:()=>{for(let k=1;k<=5;k++)_g('#c6f',P.x+10-P.dir*k*44,.25+k*.05);_r('#c6f',70,.35);_p(P.x+10,P.y+22,16,'#c6f',200,200)},
 dagger1:()=>{const d=P.dir,px=P.x,py=P.y;for(let i=0;i<6;i++)_h(i*.07,()=>FX.push({k:'x',v:i%2,c:'#fff',x:(d>0?px+P.w:px)+d*(26+i*9),y:py+22,dir:d,r:64,t:.2,T:.2}))},
 dagger2:()=>{const cx=P.x+10,cy=P.y+22;_r('#f44',115,.4);E.forEach(e=>{if(!e.dead&&Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<115+e.w/2)for(let k=0;k<7;k++)PT.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:(cx-e.x-e.w/2)*2.2+(Math.random()-.5)*60,vy:(cy-e.y-e.h/2)*2.2+(Math.random()-.5)*60,t:.45,T:.5,c:'#f44'})})},
 staff0:()=>{const cx=P.x+10+P.dir*150,gy=P.y+P.h;for(let i=0;i<7;i++)_h(.1+i*.22,()=>FX.push({k:'l',c:'#c6f',x:cx+(Math.random()-.5)*190,y:gy,t:.25,T:.25,sd:Math.random()*9}))},
 staff1:()=>{const bx=P.x+10,d=P.dir;[150,230,310].forEach((o,i)=>_h(.8+i*.15,()=>{_r('#fff',90,.3,bx+d*o,P.y+P.h-16);_p(bx+d*o,P.y+P.h-16,22,'#fd6',320,320,120)}))},
 staff2:()=>{E.filter(e=>!e.dead&&Math.abs(e.x-P.x)<460).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x)).slice(0,3).forEach((e,i)=>_h(.12+i*.1,()=>{FX.push({k:'l',c:'#fff',x:e.x+e.w/2+14,y:e.y,t:.3,T:.3,sd:Math.random()*9});_r('#c6f',85,.35,e.x+e.w/2,e.y+e.h/2)}))},
 shotgun0:()=>{for(let i=0;i<10;i++)_h(i*.05,()=>_p(P.x+10,P.y+P.h,6,'#f93',80,60,-160))},
 shotgun1:()=>{const d=P.dir;for(let i=0;i<34;i++){const sp=300+Math.random()*500;PT.push({x:P.x+10+d*14,y:P.y+18,vx:d*sp,vy:(Math.random()-.5)*sp*.6,t:.3+Math.random()*.2,T:.5,c:i%2?'#f60':'#fd6'})}_r('#f60',70,.25,P.x+10+d*24,P.y+18)},
 shotgun2:()=>{[0,.16,.32].forEach((t,i)=>_h(t,()=>_r(['#fd6','#f84','#f44'][i],46+i*10,.22,P.x+10+P.dir*22,P.y+18)))},
 pistol0:()=>{for(let i=0;i<6;i++)_h(i*.06,()=>{_r('#ffe9a8',24,.15,P.x+10+P.dir*22,P.y+18);PT.push({x:P.x+10,y:P.y+22,vx:-P.dir*60,vy:-140,t:.5,T:.5,c:'#fc6'})})},
 pistol1:()=>{const d=P.dir;for(let i=0;i<24;i++){const a=(i/23-.5)*1.5,sp=400+Math.random()*200;PT.push({x:P.x+10+d*14,y:P.y+18,vx:d*Math.cos(a)*sp,vy:Math.sin(a)*sp,t:.3,T:.4,c:'#ffe9a8'})}_r('#ffe9a8',60,.25,P.x+10+d*20,P.y+18)},
 pistol2:()=>{for(let i=0;i<6;i++)_h(i*.06,()=>{_g('#ffe9a8',P.x+10,.25);_p(P.x+10,P.y+P.h,3,'#bbb',80,40,40)})},
 sniper0:()=>{const d=P.dir;FX.push({k:'x',v:0,c:'#f33',x:P.x+10,y:P.y+18,dir:d,r:560,t:.3,T:.3});_r('#f33',70,.3,P.x+10+d*20,P.y+18);_r('#fff',36,.2,P.x+10+d*20,P.y+18)},
 sniper1:()=>{E.filter(e=>!e.dead&&Math.abs(e.x-P.x)<760).sort((a,b)=>Math.abs(b.x-P.x)-Math.abs(a.x-P.x)).slice(0,2).forEach(t=>{const x=t.x+t.w/2,y=t.y+t.h/2;_r('#f33',30,.4,x,y);FX.push({k:'x',v:1,c:'#f33',x,y,dir:1,r:0,t:.4,T:.4});[1,-1].forEach(dd=>FX.push({k:'x',v:0,c:'#f33',x,y,dir:dd,r:44,t:.4,T:.4}))})},
 sniper2:()=>{const p=PR[PR.length-1];if(p)p.col='#9ff';_r('#9ff',60,.3,P.x+10+P.dir*20,P.y+18);FX.push({k:'l',c:'#9ff',x:P.x+10+P.dir*60,y:P.y+30,t:.25,T:.25,sd:2})},
 axe0:()=>{const y=P.y+P.h-2,x=P.x+10;[1,-1].forEach(d=>FX.push({k:'x',v:0,c:'#f93',x,y,dir:d,r:180,t:.5,T:.5}));_p(x,y,26,'#a86',260,120,220)},
 axe1:()=>_h(.32,()=>{const x=P.x+10+P.dir*100;FX.push({k:'x',v:1,c:'#f93',x,y:P.y+P.h-40,dir:1,r:0,t:.3,T:.3});_r('#fff',100,.3,x,P.y+P.h-20);_p(x,P.y+P.h,20,'#a86',260,100,260);shk=8}),
 axe2:()=>{const x0=P.x+10,d=P.dir,gy=P.y+P.h;for(let k=0;k<10;k++)_h(k*.1,()=>{_p(x0+d*(30+k*52),gy,8,'#a86',120,60,200);_w('#f93',40,.3,x0+d*(30+k*52))})}};
function evFx(w,i){const f=EVF[w+i];f&&f()}
function skDef(id){const[p,b,t]=id.split('.');return SKN(p)[b*2+(+t-1)]}
function skSlot(w,i){const id=(SLT[w]||[])[i]||(cur&&cur.id=='T3'&&i==1?w+'.1.1':null);return id?skDef(id):null}
function wList(){const o=[];ORD.forEach(k=>JOBS[k].w.forEach(w=>{if(!o.includes(w))o.push(w)}));return o}
function buyNode(w,nd){const i=SKN(w).indexOf(nd),par=i%2?SKN(w)[i-1]:null;
 if(SKU.has(nd.id))return se('ng'),say('解放済みです（Z / X でスロットにセット）');
 if(par&&!SKU.has(par.id))return se('ng'),say('先に前のスキルを解放してください');
 if(CR<nd.cost)return se('ng'),say('CRが足りません（必要 '+nd.cost+' CR）');
 CR-=nd.cost;SKU.add(nd.id);const sl=SLT[w]||(SLT[w]=[null,null]);
 const pi=par?sl.indexOf(par.id):-1;if(pi>=0)sl[pi]=nd.id;else if(!sl[0])sl[0]=nd.id;else if(!sl[1])sl[1]=nd.id;
 say('「'+nd.n+'」を解放しました');se('buy');saveGame()}
function equipNode(w,nd,s){if(!SKU.has(nd.id))return say('未解放のスキルです');const sl=SLT[w]||(SLT[w]=[null,null]);
 if(sl[s]==nd.id)sl[s]=null;else{const o=sl.indexOf(nd.id);if(o>=0)sl[o]=null;sl[s]=nd.id}saveGame();se('ok')}
function skillUpd(){if(pressed.ArrowUp||pressed.ArrowDown||pressed.ArrowLeft||pressed.ArrowRight||pressed.KeyW||pressed.KeyS||pressed.KeyA||pressed.KeyD)se('move');if(pressed.Digit1)MN.sub=0;if(pressed.Digit2)MN.sub=1;if(MN.sub!=1)return;
 const ws=wList(),wi=MN.wi%ws.length,wid=ws[wi],nd=SKN(wid);
 const dx=(pressed.ArrowRight||pressed.KeyD?1:0)-(pressed.ArrowLeft||pressed.KeyA?1:0),dy=(pressed.ArrowDown||pressed.KeyS?1:0)-(pressed.ArrowUp||pressed.KeyW?1:0);
 if(MN.fz==0){if(dy)MN.wi=(wi+dy+ws.length)%ws.length;if(dx>0){MN.fz=1;MN.ni=0}}
 else{const b=Math.floor(MN.ni/2),t=MN.ni%2;if(dy)MN.ni=((b+dy+3)%3)*2+t;if(dx>0&&t==0)MN.ni++;else if(dx<0){if(t==1)MN.ni--;else MN.fz=0}
  const node=nd[MN.ni];if(pressed.Enter||pressed.Space||pressed.KeyJ)buyNode(wid,node);if(pressed.KeyZ)equipNode(wid,node,0);if(pressed.KeyX)equipNode(wid,node,1)}}
function skillClick(x,y){if(y>=128&&y<=154){for(let i=0;i<2;i++)if(x>124+i*128&&x<244+i*128)MN.sub=i;return}
 if(MN.sub!=1)return;const ws=wList(),wid=ws[MN.wi%ws.length],nd=SKN(wid);
 if(x>=124&&x<=294){const i=Math.floor((y-168)/38);if(i>=0&&i<ws.length){MN.wi=i;MN.fz=0}return}
 for(let b=0;b<3;b++)for(let t=0;t<2;t++){const nx=320+t*270,ny=176+b*88;if(x>nx&&x<nx+190&&y>ny&&y<ny+52){const k=b*2+t;if(MN.fz==1&&MN.ni==k)buyNode(wid,nd[k]);MN.fz=1;MN.ni=k}}
 for(let s=0;s<2;s++){const sx=320+s*260;if(x>sx&&x<sx+240&&y>416&&y<446&&MN.fz==1)equipNode(wid,nd[MN.ni],s)}}
function mTabSkill(){g.textAlign='left';
 [['プレイヤー',0],['武器',1]].forEach(([s,i])=>{const x=124+i*128;rr(x,128,120,26,13);g.fillStyle=MN.sub==i?'#2f7fd6':'rgba(255,255,255,.07)';g.fill();g.fillStyle=MN.sub==i?'#fff':'#9fb3d1';g.font='bold 13px sans-serif';g.textAlign='center';g.fillText((i+1)+' '+s,x+60,146)});
 g.textAlign='right';g.fillStyle='#ffd24a';g.font='bold 14px sans-serif';g.fillText('CR  '+CR,836,146);g.textAlign='left';
 if(MN.sub==0){g.fillStyle='#9fb3d1';g.font='bold 22px sans-serif';g.textAlign='center';g.fillText('アップデートをお楽しみに！',W/2,300);g.font='14px sans-serif';g.fillText('プレイヤーのスキルツリーは、今後のアップデートで追加予定です。',W/2,332);g.textAlign='left';return}
 const ws=wList(),wid=ws[MN.wi%ws.length],nd=SKN(wid),sl=SLT[wid]||[];
 ws.forEach((w,i)=>{const y=168+i*38,on=i==MN.wi%ws.length;rr(124,y,170,34,8);g.fillStyle=on?(MN.fz==0?'rgba(255,210,74,.18)':'rgba(255,255,255,.12)'):'rgba(255,255,255,.04)';g.fill();if(on&&MN.fz==0){g.strokeStyle='#ffd24a';g.lineWidth=2;g.stroke()}g.fillStyle='#fff';g.font='13px sans-serif';g.fillText(WP[w].n,134,y+22,150)});
 if(MN.fz==1){g.fillStyle='#9fb3d1';g.font='12px sans-serif';g.fillText(nd[MN.ni].desc,400,146,330)}
 for(let b=0;b<3;b++){const y=176+b*88;g.strokeStyle=SKU.has(nd[b*2].id)?'#6fe3a8':'rgba(255,255,255,.2)';g.lineWidth=3;g.beginPath();g.moveTo(510,y+26);g.lineTo(590,y+26);g.stroke();
  for(let t=0;t<2;t++){const nn=nd[b*2+t],x=320+t*270,un=SKU.has(nn.id),av=un||t==0||SKU.has(nd[b*2].id),sel=MN.fz==1&&MN.ni==b*2+t,eq=sl.indexOf(nn.id);
   rr(x,y,190,52,10);g.fillStyle=un?'rgba(47,191,122,.16)':av?'rgba(255,255,255,.07)':'rgba(255,255,255,.03)';g.fill();g.strokeStyle=sel?'#ffd24a':un?'#2fbf7a':'rgba(255,255,255,.14)';g.lineWidth=sel?3:1.5;g.stroke();
   g.fillStyle=av?'#fff':'#667';g.font='bold 13px sans-serif';g.fillText(nn.n,x+10,y+20,170);
   g.font='11px sans-serif';g.fillStyle=un?'#6fe3a8':av?'#ffd24a':'#556';g.fillText(un?(eq>=0?'セット中：スロット'+(eq+1):'解放済み'):(av?nn.cost+' CR で解放':'前のスキルが必要'),x+10,y+40)}}
 for(let s=0;s<2;s++){const sx=320+s*260,d=sl[s]?skDef(sl[s]):null;rr(sx,416,240,30,8);g.fillStyle='rgba(255,255,255,.07)';g.fill();g.fillStyle='#9fd0ff';g.font='bold 11px sans-serif';g.textAlign='left';g.fillText((s?'L':'K')+'  スロット'+(s+1),sx+10,435);g.fillStyle=d?'#fff':'#667';g.font='12px sans-serif';g.textAlign='right';g.fillText(d?d.n:'未セット',sx+230,435);g.textAlign='left'}
 g.fillStyle='#7f94b5';g.font='11px sans-serif';g.fillText('Enter 解放・Z / X でスロット1 / 2にセット（もう一度で外れます）・→で選択 ←で戻る・1 / 2 サブタブ',320,468)}
function shBlink(dist,m){let dr=P.dir;const ox=P.x,d=calc(WP.dagger.d*2.2*m,'dagger'),tg=E.filter(e=>!e.dead&&Math.abs(e.x-P.x)<=340&&Math.abs(e.y-P.y)<120).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];let nx=P.x,got=0;if(tg){const lf=P.x<tg.x,tx=lf?tg.x-P.w-6:tg.x+tg.w+6,t0={x:tx,y:P.y,w:P.w,h:P.h};if(tx>=0&&tx<=LW-P.w&&!PL.some(q=>hit(t0,q))){nx=tx;dr=lf?1:-1;P.dir=dr;got=1}}if(!got)for(let k=0;k<dist/10;k++){const q2=nx+dr*10,t={x:q2,y:P.y,w:P.w,h:P.h};if(q2<0||q2>LW-P.w||PL.some(q=>hit(t,q)))break;nx=q2}P.x=nx;P.inv=Math.max(P.inv,.35);P.at=P.ad=.3;P.cs=2;const b={x:Math.min(ox,nx)-10,y:P.y-6,w:Math.abs(nx-ox)+P.w+20,h:P.h+12};FX.push({k:'x',v:0,c:J().acc,x:dr>0?ox+P.w:ox,y:P.y+22,dir:dr,r:Math.abs(nx-ox)+20,t:.25,T:.25});spk(P.x+10,P.y+20,10,J().acc);shk=2;E.forEach(e=>hit(b,e)&&dmgE(e,d,'dagger'))}
WP.sword.tr=[
 {n:'ダッシュスラッシュ',d:'前方へ突進しながら斬る',cd:2.5,c1:0,c2:80,f:l=>{const m=l==2?1.55:1;P.vx=P.dir*(l==2?850:700);P.kb=P.dir*600;melee(1.8*m,l==2?100:80,'sword',2,1)}},
 {n:'ライジングスラッシュ',d:'自分から弧の先端までを斬り上げる',cd:4,c1:40,c2:100,f:l=>risingSlash(l)},
 {n:'十字斬り',d:'前後に二連撃',cd:3,c1:60,c2:120,f:l=>crossSlash(l)}];
function risingSlash(l){const dr=P.dir,ac=J().acc,m=l==2?1.55:1,R=l==2?150:125;P.vy=-600;P.at=P.ad=.36;P.cs=1;
 const hf=(mm,fx)=>()=>{const px=P.x,py=P.y,cx=(dr>0?px+P.w:px)-dr*16,cy=py+50,d=calc(WP.sword.d*mm*m,'sword');
  if(fx){FX.push({k:'u',c:ac,x:dr>0?px+P.w:px,y:py+40,dir:dr,t:.4,T:.4,R});if(CFG.q>0)for(let i=0;i<14;i++)PT.push({x:px+10+dr*(10+Math.random()*60),y:py+40-Math.random()*120,vx:dr*(20+Math.random()*60),vy:-120-Math.random()*200,t:.35+Math.random()*.3,T:.6,c:i%3?ac:'#fff'});shk=6}
  E.forEach(e=>{const ex=(e.x+e.w/2-cx)*dr,ey=e.y+e.h/2-cy,dist=Math.hypot(ex,ey),an=Math.atan2(ey,ex);if(dist<R+e.w/2&&an<=1.15&&an>=-1.85)dmgE(e,d,'sword')})};
 HQ.push({t:.15,f:hf(2.6,1)},{t:.27,f:hf(1.6,0)})}
function crossSlash(l){const m=l==2?1.55:1,r=l==2?100:84,ac=J().acc,dr=P.dir;P.at=P.ad=.34;P.cs=0;
 const hf=v=>()=>{const px=P.x,py=P.y,fx=dr>0?px+P.w:px,cx=fx+dr*r*.55,cy=py+22,d=calc(WP.sword.d*1.6*m,'sword'),b=v?{x:cx-20,y:cy-80,w:40,h:160}:{x:dr>0?fx:fx-r,y:cy-18,w:r,h:36};
  FX.push({k:'x',v,c:ac,x:v?cx:fx,y:cy,dir:dr,r,t:.28,T:.28});shk=3;E.forEach(e=>hit(b,e)&&dmgE(e,d,'sword'))};
 HQ.push({t:.08,f:hf(0)},{t:.2,f:hf(1)});if(l==2)HQ.push({t:.32,f:hf(0)},{t:.44,f:hf(1)})}
WP.laser.tr=[
 {n:'オーバードライブ',d:'一定時間、通常攻撃の間隔が半分になる',cd:8,c1:0,c2:80,f:l=>{P.od=P.odm=l==2?9:6;P.ev=0;P.at=P.ad=.2;FX.push({k:'c',x:P.x+10,y:P.y+22,r:70,c:'#0ff',t:.4,T:.4});FX.push({k:'w',c:'#0ff',x:P.x+10,y:P.y+P.h,r:60,t:.4,T:.4});TX.push({x:P.x+10,y:P.y-10,s:'OVERDRIVE',t:.9,c:0})}},
 {n:'オービタルレーザー',d:'少し遅れて前方に光の柱が落ちる',cd:5,c1:40,c2:100,f:l=>{const dr=P.dir,bx=P.x+10,gy=P.y+P.h,w=l==2?110:100,d=calc(WP.laser.d*7*(l==2?1.3:1),'laser'),xs=l==2?[160,260,360]:[230];P.at=P.ad=.3;xs.forEach((o,i)=>{const cx=bx+dr*o,t0=.45+i*.2;FX.push({k:'w',c:'#0ff',x:cx,y:gy,r:w*.6,t:t0,T:t0});HQ.push({t:t0,f:()=>{FX.push({k:'l',c:'#0ff',x:cx,y:gy,t:.35,T:.35,sd:1.3+i});FX.push({k:'c',x:cx,y:gy-30,r:w*.7,c:'#0ff',t:.3,T:.3});shk=5;E.forEach(e=>Math.abs(e.x+e.w/2-cx)<w/2+e.w/2&&dmgE(e,d,'laser'))}})})}},
 {n:'フォースフィールド',d:'一定時間ダメージを無効化する',cd:8,c1:60,c2:120,f:l=>{P.inv=Math.max(P.inv,l==2?2.2:1.4);P.at=P.ad=.2;const cx=P.x+10,cy=P.y+22;FX.push({k:'c',x:cx,y:cy,r:l==2?100:60,c:'#0ff',t:.4,T:.4});if(l==2){const d=calc(WP.laser.d*4,'laser');E.forEach(e=>!e.dead&&Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<100+e.w/2&&dmgE(e,d,'laser'))}}}];
WP.staff.tr=[
 {n:'プラズマフィールド',d:'前方に継続ダメージの領域を展開',cd:4.5,c1:0,c2:80,f:l=>{const dr=P.dir,cx=P.x+10+dr*150,cy=P.y+P.h-20,r=l==2?120:95,n=l==2?7:5,d=calc(WP.staff.d*1.1*(l==2?1.4:1),'staff');P.at=P.ad=.3;for(let i=0;i<n;i++)HQ.push({t:.1+i*.22,f:()=>{FX.push({k:'c',x:cx,y:cy,r,c:'#c6f',t:.25,T:.25});E.forEach(e=>Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<r+e.w/2&&dmgE(e,d,'staff'))}})}},
 {n:'デトネイトマイン',d:'前方に設置し、遅れて大爆発する',cd:5,c1:40,c2:100,f:l=>{const dr=P.dir,bx=P.x+10,cy=P.y+P.h-16,r=l==2?120:125,d=calc(WP.staff.d*(l==2?2.6:3.4),'staff'),xs=l==2?[150,230,310]:[180];P.at=P.ad=.3;xs.forEach((o,i)=>{const cx=bx+dr*o,t0=.8+i*.15;FX.push({k:'w',c:'#fd6',x:cx,y:cy+16,r:r*.5,t:t0,T:t0});HQ.push({t:t0,f:()=>{FX.push({k:'c',x:cx,y:cy,r,c:'#fd6',t:.4,T:.4});FX.push({k:'w',c:'#fd6',x:cx,y:cy+16,r:r*1.1,t:.4,T:.4});shk=6;E.forEach(e=>Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<r+e.w/2&&dmgE(e,d,'staff'))}})})}},
 {n:'サンダーストライク',d:'近くの敵に落雷',cd:4,c1:60,c2:120,f:l=>thunder(l)}];
function thunder(l){const m=l==2?1.55:1,k=l==2?3:1,d=calc(WP.staff.d*3.2*m,'staff');P.at=P.ad=.3;
 E.filter(e=>!e.dead&&Math.abs(e.x-P.x)<460).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x)).slice(0,k).forEach((e,i)=>HQ.push({t:.1+i*.1,f:()=>{if(e.dead)return;FX.push({k:'l',c:J().acc,x:e.x+e.w/2,y:e.y,t:.3,T:.3,sd:Math.random()*9});FX.push({k:'c',x:e.x+e.w/2,y:e.y+e.h/2,r:50,c:J().acc,t:.3,T:.3});dmgE(e,d,'staff');shk=3}}))}
WP.bow.tr=[
 {n:'トリプルショット',d:'扇状に矢を放つ',cd:2.5,c1:0,c2:80,f:l=>{const n=l==2?5:3;for(let i=0;i<n;i++)shoot({d:12*(l==2?1.3:1),sp:650,col:'#ec8',vy:(i-(n-1)/2)*90-60,g:300,life:1.5,ar:1})}},
 {n:'貫通矢',d:'敵を貫く強力な矢',cd:5,c1:40,c2:100,f:l=>shoot({d:45*(l==2?1.6:1),sp:900,col:'#fff',life:1.5,g:100,pi:1,ar:1})},
 {n:'レインアロー',d:'矢を降らせる',cd:4.5,c1:60,c2:120,f:l=>{const n=l==2?8:5;for(let i=0;i<n;i++)shoot({d:12*(l==2?1.3:1),sp:240+i*55,col:'#ec8',vy:-430,g:720,life:2.4,ar:1})}}];
WP.axe.tr=[
 {n:'スピンクラッシュ',d:'周囲を薙ぎ払う',cd:3,c1:0,c2:80,f:l=>burst(l==2?170:110,l==2?3.1:2)},
 {n:'ヘヴィスマッシュ',d:'前方の敵を重い一撃で叩き割る',cd:5,c1:40,c2:100,f:l=>melee(3.4*(l==2?1.55:1),l==2?170:140,'axe',2,0)},
 {n:'地割れ',d:'地面を走る衝撃波',cd:4,c1:60,c2:120,f:l=>{P.at=P.ad=.4;P.cs=2;shk=4;PR.push({x:P.x+10+P.dir*20,y:P.y+P.h-8,vx:P.dir*520,vy:0,g:0,d:calc(WP.axe.d*2.2*(l==2?1.55:1),'axe'),id:'axe',col:J().acc,life:l==2?1.5:1,pi:1,big:1,wv:1,h:new Set()})}}];
WP.shotgun.tr=[
 {n:'ブラストジャンプ',d:'足元へ撃って高く跳び、周囲の敵も吹き飛ばす',cd:3.5,c1:0,c2:80,f:l=>{const cx=P.x+10,cy=P.y+P.h,r=l==2?110:85,d=calc(WP.shotgun.d*5*(l==2?1.6:1),'shotgun');P.vy=l==2?-760:-680;P.at=P.ad=.3;se('shotgun');FX.push({k:'c',x:cx,y:cy,r,c:'#fd6',t:.3,T:.3});FX.push({k:'w',c:'#fd6',x:cx,y:cy,r:r*1.1,t:.3,T:.3});shk=5;E.forEach(e=>!e.dead&&Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<r+e.w/2&&dmgE(e,d,'shotgun'))}},
 {n:'ゼロ距離ブラスト',d:'大量の散弾と強い反動',cd:6,c1:40,c2:100,f:l=>{shoot({...WP.shotgun,pel:l==2?18:13,spr:60,d:7.5*(l==2?1.3:1),life:.28});P.kb=-P.dir*420;P.vy=Math.min(P.vy,-80);shk=5}},
 {n:'ダブルバレル',d:'散弾を連続で放つ',cd:4.5,c1:60,c2:120,f:l=>{const w=WP.shotgun,n=l==2?3:2;for(let i=0;i<n;i++)HQ.push({t:i*.16,f:()=>{shoot({...w,pel:9,spr:48,d:w.d*1.2*(l==2?1.3:1)});P.kb=-P.dir*180}})}}];
WP.pistol.tr=[
 {n:'クイックドロウ',d:'素早く連続で撃つ',cd:2.2,c1:0,c2:80,f:l=>{const w=WP.pistol,n=l==2?6:4;for(let i=0;i<n;i++)HQ.push({t:i*.06,f:()=>shoot({...w,d:w.d*1.4,vy:(i%2?6:-6)})})}},
 {n:'ファニング',d:'扇状に弾をばらまく',cd:3.5,c1:40,c2:100,f:l=>{const w=WP.pistol,n=l==2?9:6;for(let i=0;i<n;i++)shoot({...w,d:w.d*1.3,life:.6,vy:(i-(n-1)/2)*55})}},
 {n:'バックステップショット',d:'後ろに跳びながら前方を撃つ',cd:4,c1:60,c2:120,f:l=>{const w=WP.pistol,n=l==2?5:3;P.kb=-P.dir*520;P.vy=-220;for(let i=0;i<n;i++)HQ.push({t:i*.07,f:()=>shoot({...w,d:w.d*1.6,vy:(i-(n-1)/2)*30})})}}];
WP.sniper.tr=[
 {n:'ヘッドショット',d:'一点を撃ち抜く強力な一撃',cd:5,c1:0,c2:80,f:l=>shoot({...WP.sniper,d:WP.sniper.d*(l==2?5:3.4),big:1,life:1.4})},
 {n:'遠距離狙撃',d:'画面内で最も遠い敵を狙い撃つ',cd:5.5,c1:40,c2:100,f:l=>{const ts=E.filter(e=>!e.dead&&Math.abs(e.x-P.x)<760).sort((a,b)=>Math.abs(b.x-P.x)-Math.abs(a.x-P.x)).slice(0,l==2?2:1);P.at=P.ad=.3;if(!ts.length){shoot({...WP.sniper,d:WP.sniper.d*1.5,big:1});return}se('snipe');const d=calc(WP.sniper.d*(l==2?4:3),'sniper');ts.forEach((t,i)=>{const dr=t.x>=P.x?1:-1;if(!i)P.dir=dr;FX.push({k:'x',v:0,c:'#fff',x:P.x+10,y:P.y+18,dir:dr,r:Math.abs(t.x-P.x),t:.3,T:.3});FX.push({k:'c',x:t.x+t.w/2,y:t.y+t.h/2,r:46,c:'#fff',t:.3,T:.3});dmgE(t,d,'sniper')});shk=3}},
 {n:'麻痺弾',d:'命中した敵を怯ませる',cd:6,c1:60,c2:120,f:l=>shoot({...WP.sniper,d:WP.sniper.d*(l==2?2:1.3),stun:1,big:1})}];
const EV={
 sword:[['ソニックブレード','さらに速く遠くへ突進する斬撃'],['天翔斬','斬り上げの範囲と威力が増す'],['十字乱舞','前後に四連撃を叩き込む']],
 laser:[['リミットブレイク','加速の持続時間が延びる'],['オービタルバレージ','光の柱が三本、連続で降り注ぐ'],['リフレクトバリア','無敵が延び、展開時に周囲へ反撃']],
 dagger:[['ファントムステップ','二連続で敵の前へ瞬間移動して斬り裂く'],['千刃乱舞','六連撃の斬撃を放つ'],['ヴァンパイアスラッシュ','範囲が広がり、回復量も増える']],
 staff:[['プラズマストーム','領域が広がり、長く継続する'],['クラスターマイン','三つの地雷を連続で設置して爆破'],['ライトニングストーム','三体の敵に連続で落雷']],
 shotgun:[['ロケットジャンプ','さらに高く跳び、爆風が拡大する'],['ヘルブラスト','散弾が大幅に増え、反動も強まる'],['トリプルバレル','散弾を三連射する']],
 pistol:[['ガンラッシュ','六連射に増える'],['ファニングストーム','弾が九発に増え、広範囲へ'],['リコイルバレッジ','跳びながら五連射']],
 sniper:[['デッドアイ','一点を撃ち抜く超威力の一撃'],['ツインロックオン','最も遠い二体を同時に狙撃'],['ショックバレット','威力が上がった怯ませ弾']],
 axe:[['グラウンドブレイク','叩きつけの衝撃が広範囲に拡大'],['ギガスマッシュ','範囲と威力が増した叩き割り'],['アースクエイク','衝撃波がより長く走る']],
 bow:[['ペンタショット','五本の矢を扇状に放つ'],['ドラゴンアロー','威力が増した貫通矢'],['アローストーム','八本の矢が降り注ぐ']]};
for(const w in EV)EV[w].forEach((v,i)=>{WP[w].tr[i].n2=v[0];WP[w].tr[i].d2=v[1]});
function emblemSn(u,ac){g.strokeStyle=ac;g.lineWidth=2*u;g.beginPath();g.arc(0,0,10*u,0,7);g.stroke();g.strokeStyle='#e8fbff';g.lineWidth=1.6*u;g.beginPath();g.moveTo(-15*u,0);g.lineTo(-5*u,0);g.moveTo(5*u,0);g.lineTo(15*u,0);g.moveTo(0,-15*u);g.lineTo(0,-5*u);g.moveTo(0,5*u);g.lineTo(0,15*u);g.stroke();g.fillStyle='#ff5a4a';g.beginPath();g.arc(0,0,2.2*u,0,7);g.fill()}
function drawBoss(e,x,y,d,c,ey){const sk=e.sk||1,fl=e.fl>0,s=Math.sin(e.t*5)*6,col=fl?'#fff':['','#8a62d8','#a8283a','#7a8a6a','#1f8a78','#d88a2a','#1a3a6a'][sk];g.lineCap='round';g.lineJoin='round';
 if(sk==1){g.fillStyle='#333';g.fillRect(x+2,y+56,46,14);g.fillStyle='#666';for(let i=0;i<4;i++){g.beginPath();g.arc(x+10+i*10,y+63,5,0,7);g.fill()}g.fillStyle=col;g.beginPath();g.roundRect(x+4,y+18,42,40,4);g.fill();g.fillStyle='#555';g.fillRect(x+12,y+6,26,14);g.fillStyle=ey;g.fillRect(x+(d>0?24:12),y+10,14,6);g.fillStyle='#667';g.fillRect(x+(d>0?36:-12),y+28,26,9);g.fillStyle='#333';g.fillRect(x+(d>0?58:-14),y+30,4,5)}
 else if(sk==2){g.strokeStyle='#300';g.lineWidth=9;g.beginPath();g.moveTo(x+14,y+52);g.lineTo(x+14+s,y+70);g.moveTo(x+36,y+52);g.lineTo(x+36-s,y+70);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(x+2,y+20);g.lineTo(x+48,y+20);g.lineTo(x+42,y+58);g.lineTo(x+8,y+58);g.closePath();g.fill();g.fillStyle='#511';g.beginPath();g.moveTo(x-2,y+22);g.lineTo(x-10,y+6);g.lineTo(x+8,y+20);g.fill();g.beginPath();g.moveTo(x+52,y+22);g.lineTo(x+60,y+6);g.lineTo(x+42,y+20);g.fill();g.fillStyle='#222';g.beginPath();g.arc(x+25,y+12,13,Math.PI,0);g.fill();g.fillRect(x+12,y+12,26,8);g.fillStyle=ey;for(let i=0;i<3;i++)g.fillRect(x+15+i*8,y+10,5,4);g.fillStyle='rgba(255,150,40,'+(.6+.3*Math.sin(e.t*6))+')';g.beginPath();g.arc(x+25,y+38,8,0,7);g.fill();g.fillStyle='#ffe';g.beginPath();g.arc(x+25,y+38,3,0,7);g.fill()}
 else if(sk==3){const sw=Math.sin(e.t*3)*4;g.strokeStyle='#4a5a46';g.lineWidth=11;g.beginPath();g.moveTo(x+14,y+54);g.lineTo(x+14+s,y+70);g.moveTo(x+36,y+54);g.lineTo(x+36-s,y+70);g.stroke();g.fillStyle=col;g.beginPath();g.roundRect(x+2,y+16,46,42,10);g.fill();g.fillStyle='#4f7a46';g.fillRect(x+4,y+16,26,6);g.beginPath();g.arc(x+36,y+26,6,0,7);g.fill();g.fillStyle='#5a6a54';g.beginPath();g.arc(x+25,y+10,11,0,7);g.fill();g.fillStyle='#9fffa0';g.fillRect(x+17,y+9,5,4);g.fillRect(x+28,y+9,5,4);g.fillStyle=col;g.beginPath();g.arc(x-6,y+40+sw,10,0,7);g.arc(x+56,y+40-sw,10,0,7);g.fill();g.strokeStyle='#3c7a3c';g.lineWidth=2;g.beginPath();g.moveTo(x+10,y+16);g.quadraticCurveTo(x+4,y+34,x+12,y+54);g.moveTo(x+40,y+18);g.quadraticCurveTo(x+48,y+36,x+38,y+56);g.stroke()}
 else if(sk==4){const pu=Math.sin(e.t*4);g.strokeStyle='#2b5a38';g.lineWidth=7;g.beginPath();g.moveTo(x+14,y+50);g.quadraticCurveTo(x+4+s,y+62,x+6,y+70);g.moveTo(x+36,y+50);g.quadraticCurveTo(x+46-s,y+62,x+44,y+70);g.stroke();g.lineWidth=3;g.strokeStyle='#3f7a4a';for(let i=0;i<5;i++){const a=i*.9-1.8+Math.sin(e.t*2+i)*.15;g.beginPath();g.moveTo(x+25,y+32);g.quadraticCurveTo(x+25+Math.cos(a)*30,y+32+Math.sin(a)*10-14,x+25+Math.cos(a)*44,y+32+Math.sin(a)*34);g.stroke()}g.fillStyle='#2a4a3a';g.beginPath();g.arc(x+25,y+34,18,0,7);g.fill();g.fillStyle='rgba(80,230,255,'+(.35+.2*pu)+')';g.beginPath();g.arc(x+25,y+34,24,0,7);g.fill();g.fillStyle=fl?'#fff':'#6ff';g.beginPath();g.arc(x+25,y+34,13,0,7);g.fill();g.fillStyle='#023';g.beginPath();g.ellipse(x+25+d*2,y+34,4,9,0,0,7);g.fill()}
 else if(sk==5){g.strokeStyle='#555';g.lineWidth=5;g.beginPath();g.moveTo(x+14,y+56);g.quadraticCurveTo(x+8+s,y+66,x+12,y+70);g.moveTo(x+36,y+56);g.quadraticCurveTo(x+42-s,y+66,x+38,y+70);g.stroke();g.fillStyle=col;g.beginPath();g.roundRect(x+3,y+18,44,42,16);g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+3,y+30,44,3);g.fillRect(x+3,y+46,44,3);g.fillStyle='#888';for(let i=0;i<4;i++){g.beginPath();g.arc(x+9+i*11,y+31.5,1.6,0,7);g.arc(x+9+i*11,y+47.5,1.6,0,7);g.fill()}g.fillStyle='#223';g.beginPath();g.arc(x+25,y+40,9,0,7);g.fill();g.fillStyle=ey;g.beginPath();g.arc(x+25+d*2,y+40,4,0,7);g.fill();g.fillStyle='rgba(180,230,255,.5)';g.beginPath();g.arc(x+25,y+14,12,Math.PI,0);g.fill();g.strokeStyle='#ccc';g.lineWidth=2;g.stroke();const cw=Math.sin(e.t*4)*3;g.strokeStyle='#777';g.lineWidth=5;g.beginPath();g.moveTo(x+(d>0?44:6),y+34);g.lineTo(x+(d>0?62:-12),y+30+cw);g.stroke();g.fillStyle='#999';g.beginPath();g.moveTo(x+(d>0?62:-12),y+26+cw);g.lineTo(x+(d>0?72:-22),y+30+cw);g.lineTo(x+(d>0?62:-12),y+34+cw);g.fill()}
 else{const pu=Math.sin(e.t*3);g.fillStyle=col;g.beginPath();g.ellipse(x+25,y+36,26,30,0,0,7);g.fill();g.fillStyle='#0a1a38';g.beginPath();g.ellipse(x+25+d*6,y+44,20,13,0,0,Math.PI);g.fill();g.fillStyle='#fff';for(let i=0;i<6;i++){g.beginPath();g.moveTo(x+8+d*6+i*7,y+44);g.lineTo(x+11+d*6+i*7,y+51);g.lineTo(x+14+d*6+i*7,y+44);g.fill()}g.fillStyle=ey;g.beginPath();g.arc(x+25+d*10,y+26,5,0,7);g.fill();g.strokeStyle='#2a5a9a';g.lineWidth=3;g.beginPath();g.moveTo(x+25+d*6,y+8);g.quadraticCurveTo(x+25+d*26,y-18,x+25+d*30,y-4);g.stroke();g.fillStyle='rgba(120,230,255,'+(.5+.3*pu)+')';g.beginPath();g.arc(x+25+d*30,y-4,8,0,7);g.fill();g.fillStyle='#e8ffff';g.beginPath();g.arc(x+25+d*30,y-4,3.5,0,7);g.fill();g.strokeStyle='#14305a';g.lineWidth=8;g.beginPath();g.moveTo(x+16,y+62);g.lineTo(x+16+s,y+70);g.moveTo(x+34,y+62);g.lineTo(x+34-s,y+70);g.stroke()}
 return true}
function airAtk(){const id=WID(),jb=P.job;if(P.ax)return false;
 if(jb=='scout'&&id=='sword'){P.ax=1;P.aa={k:'spin',t:0};P.at=P.ad=.2;P.acd=.35;const r=78,mk=()=>{const cx=P.x+10,cy=P.y+22,d=calc(WP.sword.d*1.1,'sword');E.forEach(e=>Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<r+e.w/2&&dmgE(e,d,'sword'))};HQ.push({t:.05,f:mk},{t:.14,f:mk});return true}
 if(jb=='scout'&&id=='laser'){P.ax=1;P.aa={k:'shot',t:0};P.at=P.ad=.4;P.acd=.5;const w=WP.laser,sh=()=>{shoot({...w,sp:w.sp*.82,vy:w.sp*.57});P.vy=Math.min(P.vy,0)-90};HQ.push({t:.05,f:sh},{t:.2,f:sh});return true}
 if(jb=='axe'&&id=='axe'){P.ax=1;P.aa={k:'chop',t:0};P.cs=2;P.at=P.ad=.6;P.acd=.65;P.vy=0;const dr=P.dir,px=P.x,py=P.y,d=calc(WP.axe.d*1.5,'axe'),dw=calc(WP.axe.d*1.6,'axe'),ac=J().acc;
  HQ.push({t:.31,f:()=>{const b={x:dr>0?px+P.w:px-95,y:py-10,w:95,h:P.h+60};FX.push({k:'s',s:2,c:ac,x:dr>0?px+P.w:px,y:py+26,dir:dr,r:95,t:.28,T:.28});spk(dr>0?px+P.w+50:px-50,py+40,10,'#fc8');shk=5;PR.push({x:dr>0?px+P.w+10:px-10,y:py+30,vx:dr*430,vy:430,g:0,d:dw,id:'axe',col:ac,life:1.1,pi:1,big:1,wv:1,h:new Set()});E.forEach(e=>hit(b,e)&&dmgE(e,d,'axe'))}});return true}
 if(jb=='axe'&&id=='shotgun'){P.ax=1;P.aa={k:'recoil',t:0};const d0=P.dir,w=WP.shotgun;P.dir=-d0;shoot({...w,pel:7,spr:50,d:w.d*1.1});P.dir=d0;P.at=P.ad=.45;P.acd=.5;P.kb=d0*1300;P.vy=-400;shk=4;FX.push({k:'c',x:P.x+10-d0*18,y:P.y+22,r:46,c:'#fd6',t:.25,T:.25});return true}
 if(jb=='mage'&&id=='dagger'){P.ax=1;P.aa={k:'hover',t:0};P.cs=0;P.at=P.ad=.3;P.acd=.45;P.vy=0;const dr=P.dir,ac=J().acc;
  [.06,.14,.22].forEach((t,i)=>HQ.push({t,f:()=>{const px=P.x,py=P.y,b={x:dr>0?px+P.w-6:px-80,y:py-14,w:86,h:P.h+30},d=calc(WP.dagger.d*1.4,'dagger');FX.push({k:'s',s:i%2,c:ac,x:dr>0?px+P.w:px,y:py+22,dir:dr,r:80,t:.2,T:.2});P.kb=dr*220;shk=2;E.forEach(e=>hit(b,e)&&dmgE(e,d,'dagger'))}}));return true}
 if(jb=='mage'&&id=='staff'){P.ax=1;P.aa={k:'cast',t:0};P.at=P.ad=.45;P.acd=.6;P.vy=0;const dr=P.dir,ac=J().acc,d=calc(WP.staff.d*2.4,'staff');
  [70,140,210].forEach((off,i)=>HQ.push({t:.12+i*.1,f:()=>{const cx=P.x+10+dr*off,gy=groundY(cx,P.y+P.h);FX.push({k:'l',c:ac,x:cx,y:gy,t:.3,T:.3,sd:Math.random()*9});FX.push({k:'w',c:ac,x:cx,y:gy,r:36,t:.3,T:.3});shk=2;const b={x:cx-26,y:gy-150,w:52,h:170};E.forEach(e=>hit(b,e)&&dmgE(e,d,'staff'))}}));return true}
 if(jb=='archer'&&id=='bow'){P.ax=1;P.aa={k:'shot',t:0};P.at=P.ad=.4;P.acd=.5;P.kb=-P.dir*500;P.vy=-250;
  [.3,.55,.8].forEach((an,i)=>HQ.push({t:.04+i*.07,f:()=>shoot({d:14,sp:660*Math.cos(an),vy:660*Math.sin(an),col:'#ec8',g:300,life:1.5,ar:1})}));return true}
 if(jb=='archer'&&id=='pistol'){P.ax=1;P.aa={k:'hover',t:0,d:.5};P.at=P.ad=.5;P.acd=.6;P.vy=0;const w=WP.pistol;
  for(let i=0;i<8;i++)HQ.push({t:.05+i*.045,f:()=>{const a=i*Math.PI/4+.2,cx=P.x+10,cy=P.y+22;PR.push({x:cx+Math.cos(a)*14,y:cy+Math.sin(a)*14,vx:Math.cos(a)*620,vy:Math.sin(a)*620,g:0,d:calc(w.d*1.3,'pistol'),id:'pistol',col:w.col,life:.7,h:new Set()});spk(cx+Math.cos(a)*16,cy+Math.sin(a)*16,2,w.col)}});return true}
 if(jb=='archer'&&id=='sniper'){P.ax=1;P.aa={k:'snipe',t:0};P.at=P.ad=.5;P.acd=.6;P.vy=0;const w=WP.sniper;
  HQ.push({t:.35,f:()=>{shoot({...w,d:w.d*2.4,sp:w.sp*Math.cos(.5),vy:w.sp*Math.sin(.5),big:1,life:1.4});P.kb=-P.dir*420;P.vy=-120;shk=4}});return true}
 return false}
function drawSpin(){const q=Math.min(1,P.aa.t/.2),th=2*Math.PI*q*q*(3-2*q),d=P.dir,cx=P.x+10,y0=P.y,ac=J().acc,sh=y0+18,hp=y0+30,hd=y0+8;
 const pa=(f,z,y,t)=>{const C=Math.cos(t),S=Math.sin(t),X=f*C-z*S,Z=f*S+z*C;return[cx+d*X,y+.3*Z+.12*X,Z]};
 const pj=(f,z,y)=>pa(f,z,y,th),segs=[],add=(pts,col,w)=>{const p=pts.map(a=>pj(...a));segs.push({p,col,w,z:p.reduce((s,a)=>s+a[2],0)/p.length})};
 add([[0,-5,sh],[-4,-5,sh+6],[-9,-5,sh+9]],'#aaa',3);
 [-3,3].forEach(z=>add([[0,z,hp],[6,z,hp+8],[2,z,hp+16]],'#fff',3));
 add([[0,0,sh-3],[0,0,hp]],'#fff',3.2);
 add([[0,-4,hp-2],[0,4,hp-2]],ac,2.5);
 add([[0,5,sh],[8,5,sh+4],[16,5,sh+3]],'#fff',3.2);
 add([[16,5,sh+3],[23,5,sh+3]],'#8a6a4a',3);
 add([[23,5,sh+3],[57,5,sh+3]],'#e8fbff',2.5);
 add([[24,5,sh+1.5],[55,5,sh+1.5]],ac,1);
 segs.push({head:1,p:[pj(0,0,hd)],z:0});
 {const ring=[];for(let i=0;i<=10;i++){const a=i*Math.PI/5;ring.push([7*Math.cos(a),7*Math.sin(a),hd-4])}add(ring,ac,2.5)}
 add([[-7,0,hd-4],[-15,0,hd-2]],ac,2.5);add([[-7,0,hd-3],[-13,0,hd+2]],ac,2.5);
 add([[6.5,-3,hd-1],[6.5,3,hd-1]],ac,2);
 segs.sort((a,b)=>a.z-b.z);
 g.save();g.lineCap='round';g.lineJoin='round';
 segs.forEach(s=>{g.globalAlpha=Math.max(.5,Math.min(1,.75+s.z/40));
  if(s.head){g.fillStyle='#252a33';g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.arc(s.p[0][0],s.p[0][1],7,0,7);g.fill();g.stroke();return}
  g.strokeStyle=s.col;g.lineWidth=s.w;g.beginPath();s.p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.stroke()});
 g.restore();
 if(CFG.q>0){g.save();g.lineCap='round';g.strokeStyle=ac;for(let i=0;i<9;i++){const f=th-i*.13,f2=f-.13,a=pa(57,5,sh+3,f),b=pa(57,5,sh+3,f2);g.globalAlpha=(1-i/9)*.6;g.lineWidth=5-i*.45;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}g.restore()}}
function landAxe(){const cx=P.x+10,cy=P.y+P.h,r=140,d=calc(WP.axe.d*2.4,'axe'),ac=J().acc;FX.push({k:'c',x:cx,y:cy-10,r,c:ac,t:.4,T:.4});FX.push({k:'w',c:ac,x:cx,y:cy,r:r*1.1,t:.45,T:.45});E.forEach(e=>Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<r+e.w/2&&dmgE(e,d,'axe'));shk=8;spk(cx,cy,14,'#fc8');P.aa=null;P.at=0;P.acd=.4}
function groundY(x,y0){let b=y0+260;PL.forEach(q=>{if(x>=q.x&&x<=q.x+q.w&&q.y>=y0-30&&q.y<b)b=q.y});return b}
function aaUpd(dt){const a=P.aa;if(!a)return;a.t+=dt;
 if(a.k=='spin'){P.vy=Math.min(P.vy,50);if(a.t>=.2||P.gnd)P.aa=null}
 else if(a.k=='shot'){if(a.t>=.45||P.gnd)P.aa=null}
 else if(a.k=='recoil'||a.k=='cast'||a.k=='snipe'){if(a.k!='recoil')P.vy=0;if(a.t>=.5||P.gnd)P.aa=null}
 else if(a.k=='hover'){P.vy=0;if(a.t>=(a.d||.3)||P.gnd)P.aa=null}
 else if(a.k=='chop'){P.vy=0;if(a.t>=.6||P.gnd)P.aa=null}
 else if(a.k=='flip'){const q=Math.min(1,a.t/.4);a.rot=2*Math.PI*q*q*(3-2*q);if(P.gnd&&a.t>.1)P.aa=null;else if(a.t>=.4){a.k='dive';a.rot=0;P.vy=950;a.hit=new Set();P.at=P.ad=.6}}
 else{const b={x:P.x-14,y:P.y+8,w:48,h:P.h+26};E.forEach(e=>{if(!e.dead&&!a.hit.has(e)&&hit(b,e)){a.hit.add(e);dmgE(e,calc(WP.axe.d*1.6,'axe'),'axe')}});if(P.gnd)landAxe()}}
function spinBlade(hx,hy,sx,sh,th,d){const c=Math.cos(th),s=Math.sin(th),tx=sx+d*c*50,ty=sh+4+c*10+s*3;g.save();g.lineCap='round';g.globalAlpha=.8+.2*s;
 g.strokeStyle='#8a6a4a';g.lineWidth=3;g.beginPath();g.moveTo(hx,hy);g.lineTo(hx+(tx-hx)*.18,hy+(ty-hy)*.18);g.stroke();
 g.strokeStyle='#e8fbff';g.lineWidth=2.5+s;g.beginPath();g.moveTo(hx+(tx-hx)*.2,hy+(ty-hy)*.2);g.lineTo(tx,ty);g.stroke();
 g.strokeStyle=J().acc;g.lineWidth=1;g.beginPath();g.moveTo(hx+(tx-hx)*.25,hy+(ty-hy)*.25-1.5);g.lineTo(tx,ty-1.5);g.stroke();g.restore();if(CFG.q>0)TR.push([tx,ty,T])}
function pose(){const at=P.at>0,id=WID(),w=WP[id],u=at?1-P.at/P.ad:1,ez=t=>t*t*(3-2*t),o={at,u,a:-.8,ls:0,lg:0,L:14,wr:0,bk:0};
 if(P.aa){const a=P.aa;
  if(a.k=='spin'){o.at=true;o.u=0;o.a=0;o.L=16;o.wa=0;return o}
  if(a.k=='flip'){o.a=.9;o.L=13;o.wa=1.35;o.u=0;return o}
  if(a.k=='recoil'){o.a=Math.PI+.35;o.L=15;o.ls=3;o.u=0;o.at=true;return o}
  if(a.k=='cast'){o.a=1.2;o.L=14;o.u=0;o.at=true;return o}
  if(a.k=='snipe'){o.a=-.5;o.L=17;o.u=0;o.at=true;return o}
  if(a.k=='dive'){o.a=-1.1;o.L=15;o.wa=-1.5;o.u=0;o.lg=0;return o}}
 if(w.t=='m'){if(at){const s=P.cs||0,Wd=[1.5,-1.3,2.3][s],E=[-1.1,1.3,-1.4][s],R=-.8;
   if(u<.4){const t=ez(u/.4);o.a=R+(Wd-R)*t;o.ls=-3*t;o.lg=-2*t;o.L=14-3*t;o.wr=.5*t;o.bk=t}
   else if(u<.5){const k=Math.sin((u-.4)*90)*.04;o.a=Wd+k;o.ls=-3;o.lg=-2;o.L=11;o.wr=.5;o.bk=1}
   else if(u<.64){const t=Math.pow((u-.5)/.14,2.2);o.a=Wd+(E-Wd)*t;o.ls=-3+9*t;o.lg=-2+(s==2?10:6)*t;o.L=11+5*t;o.wr=.5-.9*t;o.bk=1-t}
   else{const t=ez((u-.64)/.36);o.a=E+(R-E)*t;o.ls=6*(1-t);o.lg=(s==2?8:4)*(1-t);o.L=16-2*t;o.wr=-.4*(1-t)}}}
 else{const bw=id=='bow'?3:0;o.a=at?.05:-.35;o.L=(at?15:13)+bw;if(at){const k=(1-u)*(1-u);o.lg=-3*k;o.ls=-2*k}}
 if(P.aa&&P.aa.k=='shot'){o.a=-.62;o.L=16}
 return o}
function arm(x1,y1,x2,y2,lw,c){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,s=Math.max(0,1-l/17)*9+2;let nx=-dy/l,ny=dx/l;if(ny<0){nx=-nx;ny=-ny}
 g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(x1,y1);g.lineTo((x1+x2)/2+nx*s,(y1+y2)/2+ny*s);g.lineTo(x2,y2);g.stroke()}
function drawP(){const d=P.dir,po=pose(),cx=P.x+10+d*po.lg,y=P.y,mv=Math.abs(P.vx)>30,air=!P.gnd,ac=J().acc,id=WID(),w=WP[id],jb=P.job,ph=P.ph,fl=Math.sin(T*9);
 const bob=mv||air?0:Math.sin(T*3)*1.2,sh=y+18+bob,hp=y+30+bob*.5,hd=y+8+bob,lean=(mv?d*2:0)+d*po.ls,hx=cx+lean;
 const leg=(a,b,c)=>{const kx=cx+d*Math.sin(a)*8,ky=hp+Math.cos(a)*8;g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(cx,hp);g.lineTo(kx,ky);g.lineTo(kx+d*Math.sin(a-b)*8,ky+Math.cos(a-b)*8);g.stroke()};
 g.lineCap='round';g.lineJoin='round';
 if(jb=='mage'){g.fillStyle='rgba(150,80,220,.55)';g.beginPath();g.moveTo(cx,sh-2);g.lineTo(cx-d*(10+(mv?7:0)+fl*2),hp+14);g.lineTo(cx+d*2,hp+12);g.fill()}
 if(jb=='archer'){g.strokeStyle='#8a6a4a';g.lineWidth=5;g.beginPath();g.moveTo(cx-d*3,sh);g.lineTo(cx-d*8,hp-2);g.stroke();g.strokeStyle='#ec8';g.lineWidth=1.5;g.beginPath();g.moveTo(cx-d*3,sh);g.lineTo(cx-d,sh-6);g.moveTo(cx-d*5,sh+2);g.lineTo(cx-d*4,sh-5);g.stroke()}
 if(air){leg(.5,.9,'#999');leg(-.3+(P.vy>0?.5:0),.3,'#fff')}else if(po.at){leg(-.55,.15,'#999');leg(.5,.35,'#fff')}else{const a=mv?Math.sin(ph)*.8:0;leg(-a,mv?Math.max(0,-Math.cos(ph))*.8:.05,'#999');leg(a,mv?Math.max(0,Math.cos(ph))*.8:.05,'#fff')}
 g.strokeStyle='#fff';g.lineWidth=jb=='axe'?4.5:3;g.beginPath();g.moveTo(hx,sh-3);g.lineTo(cx,hp);g.stroke();
 g.strokeStyle=ac;g.lineWidth=2.5;g.beginPath();g.moveTo(cx-4,hp-2);g.lineTo(cx+4,hp-2);g.stroke();
 
 g.fillStyle='#252a33';g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.arc(hx,hd,7,0,7);g.fill();g.stroke();
 g.strokeStyle=ac;g.lineWidth=2;g.beginPath();g.moveTo(hx+d,hd-1);g.lineTo(hx+d*6,hd-1);g.stroke();
 if(jb=='scout'){g.strokeStyle=ac;g.lineWidth=2.5;g.beginPath();g.moveTo(hx-7,hd-4);g.lineTo(hx+7,hd-4);g.moveTo(hx-d*7,hd-4);g.lineTo(hx-d*(15+fl*2+(mv?5:0)),hd-2+fl*2);g.moveTo(hx-d*7,hd-3);g.lineTo(hx-d*(13+fl*2+(mv?4:0)),hd+2-fl*2);g.stroke()}
 if(jb=='mage'){g.fillStyle='#6a3aa8';g.beginPath();g.arc(hx,hd,8.5,Math.PI*.95,Math.PI*2.05);g.fill();g.fillStyle=ac;g.fillRect(hx+d*3,hd-2,3,3)}
 if(jb=='archer'){g.fillStyle='#4a7a3a';g.beginPath();g.moveTo(hx-8,hd-3);g.lineTo(hx,hd-13);g.lineTo(hx+8,hd-3);g.fill();g.strokeStyle='#4a7a3a';g.lineWidth=2.5;g.beginPath();g.moveTo(hx-5,hd-3);g.lineTo(hx+d*12,hd-3);g.stroke();g.strokeStyle=ac;g.lineWidth=1.5;g.beginPath();g.moveTo(hx,hd-12);g.lineTo(hx-d*5,hd-17);g.stroke()}
 if(jb=='axe'){g.fillStyle='#889';g.beginPath();g.arc(hx,hd,8,Math.PI,0);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(hx-6,hd-5);g.lineTo(hx-10,hd-12);g.moveTo(hx+6,hd-5);g.lineTo(hx+10,hd-12);g.stroke()}
 let a=po.a;if(!po.at&&air)a+=.3;
 const sx=cx+lean*.6,L=po.L,wx=po.spin!=null?sx+d*15*Math.cos(po.spin):sx+d*L*Math.cos(a),wy=po.spin!=null?sh+3+4*Math.cos(po.spin):sh-L*Math.sin(a),wa=po.wa!=null?po.wa:(w.t=='m'?a+.45+po.wr:a);
 arm(sx,sh,wx,wy,jb=='axe'?4:3.2,'#fff');
 if(!cur.nw){if(po.spin!=null)spinBlade(wx,wy,sx,sh,po.spin,d);else wpn(id,wx,wy,wa,d)}
 if(CFG.q>0&&po.at&&w.t=='m'&&po.u>.48&&po.u<.85)TR.push([wx+d*Math.cos(wa)*34,wy-Math.sin(wa)*34,T]);
 TR=TR.filter(p=>T-p[2]<.18);for(let i=1;i<TR.length;i++){const q=TR[i-1],p=TR[i];if(p[2]-q[2]>.06)continue;g.globalAlpha=Math.max(0,1-(T-p[2])/.18)*.7;g.strokeStyle=ac;g.lineWidth=5*i/TR.length+1;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(p[0],p[1]);g.stroke()}g.globalAlpha=P.dg>0?.45:1;
 const gb=id=='bow'?(P.at>0?-3:-12):{laser:-10,staff:-8,axe:-12,shotgun:-9,sniper:-12}[id];let bx,by;
 if(gb!=null){bx=wx+d*Math.cos(wa)*gb;by=wy-Math.sin(wa)*gb}else{bx=sx-d*(5+(mv?Math.sin(ph+3.14)*6:0)+po.bk*5);by=sh+11-po.bk*4}
 arm(sx,sh,bx,by,3,'#ccc');
 if(jb=='axe'){g.fillStyle='#889';g.beginPath();g.arc(cx+d,sh,4.5,0,7);g.fill()}}
function drawE(e){if(LB.dr[e.k]){g.lineCap='round';LB.dr[e.k](e,g,e.x+(e.st>0?Math.sin(T*90)*2:0),e.y,e.dir);return}const x=e.x+(e.st>0?Math.sin(T*90)*2:0),y=e.y,d=e.dir,c=e.fl>0?'#fff':{w:'#c44',f:'#e80',t:'#c4a',b:LB.bc[wk(cur)]||(wk(cur)==2?'#2aa88a':'#93f'),r:'#4a8a6a',h:'#6a7a58',n:'#3aa08a',d:'#7a9a3a',p:'#4a7a3a',j:'#6fd8e8',c:'#c8603a',s:'#4a6a9a',u:'#7a4a8a',k:'#4a6a7a'}[e.k],ey=e.fl>0?'#fff':'#ff0';
 g.lineCap='round';g.fillStyle=c;
 if(e.k=='w'){const s=Math.sin(e.t*8)*5;g.strokeStyle='#733';g.lineWidth=3;g.beginPath();g.moveTo(x+8,y+22);g.lineTo(x+8+s,y+30);g.moveTo(x+18,y+22);g.lineTo(x+18-s,y+30);g.stroke();
  g.fillStyle=c;g.beginPath();g.roundRect(x,y+2,26,22,6);g.fill();g.fillStyle='#222';g.fillRect(x+(d>0?13:2),y+7,11,7);g.fillStyle=ey;g.fillRect(x+(d>0?18:4),y+9,5,3);g.fillStyle='#733';g.fillRect(x+11,y-3,3,5)}
 else if(e.k=='f'){const r=Math.sin(e.t*30)*10;g.beginPath();g.ellipse(x+12,y+11,12,8,0,0,7);g.fill();g.fillStyle='#222';g.beginPath();g.arc(x+12+d*4,y+10,4.5,0,7);g.fill();g.fillStyle=ey;g.beginPath();g.arc(x+12+d*5,y+10,2,0,7);g.fill();g.strokeStyle='#ddd';g.lineWidth=2;g.beginPath();g.moveTo(x+12-r,y+1);g.lineTo(x+12+r,y+1);g.moveTo(x+12,y+3);g.lineTo(x+12,y+1);g.stroke()}
 else if(e.k=='t'){g.fillStyle='#555';g.fillRect(x-2,y+26,30,8);g.fillStyle=c;g.beginPath();g.arc(x+13,y+18,12,Math.PI,0);g.lineTo(x+25,y+26);g.lineTo(x+1,y+26);g.fill();const a=Math.atan2(P.y+20-y-12,P.x-x);g.strokeStyle='#999';g.lineWidth=5;g.beginPath();g.moveTo(x+13,y+14);g.lineTo(x+13+Math.cos(a)*18,y+14+Math.sin(a)*18);g.stroke();g.fillStyle=ey;g.beginPath();g.arc(x+13,y+14,3,0,7);g.fill()}
 else if(e.k=='j'){const wd=e.atk&&e.atk.k=='wind',st=e.atk&&e.atk.k=='strike',bob=Math.sin(e.t*3)*2;g.strokeStyle=c;g.globalAlpha=.8;g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(x+4+i*5,y+16);g.quadraticCurveTo(x+4+i*5+Math.sin(e.t*4+i)*4,y+24+bob,x+4+i*5+Math.sin(e.t*3+i)*3,y+32);g.stroke()}g.globalAlpha=1;g.fillStyle=c;g.beginPath();g.ellipse(x+15,y+12,15,12,0,Math.PI,0);g.lineTo(x+30,y+16);g.lineTo(x,y+16);g.fill();g.fillStyle=(wd||st)?'#fff':'rgba(255,255,255,.5)';g.beginPath();g.arc(x+15,y+10,4,0,7);g.fill();g.fillStyle=ey;g.beginPath();g.arc(x+15+d*3,y+11,1.6,0,7);g.fill();if(st){g.strokeStyle='#bff';g.lineWidth=2;for(let i=0;i<6;i++){const an=i*1.05+e.t*30;g.beginPath();g.moveTo(x+15,y+14);g.lineTo(x+15+Math.cos(an)*40,y+14+Math.sin(an)*40);g.stroke()}}}
 else if(e.k=='c'){const st=e.atk&&e.atk.k=='strike',wd=e.atk&&e.atk.k=='wind',s=Math.sin(e.t*8)*3;g.strokeStyle='#7a3a22';g.lineWidth=2.5;g.beginPath();for(let i=0;i<3;i++){g.moveTo(x+8+i*8,y+18);g.lineTo(x+6+i*8+s*(i%2?1:-1),y+26)}g.stroke();g.fillStyle=c;g.beginPath();g.ellipse(x+17,y+14,17,10,0,Math.PI,0);g.fill();g.fillRect(x,y+14,34,5);g.fillStyle='#222';g.fillRect(x+(d>0?18:8),y+5,6,4);g.fillStyle=ey;g.fillRect(x+(d>0?20:10),y+6,3,2);
  const cl=st?24:wd?8:14,cy2=y+(st?12:wd?2:10);g.strokeStyle='#e08a5a';g.lineWidth=5;g.beginPath();g.moveTo(x+17+d*12,y+14);g.lineTo(x+17+d*(12+cl),cy2);g.stroke();g.fillStyle='#e08a5a';g.beginPath();g.arc(x+17+d*(12+cl),cy2,6,0,7);g.fill()}
 else if(e.k=='s'){const st=e.atk&&e.atk.k=='strike',wd=e.atk&&e.atk.k=='wind',tw=Math.sin(e.t*(st?30:6))*4;g.save();g.translate(x+22,y+11);g.scale(d,1);g.fillStyle=c;g.beginPath();g.moveTo(24,0);g.quadraticCurveTo(8,-12,-12,-6);g.lineTo(-24,-12+tw);g.lineTo(-22,0);g.lineTo(-24,12+tw);g.lineTo(-12,6);g.quadraticCurveTo(8,12,24,0);g.fill();g.beginPath();g.moveTo(0,-8);g.lineTo(-6,-20);g.lineTo(-10,-7);g.fill();g.fillStyle='#ddd';g.beginPath();g.moveTo(14,2);g.lineTo(18,6);g.lineTo(21,1);g.fill();g.fillStyle=(wd||st)?'#ff5a4a':ey;g.beginPath();g.arc(14,-3,2.2,0,7);g.fill();g.restore()}
 else if(e.k=='u'){const st=e.atk&&e.atk.k=='strike',wd=e.atk&&e.atk.k=='wind',L=st?30:wd?16+Math.sin(T*40)*2:12,cx=x+14,cy=y+14;g.strokeStyle=st?'#fff':'#a58ac0';g.lineWidth=3;g.beginPath();for(let i=0;i<10;i++){const an=i*.628+e.t*.4;g.moveTo(cx+Math.cos(an)*10,cy+Math.sin(an)*10);g.lineTo(cx+Math.cos(an)*(10+L),cy+Math.sin(an)*(10+L))}g.stroke();g.fillStyle=c;g.beginPath();g.arc(cx,cy,12,0,7);g.fill();g.fillStyle='#222';g.beginPath();g.arc(cx+d*3,cy,4,0,7);g.fill();g.fillStyle=(wd||st)?'#ff5a4a':ey;g.beginPath();g.arc(cx+d*3,cy,2,0,7);g.fill()}
 else if(e.k=='k'){const wd=e.atk&&e.atk.k=='wind',an=Math.atan2(P.y+16-(y+14),P.x+10-(x+17));g.fillStyle='#355';g.fillRect(x-2,y+22,38,8);g.fillStyle=c;g.beginPath();g.arc(x+17,y+20,14,Math.PI,0);g.lineTo(x+31,y+24);g.lineTo(x+3,y+24);g.fill();g.save();g.translate(x+17,y+14);g.rotate(an);g.fillStyle='#456';g.fillRect(0,-6,26,12);g.fillStyle=wd?'#ffb04a':'#244';g.beginPath();g.arc(26,0,5,0,7);g.fill();g.restore();g.fillStyle=ey;g.beginPath();g.arc(x+17,y+18,2.5,0,7);g.fill()}
 else if(e.k=='n'){const at=e.atk,wd=at&&at.k=='wind',st=at&&at.k=='strike',s=Math.sin(e.t*9)*5;g.strokeStyle='#245';g.lineWidth=3;g.beginPath();g.moveTo(x+8,y+26);g.lineTo(x+8+s,y+36);g.moveTo(x+16,y+26);g.lineTo(x+16-s,y+36);g.stroke();g.fillStyle=c;g.beginPath();g.roundRect(x+2,y+8,20,20,5);g.fill();g.beginPath();g.arc(x+12,y+7,8,Math.PI,0);g.fill();g.fillStyle='#222';g.fillRect(x+(d>0?10:4),y+4,10,5);g.fillStyle=ey;g.fillRect(x+(d>0?14:5),y+5,5,3);
  const bl=st?34:wd?18:10;g.strokeStyle=st?'#fff':'#7fe';g.lineWidth=st?4:3;g.beginPath();g.moveTo(x+12+d*8,y+16);g.lineTo(x+12+d*(8+bl),y+(st?14:wd?8:18));g.stroke()}
 else if(e.k=='d'){const wd=e.atk&&e.atk.k=='wind',rr2=Math.sin(e.t*40)*9;g.strokeStyle='#cde';g.lineWidth=2;g.beginPath();g.moveTo(x+4-rr2,y-2);g.lineTo(x+4+rr2,y-2);g.moveTo(x+24-rr2,y-2);g.lineTo(x+24+rr2,y-2);g.stroke();g.fillStyle=c;g.beginPath();g.ellipse(x+14,y+9,14,9,0,0,7);g.fill();g.fillStyle='#222';g.beginPath();g.arc(x+14+d*5,y+8,4,0,7);g.fill();g.fillStyle=ey;g.beginPath();g.arc(x+14+d*5,y+8,2,0,7);g.fill();g.fillStyle=wd?'#ffb04a':'#443';g.beginPath();g.arc(x+14,y+18,5,0,7);g.fill()}
 else if(e.k=='p'){const an=Math.atan2(P.y+20-(y+8),P.x+10-(x+16)),wd=e.atk&&e.atk.k=='wind';g.fillStyle='#3a5a30';g.beginPath();g.moveTo(x,y+32);g.lineTo(x+6,y+16);g.lineTo(x+26,y+16);g.lineTo(x+32,y+32);g.closePath();g.fill();g.fillStyle=c;g.beginPath();g.arc(x+16,y+14,12,Math.PI,0);g.fill();g.save();g.translate(x+16,y+10);g.rotate(an);g.fillStyle='#555';g.fillRect(0,-4,22,8);g.fillStyle=wd?'#ffb04a':'#333';g.fillRect(18,-3,5,6);g.restore();g.strokeStyle='#4c8f46';g.lineWidth=2;g.beginPath();g.moveTo(x+4,y+30);g.quadraticCurveTo(x-4,y+20,x+2,y+10);g.moveTo(x+28,y+30);g.quadraticCurveTo(x+36,y+20,x+30,y+12);g.stroke();g.fillStyle=ey;g.beginPath();g.arc(x+16,y+14,2.5,0,7);g.fill()}
 else if(e.k=='r'){const s=Math.sin(e.t*7)*4;g.strokeStyle='#243';g.lineWidth=3;g.beginPath();g.moveTo(x+9,y+24);g.lineTo(x+9+s,y+34);g.moveTo(x+17,y+24);g.lineTo(x+17-s,y+34);g.stroke();g.fillStyle=c;g.beginPath();g.roundRect(x+2,y+8,22,18,5);g.fill();g.fillStyle='#222';g.fillRect(x+(d>0?10:4),y+1,12,9);g.fillStyle=ey;g.fillRect(x+(d>0?15:5),y+4,6,3);g.fillStyle='#555';g.fillRect(x+(d>0?18:-8),y+14,16,5);g.fillStyle=ey;g.fillRect(x+(d>0?32:-10),y+15,3,3)}
 else if(e.k=='h'){const s=Math.sin(e.t*4)*3;g.strokeStyle='#343';g.lineWidth=6;g.beginPath();g.moveTo(x+11,y+36);g.lineTo(x+11+s,y+48);g.moveTo(x+27,y+36);g.lineTo(x+27-s,y+48);g.stroke();g.fillStyle=c;g.beginPath();g.roundRect(x,y+8,38,32,7);g.fill();g.fillStyle='#2a3a2a';g.fillRect(x+6,y+14,26,8);g.fillStyle=ey;g.fillRect(x+(d>0?18:8),y+16,12,4);g.fillStyle='#222';g.fillRect(x+10,y,18,10);g.fillStyle='#fc6';g.fillRect(x+3,y+28,6,3);g.fillRect(x+29,y+28,6,3)}
 else if(drawBoss(e,x,y,d,c,ey)){}
 else{const s=Math.sin(e.t*5)*6;g.strokeStyle='#503';g.lineWidth=6;g.beginPath();g.moveTo(x+14,y+55);g.lineTo(x+14+s,y+70);g.moveTo(x+36,y+55);g.lineTo(x+36-s,y+70);g.stroke();g.fillStyle=c;g.beginPath();g.roundRect(x,y+14,50,44,8);g.fill();g.beginPath();g.arc(x+25,y+14,16,Math.PI,0);g.fill();g.fillStyle='#222';g.fillRect(x+8,y+8,34,8);g.fillStyle=ey;g.fillRect(x+(d>0?24:10),y+10,16,4);g.fillStyle='#555';g.fillRect(x+(d>0?38:-8),y+26,20,8)}}
/* ===== 設定・セーブ・メニュー・タイトル ===== */
const SK='stick2050_save',CK='stick2050_cfg';
const CFG={q:2,shake:1,dmg:1,tab:0,bg:2,se:2,kb:{}};
const ACT=[['left','左移動','ArrowLeft'],['right','右移動','ArrowRight'],['jump','ジャンプ','Space'],['atk','攻撃','KeyJ'],['sk1','スキル1','KeyK'],['sk2','スキル2','KeyL'],['dodge','回避','ShiftLeft'],['wpn','武器切替','KeyQ']];
function applyKB(){RM={};ACT.forEach(([a,,c])=>{const b=CFG.kb[a];if(b&&b!=c)RM[b]=c});ACT.forEach(([a,,c])=>{if(CFG.kb[a]&&CFG.kb[a]!=c&&RM[c]===undefined)RM[c]='_'})}
function saveCfg(){try{localStorage.setItem(CK,JSON.stringify(CFG))}catch(e){}}
function loadCfg(){try{const c=JSON.parse(localStorage.getItem(CK));if(c){CFG.q=c.q??2;CFG.shake=c.shake??1;CFG.dmg=c.dmg??1;CFG.tab=c.tab??0;CFG.bg=c.bg??2;CFG.se=c.se??2;CFG.kb=c.kb||{}}}catch(e){}applyKB()}
function capKey(c){const a=ACT[MN.cap];if(c!='Escape'&&c!='Tab'&&c!='Enter'){const old=CFG.kb[a[0]]||a[2];ACT.forEach(x=>{if(x!=a&&(CFG.kb[x[0]]||x[2])==c)CFG.kb[x[0]]=old});CFG.kb[a[0]]=c;applyKB();saveCfg()}MN.cap=null}
function hasSave(){try{return !!localStorage.getItem(SK)}catch(e){return false}}
function selNext(){const nx=NODES.find(n=>open(n)&&!CL[n.id]);sel=nx||NODES[NODES.length-1]}
let XTRA={lv:{},slt:{},ord:[]};function resetGame(){XTRA={lv:{},slt:{},ord:[]};for(const k in OWN)delete OWN[k];OWN.scout=1;ORD.length=0;ORD.push('scout');for(const k in CL)delete CL[k];for(const k in LV)LV[k]={lv:1,exp:0};SEEN.clear();CR=0;crg=0;SKU=new Set(Object.keys(WP).map(w=>w+'.0.1'));SLT={};for(const w in WP)SLT[w]=[w+'.0.1',null];CDS={};P.job='scout';P.wi=0;P.hp=mhp();cur=null;selNext()}
function saveGame(){try{localStorage.setItem(SK,JSON.stringify({v:2,job:P.job,own:OWN,ord:[...ORD,...XTRA.ord],cl:CL,lv:{...XTRA.lv,...LV},cr:CR,sku:[...SKU],slt:{...XTRA.slt,...SLT},seen:[...SEEN],t:Date.now()}));HS=true;return true}catch(e){return false}}
function loadGame(){try{const s=JSON.parse(localStorage.getItem(SK));if(!s||typeof s.cl!='object'||typeof s.own!='object'||!Array.isArray(s.ord))return false;resetGame();Object.assign(OWN,s.own);ORD.length=0;s.ord.forEach(k=>JOBS[k]?ORD.push(k):XTRA.ord.push(k));if(!ORD.length)ORD.push('scout');Object.assign(CL,s.cl);if((s.v||1)<2&&CL['T3'])CL['T4']=1;for(const k in s.lv){if(LV[k])Object.assign(LV[k],s.lv[k]);else XTRA.lv[k]=s.lv[k]}CR=s.cr||0;if(s.sku){SKU=new Set(s.sku);for(const w in WP)SKU.add(w+'.0.1')}if(s.slt)for(const w in s.slt){if(WP[w])SLT[w]=s.slt[w].map(x=>x&&SKU.has(x)?x:null);else XTRA.slt[w]=s.slt[w]}s.seen.forEach(x=>SEEN.add(x));P.job=OWN[s.job]&&JOBS[s.job]?s.job:'scout';P.wi=0;P.hp=mhp();selNext();return true}catch(e){return false}}
function newGame(){resetGame();state='map';say('はじめから始めます')}
loadCfg();HS=hasSave();
function titleItems(){return [...(HS?[['cont','つづきから']]:[]),['new','はじめから'],['cfg','設定']]}
function titleGo(id){if(FADE)return;se('ok');if(id=='cont'){go(()=>{if(loadGame()){state='map';say('ロードしました')}else say('ロードに失敗しました')})}else if(id=='new'){state='mode';MI=CFG.tab?1:0}else openMenu(1)}
function titleUpd(){const it=titleItems(),n=it.length;TI=((TI%n)+n)%n;if(pressed.ArrowDown||pressed.KeyS){TI=(TI+1)%n;se('move')}if(pressed.ArrowUp||pressed.KeyW){TI=(TI+n-1)%n;se('move')}if(pressed.Enter||pressed.Space||pressed.KeyJ)titleGo(it[TI][0])}
const eo=t=>1-Math.pow(1-t,3);
function go(fn){if(!FADE)FADE={a:0,ph:0,fn}}
function fadeUpd(dt){if(!FADE)return;if(FADE.ph==0){FADE.a=Math.min(1,FADE.a+dt/.3);if(FADE.a>=1){FADE.fn();FADE.ph=1}}else{FADE.a-=dt/.3;if(FADE.a<=0)FADE=null}}
function drawFade(){if(FADE){g.fillStyle='rgba(0,0,0,'+FADE.a+')';g.fillRect(0,0,W,H)}}
function runner(x,y,ph){g.lineCap='round';g.lineJoin='round';const b=Math.abs(Math.sin(ph))*2,hy=y-20-b;
 g.strokeStyle='#4df';g.lineWidth=3;g.beginPath();g.moveTo(x-4,hy-14);g.lineTo(x-16-Math.sin(ph*.7)*4,hy-8+Math.sin(ph)*3);g.stroke();
 g.strokeStyle='#fff';g.fillStyle='#10151f';g.beginPath();g.arc(x+2,hy-20,6,0,7);g.fill();g.stroke();
 g.beginPath();g.moveTo(x,hy-14);g.lineTo(x-1,hy);g.moveTo(x-1,hy);g.lineTo(x+Math.sin(ph)*10,y);g.moveTo(x-1,hy);g.lineTo(x-Math.sin(ph)*10,y);g.moveTo(x,hy-11);g.lineTo(x+8+Math.sin(ph+3)*6,hy-6);g.moveTo(x,hy-11);g.lineTo(x-6+Math.sin(ph)*6,hy-6);g.stroke()}
function drawTitle(){const tt=T-TS,sc=cur;cur={id:'1-1'};drawBG(T*50);cur=sc;
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,0,W,H);
 if(CFG.q>0){const n=CFG.q>1?40:18;g.fillStyle='#ffb36b';for(let i=0;i<n;i++){const x=(i*97)%W+Math.sin(T*.8+i)*20,y=H+20-((i*61+T*(18+i%6*10))%(H+40));g.globalAlpha=.2+.2*Math.sin(T*2+i);g.fillRect(x,y,1.5+i%3,1.5+i%3)}g.globalAlpha=1}
 g.fillStyle='#0b1018';g.fillRect(0,478,W,62);g.fillStyle='#2a3446';g.fillRect(0,478,W,2);
 runner(((T*130)%(W+160))-80,478,T*14);
 const vg=g.createRadialGradient(W/2,H/2,200,W/2,H/2,580);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H);
 const p1=eo(Math.min(1,Math.max(0,(tt-.2)/.7)));g.save();g.translate(W/2,150);g.scale(1.4-.4*p1,1.4-.4*p1);g.globalAlpha=p1;g.textAlign='center';g.font='bold 84px sans-serif';
 if(CFG.q>0&&tt>1.2&&tt%4<.25){g.fillStyle='rgba(0,255,255,.6)';g.fillText('LINEBREAK',(Math.random()-.5)*14-4,40);g.fillStyle='rgba(255,60,80,.6)';g.fillText('LINEBREAK',(Math.random()-.5)*14+4,40)}
 const gr=g.createLinearGradient(0,-50,0,50);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#ffb36b');g.fillStyle=gr;g.fillText('LINEBREAK',0,40);
 if(CFG.q>0&&tt>1){const sp=((tt*.3)%1.6)-.3,cl=v=>Math.max(0,Math.min(1,v)),sg=g.createLinearGradient(-240,0,240,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(cl(sp-.15),'rgba(255,255,255,0)');sg.addColorStop(cl(sp),'rgba(255,255,255,.85)');sg.addColorStop(cl(sp+.15),'rgba(255,255,255,0)');sg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sg;g.fillText('LINEBREAK',0,40)}
 g.restore();
 const p2=eo(Math.min(1,Math.max(0,(tt-.7)/.6)));g.globalAlpha=p2;g.fillStyle='#fff';g.font='bold 22px sans-serif';g.textAlign='center';g.fillText('2050  ―  棒人間アクションRPG',W/2,236+(1-p2)*14);
 g.globalAlpha=1;
 titleItems().forEach((m,i)=>{const pi=eo(Math.min(1,Math.max(0,(tt-1.2-i*.12)/.4))),y=300+i*52,on=i==TI,x0=W/2-130-(1-pi)*60;g.globalAlpha=pi;rr(x0,y,260,42,21);g.fillStyle=on?'#2f7fd6':'rgba(255,255,255,.1)';
  if(on&&CFG.q>0){g.shadowColor='#4aa8ff';g.shadowBlur=14+6*Math.sin(T*4)}g.fill();g.shadowBlur=0;g.strokeStyle=on?'#8ad4ff':'rgba(255,255,255,.2)';g.lineWidth=2;g.stroke();
  g.fillStyle='#fff';g.font='bold 18px sans-serif';g.fillText(m[1],x0+130,y+28);if(on)g.fillText('▶',x0-18+Math.sin(T*6)*3,y+28)});
 g.globalAlpha=Math.min(1,Math.max(0,tt-1.6));g.fillStyle='#7f94b5';g.font='12px sans-serif';g.fillText(HS?'※「はじめから」を選ぶと、次のセーブで既存のデータを上書きします':'セーブデータはありません',W/2,H-34);
 g.fillText('↑↓ 選択　Enter 決定　（ゲーム中 Tab でメニュー）',W/2,H-16);g.globalAlpha=1;banner(20);
 if(tt<1){g.fillStyle='rgba(0,0,0,'+(1-tt)+')';g.fillRect(0,0,W,H)}}
const TABN=['役職','設定','セーブ','スキルツリー'];
function tabs(){return MN.back=='title'?[1]:MN.back=='play'?[1,2]:[0,3,1,2]}
function openMenu(t=0){se('open');MN={tab:state=='play'&&t==0?1:t,i:0,cap:null,back:state,t0:T,sub:1,wi:0,fz:0,ni:0};state='menu';for(const k in K)K[k]=0}
function closeMenu(){se('back');saveCfg();state=MN.back;MN=null;for(const k in K)K[k]=0}
function exportSave(){try{const t=localStorage.getItem(SK);if(!t){say('セーブデータがありません');return}const u=URL.createObjectURL(new Blob([t],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='linebreak_save.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);say('セーブを書き出しました')}catch(e){say('書き出しに失敗しました')}}
function importSave(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;f.text().then(t=>{const d=JSON.parse(t);if(!d||typeof d.cl!='object'||typeof d.own!='object'||!Array.isArray(d.ord))throw 0;localStorage.setItem(SK,JSON.stringify(d));HS=hasSave();const ok=loadGame();closeMenu();if(ok){state='map';say('読み込みました')}else say('読み込みに失敗しました')}).catch(()=>say('このファイルは読み込めません'))};i.click()}
function mnCount(){return MN.tab==1?15:MN.tab==2?7:MN.tab==0?Object.keys(JOBS).length:4}
function menuUpd(){if(MN.cl){if(T-MN.cl>.18)closeMenu();return}if(MN.cap!=null)return;const ts=tabs();if(pressed.Tab||pressed.Escape){MN.cl=T;return}
 if(pressed.KeyQ||pressed.KeyE){const i=ts.indexOf(MN.tab),d=pressed.KeyE?1:-1;MN.tab=ts[(i+d+ts.length)%ts.length];MN.i=0;MN.tt=T;se('move')}
 if(MN.tab==3){skillUpd();return}
 const n=mnCount(),dy=(pressed.ArrowDown||pressed.KeyS?1:0)-(pressed.ArrowUp||pressed.KeyW?1:0);if(dy){MN.i=(MN.i+dy+n)%n;se('move')}
 const dx=(pressed.ArrowRight||pressed.KeyD?1:0)-(pressed.ArrowLeft||pressed.KeyA?1:0);
 if(pressed.Enter||pressed.Space||pressed.KeyJ)mnAct(0);else if(dx)mnAct(dx)}
function mnAct(d){se('ok');const t=MN.tab,i=MN.i;
 if(t==0){const k=ORD[i];if(d)return;if(!k)say('未開放の役職です');else if(MN.back=='play')say('ステージ中は役職を変更できません');else{P.job=k;P.wi=0;P.hp=Math.min(P.hp,mhp());say('役職：'+J().n);saveGame()}}
 else if(t==1){if(i<8){if(!d)MN.cap=i}else if(i==8){CFG.q=(CFG.q+(d||1)+3)%3;fitRes()}else if(i==9)CFG.shake^=1;else if(i==10)CFG.dmg^=1;else if(i==12)CFG.tab^=1;else if(i==13)CFG.bg=((CFG.bg||0)+(d||1)+4)%4;else if(i==14){CFG.se=((CFG.se||0)+(d||1)+4)%4;se('ok')}else if(!d){CFG.kb={};applyKB();say('キー設定を初期化しました')}saveCfg()}
 else if(!d){if(i==0){if(MN.back=='play')say('セーブはマップ画面でできます');else say(saveGame()?'セーブしました':'セーブに失敗しました（ブラウザの保存が使えません）')}
  else if(i==1){if(!HS)say('セーブデータがありません');else{const ok=loadGame();closeMenu();if(ok){state='map';say('ロードしました')}else say('ロードに失敗しました')}}
  else if(i==2){if(MN.back!='play')say('ステージ中のみ使えます');else{closeMenu();toMap()}}
  else if(i==3){const b=MN.back;closeMenu();if(b=='play')toMap();state='title';HS=hasSave();TI=0;TS=T}else if(i==4)exportSave();else if(i==5)importSave();else openDlcPanel()}}
function kn(c){return {ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Space:'Space',ShiftLeft:'Shift',ShiftRight:'Shift(右)'}[c]||c.replace(/^Key/,'').replace(/^Digit/,'')}
function drawMenu(){const pp=MN.cl?1-eo(Math.min(1,(T-MN.cl)/.18)):eo(Math.min(1,(T-MN.t0)/.25));g.fillStyle='rgba(4,8,16,'+(.78*pp)+')';g.fillRect(0,0,W,H);g.save();g.globalAlpha=pp;g.translate(W/2,H/2+(1-pp)*18);g.scale(.94+.06*pp,.94+.06*pp);g.translate(-W/2,-H/2);const X=100,Y=50,Wd=760,Hh=430;pn(X,Y,Wd,Hh,.96,18);
 {const tx=124+tabs().indexOf(MN.tab)*148;MN.px=MN.px==null?tx:MN.px+(tx-MN.px)*.25;rr(MN.px,76,140,38,19);g.fillStyle='#2f7fd6';g.fill()}
 tabs().forEach((t,ti)=>{const x=124+ti*148,on=t==MN.tab;rr(x,76,140,38,19);g.fillStyle='rgba(255,255,255,.06)';if(!on)g.fill();g.fillStyle=on?'#fff':'#9fb3d1';g.font='bold 15px sans-serif';g.textAlign='center';g.fillText(TABN[t],x+70,101)});
 g.textAlign='right';g.fillStyle='#7f94b5';g.font='11px sans-serif';g.fillText('Tab / Esc 閉じる　Q E タブ　↑↓ 選択　Enter 決定',X+Wd-24,68);
 g.textAlign='left';{const q=eo(Math.min(1,(T-(MN.tt||0))/.2));g.save();g.globalAlpha*=q;g.translate((1-q)*24,0);if(MN.tab==0)mTabJob();else if(MN.tab==1)mTabCfg();else if(MN.tab==3)mTabSkill();else mTabSave();g.restore()}g.restore();banner(496)}
function mTabJob(){if(MN.back=='play'){g.fillStyle='#ffb36b';g.font='13px sans-serif';g.fillText('ステージ中は役職を変更できません（閲覧のみ）',124,132)}
 Object.keys(JOBS).map((_,i)=>ORD[i]||'?').forEach((k,i)=>{const cp=Object.keys(JOBS).length>4,y=140+i*(cp?50:76),ow=OWN[k],on=k==P.job,sl=MN.i==i,jb=JOBS[k];
  rr(124,y,712,cp?44:68,12);g.fillStyle=sl?'rgba(255,255,255,.11)':'rgba(255,255,255,.04)';g.fill();g.strokeStyle=sl?'#ffd24a':on?jb.acc:'rgba(255,255,255,.1)';g.lineWidth=sl||on?2:1;g.stroke();
  g.textAlign='left';
  if(!ow){g.fillStyle='#667';g.font='bold 16px sans-serif';g.fillText('？？？',144,y+(cp?20:30));g.font='12px sans-serif';g.fillText('未開放（各ワールドの道場で開放）',144,y+(cp?36:52));return}
  emblem(k,158,y+(cp?22:34),cp?15:22);
  g.textAlign='left';g.fillStyle='#fff';g.font='bold 16px sans-serif';g.fillText(jb.n.replace('（仮）','')+'　PLV '+LV[k].lv,190,y+(cp?19:26));
  g.fillStyle='#9fb3d1';g.font='12px sans-serif';g.fillText('武器：'+jb.w.map(w=>WP[w].n).join(' / '),190,y+(cp?36:46),500);if(!cp)g.fillText('スキル：'+jb.w.map(w=>WP[w].n.slice(0,4)+' '+(SLT[w]||[]).map(x=>x?skDef(x).n:'—').join('・')).join(' / '),190,y+62,640);
  if(on){rr(760,y+(cp?11:10),64,22,11);g.fillStyle=jb.acc;g.fill();g.fillStyle='#0b1220';g.font='bold 12px sans-serif';g.textAlign='center';g.fillText('装備中',792,y+(cp?26:25));g.textAlign='left'}})}
function mTabCfg(){g.textAlign='left';g.font='bold 12px sans-serif';g.fillStyle='#9fb3d1';g.fillText('キー設定',124,132);g.fillText('グラフィック・表示',490,132);
 ACT.forEach((a,i)=>{const y=140+i*38,sl=MN.i==i,cp=MN.cap==i;rr(124,y,346,34,8);g.fillStyle=sl?'rgba(255,255,255,.12)':'rgba(255,255,255,.04)';g.fill();if(sl){g.strokeStyle='#ffd24a';g.lineWidth=2;g.stroke()}
  g.textAlign='left';g.fillStyle='#fff';g.font='14px sans-serif';g.fillText(a[1],138,y+22);g.textAlign='right';g.fillStyle=cp?'#ffd24a':'#6fe3a8';g.font='bold 14px sans-serif';g.fillText(cp?'キーを押してください…':kn(CFG.kb[a[0]]||a[2]),456,y+22)});
 [['画質','◀ '+['低','中','高'][CFG.q]+' ▶'],['画面の揺れ',CFG.shake?'ON':'OFF'],['ダメージ表示',CFG.dmg?'ON':'OFF'],['キー設定を初期化','実行'],['タップ操作',CFG.tab?'ON':'OFF'],['BGM音量',['OFF','小','中','大'][CFG.bg??2]],['SE音量',['OFF','小','中','大'][CFG.se??2]]].forEach((r,j)=>{const i=8+j,y=140+j*38,sl=MN.i==i;rr(490,y,346,34,8);g.fillStyle=sl?'rgba(255,255,255,.12)':'rgba(255,255,255,.04)';g.fill();if(sl){g.strokeStyle='#ffd24a';g.lineWidth=2;g.stroke()}
  g.textAlign='left';g.fillStyle='#fff';g.font='14px sans-serif';g.fillText(r[0],504,y+22);g.textAlign='right';g.fillStyle='#6fe3a8';g.font='bold 14px sans-serif';g.fillText(r[1],822,y+22)});
 g.textAlign='left';g.fillStyle='#7f94b5';g.font='11px sans-serif';g.fillText('※ A / D / W と右Shiftは補助キーとして使えます。同じキーを割り当てると、キー同士が入れ替わります。',124,470)}
function mTabSave(){const play=MN.back=='play';let info='セーブデータなし';try{const s=JSON.parse(localStorage.getItem(SK));if(s)info='セーブ日時：'+new Date(s.t).toLocaleString('ja-JP')+'　／　クリア '+Object.keys(s.cl).length+' ステージ'}catch(e){}
 g.textAlign='left';g.fillStyle='#9fb3d1';g.font='13px sans-serif';g.fillText(info,124,132);
 [['セーブする',play?'マップ画面でのみ可能':'現在の進行状況を保存します',play],['ロードする','セーブデータを読み込みます（マップに戻ります）',!HS],['マップへ戻る',play?'ステージを中断してマップへ戻ります':'ステージ中のみ使えます',!play],['タイトルへ戻る','タイトル画面へ戻ります',0],['セーブを書き出す','ファイルに保存します。別の端末へ移せます',!HS],['セーブを読み込む','書き出したファイルから復元します（今のデータは上書き）',0],['DLC管理','導入済みDLCの確認・導入・削除',0]].forEach((r,i)=>{const y=140+i*46,sl=MN.i==i;rr(124,y,712,42,10);g.fillStyle=sl?'rgba(255,255,255,.11)':'rgba(255,255,255,.04)';g.fill();if(sl){g.strokeStyle='#ffd24a';g.lineWidth=2;g.stroke()}
  g.fillStyle=r[2]?'#667':'#fff';g.font='bold 16px sans-serif';g.fillText(r[0],144,y+18);g.fillStyle=r[2]?'#556':'#9fb3d1';g.font='12px sans-serif';g.fillText(r[1],144,y+34)})}
/* ===== UI ===== */
const SEEN=new Set();
function pop(t,back){const o={t,back};if(state=='tut')PQ.push(o);else{TB=o;state='tut'}}
function resume(){se('ok');if(PQ.length)TB=PQ.shift();else state=TB.back||'play'}
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function pn(x,y,w,h,a=.62,r=10){rr(x,y,w,h,r);g.fillStyle='rgba(8,14,26,'+a+')';g.fill();g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=1;g.stroke()}
function bar(x,y,w,h,v,c1,c2){rr(x,y,w,h,h/2);g.fillStyle='rgba(255,255,255,.1)';g.fill();if(v>.001){const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,c1);gr.addColorStop(1,c2);rr(x,y,Math.max(h,w*Math.min(1,v)),h,h/2);g.fillStyle=gr;g.fill()}}
function wrap(s,mw){g.font='16px sans-serif';const o=[];let c='';for(const ch of s){if(g.measureText(c+ch).width>mw){o.push(c);c=ch}else c+=ch}o.push(c);return o}
function slot(x,y,w,h,key,name,sub,cd,mx,lock,fl){if(CFG.tab)return;pn(x,y,w,h,lock?.4:.62,8);g.textAlign='left';g.fillStyle=lock?'#667':'#9fd0ff';g.font='bold 10px sans-serif';g.fillText(key,x+8,y+15);
 g.textAlign='center';g.fillStyle=lock?'#667':'#fff';g.font='bold 12px sans-serif';if(!(cd>0)){const ls=nm2(name);if(ls.length>1){g.font='bold 11px sans-serif';g.fillText(ls[0],x+w/2,y+27,w-10);g.fillText(ls[1],x+w/2,y+39,w-10)}else g.fillText(name,x+w/2,y+33,w-12)}g.fillStyle=lock?'#667':'#9fb3d1';g.font='11px sans-serif';if(!(cd>0))g.fillText(sub,x+w/2,y+49,w-12);
 if(cd>0){g.save();rr(x,y,w,h,8);g.clip();g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,y,w,h*Math.min(1,cd/mx));g.restore();g.fillStyle='#fff';g.font='bold 22px sans-serif';g.fillText(cd.toFixed(1),x+w/2,y+h/2+8)}
 if(fl&&T-fl<.7&&Math.floor((T-fl)*10)%2==0){g.strokeStyle='#5fe0ff';g.lineWidth=3;rr(x,y,w,h,8);g.stroke();g.fillStyle='rgba(95,224,255,.25)';g.fill()}}
function banner(y){if(!(msg.t>0&&msg.s))return;g.font='bold 18px sans-serif';const w=g.measureText(msg.s).width+48;g.globalAlpha=Math.min(1,msg.t/.4);pn(W/2-w/2,y,w,40,.8,20);g.textAlign='center';g.fillStyle='#ffd24a';g.fillText(msg.s,W/2,y+26);g.globalAlpha=1}
function drawUI(){const ac=J().acc,need=expNeed(P.lv);g.textBaseline='alphabetic';if(P.hp>0&&P.hp/mhp()<=.25&&state!='over'){const vg=g.createRadialGradient(W/2,H/2,H*.32,W/2,H/2,W*.62);vg.addColorStop(0,'rgba(200,0,0,0)');vg.addColorStop(1,'rgba(200,0,0,'+(.38+.16*Math.sin(T*6))+')');g.fillStyle=vg;g.fillRect(0,0,W,H)}
 pn(16,14,300,92);emblem(P.job,48,52,24);
 g.textAlign='left';g.fillStyle='#fff';g.font='bold 15px sans-serif';g.fillText(J().n.replace('（仮）',''),80,36);
 rr(246,22,58,20,10);g.fillStyle=ac;g.fill();g.fillStyle='#0b1220';g.font='bold 12px sans-serif';g.textAlign='center';g.fillText('PLV '+P.lv,275,36);
 const v=P.hp/mhp();bar(80,46,224,14,v,v>.5?'#2fbf7a':v>.25?'#e0a030':'#e0504a',v>.5?'#7be8ac':v>.25?'#ffd070':'#ff8a80');
 g.textAlign='left';g.fillStyle='#fff';g.font='bold 11px sans-serif';g.fillText(Math.max(0,P.hp)+' / '+mhp(),88,57);
 bar(80,68,224,6,P.exp/need,'#4aa8ff','#8ad4ff');g.fillStyle='#9fb3d1';g.font='11px sans-serif';
 g.fillText(cur.tut?'TUTORIAL ─ 成長なし':'EXP '+Math.floor(P.exp)+' / '+need+'   ＋'+Math.round(gain)+'　CR ＋'+Math.round(crg),80,92);
 g.save();g.translate(-112,0);pn(W-326,14,310,64);g.fillStyle='#9fb3d1';g.font='bold 11px sans-serif';g.fillText(cur.tut?'TUTORIAL':'WORLD '+wk(cur),W-310,32);
 g.fillStyle='#fff';g.font='bold 16px sans-serif';g.fillText(cur.l+'  '+cur.n,W-310,52);
 const pr=Math.max(0,Math.min(1,P.x/GOAL));bar(W-310,60,278,6,pr,'#6fe3a8','#a8ffd0');g.fillStyle='#fff';g.beginPath();g.arc(W-310+278*pr,63,5,0,7);g.fill();
 if(AR){g.fillStyle='#ff6b6b';g.fillRect(W-310+278*AR.x/GOAL-1,57,2,12)}
 g.restore();const by=H-70;let sx=16;if(P.od>0&&!cur.nw){g.textAlign='left';g.fillStyle='#8ff';g.font='bold 11px sans-serif';g.fillText('OVERDRIVE  '+P.od.toFixed(1)+'s',16,by-18);bar(16,by-14,128,8,P.od/P.odm,'#0aa','#8ff')}
 if(!cur.nw){const w=WP[WID()],st=P.cbt>0&&P.cb>0?((P.cb-1)%3)+1:0;slot(sx,by,128,56,'J  攻撃',w.n,'通常攻撃',0,1,0);
  for(let i=0;i<(CFG.tab?0:3);i++){g.fillStyle=i<st?ac:'rgba(255,255,255,.2)';g.beginPath();g.arc(sx+96+i*10,by+11,3,0,7);g.fill()}
  sx+=136;
  [0,1].forEach(i=>{const s=skSlot(WID(),i),lk=!s;slot(sx,by,128,56,'KL'[i]+'  スキル',s?s.n:'—',lk?'未セット':'準備完了',lk?0:P.cds[i],s?s.cd:1,lk,RDY['s'+i]);sx+=136})}
 slot(sx,by,100,56,'Shift','回避',P.dgc>0?'':'準備完了',P.dgc,.8,0,RDY.d);
 const bs=AR&&AR.on?E.find(e=>e.k=='b'):null;
 if(bs){pn(W/2-250,112,500,34,.7,10);g.textAlign='left';g.fillStyle='#ff8a80';g.font='bold 12px sans-serif';g.fillText(cur.t=='b'?'BOSS':'MID BOSS',W/2-238,133);bar(W/2-170,121,410,12,bs.hp/bs.mhp,'#e0504a','#ff9a8a')}
 banner(bs?158:120);
 if(state=='tut'&&TB)drawTB();
 if(state=='clear')drawClear();if(state=='over')drawOver()}
function drawTB(){if(TB.s==null)TB.s=T;const pp=eo(Math.min(1,(T-TB.s)/.22));g.save();g.globalAlpha=pp;g.fillStyle='rgba(4,8,16,.72)';g.fillRect(0,0,W,H);g.translate(W/2,H/2+(1-pp)*14);g.scale(.92+.08*pp,.92+.08*pp);g.translate(-W/2,-H/2);
 const ls=[];TB.t.slice(1).forEach(s=>wrap(s,520).forEach(l=>ls.push(l)));
 const w=620,h=Math.max(200,150+ls.length*26),x=(W-w)/2,y=(H-h)/2;pn(x,y,w,h,.95,18);
 rr(x,y,w,54,18);g.fillStyle='rgba(74,168,255,.16)';g.fill();
 g.fillStyle='#4aa8ff';g.beginPath();g.arc(x+34,y+27,12,0,7);g.fill();g.fillStyle='#08121f';g.font='bold 16px sans-serif';g.textAlign='center';g.fillText('!',x+34,y+33);
 g.textAlign='left';g.fillStyle='#ffd24a';g.font='bold 22px sans-serif';g.fillText(TB.t[0],x+58,y+35);
 g.fillStyle='#e8eefc';g.font='16px sans-serif';ls.forEach((l,i)=>g.fillText(l,x+40,y+90+i*26));
 const bx=W/2-70,byy=y+h-62;BTN=[bx,byy,140,42];const gr=g.createLinearGradient(0,byy,0,byy+42);gr.addColorStop(0,'#5ab8ff');gr.addColorStop(1,'#2f7fd6');rr(bx,byy,140,42,21);g.fillStyle=gr;g.fill();
 g.fillStyle='#fff';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('OK',W/2,byy+28);g.fillStyle='#7f94b5';g.font='11px sans-serif';g.fillText('Enter / Space でも進めます',W/2,y+h-8);g.restore()}
function drawClear(){const tt=T-CLs,p=eo(Math.min(1,tt/.4)),a=t0=>Math.min(1,Math.max(0,(tt-t0)/.3));
 g.fillStyle='rgba(4,8,16,'+(.72*p)+')';g.fillRect(0,0,W,H);const x=180,y=120,w=600,h=300;
 g.save();g.globalAlpha=p;g.translate(W/2,H/2+(1-p)*20);g.scale(.92+.08*p,.92+.08*p);g.translate(-W/2,-H/2);pn(x,y,w,h,.94,18);
 if(CFG.q>0){g.save();rr(x,y,w,h,18);g.clip();g.translate(W/2,y+50);g.rotate(T*.3);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.fillStyle='rgba(111,227,168,.07)';g.beginPath();g.moveTo(0,0);g.lineTo(320,-34);g.lineTo(320,34);g.fill()}g.restore()}
 const ps=1+.35*(1-eo(Math.min(1,tt/.5)));g.save();g.translate(W/2,y+64);g.scale(ps,ps);g.textAlign='center';const gr=g.createLinearGradient(0,-40,0,0);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#6fe3a8');g.fillStyle=gr;g.font='bold 42px sans-serif';g.fillText('STAGE CLEAR',0,0);g.restore();
 g.textAlign='center';g.globalAlpha=p*a(.3);g.fillStyle='#9fb3d1';g.font='14px sans-serif';g.fillText((cur.tut?'TUTORIAL':'WORLD '+wk(cur))+'  '+cur.l+'  '+cur.n,W/2,y+92);
 g.globalAlpha=p;g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=1;g.beginPath();g.moveTo(x+40,y+108);g.lineTo(x+w-40,y+108);g.stroke();
 g.globalAlpha=p*a(.5);g.fillStyle='#fff';g.font='bold 18px sans-serif';g.fillText(cur.tut?'チュートリアルでは経験値とCRは入りません':'獲得EXP  +'+Math.round(gain*eo(Math.min(1,Math.max(0,(tt-.5)/.8))))+'　　獲得CR  +'+Math.round(crLast*eo(Math.min(1,Math.max(0,(tt-.5)/.8)))),W/2,y+146);
 g.globalAlpha=p*a(1.3);g.fillStyle='#ffd24a';let yy=y+180;res.forEach(s=>{wrap(s,520).forEach(l=>{g.font='bold 16px sans-serif';g.fillText(l,W/2,yy);yy+=24})});
 if(cur.rw){g.globalAlpha=p*a(1.6);g.fillStyle='#ff9a5a';g.font='bold 16px sans-serif';g.fillText('役職「'+JOBS[cur.rw].n+'」を開放！',W/2,yy);yy+=24}
 {const nt=cur.id=='T4'?'WORLD 1「荒廃都市区」が開放！（マップ画面で E キー）':cur.id=='B1'?'WORLD 2「森の遺構」が開放！（マップ画面で E キー）':cur.id=='B2'?'WORLD 3「水没都市」が開放！（マップ画面で E キー）':cur.id=='B3'?'WORLD 3 クリア！ 次のワールドは今後のアップデートで追加予定です':'';if(nt){g.globalAlpha=p*a(1.9);g.fillStyle='#6fe3a8';g.font='bold 15px sans-serif';g.fillText(nt,W/2,yy);yy+=24}}
 g.globalAlpha=p*a(1.8)*(.6+.4*Math.sin(T*4));g.fillStyle='#fff';g.font='14px sans-serif';g.fillText('Enter / R でマップへ',W/2,y+h-22);g.restore()}
function assignDirs(items){const res={};
 items.filter(x=>!x.cw).map(x=>{const L=Math.hypot(x.dx,x.dy)||1,h=Math.abs(x.dy)<Math.abs(x.dx)*.85,pr=h?(x.dx>0?'r':'l'):(x.dy>0?'d':'u'),sc=h?(x.dy>0?'d':'u'):(x.dx>0?'r':'l'),pm=h?Math.abs(x.dx):Math.abs(x.dy),sm=h?Math.abs(x.dy):Math.abs(x.dx);return{...x,pr,sc,al:pm/L,pm,sm}}).sort((a,b)=>b.al-a.al).forEach(x=>{if(!res[x.pr])res[x.pr]=x.t;else if(!res[x.sc]&&x.sm>=x.pm*.3)res[x.sc]=x.t});
 items.filter(x=>x.cw).forEach(x=>{const d=(x.par?['l','u','r','d']:['r','d','l','u']).find(k=>!res[k]);if(d)res[d]=x.t});return res}
function navStage(dx,dy){const d=dx>0?'r':dx<0?'l':dy>0?'d':dy<0?'u':null;if(!d)return;
 const items=[];const par=nodeOf(sel.pre);if(par)items.push({t:par,dx:par.x-sel.x,dy:par.y-sel.y,cw:wk(par)!=wk(sel),par:1});
 NODES.forEach(m=>{if(m.pre==sel.id&&open(m))items.push({t:m,dx:m.x-sel.x,dy:m.y-sel.y,cw:wk(m)!=wk(sel)})});
 const t=assignDirs(items)[d];if(t){sel=t;se('move')}}
function mapBG(){const k=wk(sel),gr=g.createLinearGradient(0,0,0,H);
 if(k==3){gr.addColorStop(0,'#0f4a63');gr.addColorStop(1,'#031018')}else if(k==2){gr.addColorStop(0,'#173a2c');gr.addColorStop(1,'#050e0a')}else if(k==1){gr.addColorStop(0,'#4a352c');gr.addColorStop(1,'#1a1d24')}else{gr.addColorStop(0,'#10243f');gr.addColorStop(1,'#050a14')}
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 if(k==1){g.fillStyle='rgba(200,96,42,.22)';g.beginPath();g.arc(780,150,110,0,7);g.fill();g.fillStyle='#1e232b';for(let i=0;i<14;i++){const x=i*72-10,h=90+((i*53)%120);g.beginPath();g.moveTo(x,H);g.lineTo(x,H-h);g.lineTo(x+20+((i*7)%20),H-h-14);g.lineTo(x+60,H-h+8);g.lineTo(x+60,H);g.fill()}
  if(CFG.q>0){g.fillStyle='rgba(255,170,100,.5)';for(let i=0;i<30;i++){g.fillRect((i*61+T*12)%W,H-((i*43+T*20)%H),2,2)}}}
 else if(k==2){g.fillStyle='rgba(255,240,170,.05)';for(let i=0;i<4;i++){const x=100+i*230;g.beginPath();g.moveTo(x,0);g.lineTo(x+50,0);g.lineTo(x+160,H);g.lineTo(x+80,H);g.fill()}
  [['#0c2418',.9],['#0a1c14',1.2]].forEach(([c,s],j)=>{g.fillStyle=c;for(let i=0;i<12;i++){const x=i*86+j*40,h=(120+((i*47+j*30)%110))*s;g.fillRect(x+30,H-h,10,h);g.beginPath();g.ellipse(x+35,H-h,44,h*.22,0,0,7);g.fill()}});
  g.strokeStyle='rgba(70,150,80,.5)';g.lineWidth=3;for(let i=0;i<7;i++){g.beginPath();g.moveTo(i*150+20,0);g.quadraticCurveTo(i*150+40,60+((i*37)%50),i*150+10,110+((i*29)%60));g.stroke()}
  if(CFG.q>0){g.fillStyle='#cf8';for(let i=0;i<18;i++){g.globalAlpha=.3+.4*Math.sin(T*2+i);g.beginPath();g.arc((i*113+Math.sin(T*.5+i)*30)%W,150+(i*67)%330,2,0,7);g.fill()}g.globalAlpha=1}}
 else if(k==3){g.fillStyle='rgba(150,230,255,.06)';for(let i=0;i<5;i++){const x=60+i*200+Math.sin(T*.3+i)*20;g.beginPath();g.moveTo(x,0);g.lineTo(x+50,0);g.lineTo(x+150,H);g.lineTo(x+70,H);g.fill()}g.fillStyle='#08283a';for(let i=0;i<13;i++){const x=i*78-10,h=100+((i*61)%150);g.fillStyle='#08283a';g.fillRect(x,H-h,50,h);g.fillStyle='rgba(120,220,255,.25)';for(let yy=H-h+14;yy<H-10;yy+=30)g.fillRect(x+10,yy,8,10)}if(CFG.q>0){g.fillStyle='rgba(200,240,255,.4)';for(let i=0;i<26;i++){g.beginPath();g.arc((i*83+Math.sin(T+i)*10)%W,H-((i*57+T*(18+i%5*7))%H),1.5+i%3,0,7);g.fill()}}}
 else{g.fillStyle='rgba(120,180,255,.035)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1)}}
function drawMap(){mapBG();
 g.strokeStyle='rgba(255,255,255,.04)';g.lineWidth=1;g.beginPath();for(let x=0;x<W;x+=40){g.moveTo(x,0);g.lineTo(x,H)}for(let y=0;y<H;y+=40){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();
 const ns=NODES.filter(n=>wk(n)==wk(sel));
 ns.forEach(n=>{const p=nodeOf(n.pre);if(p&&wk(p)==wk(n)){const c=CL[n.pre];g.lineWidth=c?4:2;g.strokeStyle=c?'#6fe3a8':'rgba(255,255,255,.2)';g.setLineDash(c?[]:[6,8]);g.beginPath();g.moveTo(p.x,p.y);g.lineTo(n.x,n.y);g.stroke();g.setLineDash([])}});
 g.textAlign='center';
 ns.forEach(n=>{const o=open(n),c=CL[n.id],r=n.t=='b'?34:26,col=c?'#2fbf7a':o?(n.t=='d'?'#e0903a':n.t=='m'||n.t=='b'?'#d9534f':'#6b7fa0'):'#2a3040';
  if(n==sel){g.fillStyle='rgba(255,210,74,.14)';g.beginPath();g.arc(n.x,n.y,r+16+Math.sin(T*4)*3,0,7);g.fill()}
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(n.x+2,n.y+4,r,0,7);g.fill();
  g.fillStyle=col;g.beginPath();g.arc(n.x,n.y,r,0,7);g.fill();
  g.strokeStyle=n==sel?'#ffd24a':'rgba(255,255,255,.3)';g.lineWidth=n==sel?4:2;g.beginPath();g.arc(n.x,n.y,r,0,7);g.stroke();
  g.fillStyle=o?'#fff':'#667';g.font='bold 14px sans-serif';g.fillText(o?n.l:'？',n.x,n.y+5);
  if(c){g.fillStyle='#fff';g.font='bold 13px sans-serif';g.fillText('✓',n.x+r*.75,n.y-r*.55)}});
 g.textAlign='left';pn(16,14,340,60);g.fillStyle='#fff';g.font='bold 18px sans-serif';g.fillText(WNAME[wk(sel)],32,40);
 g.fillStyle='#9fb3d1';g.font='12px sans-serif';g.fillText(J().n.replace('（仮）','')+'  PLV '+P.lv+'  ／  CR '+CR,32,60);
 pn(330,446,350,80);g.fillStyle='#fff';g.font='bold 16px sans-serif';g.fillText(sel.l+'  '+sel.n,348,472);
 g.fillStyle='#9fb3d1';g.font='12px sans-serif';g.fillText({n:'通常ステージ',m:'中ボス戦',b:'ボス戦',d:'道場（役職を借りて挑戦）'}[sel.t]+(CL[sel.id]?'  ・  クリア済み':''),348,492);
 const sb=NODES.filter(n=>sel.pre&&n.pre==sel.pre&&n!=sel&&open(n));
 g.fillStyle='#ffd24a';g.fillText(sel.rw?'報酬：役職「'+JOBS[sel.rw].n+'」の開放':sb.length?'分岐ルート：'+sb.map(k=>(k.x<sel.x?'◀ ':'▶ ')+k.l+' '+k.n).join('　')+'（矢印キーで移動）':'Enter で出撃',348,512);
 rr(700,300,244,40,10);g.fillStyle='rgba(47,127,214,.25)';g.fill();g.strokeStyle='#4aa8ff';g.lineWidth=2;g.stroke();g.fillStyle='#fff';g.font='bold 14px sans-serif';g.textAlign='left';g.fillText('スキルツリー（T）',716,325);g.textAlign='right';g.fillStyle='#ffd24a';g.fillText('CR '+CR,928,325);g.textAlign='left';
 pn(700,350,244,176);g.fillStyle='#9fb3d1';g.font='bold 12px sans-serif';g.fillText('役職（開放順 / Q で次へ）',714,372);
 Object.keys(JOBS).map((_,i)=>ORD[i]||'?').forEach((k,i)=>{const nn=Object.keys(JOBS).length,hh=nn>4?22:28,y=(nn>4?372:382)+i*(nn>4?25:34),on=k==P.job,ow=OWN[k];rr(712,y,220,hh,8);g.fillStyle=on?'rgba(255,255,255,.12)':'rgba(255,255,255,.05)';g.fill();if(on){g.strokeStyle=JOBS[k].acc;g.lineWidth=2;g.stroke()}
  if(ow)emblem(k,732,y+hh/2,nn>4?9:11);g.fillStyle=ow?'#fff':'#667';g.font='bold 13px sans-serif';g.fillText('['+(i+1)+'] '+(ow?JOBS[k].n.replace('（仮）',''):'？？？'),750,y+hh*.7);if(ow){g.textAlign='right';g.fillStyle=JOBS[k].acc;g.fillText('PLV '+LV[k].lv,924,y+hh*.7);g.textAlign='left'}});
 g.fillStyle='#7f94b5';g.font='11px sans-serif';g.fillText('←→↑↓ 見た目の方向へ移動　Enter 出撃　1〜4 / Q 役職　E ワールドマップ　T スキルツリー',16,532);
 banner(90)}
function draw(){if(state=='title'){drawTitle();return}if(state=='mode'){drawMode();return}if(state=='world'){drawWorld();return}if(state=='menu'){const s=MN.back;state=s;draw();state='menu';drawMenu();return}if(state=='map'||(state=='tut'&&TB.back=='map')){drawMap();if(state=='tut')drawTB();return}const cam=Math.max(0,Math.min(LW-W,P.x-W/2+10));
 drawBG(cam);
 g.save();g.translate(-cam+(Math.random()-.5)*shk*CFG.shake,(Math.random()-.5)*shk*CFG.shake);shk*=.85;
 PL.forEach(q=>{const th=TH[cur.id];g.fillStyle=th.pf;g.fillRect(q.x,q.y,q.w,q.h);g.fillStyle=th.pt;g.fillRect(q.x,q.y,q.w,3);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(q.x,q.y+3,q.w,Math.min(q.h-3,10));if(q.door){g.fillStyle='rgba(255,60,60,.5)';g.fillRect(q.x,q.y,q.w,q.h);g.fillStyle='#f88';for(let y=20;y<q.h;y+=60)g.fillRect(q.x+6,y,12,24)}});
 if(AR&&!AR.on&&!AR.done){g.fillStyle='rgba(255,60,60,.25)';g.fillRect(AR.x,0,6,460)}
 g.fillStyle='#4f8';g.fillRect(GOAL,360,4,100);g.fillStyle='#8fb';g.fillRect(GOAL+4,360,36,20);LB.h.back.forEach(f=>f(g));
 E.forEach(e=>{const c=e.fl>0?'#fff':{w:'#e55',f:'#f90',t:'#e5a',b:'#a3f'}[e.k];g.fillStyle=c;
  withPose(e,()=>{drawE(e);if(wk(cur)==2)moss(e)});drawTele(e);
  eBar(e);});coreFront();
 if(!(P.inv>0&&Math.floor(T*20)%2)){if(P.dg>0)g.globalAlpha=.45;if(P.aa&&P.aa.k=='flip'){g.save();g.translate(P.x+10,P.y+24);g.rotate(P.aa.rot*P.dir);g.translate(-P.x-10,-P.y-24);drawP();g.restore()}else if(P.aa&&P.aa.k=='spin')drawSpin();else drawP();g.globalAlpha=1}
 PR.forEach(p=>{g.fillStyle=g.strokeStyle=p.col;g.lineCap='round';const t=CFG.q>0?(p.tr||[]):[];
  for(let i=0;i<t.length;i++){g.globalAlpha=i/t.length*.5;g.lineWidth=(p.big?8:4)*i/t.length+1;g.beginPath();g.moveTo(t[i][0],t[i][1]);g.lineTo(i<t.length-1?t[i+1][0]:p.x,i<t.length-1?t[i+1][1]:p.y);g.stroke()}
  g.globalAlpha=1;
  if(p.kn){const an=Math.atan2(p.vy,p.vx);g.save();g.translate(p.x,p.y);g.rotate(an);g.fillStyle='#4a3a6a';g.fillRect(-12,-2,8,4);g.fillStyle=p.col;g.fillRect(-5,-5,3,10);g.globalAlpha=.9;g.beginPath();g.moveTo(-3,-3.5);g.lineTo(18,0);g.lineTo(-3,3.5);g.closePath();g.fill();g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=1.2;g.beginPath();g.moveTo(-2,0);g.lineTo(15,0);g.stroke();g.restore()}else if(p.wv){const an=Math.atan2(p.vy,p.vx);g.save();g.translate(p.x,p.y);g.rotate(an);g.lineWidth=5;g.beginPath();g.arc(-10,0,22,-1,1);g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(-10,0,22,-.8,.8);g.stroke();g.restore()}else if(p.ar){g.lineWidth=2.5;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.025,p.y-p.vy*.025);g.stroke();g.beginPath();g.arc(p.x,p.y,2.5,0,7);g.fill()}
  else{g.globalAlpha=.3;g.beginPath();g.arc(p.x,p.y,p.big?11:6,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,p.big?5:2.5,0,7);g.fill()}});
 EB.forEach(b=>{g.fillStyle=b.bomb?'#ff9a4a':'#f55';g.beginPath();g.arc(b.x,b.y,b.bomb?7:4,0,7);g.fill();if(b.tp){const an=Math.atan2(b.vy,b.vx);g.save();g.translate(b.x,b.y);g.rotate(an);g.fillStyle='#8aa';g.fillRect(-10,-3.5,18,7);g.fillStyle='#e55';g.beginPath();g.moveTo(8,-3.5);g.lineTo(14,0);g.lineTo(8,3.5);g.fill();g.restore()}if(b.bomb){g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke()}});
 FX.forEach(f=>{const a=f.t/f.T,u=1-a;g.lineCap='round';
  if(f.k=='s'){const s=f.s,R=f.r*(.6+.4*u),sw=s==2?1.3:.95,cc=s==0?-.35:s==1?.35:0,cen=f.dir>0?cc:Math.PI-cc;
   g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=(s==2?10:7)*a+1;g.beginPath();g.arc(f.x,f.y,R,cen-sw,cen+sw);g.stroke();
   g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,R,cen-sw*.8,cen+sw*.8);g.stroke();
   if(s==2){g.strokeStyle=f.c;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,R*1.25,cen-sw,cen+sw);g.stroke()}}
  else if(f.k=='c'){const R=f.r*(.4+.6*u);g.globalAlpha=a*.25;g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,R,0,7);g.fill();g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=5*a+1;g.beginPath();g.arc(f.x,f.y,R,0,7);g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,f.r*(.2+.5*u),0,7);g.stroke()}
  else if(f.k=='x'){g.globalAlpha=a;g.lineCap='round';const u=1-a,ex=f.v?0:f.dir*f.r*Math.min(1,u*3),ey=f.v?160*Math.min(1,u*3):0,x0=f.x,y0=f.v?f.y-80:f.y;
   g.strokeStyle=f.c;g.lineWidth=9*a+2;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+ex,y0+ey);g.stroke();g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+ex,y0+ey);g.stroke()}
  else if(f.k=='l'){g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=5;g.beginPath();g.moveTo(f.x,f.y-340);for(let i=1;i<=8;i++)g.lineTo(f.x+(i<8?Math.sin(i*5+f.sd)*18:0),f.y-340+i*340/8);g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}
  else if(f.k=='u'){const u=1-a,dr=f.dir,R=f.R||118,cx=f.x-dr*16,cy=f.y+10,h=1.05-2.8*Math.min(1,u*1.7);g.lineCap='round';
   for(let i=0;i<14;i++){const a1=h+i*.12,a0=h+(i+1)*.12;if(a1>1.1)break;const al=Math.max(0,(1-i/14)*(u<.8?1:(1-u)*5));
    g.globalAlpha=al*.9;g.strokeStyle=f.c;g.lineWidth=12-i*.75;g.beginPath();g.moveTo(cx+dr*R*Math.cos(a1),cy+R*Math.sin(a1));g.lineTo(cx+dr*R*Math.cos(a0),cy+R*Math.sin(a0));g.stroke();
    g.globalAlpha=al;g.strokeStyle='#fff';g.lineWidth=Math.max(1,4-i*.25);g.beginPath();g.moveTo(cx+dr*(R-2)*Math.cos(a1),cy+(R-2)*Math.sin(a1));g.lineTo(cx+dr*(R-2)*Math.cos(a0),cy+(R-2)*Math.sin(a0));g.stroke()}
   g.globalAlpha=Math.min(1,a*2);g.fillStyle='#fff';g.beginPath();g.arc(cx+dr*R*Math.cos(h),cy+R*Math.sin(h),5,0,7);g.fill()}
  else if(f.k=='g'){g.globalAlpha=a*.4;g.strokeStyle=f.c;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y-14,7,0,7);g.moveTo(f.x,f.y-7);g.lineTo(f.x,f.y+8);g.lineTo(f.x-6*f.dir,f.y+22);g.moveTo(f.x,f.y+8);g.lineTo(f.x+6*f.dir,f.y+20);g.moveTo(f.x,f.y-2);g.lineTo(f.x+10*f.dir,f.y+6);g.stroke()}
  else{g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=4;g.beginPath();g.ellipse(f.x,f.y,f.r*u+4,10*u+2,0,0,7);g.stroke()}
  g.globalAlpha=1});
 PT.forEach(p=>{g.globalAlpha=Math.max(0,p.t/p.T);g.fillStyle=p.c;g.fillRect(p.x-1.5,p.y-1.5,3,3)});g.globalAlpha=1;
 g.fillStyle='#fd6';g.font='bold 14px sans-serif';g.textAlign='center';TX.forEach(t=>{if(!CFG.dmg)return;g.fillStyle=t.c?'#f64':'#fd6';g.font=(t.c?'bold 20px':'bold 14px')+' sans-serif';g.fillText(t.s,t.x,t.y)});
 g.restore();
 drawUI();}



/* ===== ステージギミック（ステージデータの gm / h.gm に書く。DLCのステージでも使えます）=====
 {t:'crumble',x,y,w}            崩れる足場（既存の足場と同じ座標なら、その足場を崩れるものにする）
 {t:'move',x,y,w,dx,dy,sp}       動く足場（dx,dy 往復の幅、sp 速さ）
 {t:'spring',x,w}               ジャンプ台（高さは地面に自動で合わせる）
 {t:'flow',x,y,w,h,fx,fy,iv,on,c}  流れ（fx 横、fy 縦。fy<0 は上昇気流。iv,on で周期的な突風）
 {t:'hazard',x,w,d}             毒沼など（地面の上のダメージ床）
 {t:'bolt',x,w,iv,ph}           落雷（予告のあとに落ちる）
 h.gm の x は後半の始点からの相対座標 */
const GM=[];
const GMN={crumble:['崩れる足場','乗ってしばらくすると崩れます','崩れた足場は数秒後に元へ戻ります'],move:['動く足場','一定の動きで往復する足場です','乗ると一緒に運ばれます'],spring:['ジャンプ台','踏むと高く跳び上がります','上の足場や近道に使えます'],flow:['流れ','水や風が、体を押し流します','逆らって進むか、流れに乗りましょう'],hazard:['毒の沼','触れ続けるとダメージを受けます','ジャンプで越えましょう'],bolt:['落雷','赤い予告が出た場所に雷が落ちます','予告が消える前に離れましょう']};
function gmGY(x){let y=1e9;PL.forEach(q=>{if(q.g&&x>=q.x&&x<=q.x+q.w&&q.y<y)y=q.y});return y<1e9?y:460}
function gmAdd(a,off){const o={...a,x:a.x+off,tm:a.ph||0,s:0,cd:0};
 if(o.t=='crumble'){let q=PL.find(p=>!p.g&&Math.abs(p.x-o.x)<3&&Math.abs(p.y-o.y)<3&&p.w==o.w);if(!q){q={x:o.x,y:o.y,w:o.w,h:16};PL.push(q)}o.q=q}
 else if(o.t=='move'){const q={x:o.x,y:o.y,w:o.w,h:16};PL.push(q);o.q=q;o.bx=o.x;o.by=o.y;o.sp=o.sp||70;o.len=Math.hypot(o.dx||0,o.dy||0)||1}
 else if(o.t=='spring'){o.w=o.w||40;o.y=gmGY(o.x+o.w/2)}
 else if(o.t=='hazard'){o.y=gmGY(o.x+o.w/2)}
 GM.push(o)}
function gmIntro(){for(const o of GM){if(!SEEN.has('gm_'+o.t)&&GMN[o.t]){SEEN.add('gm_'+o.t);pop(GMN[o.t],'play');return}}}
function gmFrame(dt){if(!GM.length)return;
 for(const o of GM){
  if(o.t=='crumble'){const q=o.q;
   if(o.s==0){if(P.gnd&&P.plat===q){o.s=1;o.tm=0}}
   else if(o.s==1){o.tm+=dt;if(o.tm>=.55){o.s=2;o.tm=0;const i=PL.indexOf(q);if(i>=0)PL.splice(i,1);_p(q.x+q.w/2,q.y,16,'#a86',q.w*2,120,60)}}
   else{o.tm+=dt;if(o.tm>=3.2&&!hit(P,q)&&!E.some(e=>!e.dead&&hit(e,q))){o.s=0;PL.push(q)}}}
  else if(o.t=='move'){const q=o.q,ph=(o.tm+=dt*o.sp/o.len),k=.5-.5*Math.cos(ph*Math.PI),nx=o.bx+(o.dx||0)*k,ny=o.by+(o.dy||0)*k,ddx=nx-q.x,ddy=ny-q.y,ride=P.gnd&&P.plat===q;q.x=nx;q.y=ny;if(ride){P.x+=ddx;P.y+=ddy}}
  else if(o.t=='spring'){o.cd-=dt;if(o.cd<=0&&P.vy>=0&&P.x+P.w>o.x&&P.x<o.x+o.w&&P.y+P.h>=o.y-6&&P.y+P.h<=o.y+14){P.vy=-1000;P.gnd=0;o.cd=.35;_r('#ffd24a',50,.25,o.x+o.w/2,o.y);se('jump')}}
  else if(o.t=='flow'){o.tm+=dt;const on=!o.iv||(o.tm%o.iv)<o.iv*(o.on||.5);o.act=on;if(on&&hit(P,o)){if(o.fx)P.kb+=(o.fx-P.kb)*Math.min(1,dt*8);if(o.fy)P.vy=o.fy<0?Math.max(o.fy,P.vy-3200*dt):Math.min(o.fy,P.vy+3200*dt)}}
  else if(o.t=='hazard'){if(hit(P,{x:o.x,y:o.y-26,w:o.w,h:30})&&P.dg<=0&&P.inv<=0){o.cd-=dt;if(o.cd<=0){o.cd=.9;hurt(o.d||5)}}else o.cd=0}
  else if(o.t=='bolt'){o.tm+=dt;const iv=o.iv||4;if(o.tm>=iv){o.tm=0;const w=o.w||70,gy=gmGY(o.x);FX.push({k:'l',c:'#ffe66b',x:o.x,y:gy,t:.35,T:.35,sd:o.x%7});_r('#ffe66b',60,.3,o.x,gy-20);shk=4;if(Math.abs(P.x+10-o.x)<w/2&&P.dg<=0)hurt(14)}}
 }}
function gmDraw(){if(!GM.length)return;
 for(const o of GM){
  if(o.t=='crumble'){const q=o.q;if(o.s==2){g.strokeStyle='rgba(200,170,120,.35)';g.setLineDash([6,6]);g.strokeRect(q.x,q.y,q.w,16);g.setLineDash([])}else{const sh=o.s==1?Math.sin(T*70)*2:0;g.fillStyle=o.s==1?'rgba(220,140,60,.6)':'rgba(190,130,60,.38)';g.fillRect(q.x+sh,q.y,q.w,16);g.strokeStyle='rgba(60,35,15,.8)';g.lineWidth=2;g.beginPath();for(let x=q.x+14;x<q.x+q.w-8;x+=24){g.moveTo(x+sh,q.y);g.lineTo(x-4+sh,q.y+8);g.lineTo(x+3+sh,q.y+16)}g.stroke()}}
  else if(o.t=='move'){const q=o.q;g.fillStyle='rgba(80,200,255,.4)';g.fillRect(q.x,q.y,q.w,16);g.fillStyle='#8fe';g.fillRect(q.x,q.y,q.w,3);g.fillRect(q.x+q.w/2-9,q.y+6,18,3)}
  else if(o.t=='spring'){const h=o.cd>0?8:14;g.fillStyle='#4a3a1a';g.fillRect(o.x,o.y-4,o.w,4);g.strokeStyle='#ffd24a';g.lineWidth=3;g.beginPath();for(let i=0;i<4;i++){g.moveTo(o.x+8,o.y-4-i*h/4);g.lineTo(o.x+o.w-8,o.y-4-(i+.5)*h/4)}g.stroke();g.fillStyle='#ffd24a';g.fillRect(o.x+4,o.y-4-h-4,o.w-8,5)}
  else if(o.t=='flow'){const up=o.fy<0,c=o.c||(up?'#bff':o.fx?'#7cf':'#fff');g.save();g.globalAlpha=o.act===false?.05:.14;g.fillStyle=c;g.fillRect(o.x,o.y,o.w,o.h);g.globalAlpha=o.act===false?0:.5;g.strokeStyle=c;g.lineWidth=2;const n=Math.floor(o.w/90)+1;for(let i=0;i<n;i++){g.beginPath();if(up){const ux=o.x+(i*90+30)%o.w,uy=o.y+o.h-(T*120+i*70)%o.h;g.moveTo(ux,uy);g.lineTo(ux,uy-16)}else{const ph=(T*Math.abs(o.fx||60)*.6+i*90)%(o.w+40),px=o.fx<0?o.x+o.w-ph:o.x+ph,py=o.y+20+((i*53)%Math.max(10,o.h-30));g.moveTo(px,py);g.lineTo(px+(o.fx<0?-22:22),py)}g.stroke()}g.restore()}
  else if(o.t=='hazard'){g.fillStyle='rgba(110,200,60,.55)';g.fillRect(o.x,o.y-14,o.w,14);g.fillStyle='rgba(150,230,80,.7)';for(let i=0;i<Math.floor(o.w/28);i++){g.beginPath();g.arc(o.x+14+i*28,o.y-14-Math.abs(Math.sin(T*3+i*1.7))*8,3.5,0,7);g.fill()}}
  else if(o.t=='bolt'){const iv=o.iv||4,w=o.w||70,gy=gmGY(o.x);g.fillStyle='#556';g.fillRect(o.x-3,gy-34,6,34);g.fillStyle='#ffe66b';g.fillRect(o.x-5,gy-40,10,7);if(o.tm>iv-1.1){g.fillStyle='rgba(255,70,70,'+(.18+.18*Math.sin(T*24))+')';g.fillRect(o.x-w/2,0,w,gy)}}
 }}
/* ===== 共通の状態・飛び道具（DLCからも使えます） =====
 bleed(e,毎秒ダメージ,秒)  出血 / mark(e,秒,倍率)  印（被ダメージ増加） / trap(x,y,{st,d,t,w,col})  触れた敵を止める罠
 isRec(e)  攻撃後の硬直中か / PR.push({...,hm:旋回速度})  追尾 / PR.push({...,ch:回数})  敵から敵へ連鎖 */
const TRP=[];
function bleed(e,dps,dur){if(e&&!e.dead)e.bl={d:dps,t:dur,k:0}}
function mark(e,dur,m){if(e&&!e.dead){e.mk=dur;e.mkm=m||1.3}}
function trap(x,y,o){o=o||{};TRP.push({x,y,w:o.w||34,h:12,t:o.t||12,st:o.st||1.6,d:o.d||0,col:o.col||'#ffb347'})}
function isRec(e){return !!(e&&e.atk&&e.atk.k=='rec')}
function coreFrame(dt){gmFrame(dt);E.forEach(e=>{if(e.dead)return;if(e.bl){e.bl.t-=dt;e.bl.k+=dt;if(e.bl.k>=.5){e.bl.k-=.5;dmgE(e,e.bl.d*.5,'bleed',1)}if(e.bl.t<=0)e.bl=null}if(e.mk>0)e.mk-=dt});
 for(let i=TRP.length-1;i>=0;i--){const t=TRP[i];t.t-=dt;if(t.t<=0){TRP.splice(i,1);continue}const b={x:t.x-t.w/2,y:t.y-t.h,w:t.w,h:t.h+8},e=E.find(q=>!q.dead&&hit(b,q));
  if(e){if(e.k!='b'){e.st=Math.max(e.st||0,t.st);e.kx=0;e.atk=null}if(t.d)dmgE(e,t.d,'trap',1);FX.push({k:'c',x:t.x,y:t.y-6,r:50,c:t.col,t:.3,T:.3});TRP.splice(i,1)}}
 LB.h.frame.forEach(f=>f(dt))}
function coreFront(){gmDraw();E.forEach(e=>{if(e.dead)return;const x=e.x+e.w/2;if(e.mk>0){g.strokeStyle='#f6c';g.lineWidth=2;const y=e.y-14;g.beginPath();g.moveTo(x,y-7);g.lineTo(x+6,y);g.lineTo(x,y+7);g.lineTo(x-6,y);g.closePath();g.stroke()}if(e.bl){g.fillStyle='#e22';for(let i=0;i<2;i++){g.beginPath();g.arc(x+(i?5:-5),e.y+e.h+2+Math.sin(T*8+i*2)*3,2,0,7);g.fill()}}});
 TRP.forEach(t=>{g.fillStyle=t.col;g.fillRect(t.x-t.w/2,t.y-4,t.w,4);g.fillRect(t.x-t.w/2+3,t.y-9,4,5);g.fillRect(t.x+t.w/2-7,t.y-9,4,5)});LB.h.front.forEach(f=>f(g))}
/* ===== DLC窓口 ===== */
const LB={core:1,wu:{},bc:{},dr:{},em:{},wd:{},ai:{},h:{frame:[],dmg:[],stage:[],end:[],back:[],front:[]},dlcs:{},bad:{},_cur:null,
 dlc(d){if(!d||!d.id)throw new Error('DLCにidがありません');if(this._cur&&d.id!=this._cur)throw new Error('ヘッダーとidが一致しません');if(this.dlcs[d.id])throw new Error('すでに導入済みです');
  if(d.world){const w=d.world,o={k:w.k,s:w.s||'W'+w.k,n:w.n,d:w.d||'',x:w.x,y:w.y,c:w.c||'#8ad4ff'},i=WORLDS.findIndex(x=>x.k==w.k);if(i>=0)WORLDS[i]=o;else WORLDS.push(o);WNAME[w.k]=w.name||('WORLD '+w.k+'  '+w.n);if(w.unlock)this.wu[w.k]=w.unlock;if(w.bossColor)this.bc[w.k]=w.bossColor}
  (d.nodes||[]).forEach(n=>{if(!NODES.some(x=>x.id==n.id))NODES.push(n)});
  for(const k in d.stages||{}){const t=d.stages[k];if(!t.h)t.h={len:1200,g:[[0,1200]],p:[],e:[]};STG[k]=t}
  Object.assign(TH,d.themes||{});Object.assign(ET,d.enemies||{});Object.assign(BA,d.bossAttacks||{});Object.assign(BP,d.bossPools||{});Object.assign(this.dr,d.enemyDraw||{});Object.assign(this.em,d.emblems||{});Object.assign(this.ai,d.enemyAI||{});for(const n in d.hooks||{})if(this.h[n])this.h[n].push(d.hooks[n]);Object.assign(this.wd,d.weaponDraw||{});
  for(const w in d.weapons||{}){WP[w]=d.weapons[w];P.wx[w]={lv:1,x:0};SKU.add(w+'.0.1');SLT[w]=[w+'.0.1',null];if(XTRA.slt[w]){SLT[w]=XTRA.slt[w].map(x=>x&&SKU.has(x)?x:null);delete XTRA.slt[w]}}
  for(const k in d.jobs||{}){JOBS[k]=d.jobs[k];LV[k]=XTRA.lv[k]||{lv:1,exp:0};delete XTRA.lv[k];if(OWN[k]&&!ORD.includes(k))ORD.push(k);XTRA.ord=XTRA.ord.filter(x=>x!=k)}
  if(d.init)d.init(this);this.dlcs[d.id]={id:d.id,name:d.name||d.id,ver:d.ver||1}},
 store(){try{return JSON.parse(localStorage.getItem('stick2050_dlc'))||{}}catch(e){return{}}},
 save(o){try{localStorage.setItem('stick2050_dlc',JSON.stringify(o));return true}catch(e){return false}},
 norm:n=>String(n).normalize('NFKC').trim(),
 b64u(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))},
 async ver(text,sig){if(typeof LB_PUB=='undefined'||!LB_PUB)throw new Error('公開鍵が未設定です（lbkey.js）');const k=await crypto.subtle.importKey('jwk',LB_PUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);return crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,this.b64u(sig),new TextEncoder().encode(text))},
 parse(src){src=src.replace(/\r\n/g,'\n');const i=src.lastIndexOf('\n//LBSIG ');if(!src.startsWith('//LBDLC ')||i<0)throw new Error('DLCファイルの形式が違います（署名がありません）');const body=src.slice(0,i),nl=body.indexOf('\n');return{body,sig:src.slice(i+9).trim(),meta:JSON.parse(body.slice(8,nl<0?undefined:nl)),code:nl<0?'':body.slice(nl+1)}},
 async load(src,name,code){const f=this.parse(src),m=f.meta;
  if(!m.id)throw new Error('DLCにidがありません');if((m.core||1)>this.core)throw new Error('ゲーム本体が古いです。本体を更新してください');
  if(!await this.ver(f.body,f.sig))throw new Error('DLCファイルの署名が正しくありません（改ざんまたは別の発行元）');
  if(!await this.ver('LBCODE|'+m.id+'|'+this.norm(name),code))throw new Error('導入コードまたは名前が正しくありません');
  this._cur=m.id;try{new Function('LB',f.code)(this)}finally{this._cur=null}return m},
 async install(src,name,code){const m=await this.load(src,name,code);const st=this.store();st[m.id]={src,name,code};this.save(st);return m},
 async boot(){const st=this.store();for(const id in st){try{await this.load(st[id].src,st[id].name,st[id].code)}catch(e){this.bad[id]=String(e.message||e)}}}};
function openDlcPanel(){if(document.getElementById('lbdlc'))return;
 const d=document.createElement('div');d.id='lbdlc';d.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,.82);z-index:99;display:flex;align-items:center;justify-content:center;font:14px sans-serif;color:#fff';
 const st=LB.store(),ids=Object.keys(st);
 d.innerHTML='<div style="background:#101826;border:1px solid #4a6a9a;border-radius:12px;padding:18px;width:min(520px,92vw);max-height:90vh;overflow:auto"><h3 style="margin:0 0 10px">DLC管理</h3><div id="lbl"></div><hr style="border-color:#2a3a55;margin:12px 0"><div style="font-weight:bold;margin-bottom:6px">DLCを導入する</div><div style="margin:4px 0">1. DLCファイル（.js）<br><input type="file" id="lbf" accept=".js,text/javascript"></div><div style="margin:4px 0">2. 購入者の名前<br><input id="lbn" style="width:100%;box-sizing:border-box;padding:6px"></div><div style="margin:4px 0">3. 導入コード<br><textarea id="lbc" rows="3" style="width:100%;box-sizing:border-box;padding:6px"></textarea></div><div id="lbm" style="min-height:20px;margin:8px 0;color:#ffd24a"></div><div style="display:flex;gap:8px;justify-content:flex-end"><button id="lbi" style="padding:8px 14px">導入</button><button id="lbx" style="padding:8px 14px">閉じる</button></div></div>';
 document.body.appendChild(d);const $=q=>d.querySelector(q),msg=t=>{$('#lbm').textContent=t};
 const list=()=>{const s=LB.store(),k=Object.keys(s);$('#lbl').innerHTML=k.length?k.map(id=>'<div style="display:flex;justify-content:space-between;align-items:center;margin:4px 0"><span>'+id+'　'+(LB.dlcs[id]?'<span style="color:#7f7">有効</span>':'<span style="color:#f88">'+(LB.bad[id]||'再読み込みで有効')+'</span>')+'</span><button data-id="'+id+'">削除</button></div>').join(''):'<div style="color:#9fb3d1">導入済みのDLCはありません</div>';d.querySelectorAll('button[data-id]').forEach(b=>b.onclick=()=>{const s2=LB.store();delete s2[b.dataset.id];LB.save(s2);msg('削除しました。再読み込みで反映されます');list()})};
 list();const close=()=>{d.remove();removeEventListener('keydown',esc)},esc=e=>{if(e.code=='Escape')close()};addEventListener('keydown',esc);$('#lbx').onclick=close;
 $('#lbi').onclick=async()=>{const f=$('#lbf').files[0],n=$('#lbn').value,c=$('#lbc').value.trim();if(!f||!n.trim()||!c){msg('ファイル・名前・導入コードをすべて入力してください');return}
  try{msg('確認中…');const m=await LB.install(await f.text(),n,c);msg('導入しました：'+(m.name||m.id));list()}catch(e){msg('導入できません：'+(e.message||e))}}}
LB.boot();
const PAD={};
function padPoll(){const gp=(navigator.getGamepads&&navigator.getGamepads()||[])[0];if(!gp)return;const ax=gp.axes||[],b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
 const m={ArrowLeft:ax[0]<-.5||b(14),ArrowRight:ax[0]>.5||b(15),ArrowUp:ax[1]<-.5||b(12),ArrowDown:ax[1]>.5||b(13),Space:b(0),Enter:b(0),KeyJ:b(2),KeyK:b(3),KeyL:b(1),ShiftLeft:b(4)||b(5)||b(6)||b(7),Tab:b(9),Escape:b(8)};
 for(const k in m){const on=!!m[k];if(on&&!PAD[k]){if(!K[k])pressed[k]=1;K[k]=1}else if(!on&&PAD[k])K[k]=0;PAD[k]=on}}
addEventListener('blur',()=>{for(const k in K)K[k]=0;for(const k in pressed)delete pressed[k];for(const k in PAD)PAD[k]=false});
let last=performance.now();
(function loop(t){let dt=Math.min((t-last)/1000,.033);last=t;if(JT>0){JT-=dt;dt*=.35}padPoll();fadeUpd(dt);bgmTick(dt);if(hs>0)hs-=dt;else{upd(dt);for(const k in pressed)delete pressed[k]}fitRes();g.setTransform(RS,0,0,RS,0,0);draw();g.setTransform(RS,0,0,RS,0,0);drawIcons();drawTouch();drawFade();requestAnimationFrame(loop)})(last);
