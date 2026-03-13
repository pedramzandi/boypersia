'use strict';

/* ═══════════════════════════════════════════════════════
   CONFIG — change ADMIN_PASSWORD before deploying
═══════════════════════════════════════════════════════ */
const ADMIN_PASSWORD = 'boypersia2026';

/* ═══════════════════════════════════════════════════════
   DEFAULT BEATS ARRAY
═══════════════════════════════════════════════════════ */
const DEFAULT_BEATS = [
    { id:'bp005', title:'STATIC_ARCHITECTURE',tags:['Ambient','Synth','Dark'],    bpm:88,  key:'Bm',  dur:'5:01', startBid:400, buyNow:800,  audioUrl:'', license:'Exclusive',    auctionEnd: Date.now() + 120*3600*1000, sold:false },
    { id:'bp003', title:'MACHINE_GHOST',      tags:['Retro','Analog','Cinematic'],bpm:112, key:'F#m', dur:'4:15', startBid:320, buyNow:640,  audioUrl:'', license:'Exclusive',    auctionEnd: Date.now() + 96*3600*1000,  sold:false },
    { id:'bp001', title:'PHANTOM_DRIVE',      tags:['80s','Synth','Cinematic'],   bpm:128, key:'Am',  dur:'3:42', startBid:250, buyNow:500,  audioUrl:'', license:'Exclusive',    auctionEnd: Date.now() + 72*3600*1000,  sold:false },
    { id:'bp004', title:'VELVET_MERIDIAN',    tags:['Volatile','Analog','Resonant'],bpm:97,key:'Cm',  dur:'3:28', startBid:200, buyNow:300,  audioUrl:'', license:'Lease',        auctionEnd: Date.now() + 24*3600*1000,  sold:false },
    { id:'bp002', title:'VOID_SEQUENCE',      tags:['Dark','Electronic','Trap'],  bpm:140, key:'Dm',  dur:'2:58', startBid:180, buyNow:270,  audioUrl:'', license:'Non-Exclusive', auctionEnd: Date.now() + 48*3600*1000,  sold:false },
];
