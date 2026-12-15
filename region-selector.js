/* Trendiplace worldwide region selection — Owner 2026-12-14. Discoverability != coverage. */
(function(){
"use strict";
var CUR={US:"USD",CA:"CAD",MX:"MXN",BR:"BRL",AR:"ARS",CL:"CLP",CO:"COP",PE:"PEN",UY:"UYU",PY:"PYG",BO:"BOB",EC:"USD",VE:"VES",GT:"GTQ",HN:"HNL",SV:"USD",NI:"NIO",CR:"CRC",PA:"USD",DO:"DOP",CU:"CUP",JM:"JMD",TT:"TTD",BS:"BSD",BZ:"BZD",HT:"HTG",GB:"GBP",IE:"EUR",FR:"EUR",DE:"EUR",ES:"EUR",IT:"EUR",PT:"EUR",NL:"EUR",BE:"EUR",AT:"EUR",CH:"CHF",SE:"SEK",NO:"NOK",DK:"DKK",FI:"EUR",PL:"PLN",CZ:"CZK",SK:"EUR",HU:"HUF",RO:"RON",BG:"BGN",HR:"EUR",GR:"EUR",RU:"RUB",UA:"UAH",TR:"TRY",IL:"ILS",AE:"AED",SA:"SAR",QA:"QAR",KW:"KWD",OM:"OMR",BH:"BHD",JO:"JOD",LB:"LBP",EG:"EGP",NG:"NGN",KE:"KES",ZA:"ZAR",GH:"GHS",MA:"MAD",DZ:"DZD",TN:"TND",ET:"ETB",TZ:"TZS",UG:"UGX",AO:"AOA",MZ:"MZN",ZM:"ZMW",ZW:"ZWL",SN:"XOF",CI:"XOF",CM:"XAF",IN:"INR",PK:"PKR",BD:"BDT",LK:"LKR",NP:"NPR",CN:"CNY",JP:"JPY",KR:"KRW",TW:"TWD",HK:"HKD",SG:"SGD",MY:"MYR",ID:"IDR",TH:"THB",VN:"VND",PH:"PHP",AU:"AUD",NZ:"NZD",FJ:"FJD",PG:"PGK",IS:"ISK",EE:"EUR",LV:"EUR",LT:"EUR",SI:"EUR",MT:"EUR",CY:"EUR",LU:"EUR",MC:"EUR",AD:"EUR",SM:"EUR",VA:"EUR",LI:"CHF",AL:"ALL",RS:"RSD",BA:"BAM",ME:"EUR",MK:"MKD",MD:"MDL",BY:"BYN",GE:"GEL",AM:"AMD",AZ:"AZN",KZ:"KZT",UZ:"UZS",TM:"TMT",KG:"KGS",TJ:"TJS",AF:"AFN",IQ:"IQD",IR:"IRR",SY:"SYP",YE:"YER",PS:"ILS",MM:"MMK",KH:"KHR",LA:"LAK",BN:"BND",MN:"MNT",BT:"BTN",MV:"MVR",TL:"USD",PR:"USD",GU:"USD",VI:"USD",AS:"USD",MP:"USD",GL:"DKK",FO:"DKK",SJ:"NOK",AX:"EUR",GI:"GBP",JE:"GBP",GG:"GBP",IM:"GBP",BM:"BMD",KY:"KYD",AW:"AWG",CW:"ANG",SX:"ANG",BQ:"USD",TC:"USD",VG:"USD",AI:"XCD",MS:"XCD",AG:"XCD",DM:"XCD",GD:"XCD",KN:"XCD",LC:"XCD",VC:"XCD",BB:"BBD",GY:"GYD",SR:"SRD",FK:"FKP",PF:"XPF",NC:"XPF",WF:"XPF",CK:"NZD",NU:"NZD",TK:"NZD",TO:"TOP",WS:"WST",SB:"SBD",VU:"VUV",KI:"AUD",NR:"AUD",TV:"AUD",MH:"USD",FM:"USD",PW:"USD"};
var LANG={US:"English",CA:"English/French",MX:"Spanish",BR:"Portuguese",AR:"Spanish",CL:"Spanish",CO:"Spanish",PE:"Spanish",ES:"Spanish",PT:"Portuguese",FR:"French",DE:"German",IT:"Italian",NL:"Dutch",BE:"Dutch/French",CH:"German/French/Italian",SE:"Swedish",NO:"Norwegian",DK:"Danish",FI:"Finnish",PL:"Polish",CZ:"Czech",SK:"Slovak",HU:"Hungarian",RO:"Romanian",BG:"Bulgarian",GR:"Greek",RU:"Russian",UA:"Ukrainian",TR:"Turkish",IL:"Hebrew",AE:"Arabic",SA:"Arabic",EG:"Arabic",NG:"English",KE:"English/Swahili",ZA:"English/Afrikaans",IN:"Hindi/English",PK:"Urdu",BD:"Bengali",CN:"Chinese",JP:"Japanese",KR:"Korean",TW:"Chinese",HK:"Chinese/Cantonese",SG:"English",MY:"Malay",ID:"Indonesian",TH:"Thai",VN:"Vietnamese",PH:"Filipino/English",AU:"English",NZ:"English",GB:"English",IE:"English/Irish",IS:"Icelandic",EE:"Estonian",LV:"Latvian",LT:"Lithuanian",HR:"Croatian",RS:"Serbian",AL:"Albanian",GE:"Georgian",AM:"Armenian",AZ:"Azerbaijani",KZ:"Kazakh",UZ:"Uzbek",IR:"Persian",IQ:"Arabic",AF:"Dari/Pashto",MM:"Burmese",KH:"Khmer",LA:"Lao",MN:"Mongolian",NP:"Nepali",LK:"Sinhala/Tamil"};
var KEY="trendiplace-region";
function regions(){return "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");}
function name(c){try{return new Intl.DisplayNames(["en"],{type:"region"}).of(c)||c;}catch(e){return c;}}
function curName(code){try{return new Intl.DisplayNames(["en"],{type:"currency"}).of(code)||code;}catch(e){return code;}}
function init(){
 if(document.getElementById("tp-region-bar"))return;
 var saved="";try{saved=localStorage.getItem(KEY)||"";}catch(e){}
 var nav=(navigator.language||"en-US").split("-")[1]||"US";
 var current=(saved||nav||"US").toUpperCase();
 var codes=regions().sort(function(a,b){return name(a).localeCompare(name(b));});
 if(codes.indexOf(current)<0)current="US";
 var bar=document.createElement("div");bar.id="tp-region-bar";
 bar.setAttribute("style","background:#111827;color:#fff;padding:10px 16px;font:14px/1.45 system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:center;text-align:center");
 var label=document.createElement("label");label.htmlFor="tp-region-select";label.textContent="🌍 Your region / country:";
 label.setAttribute("style","font-weight:700");
 var sel=document.createElement("select");sel.id="tp-region-select";sel.setAttribute("aria-label","Select your country or region");
 sel.setAttribute("style","max-width:100%;padding:6px 8px;border-radius:8px;border:2px solid #f59e0b;background:#fff;color:#111827;font:inherit");
 codes.forEach(function(c){var o=document.createElement("option");o.value=c;o.textContent=name(c)+" ("+c+")";sel.appendChild(o);});
 sel.value=current;
 var info=document.createElement("span");info.id="tp-region-info";info.setAttribute("role","status");
 function render(){
   var c=sel.value,cur=CUR[c]||"local currency",lang=LANG[c]||"local language / English";
   info.innerHTML="<strong>"+name(c)+"</strong> · Currency: <strong>"+cur+(CUR[c]?" ("+curName(cur)+")":"")+"</strong> · Language: <strong>"+lang+"</strong><br>"+
   "Worldwide discoverability is <strong>not</strong> worldwide coverage. Availability, price, delivery and returns are verified for your region before any listing. "+
   "Products unavailable in a region are labeled <strong>REGION-BLOCKED</strong> and are not offered there.";
   document.documentElement.lang=(navigator.language||"en");
   try{localStorage.setItem(KEY,c);}catch(e){}
   document.querySelectorAll("[data-region-blocked]").forEach(function(el){
     var blocked=(el.getAttribute("data-region-blocked")||"").toUpperCase().split(/[ ,]+/);
     var isBlocked=blocked.indexOf(c)>=0||blocked.indexOf("ALL-EXCEPT-"+c)>=0;
     el.style.display=isBlocked?"none":"";
     if(isBlocked&&!el.getAttribute("data-region-note")){el.setAttribute("data-region-note","REGION-BLOCKED in "+c);}
   });
 }
 sel.addEventListener("change",function(){render();try{if(window.gtag)gtag("event","region_select",{region:sel.value});}catch(e){}});
 bar.appendChild(label);bar.appendChild(sel);bar.appendChild(info);
 document.body.insertBefore(bar,document.body.firstChild);
 render();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
