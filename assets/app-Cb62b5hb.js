const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ArticlePage-DuOBxNF7.js","assets/motion-D3VPq0fv.js","assets/i18n-Clk0yT6c.js","assets/icons-B3ev_rn4.js","assets/TocPanel-DZ0WVBXa.js","assets/markdown-D8IRBaPa.js","assets/react-VYqzLfsW.js","assets/DiaryPage-DR1IpsYz.js"])))=>i.map(i=>d[i]);
import{u as Ms,a as Zm,j as u,A as $r,m as Kn,b as bp,c as xp,d as Nl,e as Um}from"./motion-D3VPq0fv.js";import{a as _p,i as Sp,b as jp,u as _n,r as Q}from"./i18n-Clk0yT6c.js";import{r as Tp,u as ni,L as jt,a as zp,B as Np,b as Ap,R as Ep,c as ze,N as Mp,O as wp}from"./react-VYqzLfsW.js";import{p as Op,Q as Hm,$ as Cm,C as Ir,u as zs,P as Wr,O as Dp,Z as Up,o as Ns,h as Hp,i as ei,a as Cp,J as Bp,r as Rp,K as qp}from"./icons-B3ev_rn4.js";(function(){const z=document.createElement("link").relList;if(z&&z.supports&&z.supports("modulepreload"))return;for(const j of document.querySelectorAll('link[rel="modulepreload"]'))f(j);new MutationObserver(j=>{for(const T of j)if(T.type==="childList")for(const w of T.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&f(w)}).observe(document,{childList:!0,subtree:!0});function S(j){const T={};return j.integrity&&(T.integrity=j.integrity),j.referrerPolicy&&(T.referrerPolicy=j.referrerPolicy),j.crossOrigin==="use-credentials"?T.credentials="include":j.crossOrigin==="anonymous"?T.credentials="omit":T.credentials="same-origin",T}function f(j){if(j.ep)return;j.ep=!0;const T=S(j);fetch(j.href,T)}})();var _s={exports:{}},zl={},Ss={exports:{}},js={};var Bm;function Yp(){return Bm||(Bm=1,(function(o){function z(x,E){var B=x.length;x.push(E);n:for(;0<B;){var fn=B-1>>>1,mn=x[fn];if(0<j(mn,E))x[fn]=E,x[B]=mn,B=fn;else break n}}function S(x){return x.length===0?null:x[0]}function f(x){if(x.length===0)return null;var E=x[0],B=x.pop();if(B!==E){x[0]=B;n:for(var fn=0,mn=x.length,Vn=mn>>>1;fn<Vn;){var gn=2*(fn+1)-1,en=x[gn],Dn=gn+1,Ne=x[Dn];if(0>j(en,B))Dn<mn&&0>j(Ne,en)?(x[fn]=Ne,x[Dn]=B,fn=Dn):(x[fn]=en,x[gn]=B,fn=gn);else if(Dn<mn&&0>j(Ne,B))x[fn]=Ne,x[Dn]=B,fn=Dn;else break n}}return E}function j(x,E){var B=x.sortIndex-E.sortIndex;return B!==0?B:x.id-E.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var T=performance;o.unstable_now=function(){return T.now()}}else{var w=Date,R=w.now();o.unstable_now=function(){return w.now()-R}}var q=[],H=[],Z=1,A=null,N=3,I=!1,cn=!1,on=!1,Sn=!1,Xn=typeof setTimeout=="function"?setTimeout:null,fe=typeof clearTimeout=="function"?clearTimeout:null,nn=typeof setImmediate<"u"?setImmediate:null;function Cn(x){for(var E=S(H);E!==null;){if(E.callback===null)f(H);else if(E.startTime<=x)f(H),E.sortIndex=E.expirationTime,z(q,E);else break;E=S(H)}}function k(x){if(on=!1,Cn(x),!cn)if(S(q)!==null)cn=!0,Bn||(Bn=!0,L());else{var E=S(H);E!==null&&De(k,E.startTime-x)}}var Bn=!1,Ln=-1,wn=5,kn=-1;function Oe(){return Sn?!0:!(o.unstable_now()-kn<wn)}function O(){if(Sn=!1,Bn){var x=o.unstable_now();kn=x;var E=!0;try{n:{cn=!1,on&&(on=!1,fe(Ln),Ln=-1),I=!0;var B=N;try{e:{for(Cn(x),A=S(q);A!==null&&!(A.expirationTime>x&&Oe());){var fn=A.callback;if(typeof fn=="function"){A.callback=null,N=A.priorityLevel;var mn=fn(A.expirationTime<=x);if(x=o.unstable_now(),typeof mn=="function"){A.callback=mn,Cn(x),E=!0;break e}A===S(q)&&f(q),Cn(x)}else f(q);A=S(q)}if(A!==null)E=!0;else{var Vn=S(H);Vn!==null&&De(k,Vn.startTime-x),E=!1}}break n}finally{A=null,N=B,I=!1}E=void 0}}finally{E?L():Bn=!1}}}var L;if(typeof nn=="function")L=function(){nn(O)};else if(typeof MessageChannel<"u"){var vn=new MessageChannel,On=vn.port2;vn.port1.onmessage=O,L=function(){On.postMessage(null)}}else L=function(){Xn(O,0)};function De(x,E){Ln=Xn(function(){x(o.unstable_now())},E)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(x){x.callback=null},o.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):wn=0<x?Math.floor(1e3/x):5},o.unstable_getCurrentPriorityLevel=function(){return N},o.unstable_next=function(x){switch(N){case 1:case 2:case 3:var E=3;break;default:E=N}var B=N;N=E;try{return x()}finally{N=B}},o.unstable_requestPaint=function(){Sn=!0},o.unstable_runWithPriority=function(x,E){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var B=N;N=x;try{return E()}finally{N=B}},o.unstable_scheduleCallback=function(x,E,B){var fn=o.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?fn+B:fn):B=fn,x){case 1:var mn=-1;break;case 2:mn=250;break;case 5:mn=1073741823;break;case 4:mn=1e4;break;default:mn=5e3}return mn=B+mn,x={id:Z++,callback:E,priorityLevel:x,startTime:B,expirationTime:mn,sortIndex:-1},B>fn?(x.sortIndex=B,z(H,x),S(q)===null&&x===S(H)&&(on?(fe(Ln),Ln=-1):on=!0,De(k,B-fn))):(x.sortIndex=mn,z(q,x),cn||I||(cn=!0,Bn||(Bn=!0,L()))),x},o.unstable_shouldYield=Oe,o.unstable_wrapCallback=function(x){var E=N;return function(){var B=N;N=E;try{return x.apply(this,arguments)}finally{N=B}}}})(js)),js}var Rm;function Gp(){return Rm||(Rm=1,Ss.exports=Yp()),Ss.exports}var qm;function Qp(){if(qm)return zl;qm=1;var o=Gp(),z=_p(),S=Tp();function f(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function j(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function T(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function w(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function R(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function q(n){if(T(n)!==n)throw Error(f(188))}function H(n){var e=n.alternate;if(!e){if(e=T(n),e===null)throw Error(f(188));return e!==n?null:n}for(var t=n,a=e;;){var l=t.return;if(l===null)break;var r=l.alternate;if(r===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===t)return q(l),n;if(r===a)return q(l),e;r=r.sibling}throw Error(f(188))}if(t.return!==a.return)t=l,a=r;else{for(var i=!1,s=l.child;s;){if(s===t){i=!0,t=l,a=r;break}if(s===a){i=!0,a=l,t=r;break}s=s.sibling}if(!i){for(s=r.child;s;){if(s===t){i=!0,t=r,a=l;break}if(s===a){i=!0,a=r,t=l;break}s=s.sibling}if(!i)throw Error(f(189))}}if(t.alternate!==a)throw Error(f(190))}if(t.tag!==3)throw Error(f(188));return t.stateNode.current===t?n:e}function Z(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=Z(n),e!==null)return e;n=n.sibling}return null}var A=Object.assign,N=Symbol.for("react.element"),I=Symbol.for("react.transitional.element"),cn=Symbol.for("react.portal"),on=Symbol.for("react.fragment"),Sn=Symbol.for("react.strict_mode"),Xn=Symbol.for("react.profiler"),fe=Symbol.for("react.consumer"),nn=Symbol.for("react.context"),Cn=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),Bn=Symbol.for("react.suspense_list"),Ln=Symbol.for("react.memo"),wn=Symbol.for("react.lazy"),kn=Symbol.for("react.activity"),Oe=Symbol.for("react.memo_cache_sentinel"),O=Symbol.iterator;function L(n){return n===null||typeof n!="object"?null:(n=O&&n[O]||n["@@iterator"],typeof n=="function"?n:null)}var vn=Symbol.for("react.client.reference");function On(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===vn?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case on:return"Fragment";case Xn:return"Profiler";case Sn:return"StrictMode";case k:return"Suspense";case Bn:return"SuspenseList";case kn:return"Activity"}if(typeof n=="object")switch(n.$$typeof){case cn:return"Portal";case nn:return n.displayName||"Context";case fe:return(n._context.displayName||"Context")+".Consumer";case Cn:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Ln:return e=n.displayName||null,e!==null?e:On(n.type)||"Memo";case wn:e=n._payload,n=n._init;try{return On(n(e))}catch{}}return null}var De=Array.isArray,x=z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=S.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},fn=[],mn=-1;function Vn(n){return{current:n}}function gn(n){0>mn||(n.current=fn[mn],fn[mn]=null,mn--)}function en(n,e){mn++,fn[mn]=n.current,n.current=e}var Dn=Vn(null),Ne=Vn(null),$e=Vn(null),Al=Vn(null);function El(n,e){switch(en($e,e),en(Ne,n),en(Dn,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?tm(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=tm(e),n=am(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}gn(Dn),en(Dn,n)}function Vt(){gn(Dn),gn(Ne),gn($e)}function ti(n){n.memoizedState!==null&&en(Al,n);var e=Dn.current,t=am(e,n.type);e!==t&&(en(Ne,n),en(Dn,t))}function Ml(n){Ne.current===n&&(gn(Dn),gn(Ne)),Al.current===n&&(gn(Al),_l._currentValue=B)}var ai,ws;function Tt(n){if(ai===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ai=e&&e[1]||"",ws=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ai+n+ws}var li=!1;function ri(n,e){if(!n||li)return"";li=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(g){var y=g}Reflect.construct(n,[],_)}else{try{_.call()}catch(g){y=g}n.call(_.prototype)}}else{try{throw Error()}catch(g){y=g}(_=n())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(g){if(g&&y&&typeof g.stack=="string")return[g.stack,y.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),i=r[0],s=r[1];if(i&&s){var c=i.split(`
`),p=s.split(`
`);for(l=a=0;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;for(;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;if(a===c.length||l===p.length)for(a=c.length-1,l=p.length-1;1<=a&&0<=l&&c[a]!==p[l];)l--;for(;1<=a&&0<=l;a--,l--)if(c[a]!==p[l]){if(a!==1||l!==1)do if(a--,l--,0>l||c[a]!==p[l]){var v=`
`+c[a].replace(" at new "," at ");return n.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",n.displayName)),v}while(1<=a&&0<=l);break}}}finally{li=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?Tt(t):""}function Fm(n,e){switch(n.tag){case 26:case 27:case 5:return Tt(n.type);case 16:return Tt("Lazy");case 13:return n.child!==e&&e!==null?Tt("Suspense Fallback"):Tt("Suspense");case 19:return Tt("SuspenseList");case 0:case 15:return ri(n.type,!1);case 11:return ri(n.type.render,!1);case 1:return ri(n.type,!0);case 31:return Tt("Activity");default:return""}}function Os(n){try{var e="",t=null;do e+=Fm(n,t),t=n,n=n.return;while(n);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ii=Object.prototype.hasOwnProperty,ui=o.unstable_scheduleCallback,si=o.unstable_cancelCallback,$m=o.unstable_shouldYield,Im=o.unstable_requestPaint,ee=o.unstable_now,Pm=o.unstable_getCurrentPriorityLevel,Ds=o.unstable_ImmediatePriority,Us=o.unstable_UserBlockingPriority,wl=o.unstable_NormalPriority,nd=o.unstable_LowPriority,Hs=o.unstable_IdlePriority,ed=o.log,td=o.unstable_setDisableYieldValue,Ua=null,te=null;function Ie(n){if(typeof ed=="function"&&td(n),te&&typeof te.setStrictMode=="function")try{te.setStrictMode(Ua,n)}catch{}}var ae=Math.clz32?Math.clz32:rd,ad=Math.log,ld=Math.LN2;function rd(n){return n>>>=0,n===0?32:31-(ad(n)/ld|0)|0}var Ol=256,Dl=262144,Ul=4194304;function zt(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&261888;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function Hl(n,e,t){var a=n.pendingLanes;if(a===0)return 0;var l=0,r=n.suspendedLanes,i=n.pingedLanes;n=n.warmLanes;var s=a&134217727;return s!==0?(a=s&~r,a!==0?l=zt(a):(i&=s,i!==0?l=zt(i):t||(t=s&~n,t!==0&&(l=zt(t))))):(s=a&~r,s!==0?l=zt(s):i!==0?l=zt(i):t||(t=a&~n,t!==0&&(l=zt(t)))),l===0?0:e!==0&&e!==l&&(e&r)===0&&(r=l&-l,t=e&-e,r>=t||r===32&&(t&4194048)!==0)?e:l}function Ha(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function id(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cs(){var n=Ul;return Ul<<=1,(Ul&62914560)===0&&(Ul=4194304),n}function ci(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ca(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function ud(n,e,t,a,l,r){var i=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var s=n.entanglements,c=n.expirationTimes,p=n.hiddenUpdates;for(t=i&~t;0<t;){var v=31-ae(t),_=1<<v;s[v]=0,c[v]=-1;var y=p[v];if(y!==null)for(p[v]=null,v=0;v<y.length;v++){var g=y[v];g!==null&&(g.lane&=-536870913)}t&=~_}a!==0&&Bs(n,a,0),r!==0&&l===0&&n.tag!==0&&(n.suspendedLanes|=r&~(i&~e))}function Bs(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var a=31-ae(e);n.entangledLanes|=e,n.entanglements[a]=n.entanglements[a]|1073741824|t&261930}function Rs(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var a=31-ae(t),l=1<<a;l&e|n[a]&e&&(n[a]|=e),t&=~l}}function qs(n,e){var t=e&-e;return t=(t&42)!==0?1:oi(t),(t&(n.suspendedLanes|e))!==0?0:t}function oi(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function fi(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function Ys(){var n=E.p;return n!==0?n:(n=window.event,n===void 0?32:Nm(n.type))}function Gs(n,e){var t=E.p;try{return E.p=n,e()}finally{E.p=t}}var Pe=Math.random().toString(36).slice(2),Rn="__reactFiber$"+Pe,Jn="__reactProps$"+Pe,Zt="__reactContainer$"+Pe,mi="__reactEvents$"+Pe,sd="__reactListeners$"+Pe,cd="__reactHandles$"+Pe,Qs="__reactResources$"+Pe,Ba="__reactMarker$"+Pe;function di(n){delete n[Rn],delete n[Jn],delete n[mi],delete n[sd],delete n[cd]}function Kt(n){var e=n[Rn];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Zt]||t[Rn]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=om(n);n!==null;){if(t=n[Rn])return t;n=om(n)}return e}n=t,t=n.parentNode}return null}function Jt(n){if(n=n[Rn]||n[Zt]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function Ra(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(f(33))}function Wt(n){var e=n[Qs];return e||(e=n[Qs]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Un(n){n[Ba]=!0}var Ls=new Set,ks={};function Nt(n,e){Ft(n,e),Ft(n+"Capture",e)}function Ft(n,e){for(ks[n]=e,n=0;n<e.length;n++)Ls.add(e[n])}var od=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xs={},Vs={};function fd(n){return ii.call(Vs,n)?!0:ii.call(Xs,n)?!1:od.test(n)?Vs[n]=!0:(Xs[n]=!0,!1)}function Cl(n,e,t){if(fd(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,""+t)}}function Bl(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,""+t)}}function Ue(n,e,t,a){if(a===null)n.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,""+a)}}function me(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Zs(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function md(n,e,t){var a=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,r=a.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return l.call(this)},set:function(i){t=""+i,r.call(this,i)}}),Object.defineProperty(n,e,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(i){t=""+i},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function hi(n){if(!n._valueTracker){var e=Zs(n)?"checked":"value";n._valueTracker=md(n,e,""+n[e])}}function Ks(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),a="";return n&&(a=Zs(n)?n.checked?"true":"false":n.value),n=a,n!==t?(e.setValue(n),!0):!1}function Rl(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}var dd=/[\n"\\]/g;function de(n){return n.replace(dd,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function pi(n,e,t,a,l,r,i,s){n.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?n.type=i:n.removeAttribute("type"),e!=null?i==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+me(e)):n.value!==""+me(e)&&(n.value=""+me(e)):i!=="submit"&&i!=="reset"||n.removeAttribute("value"),e!=null?yi(n,i,me(e)):t!=null?yi(n,i,me(t)):a!=null&&n.removeAttribute("value"),l==null&&r!=null&&(n.defaultChecked=!!r),l!=null&&(n.checked=l&&typeof l!="function"&&typeof l!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?n.name=""+me(s):n.removeAttribute("name")}function Js(n,e,t,a,l,r,i,s){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(n.type=r),e!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||e!=null)){hi(n);return}t=t!=null?""+me(t):"",e=e!=null?""+me(e):t,s||e===n.value||(n.value=e),n.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,n.checked=s?n.checked:!!a,n.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(n.name=i),hi(n)}function yi(n,e,t){e==="number"&&Rl(n.ownerDocument)===n||n.defaultValue===""+t||(n.defaultValue=""+t)}function $t(n,e,t,a){if(n=n.options,e){e={};for(var l=0;l<t.length;l++)e["$"+t[l]]=!0;for(t=0;t<n.length;t++)l=e.hasOwnProperty("$"+n[t].value),n[t].selected!==l&&(n[t].selected=l),l&&a&&(n[t].defaultSelected=!0)}else{for(t=""+me(t),e=null,l=0;l<n.length;l++){if(n[l].value===t){n[l].selected=!0,a&&(n[l].defaultSelected=!0);return}e!==null||n[l].disabled||(e=n[l])}e!==null&&(e.selected=!0)}}function Ws(n,e,t){if(e!=null&&(e=""+me(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+me(t):""}function Fs(n,e,t,a){if(e==null){if(a!=null){if(t!=null)throw Error(f(92));if(De(a)){if(1<a.length)throw Error(f(93));a=a[0]}t=a}t==null&&(t=""),e=t}t=me(e),n.defaultValue=t,a=n.textContent,a===t&&a!==""&&a!==null&&(n.value=a),hi(n)}function It(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var hd=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $s(n,e,t){var a=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":a?n.setProperty(e,t):typeof t!="number"||t===0||hd.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function Is(n,e,t){if(e!=null&&typeof e!="object")throw Error(f(62));if(n=n.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?n.setProperty(a,""):a==="float"?n.cssFloat="":n[a]="");for(var l in e)a=e[l],e.hasOwnProperty(l)&&t[l]!==a&&$s(n,l,a)}else for(var r in e)e.hasOwnProperty(r)&&$s(n,r,e[r])}function gi(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pd=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yd=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ql(n){return yd.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function He(){}var vi=null;function bi(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Pt=null,na=null;function Ps(n){var e=Jt(n);if(e&&(n=e.stateNode)){var t=n[Jn]||null;n:switch(n=e.stateNode,e.type){case"input":if(pi(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+de(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var a=t[e];if(a!==n&&a.form===n.form){var l=a[Jn]||null;if(!l)throw Error(f(90));pi(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<t.length;e++)a=t[e],a.form===n.form&&Ks(a)}break n;case"textarea":Ws(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&$t(n,!!t.multiple,e,!1)}}}var xi=!1;function nc(n,e,t){if(xi)return n(e,t);xi=!0;try{var a=n(e);return a}finally{if(xi=!1,(Pt!==null||na!==null)&&(zr(),Pt&&(e=Pt,n=na,na=Pt=null,Ps(e),n)))for(e=0;e<n.length;e++)Ps(n[e])}}function qa(n,e){var t=n.stateNode;if(t===null)return null;var a=t[Jn]||null;if(a===null)return null;t=a[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(n=n.type,a=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!a;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(f(231,e,typeof t));return t}var Ce=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_i=!1;if(Ce)try{var Ya={};Object.defineProperty(Ya,"passive",{get:function(){_i=!0}}),window.addEventListener("test",Ya,Ya),window.removeEventListener("test",Ya,Ya)}catch{_i=!1}var nt=null,Si=null,Yl=null;function ec(){if(Yl)return Yl;var n,e=Si,t=e.length,a,l="value"in nt?nt.value:nt.textContent,r=l.length;for(n=0;n<t&&e[n]===l[n];n++);var i=t-n;for(a=1;a<=i&&e[t-a]===l[r-a];a++);return Yl=l.slice(n,1<a?1-a:void 0)}function Gl(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ql(){return!0}function tc(){return!1}function Wn(n){function e(t,a,l,r,i){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=r,this.target=i,this.currentTarget=null;for(var s in n)n.hasOwnProperty(s)&&(t=n[s],this[s]=t?t(r):r[s]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ql:tc,this.isPropagationStopped=tc,this}return A(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ql)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ql)},persist:function(){},isPersistent:Ql}),e}var At={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ll=Wn(At),Ga=A({},At,{view:0,detail:0}),gd=Wn(Ga),ji,Ti,Qa,kl=A({},Ga,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ni,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Qa&&(Qa&&n.type==="mousemove"?(ji=n.screenX-Qa.screenX,Ti=n.screenY-Qa.screenY):Ti=ji=0,Qa=n),ji)},movementY:function(n){return"movementY"in n?n.movementY:Ti}}),ac=Wn(kl),vd=A({},kl,{dataTransfer:0}),bd=Wn(vd),xd=A({},Ga,{relatedTarget:0}),zi=Wn(xd),_d=A({},At,{animationName:0,elapsedTime:0,pseudoElement:0}),Sd=Wn(_d),jd=A({},At,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Td=Wn(jd),zd=A({},At,{data:0}),lc=Wn(zd),Nd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ad={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ed={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Md(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Ed[n])?!!e[n]:!1}function Ni(){return Md}var wd=A({},Ga,{key:function(n){if(n.key){var e=Nd[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Gl(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Ad[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ni,charCode:function(n){return n.type==="keypress"?Gl(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Gl(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Od=Wn(wd),Dd=A({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rc=Wn(Dd),Ud=A({},Ga,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ni}),Hd=Wn(Ud),Cd=A({},At,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bd=Wn(Cd),Rd=A({},kl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),qd=Wn(Rd),Yd=A({},At,{newState:0,oldState:0}),Gd=Wn(Yd),Qd=[9,13,27,32],Ai=Ce&&"CompositionEvent"in window,La=null;Ce&&"documentMode"in document&&(La=document.documentMode);var Ld=Ce&&"TextEvent"in window&&!La,ic=Ce&&(!Ai||La&&8<La&&11>=La),uc=" ",sc=!1;function cc(n,e){switch(n){case"keyup":return Qd.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function oc(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ea=!1;function kd(n,e){switch(n){case"compositionend":return oc(e);case"keypress":return e.which!==32?null:(sc=!0,uc);case"textInput":return n=e.data,n===uc&&sc?null:n;default:return null}}function Xd(n,e){if(ea)return n==="compositionend"||!Ai&&cc(n,e)?(n=ec(),Yl=Si=nt=null,ea=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ic&&e.locale!=="ko"?null:e.data;default:return null}}var Vd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fc(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!Vd[n.type]:e==="textarea"}function mc(n,e,t,a){Pt?na?na.push(a):na=[a]:Pt=a,e=Dr(e,"onChange"),0<e.length&&(t=new Ll("onChange","change",null,t,a),n.push({event:t,listeners:e}))}var ka=null,Xa=null;function Zd(n){Ff(n,0)}function Xl(n){var e=Ra(n);if(Ks(e))return n}function dc(n,e){if(n==="change")return e}var hc=!1;if(Ce){var Ei;if(Ce){var Mi="oninput"in document;if(!Mi){var pc=document.createElement("div");pc.setAttribute("oninput","return;"),Mi=typeof pc.oninput=="function"}Ei=Mi}else Ei=!1;hc=Ei&&(!document.documentMode||9<document.documentMode)}function yc(){ka&&(ka.detachEvent("onpropertychange",gc),Xa=ka=null)}function gc(n){if(n.propertyName==="value"&&Xl(Xa)){var e=[];mc(e,Xa,n,bi(n)),nc(Zd,e)}}function Kd(n,e,t){n==="focusin"?(yc(),ka=e,Xa=t,ka.attachEvent("onpropertychange",gc)):n==="focusout"&&yc()}function Jd(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Xl(Xa)}function Wd(n,e){if(n==="click")return Xl(e)}function Fd(n,e){if(n==="input"||n==="change")return Xl(e)}function $d(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var le=typeof Object.is=="function"?Object.is:$d;function Va(n,e){if(le(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),a=Object.keys(e);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!ii.call(e,l)||!le(n[l],e[l]))return!1}return!0}function vc(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function bc(n,e){var t=vc(n);n=0;for(var a;t;){if(t.nodeType===3){if(a=n+t.textContent.length,n<=e&&a>=e)return{node:t,offset:e-n};n=a}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=vc(t)}}function xc(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?xc(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function _c(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=Rl(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Rl(n.document)}return e}function wi(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var Id=Ce&&"documentMode"in document&&11>=document.documentMode,ta=null,Oi=null,Za=null,Di=!1;function Sc(n,e,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Di||ta==null||ta!==Rl(a)||(a=ta,"selectionStart"in a&&wi(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Za&&Va(Za,a)||(Za=a,a=Dr(Oi,"onSelect"),0<a.length&&(e=new Ll("onSelect","select",null,e,t),n.push({event:e,listeners:a}),e.target=ta)))}function Et(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var aa={animationend:Et("Animation","AnimationEnd"),animationiteration:Et("Animation","AnimationIteration"),animationstart:Et("Animation","AnimationStart"),transitionrun:Et("Transition","TransitionRun"),transitionstart:Et("Transition","TransitionStart"),transitioncancel:Et("Transition","TransitionCancel"),transitionend:Et("Transition","TransitionEnd")},Ui={},jc={};Ce&&(jc=document.createElement("div").style,"AnimationEvent"in window||(delete aa.animationend.animation,delete aa.animationiteration.animation,delete aa.animationstart.animation),"TransitionEvent"in window||delete aa.transitionend.transition);function Mt(n){if(Ui[n])return Ui[n];if(!aa[n])return n;var e=aa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in jc)return Ui[n]=e[t];return n}var Tc=Mt("animationend"),zc=Mt("animationiteration"),Nc=Mt("animationstart"),Pd=Mt("transitionrun"),nh=Mt("transitionstart"),eh=Mt("transitioncancel"),Ac=Mt("transitionend"),Ec=new Map,Hi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hi.push("scrollEnd");function Se(n,e){Ec.set(n,e),Nt(e,[n])}var Vl=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},he=[],la=0,Ci=0;function Zl(){for(var n=la,e=Ci=la=0;e<n;){var t=he[e];he[e++]=null;var a=he[e];he[e++]=null;var l=he[e];he[e++]=null;var r=he[e];if(he[e++]=null,a!==null&&l!==null){var i=a.pending;i===null?l.next=l:(l.next=i.next,i.next=l),a.pending=l}r!==0&&Mc(t,l,r)}}function Kl(n,e,t,a){he[la++]=n,he[la++]=e,he[la++]=t,he[la++]=a,Ci|=a,n.lanes|=a,n=n.alternate,n!==null&&(n.lanes|=a)}function Bi(n,e,t,a){return Kl(n,e,t,a),Jl(n)}function wt(n,e){return Kl(n,null,null,e),Jl(n)}function Mc(n,e,t){n.lanes|=t;var a=n.alternate;a!==null&&(a.lanes|=t);for(var l=!1,r=n.return;r!==null;)r.childLanes|=t,a=r.alternate,a!==null&&(a.childLanes|=t),r.tag===22&&(n=r.stateNode,n===null||n._visibility&1||(l=!0)),n=r,r=r.return;return n.tag===3?(r=n.stateNode,l&&e!==null&&(l=31-ae(t),n=r.hiddenUpdates,a=n[l],a===null?n[l]=[e]:a.push(e),e.lane=t|536870912),r):null}function Jl(n){if(50<hl)throw hl=0,Vu=null,Error(f(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var ra={};function th(n,e,t,a){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function re(n,e,t,a){return new th(n,e,t,a)}function Ri(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Be(n,e){var t=n.alternate;return t===null?(t=re(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&65011712,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function wc(n,e){n.flags&=65011714;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function Wl(n,e,t,a,l,r){var i=0;if(a=n,typeof n=="function")Ri(n)&&(i=1);else if(typeof n=="string")i=up(n,t,Dn.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(n){case kn:return n=re(31,t,e,l),n.elementType=kn,n.lanes=r,n;case on:return Ot(t.children,l,r,e);case Sn:i=8,l|=24;break;case Xn:return n=re(12,t,e,l|2),n.elementType=Xn,n.lanes=r,n;case k:return n=re(13,t,e,l),n.elementType=k,n.lanes=r,n;case Bn:return n=re(19,t,e,l),n.elementType=Bn,n.lanes=r,n;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case nn:i=10;break n;case fe:i=9;break n;case Cn:i=11;break n;case Ln:i=14;break n;case wn:i=16,a=null;break n}i=29,t=Error(f(130,n===null?"null":typeof n,"")),a=null}return e=re(i,t,e,l),e.elementType=n,e.type=a,e.lanes=r,e}function Ot(n,e,t,a){return n=re(7,n,a,e),n.lanes=t,n}function qi(n,e,t){return n=re(6,n,null,e),n.lanes=t,n}function Oc(n){var e=re(18,null,null,0);return e.stateNode=n,e}function Yi(n,e,t){return e=re(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var Dc=new WeakMap;function pe(n,e){if(typeof n=="object"&&n!==null){var t=Dc.get(n);return t!==void 0?t:(e={value:n,source:e,stack:Os(e)},Dc.set(n,e),e)}return{value:n,source:e,stack:Os(e)}}var ia=[],ua=0,Fl=null,Ka=0,ye=[],ge=0,et=null,Ae=1,Ee="";function Re(n,e){ia[ua++]=Ka,ia[ua++]=Fl,Fl=n,Ka=e}function Uc(n,e,t){ye[ge++]=Ae,ye[ge++]=Ee,ye[ge++]=et,et=n;var a=Ae;n=Ee;var l=32-ae(a)-1;a&=~(1<<l),t+=1;var r=32-ae(e)+l;if(30<r){var i=l-l%5;r=(a&(1<<i)-1).toString(32),a>>=i,l-=i,Ae=1<<32-ae(e)+l|t<<l|a,Ee=r+n}else Ae=1<<r|t<<l|a,Ee=n}function Gi(n){n.return!==null&&(Re(n,1),Uc(n,1,0))}function Qi(n){for(;n===Fl;)Fl=ia[--ua],ia[ua]=null,Ka=ia[--ua],ia[ua]=null;for(;n===et;)et=ye[--ge],ye[ge]=null,Ee=ye[--ge],ye[ge]=null,Ae=ye[--ge],ye[ge]=null}function Hc(n,e){ye[ge++]=Ae,ye[ge++]=Ee,ye[ge++]=et,Ae=e.id,Ee=e.overflow,et=n}var qn=null,dn=null,W=!1,tt=null,ve=!1,Li=Error(f(519));function at(n){var e=Error(f(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ja(pe(e,n)),Li}function Cc(n){var e=n.stateNode,t=n.type,a=n.memoizedProps;switch(e[Rn]=n,e[Jn]=a,t){case"dialog":V("cancel",e),V("close",e);break;case"iframe":case"object":case"embed":V("load",e);break;case"video":case"audio":for(t=0;t<yl.length;t++)V(yl[t],e);break;case"source":V("error",e);break;case"img":case"image":case"link":V("error",e),V("load",e);break;case"details":V("toggle",e);break;case"input":V("invalid",e),Js(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":V("invalid",e);break;case"textarea":V("invalid",e),Fs(e,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||a.suppressHydrationWarning===!0||nm(e.textContent,t)?(a.popover!=null&&(V("beforetoggle",e),V("toggle",e)),a.onScroll!=null&&V("scroll",e),a.onScrollEnd!=null&&V("scrollend",e),a.onClick!=null&&(e.onclick=He),e=!0):e=!1,e||at(n,!0)}function Bc(n){for(qn=n.return;qn;)switch(qn.tag){case 5:case 31:case 13:ve=!1;return;case 27:case 3:ve=!0;return;default:qn=qn.return}}function sa(n){if(n!==qn)return!1;if(!W)return Bc(n),W=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||is(n.type,n.memoizedProps)),t=!t),t&&dn&&at(n),Bc(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(f(317));dn=cm(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(f(317));dn=cm(n)}else e===27?(e=dn,gt(n.type)?(n=fs,fs=null,dn=n):dn=e):dn=qn?xe(n.stateNode.nextSibling):null;return!0}function Dt(){dn=qn=null,W=!1}function ki(){var n=tt;return n!==null&&(Pn===null?Pn=n:Pn.push.apply(Pn,n),tt=null),n}function Ja(n){tt===null?tt=[n]:tt.push(n)}var Xi=Vn(null),Ut=null,qe=null;function lt(n,e,t){en(Xi,e._currentValue),e._currentValue=t}function Ye(n){n._currentValue=Xi.current,gn(Xi)}function Vi(n,e,t){for(;n!==null;){var a=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),n===t)break;n=n.return}}function Zi(n,e,t,a){var l=n.child;for(l!==null&&(l.return=n);l!==null;){var r=l.dependencies;if(r!==null){var i=l.child;r=r.firstContext;n:for(;r!==null;){var s=r;r=l;for(var c=0;c<e.length;c++)if(s.context===e[c]){r.lanes|=t,s=r.alternate,s!==null&&(s.lanes|=t),Vi(r.return,t,n),a||(i=null);break n}r=s.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(f(341));i.lanes|=t,r=i.alternate,r!==null&&(r.lanes|=t),Vi(i,t,n),i=null}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===n){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function ca(n,e,t,a){n=null;for(var l=e,r=!1;l!==null;){if(!r){if((l.flags&524288)!==0)r=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(f(387));if(i=i.memoizedProps,i!==null){var s=l.type;le(l.pendingProps.value,i.value)||(n!==null?n.push(s):n=[s])}}else if(l===Al.current){if(i=l.alternate,i===null)throw Error(f(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(n!==null?n.push(_l):n=[_l])}l=l.return}n!==null&&Zi(e,n,t,a),e.flags|=262144}function $l(n){for(n=n.firstContext;n!==null;){if(!le(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function Ht(n){Ut=n,qe=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function Yn(n){return Rc(Ut,n)}function Il(n,e){return Ut===null&&Ht(n),Rc(n,e)}function Rc(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},qe===null){if(n===null)throw Error(f(308));qe=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else qe=qe.next=e;return t}var ah=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,a){n.push(a)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},lh=o.unstable_scheduleCallback,rh=o.unstable_NormalPriority,zn={$$typeof:nn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ki(){return{controller:new ah,data:new Map,refCount:0}}function Wa(n){n.refCount--,n.refCount===0&&lh(rh,function(){n.controller.abort()})}var Fa=null,Ji=0,oa=0,fa=null;function ih(n,e){if(Fa===null){var t=Fa=[];Ji=0,oa=$u(),fa={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Ji++,e.then(qc,qc),e}function qc(){if(--Ji===0&&Fa!==null){fa!==null&&(fa.status="fulfilled");var n=Fa;Fa=null,oa=0,fa=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function uh(n,e){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return n.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<t.length;l++)(0,t[l])(e)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var Yc=x.S;x.S=function(n,e){Tf=ee(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&ih(n,e),Yc!==null&&Yc(n,e)};var Ct=Vn(null);function Wi(){var n=Ct.current;return n!==null?n:sn.pooledCache}function Pl(n,e){e===null?en(Ct,Ct.current):en(Ct,e.pool)}function Gc(){var n=Wi();return n===null?null:{parent:zn._currentValue,pool:n}}var ma=Error(f(460)),Fi=Error(f(474)),nr=Error(f(542)),er={then:function(){}};function Qc(n){return n=n.status,n==="fulfilled"||n==="rejected"}function Lc(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(He,He),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,Xc(n),n;default:if(typeof e.status=="string")e.then(He,He);else{if(n=sn,n!==null&&100<n.shellSuspendCounter)throw Error(f(482));n=e,n.status="pending",n.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,Xc(n),n}throw Rt=e,ma}}function Bt(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Rt=t,ma):t}}var Rt=null;function kc(){if(Rt===null)throw Error(f(459));var n=Rt;return Rt=null,n}function Xc(n){if(n===ma||n===nr)throw Error(f(483))}var da=null,$a=0;function tr(n){var e=$a;return $a+=1,da===null&&(da=[]),Lc(da,n,e)}function Ia(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function ar(n,e){throw e.$$typeof===N?Error(f(525)):(n=Object.prototype.toString.call(e),Error(f(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function Vc(n){function e(d,m){if(n){var h=d.deletions;h===null?(d.deletions=[m],d.flags|=16):h.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function a(d){for(var m=new Map;d!==null;)d.key!==null?m.set(d.key,d):m.set(d.index,d),d=d.sibling;return m}function l(d,m){return d=Be(d,m),d.index=0,d.sibling=null,d}function r(d,m,h){return d.index=h,n?(h=d.alternate,h!==null?(h=h.index,h<m?(d.flags|=67108866,m):h):(d.flags|=67108866,m)):(d.flags|=1048576,m)}function i(d){return n&&d.alternate===null&&(d.flags|=67108866),d}function s(d,m,h,b){return m===null||m.tag!==6?(m=qi(h,d.mode,b),m.return=d,m):(m=l(m,h),m.return=d,m)}function c(d,m,h,b){var U=h.type;return U===on?v(d,m,h.props.children,b,h.key):m!==null&&(m.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===wn&&Bt(U)===m.type)?(m=l(m,h.props),Ia(m,h),m.return=d,m):(m=Wl(h.type,h.key,h.props,null,d.mode,b),Ia(m,h),m.return=d,m)}function p(d,m,h,b){return m===null||m.tag!==4||m.stateNode.containerInfo!==h.containerInfo||m.stateNode.implementation!==h.implementation?(m=Yi(h,d.mode,b),m.return=d,m):(m=l(m,h.children||[]),m.return=d,m)}function v(d,m,h,b,U){return m===null||m.tag!==7?(m=Ot(h,d.mode,b,U),m.return=d,m):(m=l(m,h),m.return=d,m)}function _(d,m,h){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=qi(""+m,d.mode,h),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case I:return h=Wl(m.type,m.key,m.props,null,d.mode,h),Ia(h,m),h.return=d,h;case cn:return m=Yi(m,d.mode,h),m.return=d,m;case wn:return m=Bt(m),_(d,m,h)}if(De(m)||L(m))return m=Ot(m,d.mode,h,null),m.return=d,m;if(typeof m.then=="function")return _(d,tr(m),h);if(m.$$typeof===nn)return _(d,Il(d,m),h);ar(d,m)}return null}function y(d,m,h,b){var U=m!==null?m.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return U!==null?null:s(d,m,""+h,b);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case I:return h.key===U?c(d,m,h,b):null;case cn:return h.key===U?p(d,m,h,b):null;case wn:return h=Bt(h),y(d,m,h,b)}if(De(h)||L(h))return U!==null?null:v(d,m,h,b,null);if(typeof h.then=="function")return y(d,m,tr(h),b);if(h.$$typeof===nn)return y(d,m,Il(d,h),b);ar(d,h)}return null}function g(d,m,h,b,U){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return d=d.get(h)||null,s(m,d,""+b,U);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case I:return d=d.get(b.key===null?h:b.key)||null,c(m,d,b,U);case cn:return d=d.get(b.key===null?h:b.key)||null,p(m,d,b,U);case wn:return b=Bt(b),g(d,m,h,b,U)}if(De(b)||L(b))return d=d.get(h)||null,v(m,d,b,U,null);if(typeof b.then=="function")return g(d,m,h,tr(b),U);if(b.$$typeof===nn)return g(d,m,h,Il(m,b),U);ar(m,b)}return null}function M(d,m,h,b){for(var U=null,F=null,D=m,G=m=0,J=null;D!==null&&G<h.length;G++){D.index>G?(J=D,D=null):J=D.sibling;var $=y(d,D,h[G],b);if($===null){D===null&&(D=J);break}n&&D&&$.alternate===null&&e(d,D),m=r($,m,G),F===null?U=$:F.sibling=$,F=$,D=J}if(G===h.length)return t(d,D),W&&Re(d,G),U;if(D===null){for(;G<h.length;G++)D=_(d,h[G],b),D!==null&&(m=r(D,m,G),F===null?U=D:F.sibling=D,F=D);return W&&Re(d,G),U}for(D=a(D);G<h.length;G++)J=g(D,d,G,h[G],b),J!==null&&(n&&J.alternate!==null&&D.delete(J.key===null?G:J.key),m=r(J,m,G),F===null?U=J:F.sibling=J,F=J);return n&&D.forEach(function(St){return e(d,St)}),W&&Re(d,G),U}function C(d,m,h,b){if(h==null)throw Error(f(151));for(var U=null,F=null,D=m,G=m=0,J=null,$=h.next();D!==null&&!$.done;G++,$=h.next()){D.index>G?(J=D,D=null):J=D.sibling;var St=y(d,D,$.value,b);if(St===null){D===null&&(D=J);break}n&&D&&St.alternate===null&&e(d,D),m=r(St,m,G),F===null?U=St:F.sibling=St,F=St,D=J}if($.done)return t(d,D),W&&Re(d,G),U;if(D===null){for(;!$.done;G++,$=h.next())$=_(d,$.value,b),$!==null&&(m=r($,m,G),F===null?U=$:F.sibling=$,F=$);return W&&Re(d,G),U}for(D=a(D);!$.done;G++,$=h.next())$=g(D,d,G,$.value,b),$!==null&&(n&&$.alternate!==null&&D.delete($.key===null?G:$.key),m=r($,m,G),F===null?U=$:F.sibling=$,F=$);return n&&D.forEach(function(vp){return e(d,vp)}),W&&Re(d,G),U}function un(d,m,h,b){if(typeof h=="object"&&h!==null&&h.type===on&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case I:n:{for(var U=h.key;m!==null;){if(m.key===U){if(U=h.type,U===on){if(m.tag===7){t(d,m.sibling),b=l(m,h.props.children),b.return=d,d=b;break n}}else if(m.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===wn&&Bt(U)===m.type){t(d,m.sibling),b=l(m,h.props),Ia(b,h),b.return=d,d=b;break n}t(d,m);break}else e(d,m);m=m.sibling}h.type===on?(b=Ot(h.props.children,d.mode,b,h.key),b.return=d,d=b):(b=Wl(h.type,h.key,h.props,null,d.mode,b),Ia(b,h),b.return=d,d=b)}return i(d);case cn:n:{for(U=h.key;m!==null;){if(m.key===U)if(m.tag===4&&m.stateNode.containerInfo===h.containerInfo&&m.stateNode.implementation===h.implementation){t(d,m.sibling),b=l(m,h.children||[]),b.return=d,d=b;break n}else{t(d,m);break}else e(d,m);m=m.sibling}b=Yi(h,d.mode,b),b.return=d,d=b}return i(d);case wn:return h=Bt(h),un(d,m,h,b)}if(De(h))return M(d,m,h,b);if(L(h)){if(U=L(h),typeof U!="function")throw Error(f(150));return h=U.call(h),C(d,m,h,b)}if(typeof h.then=="function")return un(d,m,tr(h),b);if(h.$$typeof===nn)return un(d,m,Il(d,h),b);ar(d,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,m!==null&&m.tag===6?(t(d,m.sibling),b=l(m,h),b.return=d,d=b):(t(d,m),b=qi(h,d.mode,b),b.return=d,d=b),i(d)):t(d,m)}return function(d,m,h,b){try{$a=0;var U=un(d,m,h,b);return da=null,U}catch(D){if(D===ma||D===nr)throw D;var F=re(29,D,null,d.mode);return F.lanes=b,F.return=d,F}}}var qt=Vc(!0),Zc=Vc(!1),rt=!1;function $i(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ii(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function it(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function ut(n,e,t){var a=n.updateQueue;if(a===null)return null;if(a=a.shared,(P&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=Jl(n),Mc(n,null,t),e}return Kl(n,a,e,t),Jl(n)}function Pa(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,Rs(n,t)}}function Pi(n,e){var t=n.updateQueue,a=n.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var i={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?l=r=i:r=r.next=i,t=t.next}while(t!==null);r===null?l=r=e:r=r.next=e}else l=r=e;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var nu=!1;function nl(){if(nu){var n=fa;if(n!==null)throw n}}function el(n,e,t,a){nu=!1;var l=n.updateQueue;rt=!1;var r=l.firstBaseUpdate,i=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var c=s,p=c.next;c.next=null,i===null?r=p:i.next=p,i=c;var v=n.alternate;v!==null&&(v=v.updateQueue,s=v.lastBaseUpdate,s!==i&&(s===null?v.firstBaseUpdate=p:s.next=p,v.lastBaseUpdate=c))}if(r!==null){var _=l.baseState;i=0,v=p=c=null,s=r;do{var y=s.lane&-536870913,g=y!==s.lane;if(g?(K&y)===y:(a&y)===y){y!==0&&y===oa&&(nu=!0),v!==null&&(v=v.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});n:{var M=n,C=s;y=e;var un=t;switch(C.tag){case 1:if(M=C.payload,typeof M=="function"){_=M.call(un,_,y);break n}_=M;break n;case 3:M.flags=M.flags&-65537|128;case 0:if(M=C.payload,y=typeof M=="function"?M.call(un,_,y):M,y==null)break n;_=A({},_,y);break n;case 2:rt=!0}}y=s.callback,y!==null&&(n.flags|=64,g&&(n.flags|=8192),g=l.callbacks,g===null?l.callbacks=[y]:g.push(y))}else g={lane:y,tag:s.tag,payload:s.payload,callback:s.callback,next:null},v===null?(p=v=g,c=_):v=v.next=g,i|=y;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;g=s,s=g.next,g.next=null,l.lastBaseUpdate=g,l.shared.pending=null}}while(!0);v===null&&(c=_),l.baseState=c,l.firstBaseUpdate=p,l.lastBaseUpdate=v,r===null&&(l.shared.lanes=0),mt|=i,n.lanes=i,n.memoizedState=_}}function Kc(n,e){if(typeof n!="function")throw Error(f(191,n));n.call(e)}function Jc(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)Kc(t[n],e)}var ha=Vn(null),lr=Vn(0);function Wc(n,e){n=Je,en(lr,n),en(ha,e),Je=n|e.baseLanes}function eu(){en(lr,Je),en(ha,ha.current)}function tu(){Je=lr.current,gn(ha),gn(lr)}var ie=Vn(null),be=null;function st(n){var e=n.alternate;en(jn,jn.current&1),en(ie,n),be===null&&(e===null||ha.current!==null||e.memoizedState!==null)&&(be=n)}function au(n){en(jn,jn.current),en(ie,n),be===null&&(be=n)}function Fc(n){n.tag===22?(en(jn,jn.current),en(ie,n),be===null&&(be=n)):ct()}function ct(){en(jn,jn.current),en(ie,ie.current)}function ue(n){gn(ie),be===n&&(be=null),gn(jn)}var jn=Vn(0);function rr(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||cs(t)||os(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ge=0,Y=null,ln=null,Nn=null,ir=!1,pa=!1,Yt=!1,ur=0,tl=0,ya=null,sh=0;function bn(){throw Error(f(321))}function lu(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!le(n[t],e[t]))return!1;return!0}function ru(n,e,t,a,l,r){return Ge=r,Y=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,x.H=n===null||n.memoizedState===null?Ho:xu,Yt=!1,r=t(a,l),Yt=!1,pa&&(r=Ic(e,t,a,l)),$c(n),r}function $c(n){x.H=rl;var e=ln!==null&&ln.next!==null;if(Ge=0,Nn=ln=Y=null,ir=!1,tl=0,ya=null,e)throw Error(f(300));n===null||An||(n=n.dependencies,n!==null&&$l(n)&&(An=!0))}function Ic(n,e,t,a){Y=n;var l=0;do{if(pa&&(ya=null),tl=0,pa=!1,25<=l)throw Error(f(301));if(l+=1,Nn=ln=null,n.updateQueue!=null){var r=n.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}x.H=Co,r=e(t,a)}while(pa);return r}function ch(){var n=x.H,e=n.useState()[0];return e=typeof e.then=="function"?al(e):e,n=n.useState()[0],(ln!==null?ln.memoizedState:null)!==n&&(Y.flags|=1024),e}function iu(){var n=ur!==0;return ur=0,n}function uu(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function su(n){if(ir){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}ir=!1}Ge=0,Nn=ln=Y=null,pa=!1,tl=ur=0,ya=null}function Zn(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Nn===null?Y.memoizedState=Nn=n:Nn=Nn.next=n,Nn}function Tn(){if(ln===null){var n=Y.alternate;n=n!==null?n.memoizedState:null}else n=ln.next;var e=Nn===null?Y.memoizedState:Nn.next;if(e!==null)Nn=e,ln=n;else{if(n===null)throw Y.alternate===null?Error(f(467)):Error(f(310));ln=n,n={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},Nn===null?Y.memoizedState=Nn=n:Nn=Nn.next=n}return Nn}function sr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function al(n){var e=tl;return tl+=1,ya===null&&(ya=[]),n=Lc(ya,n,e),e=Y,(Nn===null?e.memoizedState:Nn.next)===null&&(e=e.alternate,x.H=e===null||e.memoizedState===null?Ho:xu),n}function cr(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return al(n);if(n.$$typeof===nn)return Yn(n)}throw Error(f(438,String(n)))}function cu(n){var e=null,t=Y.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var a=Y.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=sr(),Y.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),a=0;a<n;a++)t[a]=Oe;return e.index++,t}function Qe(n,e){return typeof e=="function"?e(n):e}function or(n){var e=Tn();return ou(e,ln,n)}function ou(n,e,t){var a=n.queue;if(a===null)throw Error(f(311));a.lastRenderedReducer=t;var l=n.baseQueue,r=a.pending;if(r!==null){if(l!==null){var i=l.next;l.next=r.next,r.next=i}e.baseQueue=l=r,a.pending=null}if(r=n.baseState,l===null)n.memoizedState=r;else{e=l.next;var s=i=null,c=null,p=e,v=!1;do{var _=p.lane&-536870913;if(_!==p.lane?(K&_)===_:(Ge&_)===_){var y=p.revertLane;if(y===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),_===oa&&(v=!0);else if((Ge&y)===y){p=p.next,y===oa&&(v=!0);continue}else _={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},c===null?(s=c=_,i=r):c=c.next=_,Y.lanes|=y,mt|=y;_=p.action,Yt&&t(r,_),r=p.hasEagerState?p.eagerState:t(r,_)}else y={lane:_,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},c===null?(s=c=y,i=r):c=c.next=y,Y.lanes|=_,mt|=_;p=p.next}while(p!==null&&p!==e);if(c===null?i=r:c.next=s,!le(r,n.memoizedState)&&(An=!0,v&&(t=fa,t!==null)))throw t;n.memoizedState=r,n.baseState=i,n.baseQueue=c,a.lastRenderedState=r}return l===null&&(a.lanes=0),[n.memoizedState,a.dispatch]}function fu(n){var e=Tn(),t=e.queue;if(t===null)throw Error(f(311));t.lastRenderedReducer=n;var a=t.dispatch,l=t.pending,r=e.memoizedState;if(l!==null){t.pending=null;var i=l=l.next;do r=n(r,i.action),i=i.next;while(i!==l);le(r,e.memoizedState)||(An=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),t.lastRenderedState=r}return[r,a]}function Pc(n,e,t){var a=Y,l=Tn(),r=W;if(r){if(t===void 0)throw Error(f(407));t=t()}else t=e();var i=!le((ln||l).memoizedState,t);if(i&&(l.memoizedState=t,An=!0),l=l.queue,hu(to.bind(null,a,l,n),[n]),l.getSnapshot!==e||i||Nn!==null&&Nn.memoizedState.tag&1){if(a.flags|=2048,ga(9,{destroy:void 0},eo.bind(null,a,l,t,e),null),sn===null)throw Error(f(349));r||(Ge&127)!==0||no(a,e,t)}return t}function no(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Y.updateQueue,e===null?(e=sr(),Y.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function eo(n,e,t,a){e.value=t,e.getSnapshot=a,ao(e)&&lo(n)}function to(n,e,t){return t(function(){ao(e)&&lo(n)})}function ao(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!le(n,t)}catch{return!0}}function lo(n){var e=wt(n,2);e!==null&&ne(e,n,2)}function mu(n){var e=Zn();if(typeof n=="function"){var t=n;if(n=t(),Yt){Ie(!0);try{t()}finally{Ie(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qe,lastRenderedState:n},e}function ro(n,e,t,a){return n.baseState=t,ou(n,ln,typeof a=="function"?a:Qe)}function oh(n,e,t,a,l){if(dr(n))throw Error(f(485));if(n=e.action,n!==null){var r={payload:l,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){r.listeners.push(i)}};x.T!==null?t(!0):r.isTransition=!1,a(r),t=e.pending,t===null?(r.next=e.pending=r,io(e,r)):(r.next=t.next,e.pending=t.next=r)}}function io(n,e){var t=e.action,a=e.payload,l=n.state;if(e.isTransition){var r=x.T,i={};x.T=i;try{var s=t(l,a),c=x.S;c!==null&&c(i,s),uo(n,e,s)}catch(p){du(n,e,p)}finally{r!==null&&i.types!==null&&(r.types=i.types),x.T=r}}else try{r=t(l,a),uo(n,e,r)}catch(p){du(n,e,p)}}function uo(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){so(n,e,a)},function(a){return du(n,e,a)}):so(n,e,t)}function so(n,e,t){e.status="fulfilled",e.value=t,co(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,io(n,t)))}function du(n,e,t){var a=n.pending;if(n.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=t,co(e),e=e.next;while(e!==a)}n.action=null}function co(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function oo(n,e){return e}function fo(n,e){if(W){var t=sn.formState;if(t!==null){n:{var a=Y;if(W){if(dn){e:{for(var l=dn,r=ve;l.nodeType!==8;){if(!r){l=null;break e}if(l=xe(l.nextSibling),l===null){l=null;break e}}r=l.data,l=r==="F!"||r==="F"?l:null}if(l){dn=xe(l.nextSibling),a=l.data==="F!";break n}}at(a)}a=!1}a&&(e=t[0])}}return t=Zn(),t.memoizedState=t.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oo,lastRenderedState:e},t.queue=a,t=Oo.bind(null,Y,a),a.dispatch=t,a=mu(!1),r=bu.bind(null,Y,!1,a.queue),a=Zn(),l={state:e,dispatch:null,action:n,pending:null},a.queue=l,t=oh.bind(null,Y,l,r,t),l.dispatch=t,a.memoizedState=n,[e,t,!1]}function mo(n){var e=Tn();return ho(e,ln,n)}function ho(n,e,t){if(e=ou(n,e,oo)[0],n=or(Qe)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=al(e)}catch(i){throw i===ma?nr:i}else a=e;e=Tn();var l=e.queue,r=l.dispatch;return t!==e.memoizedState&&(Y.flags|=2048,ga(9,{destroy:void 0},fh.bind(null,l,t),null)),[a,r,n]}function fh(n,e){n.action=e}function po(n){var e=Tn(),t=ln;if(t!==null)return ho(e,t,n);Tn(),e=e.memoizedState,t=Tn();var a=t.queue.dispatch;return t.memoizedState=n,[e,a,!1]}function ga(n,e,t,a){return n={tag:n,create:t,deps:a,inst:e,next:null},e=Y.updateQueue,e===null&&(e=sr(),Y.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(a=t.next,t.next=n,n.next=a,e.lastEffect=n),n}function yo(){return Tn().memoizedState}function fr(n,e,t,a){var l=Zn();Y.flags|=n,l.memoizedState=ga(1|e,{destroy:void 0},t,a===void 0?null:a)}function mr(n,e,t,a){var l=Tn();a=a===void 0?null:a;var r=l.memoizedState.inst;ln!==null&&a!==null&&lu(a,ln.memoizedState.deps)?l.memoizedState=ga(e,r,t,a):(Y.flags|=n,l.memoizedState=ga(1|e,r,t,a))}function go(n,e){fr(8390656,8,n,e)}function hu(n,e){mr(2048,8,n,e)}function mh(n){Y.flags|=4;var e=Y.updateQueue;if(e===null)e=sr(),Y.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function vo(n){var e=Tn().memoizedState;return mh({ref:e,nextImpl:n}),function(){if((P&2)!==0)throw Error(f(440));return e.impl.apply(void 0,arguments)}}function bo(n,e){return mr(4,2,n,e)}function xo(n,e){return mr(4,4,n,e)}function _o(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function So(n,e,t){t=t!=null?t.concat([n]):null,mr(4,4,_o.bind(null,e,n),t)}function pu(){}function jo(n,e){var t=Tn();e=e===void 0?null:e;var a=t.memoizedState;return e!==null&&lu(e,a[1])?a[0]:(t.memoizedState=[n,e],n)}function To(n,e){var t=Tn();e=e===void 0?null:e;var a=t.memoizedState;if(e!==null&&lu(e,a[1]))return a[0];if(a=n(),Yt){Ie(!0);try{n()}finally{Ie(!1)}}return t.memoizedState=[a,e],a}function yu(n,e,t){return t===void 0||(Ge&1073741824)!==0&&(K&261930)===0?n.memoizedState=e:(n.memoizedState=t,n=Nf(),Y.lanes|=n,mt|=n,t)}function zo(n,e,t,a){return le(t,e)?t:ha.current!==null?(n=yu(n,t,a),le(n,e)||(An=!0),n):(Ge&42)===0||(Ge&1073741824)!==0&&(K&261930)===0?(An=!0,n.memoizedState=t):(n=Nf(),Y.lanes|=n,mt|=n,e)}function No(n,e,t,a,l){var r=E.p;E.p=r!==0&&8>r?r:8;var i=x.T,s={};x.T=s,bu(n,!1,e,t);try{var c=l(),p=x.S;if(p!==null&&p(s,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var v=uh(c,a);ll(n,e,v,oe(n))}else ll(n,e,a,oe(n))}catch(_){ll(n,e,{then:function(){},status:"rejected",reason:_},oe())}finally{E.p=r,i!==null&&s.types!==null&&(i.types=s.types),x.T=i}}function dh(){}function gu(n,e,t,a){if(n.tag!==5)throw Error(f(476));var l=Ao(n).queue;No(n,l,e,B,t===null?dh:function(){return Eo(n),t(a)})}function Ao(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qe,lastRenderedState:B},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qe,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function Eo(n){var e=Ao(n);e.next===null&&(e=n.alternate.memoizedState),ll(n,e.next.queue,{},oe())}function vu(){return Yn(_l)}function Mo(){return Tn().memoizedState}function wo(){return Tn().memoizedState}function hh(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=oe();n=it(t);var a=ut(e,n,t);a!==null&&(ne(a,e,t),Pa(a,e,t)),e={cache:Ki()},n.payload=e;return}e=e.return}}function ph(n,e,t){var a=oe();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},dr(n)?Do(e,t):(t=Bi(n,e,t,a),t!==null&&(ne(t,n,a),Uo(t,e,a)))}function Oo(n,e,t){var a=oe();ll(n,e,t,a)}function ll(n,e,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(dr(n))Do(e,l);else{var r=n.alternate;if(n.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var i=e.lastRenderedState,s=r(i,t);if(l.hasEagerState=!0,l.eagerState=s,le(s,i))return Kl(n,e,l,0),sn===null&&Zl(),!1}catch{}if(t=Bi(n,e,l,a),t!==null)return ne(t,n,a),Uo(t,e,a),!0}return!1}function bu(n,e,t,a){if(a={lane:2,revertLane:$u(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dr(n)){if(e)throw Error(f(479))}else e=Bi(n,t,a,2),e!==null&&ne(e,n,2)}function dr(n){var e=n.alternate;return n===Y||e!==null&&e===Y}function Do(n,e){pa=ir=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Uo(n,e,t){if((t&4194048)!==0){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,Rs(n,t)}}var rl={readContext:Yn,use:cr,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useLayoutEffect:bn,useInsertionEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useSyncExternalStore:bn,useId:bn,useHostTransitionStatus:bn,useFormState:bn,useActionState:bn,useOptimistic:bn,useMemoCache:bn,useCacheRefresh:bn};rl.useEffectEvent=bn;var Ho={readContext:Yn,use:cr,useCallback:function(n,e){return Zn().memoizedState=[n,e===void 0?null:e],n},useContext:Yn,useEffect:go,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,fr(4194308,4,_o.bind(null,e,n),t)},useLayoutEffect:function(n,e){return fr(4194308,4,n,e)},useInsertionEffect:function(n,e){fr(4,2,n,e)},useMemo:function(n,e){var t=Zn();e=e===void 0?null:e;var a=n();if(Yt){Ie(!0);try{n()}finally{Ie(!1)}}return t.memoizedState=[a,e],a},useReducer:function(n,e,t){var a=Zn();if(t!==void 0){var l=t(e);if(Yt){Ie(!0);try{t(e)}finally{Ie(!1)}}}else l=e;return a.memoizedState=a.baseState=l,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:l},a.queue=n,n=n.dispatch=ph.bind(null,Y,n),[a.memoizedState,n]},useRef:function(n){var e=Zn();return n={current:n},e.memoizedState=n},useState:function(n){n=mu(n);var e=n.queue,t=Oo.bind(null,Y,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:pu,useDeferredValue:function(n,e){var t=Zn();return yu(t,n,e)},useTransition:function(){var n=mu(!1);return n=No.bind(null,Y,n.queue,!0,!1),Zn().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var a=Y,l=Zn();if(W){if(t===void 0)throw Error(f(407));t=t()}else{if(t=e(),sn===null)throw Error(f(349));(K&127)!==0||no(a,e,t)}l.memoizedState=t;var r={value:t,getSnapshot:e};return l.queue=r,go(to.bind(null,a,r,n),[n]),a.flags|=2048,ga(9,{destroy:void 0},eo.bind(null,a,r,t,e),null),t},useId:function(){var n=Zn(),e=sn.identifierPrefix;if(W){var t=Ee,a=Ae;t=(a&~(1<<32-ae(a)-1)).toString(32)+t,e="_"+e+"R_"+t,t=ur++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=sh++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:vu,useFormState:fo,useActionState:fo,useOptimistic:function(n){var e=Zn();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=bu.bind(null,Y,!0,t),t.dispatch=e,[n,e]},useMemoCache:cu,useCacheRefresh:function(){return Zn().memoizedState=hh.bind(null,Y)},useEffectEvent:function(n){var e=Zn(),t={impl:n};return e.memoizedState=t,function(){if((P&2)!==0)throw Error(f(440));return t.impl.apply(void 0,arguments)}}},xu={readContext:Yn,use:cr,useCallback:jo,useContext:Yn,useEffect:hu,useImperativeHandle:So,useInsertionEffect:bo,useLayoutEffect:xo,useMemo:To,useReducer:or,useRef:yo,useState:function(){return or(Qe)},useDebugValue:pu,useDeferredValue:function(n,e){var t=Tn();return zo(t,ln.memoizedState,n,e)},useTransition:function(){var n=or(Qe)[0],e=Tn().memoizedState;return[typeof n=="boolean"?n:al(n),e]},useSyncExternalStore:Pc,useId:Mo,useHostTransitionStatus:vu,useFormState:mo,useActionState:mo,useOptimistic:function(n,e){var t=Tn();return ro(t,ln,n,e)},useMemoCache:cu,useCacheRefresh:wo};xu.useEffectEvent=vo;var Co={readContext:Yn,use:cr,useCallback:jo,useContext:Yn,useEffect:hu,useImperativeHandle:So,useInsertionEffect:bo,useLayoutEffect:xo,useMemo:To,useReducer:fu,useRef:yo,useState:function(){return fu(Qe)},useDebugValue:pu,useDeferredValue:function(n,e){var t=Tn();return ln===null?yu(t,n,e):zo(t,ln.memoizedState,n,e)},useTransition:function(){var n=fu(Qe)[0],e=Tn().memoizedState;return[typeof n=="boolean"?n:al(n),e]},useSyncExternalStore:Pc,useId:Mo,useHostTransitionStatus:vu,useFormState:po,useActionState:po,useOptimistic:function(n,e){var t=Tn();return ln!==null?ro(t,ln,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:cu,useCacheRefresh:wo};Co.useEffectEvent=vo;function _u(n,e,t,a){e=n.memoizedState,t=t(a,e),t=t==null?e:A({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Su={enqueueSetState:function(n,e,t){n=n._reactInternals;var a=oe(),l=it(a);l.payload=e,t!=null&&(l.callback=t),e=ut(n,l,a),e!==null&&(ne(e,n,a),Pa(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var a=oe(),l=it(a);l.tag=1,l.payload=e,t!=null&&(l.callback=t),e=ut(n,l,a),e!==null&&(ne(e,n,a),Pa(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=oe(),a=it(t);a.tag=2,e!=null&&(a.callback=e),e=ut(n,a,t),e!==null&&(ne(e,n,t),Pa(e,n,t))}};function Bo(n,e,t,a,l,r,i){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(a,r,i):e.prototype&&e.prototype.isPureReactComponent?!Va(t,a)||!Va(l,r):!0}function Ro(n,e,t,a){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,a),e.state!==n&&Su.enqueueReplaceState(e,e.state,null)}function Gt(n,e){var t=e;if("ref"in e){t={};for(var a in e)a!=="ref"&&(t[a]=e[a])}if(n=n.defaultProps){t===e&&(t=A({},t));for(var l in n)t[l]===void 0&&(t[l]=n[l])}return t}function qo(n){Vl(n)}function Yo(n){console.error(n)}function Go(n){Vl(n)}function hr(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Qo(n,e,t){try{var a=n.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function ju(n,e,t){return t=it(t),t.tag=3,t.payload={element:null},t.callback=function(){hr(n,e)},t}function Lo(n){return n=it(n),n.tag=3,n}function ko(n,e,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var r=a.value;n.payload=function(){return l(r)},n.callback=function(){Qo(e,t,a)}}var i=t.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Qo(e,t,a),typeof l!="function"&&(dt===null?dt=new Set([this]):dt.add(this));var s=a.stack;this.componentDidCatch(a.value,{componentStack:s!==null?s:""})})}function yh(n,e,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=t.alternate,e!==null&&ca(e,t,l,!0),t=ie.current,t!==null){switch(t.tag){case 31:case 13:return be===null?Nr():t.alternate===null&&xn===0&&(xn=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===er?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([a]):e.add(a),Ju(n,a,l)),!1;case 22:return t.flags|=65536,a===er?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([a]):t.add(a)),Ju(n,a,l)),!1}throw Error(f(435,t.tag))}return Ju(n,a,l),Nr(),!1}if(W)return e=ie.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==Li&&(n=Error(f(422),{cause:a}),Ja(pe(n,t)))):(a!==Li&&(e=Error(f(423),{cause:a}),Ja(pe(e,t))),n=n.current.alternate,n.flags|=65536,l&=-l,n.lanes|=l,a=pe(a,t),l=ju(n.stateNode,a,l),Pi(n,l),xn!==4&&(xn=2)),!1;var r=Error(f(520),{cause:a});if(r=pe(r,t),dl===null?dl=[r]:dl.push(r),xn!==4&&(xn=2),e===null)return!0;a=pe(a,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=l&-l,t.lanes|=n,n=ju(t.stateNode,a,n),Pi(t,n),!1;case 1:if(e=t.type,r=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(dt===null||!dt.has(r))))return t.flags|=65536,l&=-l,t.lanes|=l,l=Lo(l),ko(l,n,t,a),Pi(t,l),!1}t=t.return}while(t!==null);return!1}var Tu=Error(f(461)),An=!1;function Gn(n,e,t,a){e.child=n===null?Zc(e,null,t,a):qt(e,n.child,t,a)}function Xo(n,e,t,a,l){t=t.render;var r=e.ref;if("ref"in a){var i={};for(var s in a)s!=="ref"&&(i[s]=a[s])}else i=a;return Ht(e),a=ru(n,e,t,i,r,l),s=iu(),n!==null&&!An?(uu(n,e,l),Le(n,e,l)):(W&&s&&Gi(e),e.flags|=1,Gn(n,e,a,l),e.child)}function Vo(n,e,t,a,l){if(n===null){var r=t.type;return typeof r=="function"&&!Ri(r)&&r.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=r,Zo(n,e,r,a,l)):(n=Wl(t.type,null,a,e,e.mode,l),n.ref=e.ref,n.return=e,e.child=n)}if(r=n.child,!Du(n,l)){var i=r.memoizedProps;if(t=t.compare,t=t!==null?t:Va,t(i,a)&&n.ref===e.ref)return Le(n,e,l)}return e.flags|=1,n=Be(r,a),n.ref=e.ref,n.return=e,e.child=n}function Zo(n,e,t,a,l){if(n!==null){var r=n.memoizedProps;if(Va(r,a)&&n.ref===e.ref)if(An=!1,e.pendingProps=a=r,Du(n,l))(n.flags&131072)!==0&&(An=!0);else return e.lanes=n.lanes,Le(n,e,l)}return zu(n,e,t,a,l)}function Ko(n,e,t,a){var l=a.children,r=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(r=r!==null?r.baseLanes|t:t,n!==null){for(a=e.child=n.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~r}else a=0,e.child=null;return Jo(n,e,r,t,a)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&Pl(e,r!==null?r.cachePool:null),r!==null?Wc(e,r):eu(),Fc(e);else return a=e.lanes=536870912,Jo(n,e,r!==null?r.baseLanes|t:t,t,a)}else r!==null?(Pl(e,r.cachePool),Wc(e,r),ct(),e.memoizedState=null):(n!==null&&Pl(e,null),eu(),ct());return Gn(n,e,l,t),e.child}function il(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Jo(n,e,t,a,l){var r=Wi();return r=r===null?null:{parent:zn._currentValue,pool:r},e.memoizedState={baseLanes:t,cachePool:r},n!==null&&Pl(e,null),eu(),Fc(e),n!==null&&ca(n,e,a,!0),e.childLanes=l,null}function pr(n,e){return e=gr({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function Wo(n,e,t){return qt(e,n.child,null,t),n=pr(e,e.pendingProps),n.flags|=2,ue(e),e.memoizedState=null,n}function gh(n,e,t){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(W){if(a.mode==="hidden")return n=pr(e,a),e.lanes=536870912,il(null,n);if(au(e),(n=dn)?(n=sm(n,ve),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:et!==null?{id:Ae,overflow:Ee}:null,retryLane:536870912,hydrationErrors:null},t=Oc(n),t.return=e,e.child=t,qn=e,dn=null)):n=null,n===null)throw at(e);return e.lanes=536870912,null}return pr(e,a)}var r=n.memoizedState;if(r!==null){var i=r.dehydrated;if(au(e),l)if(e.flags&256)e.flags&=-257,e=Wo(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(f(558));else if(An||ca(n,e,t,!1),l=(t&n.childLanes)!==0,An||l){if(a=sn,a!==null&&(i=qs(a,t),i!==0&&i!==r.retryLane))throw r.retryLane=i,wt(n,i),ne(a,n,i),Tu;Nr(),e=Wo(n,e,t)}else n=r.treeContext,dn=xe(i.nextSibling),qn=e,W=!0,tt=null,ve=!1,n!==null&&Hc(e,n),e=pr(e,a),e.flags|=4096;return e}return n=Be(n.child,{mode:a.mode,children:a.children}),n.ref=e.ref,e.child=n,n.return=e,n}function yr(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(f(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function zu(n,e,t,a,l){return Ht(e),t=ru(n,e,t,a,void 0,l),a=iu(),n!==null&&!An?(uu(n,e,l),Le(n,e,l)):(W&&a&&Gi(e),e.flags|=1,Gn(n,e,t,l),e.child)}function Fo(n,e,t,a,l,r){return Ht(e),e.updateQueue=null,t=Ic(e,a,t,l),$c(n),a=iu(),n!==null&&!An?(uu(n,e,r),Le(n,e,r)):(W&&a&&Gi(e),e.flags|=1,Gn(n,e,t,r),e.child)}function $o(n,e,t,a,l){if(Ht(e),e.stateNode===null){var r=ra,i=t.contextType;typeof i=="object"&&i!==null&&(r=Yn(i)),r=new t(a,r),e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Su,e.stateNode=r,r._reactInternals=e,r=e.stateNode,r.props=a,r.state=e.memoizedState,r.refs={},$i(e),i=t.contextType,r.context=typeof i=="object"&&i!==null?Yn(i):ra,r.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(_u(e,t,i,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(i=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),i!==r.state&&Su.enqueueReplaceState(r,r.state,null),el(e,a,r,l),nl(),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(n===null){r=e.stateNode;var s=e.memoizedProps,c=Gt(t,s);r.props=c;var p=r.context,v=t.contextType;i=ra,typeof v=="object"&&v!==null&&(i=Yn(v));var _=t.getDerivedStateFromProps;v=typeof _=="function"||typeof r.getSnapshotBeforeUpdate=="function",s=e.pendingProps!==s,v||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s||p!==i)&&Ro(e,r,a,i),rt=!1;var y=e.memoizedState;r.state=y,el(e,a,r,l),nl(),p=e.memoizedState,s||y!==p||rt?(typeof _=="function"&&(_u(e,t,_,a),p=e.memoizedState),(c=rt||Bo(e,t,c,a,y,p,i))?(v||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(e.flags|=4194308)):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=p),r.props=a,r.state=p,r.context=i,a=c):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{r=e.stateNode,Ii(n,e),i=e.memoizedProps,v=Gt(t,i),r.props=v,_=e.pendingProps,y=r.context,p=t.contextType,c=ra,typeof p=="object"&&p!==null&&(c=Yn(p)),s=t.getDerivedStateFromProps,(p=typeof s=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(i!==_||y!==c)&&Ro(e,r,a,c),rt=!1,y=e.memoizedState,r.state=y,el(e,a,r,l),nl();var g=e.memoizedState;i!==_||y!==g||rt||n!==null&&n.dependencies!==null&&$l(n.dependencies)?(typeof s=="function"&&(_u(e,t,s,a),g=e.memoizedState),(v=rt||Bo(e,t,v,a,y,g,c)||n!==null&&n.dependencies!==null&&$l(n.dependencies))?(p||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,g,c),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,g,c)),typeof r.componentDidUpdate=="function"&&(e.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof r.componentDidUpdate!="function"||i===n.memoizedProps&&y===n.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||i===n.memoizedProps&&y===n.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=g),r.props=a,r.state=g,r.context=c,a=v):(typeof r.componentDidUpdate!="function"||i===n.memoizedProps&&y===n.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||i===n.memoizedProps&&y===n.memoizedState||(e.flags|=1024),a=!1)}return r=a,yr(n,e),a=(e.flags&128)!==0,r||a?(r=e.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:r.render(),e.flags|=1,n!==null&&a?(e.child=qt(e,n.child,null,l),e.child=qt(e,null,t,l)):Gn(n,e,t,l),e.memoizedState=r.state,n=e.child):n=Le(n,e,l),n}function Io(n,e,t,a){return Dt(),e.flags|=256,Gn(n,e,t,a),e.child}var Nu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Au(n){return{baseLanes:n,cachePool:Gc()}}function Eu(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=ce),n}function Po(n,e,t){var a=e.pendingProps,l=!1,r=(e.flags&128)!==0,i;if((i=r)||(i=n!==null&&n.memoizedState===null?!1:(jn.current&2)!==0),i&&(l=!0,e.flags&=-129),i=(e.flags&32)!==0,e.flags&=-33,n===null){if(W){if(l?st(e):ct(),(n=dn)?(n=sm(n,ve),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:et!==null?{id:Ae,overflow:Ee}:null,retryLane:536870912,hydrationErrors:null},t=Oc(n),t.return=e,e.child=t,qn=e,dn=null)):n=null,n===null)throw at(e);return os(n)?e.lanes=32:e.lanes=536870912,null}var s=a.children;return a=a.fallback,l?(ct(),l=e.mode,s=gr({mode:"hidden",children:s},l),a=Ot(a,l,t,null),s.return=e,a.return=e,s.sibling=a,e.child=s,a=e.child,a.memoizedState=Au(t),a.childLanes=Eu(n,i,t),e.memoizedState=Nu,il(null,a)):(st(e),Mu(e,s))}var c=n.memoizedState;if(c!==null&&(s=c.dehydrated,s!==null)){if(r)e.flags&256?(st(e),e.flags&=-257,e=wu(n,e,t)):e.memoizedState!==null?(ct(),e.child=n.child,e.flags|=128,e=null):(ct(),s=a.fallback,l=e.mode,a=gr({mode:"visible",children:a.children},l),s=Ot(s,l,t,null),s.flags|=2,a.return=e,s.return=e,a.sibling=s,e.child=a,qt(e,n.child,null,t),a=e.child,a.memoizedState=Au(t),a.childLanes=Eu(n,i,t),e.memoizedState=Nu,e=il(null,a));else if(st(e),os(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var p=i.dgst;i=p,a=Error(f(419)),a.stack="",a.digest=i,Ja({value:a,source:null,stack:null}),e=wu(n,e,t)}else if(An||ca(n,e,t,!1),i=(t&n.childLanes)!==0,An||i){if(i=sn,i!==null&&(a=qs(i,t),a!==0&&a!==c.retryLane))throw c.retryLane=a,wt(n,a),ne(i,n,a),Tu;cs(s)||Nr(),e=wu(n,e,t)}else cs(s)?(e.flags|=192,e.child=n.child,e=null):(n=c.treeContext,dn=xe(s.nextSibling),qn=e,W=!0,tt=null,ve=!1,n!==null&&Hc(e,n),e=Mu(e,a.children),e.flags|=4096);return e}return l?(ct(),s=a.fallback,l=e.mode,c=n.child,p=c.sibling,a=Be(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&65011712,p!==null?s=Be(p,s):(s=Ot(s,l,t,null),s.flags|=2),s.return=e,a.return=e,a.sibling=s,e.child=a,il(null,a),a=e.child,s=n.child.memoizedState,s===null?s=Au(t):(l=s.cachePool,l!==null?(c=zn._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=Gc(),s={baseLanes:s.baseLanes|t,cachePool:l}),a.memoizedState=s,a.childLanes=Eu(n,i,t),e.memoizedState=Nu,il(n.child,a)):(st(e),t=n.child,n=t.sibling,t=Be(t,{mode:"visible",children:a.children}),t.return=e,t.sibling=null,n!==null&&(i=e.deletions,i===null?(e.deletions=[n],e.flags|=16):i.push(n)),e.child=t,e.memoizedState=null,t)}function Mu(n,e){return e=gr({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function gr(n,e){return n=re(22,n,null,e),n.lanes=0,n}function wu(n,e,t){return qt(e,n.child,null,t),n=Mu(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function nf(n,e,t){n.lanes|=e;var a=n.alternate;a!==null&&(a.lanes|=e),Vi(n.return,e,t)}function Ou(n,e,t,a,l,r){var i=n.memoizedState;i===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:r}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=t,i.tailMode=l,i.treeForkCount=r)}function ef(n,e,t){var a=e.pendingProps,l=a.revealOrder,r=a.tail;a=a.children;var i=jn.current,s=(i&2)!==0;if(s?(i=i&1|2,e.flags|=128):i&=1,en(jn,i),Gn(n,e,a,t),a=W?Ka:0,!s&&n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&nf(n,t,e);else if(n.tag===19)nf(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(l){case"forwards":for(t=e.child,l=null;t!==null;)n=t.alternate,n!==null&&rr(n)===null&&(l=t),t=t.sibling;t=l,t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null),Ou(e,!1,l,t,r,a);break;case"backwards":case"unstable_legacy-backwards":for(t=null,l=e.child,e.child=null;l!==null;){if(n=l.alternate,n!==null&&rr(n)===null){e.child=l;break}n=l.sibling,l.sibling=t,t=l,l=n}Ou(e,!0,t,null,r,a);break;case"together":Ou(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function Le(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),mt|=e.lanes,(t&e.childLanes)===0)if(n!==null){if(ca(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(f(153));if(e.child!==null){for(n=e.child,t=Be(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Be(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Du(n,e){return(n.lanes&e)!==0?!0:(n=n.dependencies,!!(n!==null&&$l(n)))}function vh(n,e,t){switch(e.tag){case 3:El(e,e.stateNode.containerInfo),lt(e,zn,n.memoizedState.cache),Dt();break;case 27:case 5:ti(e);break;case 4:El(e,e.stateNode.containerInfo);break;case 10:lt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,au(e),null;break;case 13:var a=e.memoizedState;if(a!==null)return a.dehydrated!==null?(st(e),e.flags|=128,null):(t&e.child.childLanes)!==0?Po(n,e,t):(st(e),n=Le(n,e,t),n!==null?n.sibling:null);st(e);break;case 19:var l=(n.flags&128)!==0;if(a=(t&e.childLanes)!==0,a||(ca(n,e,t,!1),a=(t&e.childLanes)!==0),l){if(a)return ef(n,e,t);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),en(jn,jn.current),a)break;return null;case 22:return e.lanes=0,Ko(n,e,t,e.pendingProps);case 24:lt(e,zn,n.memoizedState.cache)}return Le(n,e,t)}function tf(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)An=!0;else{if(!Du(n,t)&&(e.flags&128)===0)return An=!1,vh(n,e,t);An=(n.flags&131072)!==0}else An=!1,W&&(e.flags&1048576)!==0&&Uc(e,Ka,e.index);switch(e.lanes=0,e.tag){case 16:n:{var a=e.pendingProps;if(n=Bt(e.elementType),e.type=n,typeof n=="function")Ri(n)?(a=Gt(n,a),e.tag=1,e=$o(null,e,n,a,t)):(e.tag=0,e=zu(null,e,n,a,t));else{if(n!=null){var l=n.$$typeof;if(l===Cn){e.tag=11,e=Xo(null,e,n,a,t);break n}else if(l===Ln){e.tag=14,e=Vo(null,e,n,a,t);break n}}throw e=On(n)||n,Error(f(306,e,""))}}return e;case 0:return zu(n,e,e.type,e.pendingProps,t);case 1:return a=e.type,l=Gt(a,e.pendingProps),$o(n,e,a,l,t);case 3:n:{if(El(e,e.stateNode.containerInfo),n===null)throw Error(f(387));a=e.pendingProps;var r=e.memoizedState;l=r.element,Ii(n,e),el(e,a,null,t);var i=e.memoizedState;if(a=i.cache,lt(e,zn,a),a!==r.cache&&Zi(e,[zn],t,!0),nl(),a=i.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:i.cache},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){e=Io(n,e,a,t);break n}else if(a!==l){l=pe(Error(f(424)),e),Ja(l),e=Io(n,e,a,t);break n}else for(n=e.stateNode.containerInfo,n.nodeType===9?n=n.body:n=n.nodeName==="HTML"?n.ownerDocument.body:n,dn=xe(n.firstChild),qn=e,W=!0,tt=null,ve=!0,t=Zc(e,null,a,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Dt(),a===l){e=Le(n,e,t);break n}Gn(n,e,a,t)}e=e.child}return e;case 26:return yr(n,e),n===null?(t=hm(e.type,null,e.pendingProps,null))?e.memoizedState=t:W||(t=e.type,n=e.pendingProps,a=Ur($e.current).createElement(t),a[Rn]=e,a[Jn]=n,Qn(a,t,n),Un(a),e.stateNode=a):e.memoizedState=hm(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return ti(e),n===null&&W&&(a=e.stateNode=fm(e.type,e.pendingProps,$e.current),qn=e,ve=!0,l=dn,gt(e.type)?(fs=l,dn=xe(a.firstChild)):dn=l),Gn(n,e,e.pendingProps.children,t),yr(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&W&&((l=a=dn)&&(a=Jh(a,e.type,e.pendingProps,ve),a!==null?(e.stateNode=a,qn=e,dn=xe(a.firstChild),ve=!1,l=!0):l=!1),l||at(e)),ti(e),l=e.type,r=e.pendingProps,i=n!==null?n.memoizedProps:null,a=r.children,is(l,r)?a=null:i!==null&&is(l,i)&&(e.flags|=32),e.memoizedState!==null&&(l=ru(n,e,ch,null,null,t),_l._currentValue=l),yr(n,e),Gn(n,e,a,t),e.child;case 6:return n===null&&W&&((n=t=dn)&&(t=Wh(t,e.pendingProps,ve),t!==null?(e.stateNode=t,qn=e,dn=null,n=!0):n=!1),n||at(e)),null;case 13:return Po(n,e,t);case 4:return El(e,e.stateNode.containerInfo),a=e.pendingProps,n===null?e.child=qt(e,null,a,t):Gn(n,e,a,t),e.child;case 11:return Xo(n,e,e.type,e.pendingProps,t);case 7:return Gn(n,e,e.pendingProps,t),e.child;case 8:return Gn(n,e,e.pendingProps.children,t),e.child;case 12:return Gn(n,e,e.pendingProps.children,t),e.child;case 10:return a=e.pendingProps,lt(e,e.type,a.value),Gn(n,e,a.children,t),e.child;case 9:return l=e.type._context,a=e.pendingProps.children,Ht(e),l=Yn(l),a=a(l),e.flags|=1,Gn(n,e,a,t),e.child;case 14:return Vo(n,e,e.type,e.pendingProps,t);case 15:return Zo(n,e,e.type,e.pendingProps,t);case 19:return ef(n,e,t);case 31:return gh(n,e,t);case 22:return Ko(n,e,t,e.pendingProps);case 24:return Ht(e),a=Yn(zn),n===null?(l=Wi(),l===null&&(l=sn,r=Ki(),l.pooledCache=r,r.refCount++,r!==null&&(l.pooledCacheLanes|=t),l=r),e.memoizedState={parent:a,cache:l},$i(e),lt(e,zn,l)):((n.lanes&t)!==0&&(Ii(n,e),el(e,null,null,t),nl()),l=n.memoizedState,r=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),lt(e,zn,a)):(a=r.cache,lt(e,zn,a),a!==l.cache&&Zi(e,[zn],t,!0))),Gn(n,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(f(156,e.tag))}function ke(n){n.flags|=4}function Uu(n,e,t,a,l){if((e=(n.mode&32)!==0)&&(e=!1),e){if(n.flags|=16777216,(l&335544128)===l)if(n.stateNode.complete)n.flags|=8192;else if(wf())n.flags|=8192;else throw Rt=er,Fi}else n.flags&=-16777217}function af(n,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!bm(e))if(wf())n.flags|=8192;else throw Rt=er,Fi}function vr(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?Cs():536870912,n.lanes|=e,_a|=e)}function ul(n,e){if(!W)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:a.sibling=null}}function hn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,a=0;if(e)for(var l=n.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=n,l=l.sibling;else for(l=n.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=n,l=l.sibling;return n.subtreeFlags|=a,n.childLanes=t,e}function bh(n,e,t){var a=e.pendingProps;switch(Qi(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(e),null;case 1:return hn(e),null;case 3:return t=e.stateNode,a=null,n!==null&&(a=n.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ye(zn),Vt(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(sa(e)?ke(e):n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ki())),hn(e),null;case 26:var l=e.type,r=e.memoizedState;return n===null?(ke(e),r!==null?(hn(e),af(e,r)):(hn(e),Uu(e,l,null,a,t))):r?r!==n.memoizedState?(ke(e),hn(e),af(e,r)):(hn(e),e.flags&=-16777217):(n=n.memoizedProps,n!==a&&ke(e),hn(e),Uu(e,l,n,a,t)),null;case 27:if(Ml(e),t=$e.current,l=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&ke(e);else{if(!a){if(e.stateNode===null)throw Error(f(166));return hn(e),null}n=Dn.current,sa(e)?Cc(e):(n=fm(l,a,t),e.stateNode=n,ke(e))}return hn(e),null;case 5:if(Ml(e),l=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&ke(e);else{if(!a){if(e.stateNode===null)throw Error(f(166));return hn(e),null}if(r=Dn.current,sa(e))Cc(e);else{var i=Ur($e.current);switch(r){case 1:r=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=i.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?i.createElement(l,{is:a.is}):i.createElement(l)}}r[Rn]=e,r[Jn]=a;n:for(i=e.child;i!==null;){if(i.tag===5||i.tag===6)r.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break n;for(;i.sibling===null;){if(i.return===null||i.return===e)break n;i=i.return}i.sibling.return=i.return,i=i.sibling}e.stateNode=r;n:switch(Qn(r,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break n;case"img":a=!0;break n;default:a=!1}a&&ke(e)}}return hn(e),Uu(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==a&&ke(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(f(166));if(n=$e.current,sa(e)){if(n=e.stateNode,t=e.memoizedProps,a=null,l=qn,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}n[Rn]=e,n=!!(n.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||nm(n.nodeValue,t)),n||at(e,!0)}else n=Ur(n).createTextNode(a),n[Rn]=e,e.stateNode=n}return hn(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(a=sa(e),t!==null){if(n===null){if(!a)throw Error(f(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(f(557));n[Rn]=e}else Dt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;hn(e),n=!1}else t=ki(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(ue(e),e):(ue(e),null);if((e.flags&128)!==0)throw Error(f(558))}return hn(e),null;case 13:if(a=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(l=sa(e),a!==null&&a.dehydrated!==null){if(n===null){if(!l)throw Error(f(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(f(317));l[Rn]=e}else Dt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;hn(e),l=!1}else l=ki(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ue(e),e):(ue(e),null)}return ue(e),(e.flags&128)!==0?(e.lanes=t,e):(t=a!==null,n=n!==null&&n.memoizedState!==null,t&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==l&&(a.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),vr(e,e.updateQueue),hn(e),null);case 4:return Vt(),n===null&&es(e.stateNode.containerInfo),hn(e),null;case 10:return Ye(e.type),hn(e),null;case 19:if(gn(jn),a=e.memoizedState,a===null)return hn(e),null;if(l=(e.flags&128)!==0,r=a.rendering,r===null)if(l)ul(a,!1);else{if(xn!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(r=rr(n),r!==null){for(e.flags|=128,ul(a,!1),n=r.updateQueue,e.updateQueue=n,vr(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)wc(t,n),t=t.sibling;return en(jn,jn.current&1|2),W&&Re(e,a.treeForkCount),e.child}n=n.sibling}a.tail!==null&&ee()>jr&&(e.flags|=128,l=!0,ul(a,!1),e.lanes=4194304)}else{if(!l)if(n=rr(r),n!==null){if(e.flags|=128,l=!0,n=n.updateQueue,e.updateQueue=n,vr(e,n),ul(a,!0),a.tail===null&&a.tailMode==="hidden"&&!r.alternate&&!W)return hn(e),null}else 2*ee()-a.renderingStartTime>jr&&t!==536870912&&(e.flags|=128,l=!0,ul(a,!1),e.lanes=4194304);a.isBackwards?(r.sibling=e.child,e.child=r):(n=a.last,n!==null?n.sibling=r:e.child=r,a.last=r)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=ee(),n.sibling=null,t=jn.current,en(jn,l?t&1|2:t&1),W&&Re(e,a.treeForkCount),n):(hn(e),null);case 22:case 23:return ue(e),tu(),a=e.memoizedState!==null,n!==null?n.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(t&536870912)!==0&&(e.flags&128)===0&&(hn(e),e.subtreeFlags&6&&(e.flags|=8192)):hn(e),t=e.updateQueue,t!==null&&vr(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(e.flags|=2048),n!==null&&gn(Ct),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Ye(zn),hn(e),null;case 25:return null;case 30:return null}throw Error(f(156,e.tag))}function xh(n,e){switch(Qi(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ye(zn),Vt(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return Ml(e),null;case 31:if(e.memoizedState!==null){if(ue(e),e.alternate===null)throw Error(f(340));Dt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(ue(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(f(340));Dt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return gn(jn),null;case 4:return Vt(),null;case 10:return Ye(e.type),null;case 22:case 23:return ue(e),tu(),n!==null&&gn(Ct),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return Ye(zn),null;case 25:return null;default:return null}}function lf(n,e){switch(Qi(e),e.tag){case 3:Ye(zn),Vt();break;case 26:case 27:case 5:Ml(e);break;case 4:Vt();break;case 31:e.memoizedState!==null&&ue(e);break;case 13:ue(e);break;case 19:gn(jn);break;case 10:Ye(e.type);break;case 22:case 23:ue(e),tu(),n!==null&&gn(Ct);break;case 24:Ye(zn)}}function sl(n,e){try{var t=e.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&n)===n){a=void 0;var r=t.create,i=t.inst;a=r(),i.destroy=a}t=t.next}while(t!==l)}}catch(s){an(e,e.return,s)}}function ot(n,e,t){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var r=l.next;a=r;do{if((a.tag&n)===n){var i=a.inst,s=i.destroy;if(s!==void 0){i.destroy=void 0,l=e;var c=t,p=s;try{p()}catch(v){an(l,c,v)}}}a=a.next}while(a!==r)}}catch(v){an(e,e.return,v)}}function rf(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{Jc(e,t)}catch(a){an(n,n.return,a)}}}function uf(n,e,t){t.props=Gt(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(a){an(n,e,a)}}function cl(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var a=n.stateNode;break;case 30:a=n.stateNode;break;default:a=n.stateNode}typeof t=="function"?n.refCleanup=t(a):t.current=a}}catch(l){an(n,e,l)}}function Me(n,e){var t=n.ref,a=n.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){an(n,e,l)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){an(n,e,l)}else t.current=null}function sf(n){var e=n.type,t=n.memoizedProps,a=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break n;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){an(n,n.return,l)}}function Hu(n,e,t){try{var a=n.stateNode;Lh(a,n.type,t,e),a[Jn]=e}catch(l){an(n,n.return,l)}}function cf(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&gt(n.type)||n.tag===4}function Cu(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||cf(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&gt(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Bu(n,e,t){var a=n.tag;if(a===5||a===6)n=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(n,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(n),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=He));else if(a!==4&&(a===27&&gt(n.type)&&(t=n.stateNode,e=null),n=n.child,n!==null))for(Bu(n,e,t),n=n.sibling;n!==null;)Bu(n,e,t),n=n.sibling}function br(n,e,t){var a=n.tag;if(a===5||a===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(a!==4&&(a===27&&gt(n.type)&&(t=n.stateNode),n=n.child,n!==null))for(br(n,e,t),n=n.sibling;n!==null;)br(n,e,t),n=n.sibling}function of(n){var e=n.stateNode,t=n.memoizedProps;try{for(var a=n.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Qn(e,a,t),e[Rn]=n,e[Jn]=t}catch(r){an(n,n.return,r)}}var Xe=!1,En=!1,Ru=!1,ff=typeof WeakSet=="function"?WeakSet:Set,Hn=null;function _h(n,e){if(n=n.containerInfo,ls=Gr,n=_c(n),wi(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var a=t.getSelection&&t.getSelection();if(a&&a.rangeCount!==0){t=a.anchorNode;var l=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{t.nodeType,r.nodeType}catch{t=null;break n}var i=0,s=-1,c=-1,p=0,v=0,_=n,y=null;e:for(;;){for(var g;_!==t||l!==0&&_.nodeType!==3||(s=i+l),_!==r||a!==0&&_.nodeType!==3||(c=i+a),_.nodeType===3&&(i+=_.nodeValue.length),(g=_.firstChild)!==null;)y=_,_=g;for(;;){if(_===n)break e;if(y===t&&++p===l&&(s=i),y===r&&++v===a&&(c=i),(g=_.nextSibling)!==null)break;_=y,y=_.parentNode}_=g}t=s===-1||c===-1?null:{start:s,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(rs={focusedElem:n,selectionRange:t},Gr=!1,Hn=e;Hn!==null;)if(e=Hn,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Hn=n;else for(;Hn!==null;){switch(e=Hn,r=e.alternate,n=e.flags,e.tag){case 0:if((n&4)!==0&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(t=0;t<n.length;t++)l=n[t],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((n&1024)!==0&&r!==null){n=void 0,t=e,l=r.memoizedProps,r=r.memoizedState,a=t.stateNode;try{var M=Gt(t.type,l);n=a.getSnapshotBeforeUpdate(M,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(C){an(t,t.return,C)}}break;case 3:if((n&1024)!==0){if(n=e.stateNode.containerInfo,t=n.nodeType,t===9)ss(n);else if(t===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":ss(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((n&1024)!==0)throw Error(f(163))}if(n=e.sibling,n!==null){n.return=e.return,Hn=n;break}Hn=e.return}}function mf(n,e,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ze(n,t),a&4&&sl(5,t);break;case 1:if(Ze(n,t),a&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(i){an(t,t.return,i)}else{var l=Gt(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(l,e,n.__reactInternalSnapshotBeforeUpdate)}catch(i){an(t,t.return,i)}}a&64&&rf(t),a&512&&cl(t,t.return);break;case 3:if(Ze(n,t),a&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{Jc(n,e)}catch(i){an(t,t.return,i)}}break;case 27:e===null&&a&4&&of(t);case 26:case 5:Ze(n,t),e===null&&a&4&&sf(t),a&512&&cl(t,t.return);break;case 12:Ze(n,t);break;case 31:Ze(n,t),a&4&&pf(n,t);break;case 13:Ze(n,t),a&4&&yf(n,t),a&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=wh.bind(null,t),Fh(n,t))));break;case 22:if(a=t.memoizedState!==null||Xe,!a){e=e!==null&&e.memoizedState!==null||En,l=Xe;var r=En;Xe=a,(En=e)&&!r?Ke(n,t,(t.subtreeFlags&8772)!==0):Ze(n,t),Xe=l,En=r}break;case 30:break;default:Ze(n,t)}}function df(n){var e=n.alternate;e!==null&&(n.alternate=null,df(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&di(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var yn=null,Fn=!1;function Ve(n,e,t){for(t=t.child;t!==null;)hf(n,e,t),t=t.sibling}function hf(n,e,t){if(te&&typeof te.onCommitFiberUnmount=="function")try{te.onCommitFiberUnmount(Ua,t)}catch{}switch(t.tag){case 26:En||Me(t,e),Ve(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:En||Me(t,e);var a=yn,l=Fn;gt(t.type)&&(yn=t.stateNode,Fn=!1),Ve(n,e,t),vl(t.stateNode),yn=a,Fn=l;break;case 5:En||Me(t,e);case 6:if(a=yn,l=Fn,yn=null,Ve(n,e,t),yn=a,Fn=l,yn!==null)if(Fn)try{(yn.nodeType===9?yn.body:yn.nodeName==="HTML"?yn.ownerDocument.body:yn).removeChild(t.stateNode)}catch(r){an(t,e,r)}else try{yn.removeChild(t.stateNode)}catch(r){an(t,e,r)}break;case 18:yn!==null&&(Fn?(n=yn,im(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),Ma(n)):im(yn,t.stateNode));break;case 4:a=yn,l=Fn,yn=t.stateNode.containerInfo,Fn=!0,Ve(n,e,t),yn=a,Fn=l;break;case 0:case 11:case 14:case 15:ot(2,t,e),En||ot(4,t,e),Ve(n,e,t);break;case 1:En||(Me(t,e),a=t.stateNode,typeof a.componentWillUnmount=="function"&&uf(t,e,a)),Ve(n,e,t);break;case 21:Ve(n,e,t);break;case 22:En=(a=En)||t.memoizedState!==null,Ve(n,e,t),En=a;break;default:Ve(n,e,t)}}function pf(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{Ma(n)}catch(t){an(e,e.return,t)}}}function yf(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{Ma(n)}catch(t){an(e,e.return,t)}}function Sh(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new ff),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new ff),e;default:throw Error(f(435,n.tag))}}function xr(n,e){var t=Sh(n);e.forEach(function(a){if(!t.has(a)){t.add(a);var l=Oh.bind(null,n,a);a.then(l,l)}})}function $n(n,e){var t=e.deletions;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a],r=n,i=e,s=i;n:for(;s!==null;){switch(s.tag){case 27:if(gt(s.type)){yn=s.stateNode,Fn=!1;break n}break;case 5:yn=s.stateNode,Fn=!1;break n;case 3:case 4:yn=s.stateNode.containerInfo,Fn=!0;break n}s=s.return}if(yn===null)throw Error(f(160));hf(r,i,l),yn=null,Fn=!1,r=l.alternate,r!==null&&(r.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)gf(e,n),e=e.sibling}var je=null;function gf(n,e){var t=n.alternate,a=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:$n(e,n),In(n),a&4&&(ot(3,n,n.return),sl(3,n),ot(5,n,n.return));break;case 1:$n(e,n),In(n),a&512&&(En||t===null||Me(t,t.return)),a&64&&Xe&&(n=n.updateQueue,n!==null&&(a=n.callbacks,a!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:var l=je;if($n(e,n),In(n),a&512&&(En||t===null||Me(t,t.return)),a&4){var r=t!==null?t.memoizedState:null;if(a=n.memoizedState,t===null)if(a===null)if(n.stateNode===null){n:{a=n.type,t=n.memoizedProps,l=l.ownerDocument||l;e:switch(a){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ba]||r[Rn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(a),l.head.insertBefore(r,l.querySelector("head > title"))),Qn(r,a,t),r[Rn]=n,Un(r),a=r;break n;case"link":var i=gm("link","href",l).get(a+(t.href||""));if(i){for(var s=0;s<i.length;s++)if(r=i[s],r.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&r.getAttribute("rel")===(t.rel==null?null:t.rel)&&r.getAttribute("title")===(t.title==null?null:t.title)&&r.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(s,1);break e}}r=l.createElement(a),Qn(r,a,t),l.head.appendChild(r);break;case"meta":if(i=gm("meta","content",l).get(a+(t.content||""))){for(s=0;s<i.length;s++)if(r=i[s],r.getAttribute("content")===(t.content==null?null:""+t.content)&&r.getAttribute("name")===(t.name==null?null:t.name)&&r.getAttribute("property")===(t.property==null?null:t.property)&&r.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&r.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(s,1);break e}}r=l.createElement(a),Qn(r,a,t),l.head.appendChild(r);break;default:throw Error(f(468,a))}r[Rn]=n,Un(r),a=r}n.stateNode=a}else vm(l,n.type,n.stateNode);else n.stateNode=ym(l,a,n.memoizedProps);else r!==a?(r===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):r.count--,a===null?vm(l,n.type,n.stateNode):ym(l,a,n.memoizedProps)):a===null&&n.stateNode!==null&&Hu(n,n.memoizedProps,t.memoizedProps)}break;case 27:$n(e,n),In(n),a&512&&(En||t===null||Me(t,t.return)),t!==null&&a&4&&Hu(n,n.memoizedProps,t.memoizedProps);break;case 5:if($n(e,n),In(n),a&512&&(En||t===null||Me(t,t.return)),n.flags&32){l=n.stateNode;try{It(l,"")}catch(M){an(n,n.return,M)}}a&4&&n.stateNode!=null&&(l=n.memoizedProps,Hu(n,l,t!==null?t.memoizedProps:l)),a&1024&&(Ru=!0);break;case 6:if($n(e,n),In(n),a&4){if(n.stateNode===null)throw Error(f(162));a=n.memoizedProps,t=n.stateNode;try{t.nodeValue=a}catch(M){an(n,n.return,M)}}break;case 3:if(Br=null,l=je,je=Hr(e.containerInfo),$n(e,n),je=l,In(n),a&4&&t!==null&&t.memoizedState.isDehydrated)try{Ma(e.containerInfo)}catch(M){an(n,n.return,M)}Ru&&(Ru=!1,vf(n));break;case 4:a=je,je=Hr(n.stateNode.containerInfo),$n(e,n),In(n),je=a;break;case 12:$n(e,n),In(n);break;case 31:$n(e,n),In(n),a&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,xr(n,a)));break;case 13:$n(e,n),In(n),n.child.flags&8192&&n.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Sr=ee()),a&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,xr(n,a)));break;case 22:l=n.memoizedState!==null;var c=t!==null&&t.memoizedState!==null,p=Xe,v=En;if(Xe=p||l,En=v||c,$n(e,n),En=v,Xe=p,In(n),a&8192)n:for(e=n.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(t===null||c||Xe||En||Qt(n)),t=null,e=n;;){if(e.tag===5||e.tag===26){if(t===null){c=t=e;try{if(r=c.stateNode,l)i=r.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none";else{s=c.stateNode;var _=c.memoizedProps.style,y=_!=null&&_.hasOwnProperty("display")?_.display:null;s.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(M){an(c,c.return,M)}}}else if(e.tag===6){if(t===null){c=e;try{c.stateNode.nodeValue=l?"":c.memoizedProps}catch(M){an(c,c.return,M)}}}else if(e.tag===18){if(t===null){c=e;try{var g=c.stateNode;l?um(g,!0):um(c.stateNode,!1)}catch(M){an(c,c.return,M)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===n)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break n;for(;e.sibling===null;){if(e.return===null||e.return===n)break n;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=n.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,xr(n,t))));break;case 19:$n(e,n),In(n),a&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,xr(n,a)));break;case 30:break;case 21:break;default:$n(e,n),In(n)}}function In(n){var e=n.flags;if(e&2){try{for(var t,a=n.return;a!==null;){if(cf(a)){t=a;break}a=a.return}if(t==null)throw Error(f(160));switch(t.tag){case 27:var l=t.stateNode,r=Cu(n);br(n,r,l);break;case 5:var i=t.stateNode;t.flags&32&&(It(i,""),t.flags&=-33);var s=Cu(n);br(n,s,i);break;case 3:case 4:var c=t.stateNode.containerInfo,p=Cu(n);Bu(n,p,c);break;default:throw Error(f(161))}}catch(v){an(n,n.return,v)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function vf(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;vf(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),n=n.sibling}}function Ze(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)mf(n,e.alternate,e),e=e.sibling}function Qt(n){for(n=n.child;n!==null;){var e=n;switch(e.tag){case 0:case 11:case 14:case 15:ot(4,e,e.return),Qt(e);break;case 1:Me(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&uf(e,e.return,t),Qt(e);break;case 27:vl(e.stateNode);case 26:case 5:Me(e,e.return),Qt(e);break;case 22:e.memoizedState===null&&Qt(e);break;case 30:Qt(e);break;default:Qt(e)}n=n.sibling}}function Ke(n,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var a=e.alternate,l=n,r=e,i=r.flags;switch(r.tag){case 0:case 11:case 15:Ke(l,r,t),sl(4,r);break;case 1:if(Ke(l,r,t),a=r,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(p){an(a,a.return,p)}if(a=r,l=a.updateQueue,l!==null){var s=a.stateNode;try{var c=l.shared.hiddenCallbacks;if(c!==null)for(l.shared.hiddenCallbacks=null,l=0;l<c.length;l++)Kc(c[l],s)}catch(p){an(a,a.return,p)}}t&&i&64&&rf(r),cl(r,r.return);break;case 27:of(r);case 26:case 5:Ke(l,r,t),t&&a===null&&i&4&&sf(r),cl(r,r.return);break;case 12:Ke(l,r,t);break;case 31:Ke(l,r,t),t&&i&4&&pf(l,r);break;case 13:Ke(l,r,t),t&&i&4&&yf(l,r);break;case 22:r.memoizedState===null&&Ke(l,r,t),cl(r,r.return);break;case 30:break;default:Ke(l,r,t)}e=e.sibling}}function qu(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&Wa(t))}function Yu(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Wa(n))}function Te(n,e,t,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)bf(n,e,t,a),e=e.sibling}function bf(n,e,t,a){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Te(n,e,t,a),l&2048&&sl(9,e);break;case 1:Te(n,e,t,a);break;case 3:Te(n,e,t,a),l&2048&&(n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Wa(n)));break;case 12:if(l&2048){Te(n,e,t,a),n=e.stateNode;try{var r=e.memoizedProps,i=r.id,s=r.onPostCommit;typeof s=="function"&&s(i,e.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(c){an(e,e.return,c)}}else Te(n,e,t,a);break;case 31:Te(n,e,t,a);break;case 13:Te(n,e,t,a);break;case 23:break;case 22:r=e.stateNode,i=e.alternate,e.memoizedState!==null?r._visibility&2?Te(n,e,t,a):ol(n,e):r._visibility&2?Te(n,e,t,a):(r._visibility|=2,va(n,e,t,a,(e.subtreeFlags&10256)!==0||!1)),l&2048&&qu(i,e);break;case 24:Te(n,e,t,a),l&2048&&Yu(e.alternate,e);break;default:Te(n,e,t,a)}}function va(n,e,t,a,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var r=n,i=e,s=t,c=a,p=i.flags;switch(i.tag){case 0:case 11:case 15:va(r,i,s,c,l),sl(8,i);break;case 23:break;case 22:var v=i.stateNode;i.memoizedState!==null?v._visibility&2?va(r,i,s,c,l):ol(r,i):(v._visibility|=2,va(r,i,s,c,l)),l&&p&2048&&qu(i.alternate,i);break;case 24:va(r,i,s,c,l),l&&p&2048&&Yu(i.alternate,i);break;default:va(r,i,s,c,l)}e=e.sibling}}function ol(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,a=e,l=a.flags;switch(a.tag){case 22:ol(t,a),l&2048&&qu(a.alternate,a);break;case 24:ol(t,a),l&2048&&Yu(a.alternate,a);break;default:ol(t,a)}e=e.sibling}}var fl=8192;function ba(n,e,t){if(n.subtreeFlags&fl)for(n=n.child;n!==null;)xf(n,e,t),n=n.sibling}function xf(n,e,t){switch(n.tag){case 26:ba(n,e,t),n.flags&fl&&n.memoizedState!==null&&sp(t,je,n.memoizedState,n.memoizedProps);break;case 5:ba(n,e,t);break;case 3:case 4:var a=je;je=Hr(n.stateNode.containerInfo),ba(n,e,t),je=a;break;case 22:n.memoizedState===null&&(a=n.alternate,a!==null&&a.memoizedState!==null?(a=fl,fl=16777216,ba(n,e,t),fl=a):ba(n,e,t));break;default:ba(n,e,t)}}function _f(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function ml(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];Hn=a,jf(a,n)}_f(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Sf(n),n=n.sibling}function Sf(n){switch(n.tag){case 0:case 11:case 15:ml(n),n.flags&2048&&ot(9,n,n.return);break;case 3:ml(n);break;case 12:ml(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,_r(n)):ml(n);break;default:ml(n)}}function _r(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];Hn=a,jf(a,n)}_f(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:ot(8,e,e.return),_r(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,_r(e));break;default:_r(e)}n=n.sibling}}function jf(n,e){for(;Hn!==null;){var t=Hn;switch(t.tag){case 0:case 11:case 15:ot(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Wa(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Hn=a;else n:for(t=n;Hn!==null;){a=Hn;var l=a.sibling,r=a.return;if(df(a),a===t){Hn=null;break n}if(l!==null){l.return=r,Hn=l;break n}Hn=r}}}var jh={getCacheForType:function(n){var e=Yn(zn),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return Yn(zn).controller.signal}},Th=typeof WeakMap=="function"?WeakMap:Map,P=0,sn=null,X=null,K=0,tn=0,se=null,ft=!1,xa=!1,Gu=!1,Je=0,xn=0,mt=0,Lt=0,Qu=0,ce=0,_a=0,dl=null,Pn=null,Lu=!1,Sr=0,Tf=0,jr=1/0,Tr=null,dt=null,Mn=0,ht=null,Sa=null,We=0,ku=0,Xu=null,zf=null,hl=0,Vu=null;function oe(){return(P&2)!==0&&K!==0?K&-K:x.T!==null?$u():Ys()}function Nf(){if(ce===0)if((K&536870912)===0||W){var n=Dl;Dl<<=1,(Dl&3932160)===0&&(Dl=262144),ce=n}else ce=536870912;return n=ie.current,n!==null&&(n.flags|=32),ce}function ne(n,e,t){(n===sn&&(tn===2||tn===9)||n.cancelPendingCommit!==null)&&(ja(n,0),pt(n,K,ce,!1)),Ca(n,t),((P&2)===0||n!==sn)&&(n===sn&&((P&2)===0&&(Lt|=t),xn===4&&pt(n,K,ce,!1)),we(n))}function Af(n,e,t){if((P&6)!==0)throw Error(f(327));var a=!t&&(e&127)===0&&(e&n.expiredLanes)===0||Ha(n,e),l=a?Ah(n,e):Ku(n,e,!0),r=a;do{if(l===0){xa&&!a&&pt(n,e,0,!1);break}else{if(t=n.current.alternate,r&&!zh(t)){l=Ku(n,e,!1),r=!1;continue}if(l===2){if(r=e,n.errorRecoveryDisabledLanes&r)var i=0;else i=n.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){e=i;n:{var s=n;l=dl;var c=s.current.memoizedState.isDehydrated;if(c&&(ja(s,i).flags|=256),i=Ku(s,i,!1),i!==2){if(Gu&&!c){s.errorRecoveryDisabledLanes|=r,Lt|=r,l=4;break n}r=Pn,Pn=l,r!==null&&(Pn===null?Pn=r:Pn.push.apply(Pn,r))}l=i}if(r=!1,l!==2)continue}}if(l===1){ja(n,0),pt(n,e,0,!0);break}n:{switch(a=n,r=l,r){case 0:case 1:throw Error(f(345));case 4:if((e&4194048)!==e)break;case 6:pt(a,e,ce,!ft);break n;case 2:Pn=null;break;case 3:case 5:break;default:throw Error(f(329))}if((e&62914560)===e&&(l=Sr+300-ee(),10<l)){if(pt(a,e,ce,!ft),Hl(a,0,!0)!==0)break n;We=e,a.timeoutHandle=lm(Ef.bind(null,a,t,Pn,Tr,Lu,e,ce,Lt,_a,ft,r,"Throttled",-0,0),l);break n}Ef(a,t,Pn,Tr,Lu,e,ce,Lt,_a,ft,r,null,-0,0)}}break}while(!0);we(n)}function Ef(n,e,t,a,l,r,i,s,c,p,v,_,y,g){if(n.timeoutHandle=-1,_=e.subtreeFlags,_&8192||(_&16785408)===16785408){_={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:He},xf(e,r,_);var M=(r&62914560)===r?Sr-ee():(r&4194048)===r?Tf-ee():0;if(M=cp(_,M),M!==null){We=r,n.cancelPendingCommit=M(Bf.bind(null,n,e,r,t,a,l,i,s,c,v,_,null,y,g)),pt(n,r,i,!p);return}}Bf(n,e,r,t,a,l,i,s,c)}function zh(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],r=l.getSnapshot;l=l.value;try{if(!le(r(),l))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function pt(n,e,t,a){e&=~Qu,e&=~Lt,n.suspendedLanes|=e,n.pingedLanes&=~e,a&&(n.warmLanes|=e),a=n.expirationTimes;for(var l=e;0<l;){var r=31-ae(l),i=1<<r;a[r]=-1,l&=~i}t!==0&&Bs(n,t,e)}function zr(){return(P&6)===0?(pl(0),!1):!0}function Zu(){if(X!==null){if(tn===0)var n=X.return;else n=X,qe=Ut=null,su(n),da=null,$a=0,n=X;for(;n!==null;)lf(n.alternate,n),n=n.return;X=null}}function ja(n,e){var t=n.timeoutHandle;t!==-1&&(n.timeoutHandle=-1,Vh(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),We=0,Zu(),sn=n,X=t=Be(n.current,null),K=e,tn=0,se=null,ft=!1,xa=Ha(n,e),Gu=!1,_a=ce=Qu=Lt=mt=xn=0,Pn=dl=null,Lu=!1,(e&8)!==0&&(e|=e&32);var a=n.entangledLanes;if(a!==0)for(n=n.entanglements,a&=e;0<a;){var l=31-ae(a),r=1<<l;e|=n[l],a&=~r}return Je=e,Zl(),t}function Mf(n,e){Y=null,x.H=rl,e===ma||e===nr?(e=kc(),tn=3):e===Fi?(e=kc(),tn=4):tn=e===Tu?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,se=e,X===null&&(xn=1,hr(n,pe(e,n.current)))}function wf(){var n=ie.current;return n===null?!0:(K&4194048)===K?be===null:(K&62914560)===K||(K&536870912)!==0?n===be:!1}function Of(){var n=x.H;return x.H=rl,n===null?rl:n}function Df(){var n=x.A;return x.A=jh,n}function Nr(){xn=4,ft||(K&4194048)!==K&&ie.current!==null||(xa=!0),(mt&134217727)===0&&(Lt&134217727)===0||sn===null||pt(sn,K,ce,!1)}function Ku(n,e,t){var a=P;P|=2;var l=Of(),r=Df();(sn!==n||K!==e)&&(Tr=null,ja(n,e)),e=!1;var i=xn;n:do try{if(tn!==0&&X!==null){var s=X,c=se;switch(tn){case 8:Zu(),i=6;break n;case 3:case 2:case 9:case 6:ie.current===null&&(e=!0);var p=tn;if(tn=0,se=null,Ta(n,s,c,p),t&&xa){i=0;break n}break;default:p=tn,tn=0,se=null,Ta(n,s,c,p)}}Nh(),i=xn;break}catch(v){Mf(n,v)}while(!0);return e&&n.shellSuspendCounter++,qe=Ut=null,P=a,x.H=l,x.A=r,X===null&&(sn=null,K=0,Zl()),i}function Nh(){for(;X!==null;)Uf(X)}function Ah(n,e){var t=P;P|=2;var a=Of(),l=Df();sn!==n||K!==e?(Tr=null,jr=ee()+500,ja(n,e)):xa=Ha(n,e);n:do try{if(tn!==0&&X!==null){e=X;var r=se;e:switch(tn){case 1:tn=0,se=null,Ta(n,e,r,1);break;case 2:case 9:if(Qc(r)){tn=0,se=null,Hf(e);break}e=function(){tn!==2&&tn!==9||sn!==n||(tn=7),we(n)},r.then(e,e);break n;case 3:tn=7;break n;case 4:tn=5;break n;case 7:Qc(r)?(tn=0,se=null,Hf(e)):(tn=0,se=null,Ta(n,e,r,7));break;case 5:var i=null;switch(X.tag){case 26:i=X.memoizedState;case 5:case 27:var s=X;if(i?bm(i):s.stateNode.complete){tn=0,se=null;var c=s.sibling;if(c!==null)X=c;else{var p=s.return;p!==null?(X=p,Ar(p)):X=null}break e}}tn=0,se=null,Ta(n,e,r,5);break;case 6:tn=0,se=null,Ta(n,e,r,6);break;case 8:Zu(),xn=6;break n;default:throw Error(f(462))}}Eh();break}catch(v){Mf(n,v)}while(!0);return qe=Ut=null,x.H=a,x.A=l,P=t,X!==null?0:(sn=null,K=0,Zl(),xn)}function Eh(){for(;X!==null&&!$m();)Uf(X)}function Uf(n){var e=tf(n.alternate,n,Je);n.memoizedProps=n.pendingProps,e===null?Ar(n):X=e}function Hf(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=Fo(t,e,e.pendingProps,e.type,void 0,K);break;case 11:e=Fo(t,e,e.pendingProps,e.type.render,e.ref,K);break;case 5:su(e);default:lf(t,e),e=X=wc(e,Je),e=tf(t,e,Je)}n.memoizedProps=n.pendingProps,e===null?Ar(n):X=e}function Ta(n,e,t,a){qe=Ut=null,su(e),da=null,$a=0;var l=e.return;try{if(yh(n,l,e,t,K)){xn=1,hr(n,pe(t,n.current)),X=null;return}}catch(r){if(l!==null)throw X=l,r;xn=1,hr(n,pe(t,n.current)),X=null;return}e.flags&32768?(W||a===1?n=!0:xa||(K&536870912)!==0?n=!1:(ft=n=!0,(a===2||a===9||a===3||a===6)&&(a=ie.current,a!==null&&a.tag===13&&(a.flags|=16384))),Cf(e,n)):Ar(e)}function Ar(n){var e=n;do{if((e.flags&32768)!==0){Cf(e,ft);return}n=e.return;var t=bh(e.alternate,e,Je);if(t!==null){X=t;return}if(e=e.sibling,e!==null){X=e;return}X=e=n}while(e!==null);xn===0&&(xn=5)}function Cf(n,e){do{var t=xh(n.alternate,n);if(t!==null){t.flags&=32767,X=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){X=n;return}X=n=t}while(n!==null);xn=6,X=null}function Bf(n,e,t,a,l,r,i,s,c){n.cancelPendingCommit=null;do Er();while(Mn!==0);if((P&6)!==0)throw Error(f(327));if(e!==null){if(e===n.current)throw Error(f(177));if(r=e.lanes|e.childLanes,r|=Ci,ud(n,t,r,i,s,c),n===sn&&(X=sn=null,K=0),Sa=e,ht=n,We=t,ku=r,Xu=l,zf=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(n.callbackNode=null,n.callbackPriority=0,Dh(wl,function(){return Qf(),null})):(n.callbackNode=null,n.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=x.T,x.T=null,l=E.p,E.p=2,i=P,P|=4;try{_h(n,e,t)}finally{P=i,E.p=l,x.T=a}}Mn=1,Rf(),qf(),Yf()}}function Rf(){if(Mn===1){Mn=0;var n=ht,e=Sa,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=x.T,x.T=null;var a=E.p;E.p=2;var l=P;P|=4;try{gf(e,n);var r=rs,i=_c(n.containerInfo),s=r.focusedElem,c=r.selectionRange;if(i!==s&&s&&s.ownerDocument&&xc(s.ownerDocument.documentElement,s)){if(c!==null&&wi(s)){var p=c.start,v=c.end;if(v===void 0&&(v=p),"selectionStart"in s)s.selectionStart=p,s.selectionEnd=Math.min(v,s.value.length);else{var _=s.ownerDocument||document,y=_&&_.defaultView||window;if(y.getSelection){var g=y.getSelection(),M=s.textContent.length,C=Math.min(c.start,M),un=c.end===void 0?C:Math.min(c.end,M);!g.extend&&C>un&&(i=un,un=C,C=i);var d=bc(s,C),m=bc(s,un);if(d&&m&&(g.rangeCount!==1||g.anchorNode!==d.node||g.anchorOffset!==d.offset||g.focusNode!==m.node||g.focusOffset!==m.offset)){var h=_.createRange();h.setStart(d.node,d.offset),g.removeAllRanges(),C>un?(g.addRange(h),g.extend(m.node,m.offset)):(h.setEnd(m.node,m.offset),g.addRange(h))}}}}for(_=[],g=s;g=g.parentNode;)g.nodeType===1&&_.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<_.length;s++){var b=_[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}Gr=!!ls,rs=ls=null}finally{P=l,E.p=a,x.T=t}}n.current=e,Mn=2}}function qf(){if(Mn===2){Mn=0;var n=ht,e=Sa,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=x.T,x.T=null;var a=E.p;E.p=2;var l=P;P|=4;try{mf(n,e.alternate,e)}finally{P=l,E.p=a,x.T=t}}Mn=3}}function Yf(){if(Mn===4||Mn===3){Mn=0,Im();var n=ht,e=Sa,t=We,a=zf;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Mn=5:(Mn=0,Sa=ht=null,Gf(n,n.pendingLanes));var l=n.pendingLanes;if(l===0&&(dt=null),fi(t),e=e.stateNode,te&&typeof te.onCommitFiberRoot=="function")try{te.onCommitFiberRoot(Ua,e,void 0,(e.current.flags&128)===128)}catch{}if(a!==null){e=x.T,l=E.p,E.p=2,x.T=null;try{for(var r=n.onRecoverableError,i=0;i<a.length;i++){var s=a[i];r(s.value,{componentStack:s.stack})}}finally{x.T=e,E.p=l}}(We&3)!==0&&Er(),we(n),l=n.pendingLanes,(t&261930)!==0&&(l&42)!==0?n===Vu?hl++:(hl=0,Vu=n):hl=0,pl(0)}}function Gf(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,Wa(e)))}function Er(){return Rf(),qf(),Yf(),Qf()}function Qf(){if(Mn!==5)return!1;var n=ht,e=ku;ku=0;var t=fi(We),a=x.T,l=E.p;try{E.p=32>t?32:t,x.T=null,t=Xu,Xu=null;var r=ht,i=We;if(Mn=0,Sa=ht=null,We=0,(P&6)!==0)throw Error(f(331));var s=P;if(P|=4,Sf(r.current),bf(r,r.current,i,t),P=s,pl(0,!1),te&&typeof te.onPostCommitFiberRoot=="function")try{te.onPostCommitFiberRoot(Ua,r)}catch{}return!0}finally{E.p=l,x.T=a,Gf(n,e)}}function Lf(n,e,t){e=pe(t,e),e=ju(n.stateNode,e,2),n=ut(n,e,2),n!==null&&(Ca(n,2),we(n))}function an(n,e,t){if(n.tag===3)Lf(n,n,t);else for(;e!==null;){if(e.tag===3){Lf(e,n,t);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(dt===null||!dt.has(a))){n=pe(t,n),t=Lo(2),a=ut(e,t,2),a!==null&&(ko(t,a,e,n),Ca(a,2),we(a));break}}e=e.return}}function Ju(n,e,t){var a=n.pingCache;if(a===null){a=n.pingCache=new Th;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(t)||(Gu=!0,l.add(t),n=Mh.bind(null,n,e,t),e.then(n,n))}function Mh(n,e,t){var a=n.pingCache;a!==null&&a.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,sn===n&&(K&t)===t&&(xn===4||xn===3&&(K&62914560)===K&&300>ee()-Sr?(P&2)===0&&ja(n,0):Qu|=t,_a===K&&(_a=0)),we(n)}function kf(n,e){e===0&&(e=Cs()),n=wt(n,e),n!==null&&(Ca(n,e),we(n))}function wh(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),kf(n,t)}function Oh(n,e){var t=0;switch(n.tag){case 31:case 13:var a=n.stateNode,l=n.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=n.stateNode;break;case 22:a=n.stateNode._retryCache;break;default:throw Error(f(314))}a!==null&&a.delete(e),kf(n,t)}function Dh(n,e){return ui(n,e)}var Mr=null,za=null,Wu=!1,wr=!1,Fu=!1,yt=0;function we(n){n!==za&&n.next===null&&(za===null?Mr=za=n:za=za.next=n),wr=!0,Wu||(Wu=!0,Hh())}function pl(n,e){if(!Fu&&wr){Fu=!0;do for(var t=!1,a=Mr;a!==null;){if(n!==0){var l=a.pendingLanes;if(l===0)var r=0;else{var i=a.suspendedLanes,s=a.pingedLanes;r=(1<<31-ae(42|n)+1)-1,r&=l&~(i&~s),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,Kf(a,r))}else r=K,r=Hl(a,a===sn?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||Ha(a,r)||(t=!0,Kf(a,r));a=a.next}while(t);Fu=!1}}function Uh(){Xf()}function Xf(){wr=Wu=!1;var n=0;yt!==0&&Xh()&&(n=yt);for(var e=ee(),t=null,a=Mr;a!==null;){var l=a.next,r=Vf(a,e);r===0?(a.next=null,t===null?Mr=l:t.next=l,l===null&&(za=t)):(t=a,(n!==0||(r&3)!==0)&&(wr=!0)),a=l}Mn!==0&&Mn!==5||pl(n),yt!==0&&(yt=0)}function Vf(n,e){for(var t=n.suspendedLanes,a=n.pingedLanes,l=n.expirationTimes,r=n.pendingLanes&-62914561;0<r;){var i=31-ae(r),s=1<<i,c=l[i];c===-1?((s&t)===0||(s&a)!==0)&&(l[i]=id(s,e)):c<=e&&(n.expiredLanes|=s),r&=~s}if(e=sn,t=K,t=Hl(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a=n.callbackNode,t===0||n===e&&(tn===2||tn===9)||n.cancelPendingCommit!==null)return a!==null&&a!==null&&si(a),n.callbackNode=null,n.callbackPriority=0;if((t&3)===0||Ha(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(a!==null&&si(a),fi(t)){case 2:case 8:t=Us;break;case 32:t=wl;break;case 268435456:t=Hs;break;default:t=wl}return a=Zf.bind(null,n),t=ui(t,a),n.callbackPriority=e,n.callbackNode=t,e}return a!==null&&a!==null&&si(a),n.callbackPriority=2,n.callbackNode=null,2}function Zf(n,e){if(Mn!==0&&Mn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(Er()&&n.callbackNode!==t)return null;var a=K;return a=Hl(n,n===sn?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a===0?null:(Af(n,a,e),Vf(n,ee()),n.callbackNode!=null&&n.callbackNode===t?Zf.bind(null,n):null)}function Kf(n,e){if(Er())return null;Af(n,e,!0)}function Hh(){Zh(function(){(P&6)!==0?ui(Ds,Uh):Xf()})}function $u(){if(yt===0){var n=oa;n===0&&(n=Ol,Ol<<=1,(Ol&261888)===0&&(Ol=256)),yt=n}return yt}function Jf(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:ql(""+n)}function Wf(n,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,n.id&&t.setAttribute("form",n.id),e.parentNode.insertBefore(t,e),n=new FormData(n),t.parentNode.removeChild(t),n}function Ch(n,e,t,a,l){if(e==="submit"&&t&&t.stateNode===l){var r=Jf((l[Jn]||null).action),i=a.submitter;i&&(e=(e=i[Jn]||null)?Jf(e.formAction):i.getAttribute("formAction"),e!==null&&(r=e,i=null));var s=new Ll("action","action",null,a,l);n.push({event:s,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(yt!==0){var c=i?Wf(l,i):new FormData(l);gu(t,{pending:!0,data:c,method:l.method,action:r},null,c)}}else typeof r=="function"&&(s.preventDefault(),c=i?Wf(l,i):new FormData(l),gu(t,{pending:!0,data:c,method:l.method,action:r},r,c))},currentTarget:l}]})}}for(var Iu=0;Iu<Hi.length;Iu++){var Pu=Hi[Iu],Bh=Pu.toLowerCase(),Rh=Pu[0].toUpperCase()+Pu.slice(1);Se(Bh,"on"+Rh)}Se(Tc,"onAnimationEnd"),Se(zc,"onAnimationIteration"),Se(Nc,"onAnimationStart"),Se("dblclick","onDoubleClick"),Se("focusin","onFocus"),Se("focusout","onBlur"),Se(Pd,"onTransitionRun"),Se(nh,"onTransitionStart"),Se(eh,"onTransitionCancel"),Se(Ac,"onTransitionEnd"),Ft("onMouseEnter",["mouseout","mouseover"]),Ft("onMouseLeave",["mouseout","mouseover"]),Ft("onPointerEnter",["pointerout","pointerover"]),Ft("onPointerLeave",["pointerout","pointerover"]),Nt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Nt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Nt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Nt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Nt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Nt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qh=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl));function Ff(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var a=n[t],l=a.event;a=a.listeners;n:{var r=void 0;if(e)for(var i=a.length-1;0<=i;i--){var s=a[i],c=s.instance,p=s.currentTarget;if(s=s.listener,c!==r&&l.isPropagationStopped())break n;r=s,l.currentTarget=p;try{r(l)}catch(v){Vl(v)}l.currentTarget=null,r=c}else for(i=0;i<a.length;i++){if(s=a[i],c=s.instance,p=s.currentTarget,s=s.listener,c!==r&&l.isPropagationStopped())break n;r=s,l.currentTarget=p;try{r(l)}catch(v){Vl(v)}l.currentTarget=null,r=c}}}}function V(n,e){var t=e[mi];t===void 0&&(t=e[mi]=new Set);var a=n+"__bubble";t.has(a)||($f(e,n,2,!1),t.add(a))}function ns(n,e,t){var a=0;e&&(a|=4),$f(t,n,a,e)}var Or="_reactListening"+Math.random().toString(36).slice(2);function es(n){if(!n[Or]){n[Or]=!0,Ls.forEach(function(t){t!=="selectionchange"&&(qh.has(t)||ns(t,!1,n),ns(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Or]||(e[Or]=!0,ns("selectionchange",!1,e))}}function $f(n,e,t,a){switch(Nm(e)){case 2:var l=mp;break;case 8:l=dp;break;default:l=ys}t=l.bind(null,e,t,n),l=void 0,!_i||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?n.addEventListener(e,t,{capture:!0,passive:l}):n.addEventListener(e,t,!0):l!==void 0?n.addEventListener(e,t,{passive:l}):n.addEventListener(e,t,!1)}function ts(n,e,t,a,l){var r=a;if((e&1)===0&&(e&2)===0&&a!==null)n:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var s=a.stateNode.containerInfo;if(s===l)break;if(i===4)for(i=a.return;i!==null;){var c=i.tag;if((c===3||c===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;s!==null;){if(i=Kt(s),i===null)return;if(c=i.tag,c===5||c===6||c===26||c===27){a=r=i;continue n}s=s.parentNode}}a=a.return}nc(function(){var p=r,v=bi(t),_=[];n:{var y=Ec.get(n);if(y!==void 0){var g=Ll,M=n;switch(n){case"keypress":if(Gl(t)===0)break n;case"keydown":case"keyup":g=Od;break;case"focusin":M="focus",g=zi;break;case"focusout":M="blur",g=zi;break;case"beforeblur":case"afterblur":g=zi;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=ac;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=bd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Hd;break;case Tc:case zc:case Nc:g=Sd;break;case Ac:g=Bd;break;case"scroll":case"scrollend":g=gd;break;case"wheel":g=qd;break;case"copy":case"cut":case"paste":g=Td;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=rc;break;case"toggle":case"beforetoggle":g=Gd}var C=(e&4)!==0,un=!C&&(n==="scroll"||n==="scrollend"),d=C?y!==null?y+"Capture":null:y;C=[];for(var m=p,h;m!==null;){var b=m;if(h=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||h===null||d===null||(b=qa(m,d),b!=null&&C.push(gl(m,b,h))),un)break;m=m.return}0<C.length&&(y=new g(y,M,null,t,v),_.push({event:y,listeners:C}))}}if((e&7)===0){n:{if(y=n==="mouseover"||n==="pointerover",g=n==="mouseout"||n==="pointerout",y&&t!==vi&&(M=t.relatedTarget||t.fromElement)&&(Kt(M)||M[Zt]))break n;if((g||y)&&(y=v.window===v?v:(y=v.ownerDocument)?y.defaultView||y.parentWindow:window,g?(M=t.relatedTarget||t.toElement,g=p,M=M?Kt(M):null,M!==null&&(un=T(M),C=M.tag,M!==un||C!==5&&C!==27&&C!==6)&&(M=null)):(g=null,M=p),g!==M)){if(C=ac,b="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(C=rc,b="onPointerLeave",d="onPointerEnter",m="pointer"),un=g==null?y:Ra(g),h=M==null?y:Ra(M),y=new C(b,m+"leave",g,t,v),y.target=un,y.relatedTarget=h,b=null,Kt(v)===p&&(C=new C(d,m+"enter",M,t,v),C.target=h,C.relatedTarget=un,b=C),un=b,g&&M)e:{for(C=Yh,d=g,m=M,h=0,b=d;b;b=C(b))h++;b=0;for(var U=m;U;U=C(U))b++;for(;0<h-b;)d=C(d),h--;for(;0<b-h;)m=C(m),b--;for(;h--;){if(d===m||m!==null&&d===m.alternate){C=d;break e}d=C(d),m=C(m)}C=null}else C=null;g!==null&&If(_,y,g,C,!1),M!==null&&un!==null&&If(_,un,M,C,!0)}}n:{if(y=p?Ra(p):window,g=y.nodeName&&y.nodeName.toLowerCase(),g==="select"||g==="input"&&y.type==="file")var F=dc;else if(fc(y))if(hc)F=Fd;else{F=Jd;var D=Kd}else g=y.nodeName,!g||g.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?p&&gi(p.elementType)&&(F=dc):F=Wd;if(F&&(F=F(n,p))){mc(_,F,t,v);break n}D&&D(n,y,p),n==="focusout"&&p&&y.type==="number"&&p.memoizedProps.value!=null&&yi(y,"number",y.value)}switch(D=p?Ra(p):window,n){case"focusin":(fc(D)||D.contentEditable==="true")&&(ta=D,Oi=p,Za=null);break;case"focusout":Za=Oi=ta=null;break;case"mousedown":Di=!0;break;case"contextmenu":case"mouseup":case"dragend":Di=!1,Sc(_,t,v);break;case"selectionchange":if(Id)break;case"keydown":case"keyup":Sc(_,t,v)}var G;if(Ai)n:{switch(n){case"compositionstart":var J="onCompositionStart";break n;case"compositionend":J="onCompositionEnd";break n;case"compositionupdate":J="onCompositionUpdate";break n}J=void 0}else ea?cc(n,t)&&(J="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(J="onCompositionStart");J&&(ic&&t.locale!=="ko"&&(ea||J!=="onCompositionStart"?J==="onCompositionEnd"&&ea&&(G=ec()):(nt=v,Si="value"in nt?nt.value:nt.textContent,ea=!0)),D=Dr(p,J),0<D.length&&(J=new lc(J,n,null,t,v),_.push({event:J,listeners:D}),G?J.data=G:(G=oc(t),G!==null&&(J.data=G)))),(G=Ld?kd(n,t):Xd(n,t))&&(J=Dr(p,"onBeforeInput"),0<J.length&&(D=new lc("onBeforeInput","beforeinput",null,t,v),_.push({event:D,listeners:J}),D.data=G)),Ch(_,n,p,t,v)}Ff(_,e)})}function gl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Dr(n,e){for(var t=e+"Capture",a=[];n!==null;){var l=n,r=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||r===null||(l=qa(n,t),l!=null&&a.unshift(gl(n,l,r)),l=qa(n,e),l!=null&&a.push(gl(n,l,r))),n.tag===3)return a;n=n.return}return[]}function Yh(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function If(n,e,t,a,l){for(var r=e._reactName,i=[];t!==null&&t!==a;){var s=t,c=s.alternate,p=s.stateNode;if(s=s.tag,c!==null&&c===a)break;s!==5&&s!==26&&s!==27||p===null||(c=p,l?(p=qa(t,r),p!=null&&i.unshift(gl(t,p,c))):l||(p=qa(t,r),p!=null&&i.push(gl(t,p,c)))),t=t.return}i.length!==0&&n.push({event:e,listeners:i})}var Gh=/\r\n?/g,Qh=/\u0000|\uFFFD/g;function Pf(n){return(typeof n=="string"?n:""+n).replace(Gh,`
`).replace(Qh,"")}function nm(n,e){return e=Pf(e),Pf(n)===e}function rn(n,e,t,a,l,r){switch(t){case"children":typeof a=="string"?e==="body"||e==="textarea"&&a===""||It(n,a):(typeof a=="number"||typeof a=="bigint")&&e!=="body"&&It(n,""+a);break;case"className":Bl(n,"class",a);break;case"tabIndex":Bl(n,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Bl(n,t,a);break;case"style":Is(n,a,r);break;case"data":if(e!=="object"){Bl(n,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=ql(""+a),n.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(e!=="input"&&rn(n,e,"name",l.name,l,null),rn(n,e,"formEncType",l.formEncType,l,null),rn(n,e,"formMethod",l.formMethod,l,null),rn(n,e,"formTarget",l.formTarget,l,null)):(rn(n,e,"encType",l.encType,l,null),rn(n,e,"method",l.method,l,null),rn(n,e,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=ql(""+a),n.setAttribute(t,a);break;case"onClick":a!=null&&(n.onclick=He);break;case"onScroll":a!=null&&V("scroll",n);break;case"onScrollEnd":a!=null&&V("scrollend",n);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(f(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(f(60));n.innerHTML=t}}break;case"multiple":n.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":n.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){n.removeAttribute("xlink:href");break}t=ql(""+a),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,""+a):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":a===!0?n.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?n.setAttribute(t,a):n.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?n.removeAttribute(t):n.setAttribute(t,a);break;case"popover":V("beforetoggle",n),V("toggle",n),Cl(n,"popover",a);break;case"xlinkActuate":Ue(n,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ue(n,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Ue(n,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ue(n,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Ue(n,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ue(n,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Ue(n,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ue(n,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Ue(n,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Cl(n,"is",a);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=pd.get(t)||t,Cl(n,t,a))}}function as(n,e,t,a,l,r){switch(t){case"style":Is(n,a,r);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(f(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(f(60));n.innerHTML=t}}break;case"children":typeof a=="string"?It(n,a):(typeof a=="number"||typeof a=="bigint")&&It(n,""+a);break;case"onScroll":a!=null&&V("scroll",n);break;case"onScrollEnd":a!=null&&V("scrollend",n);break;case"onClick":a!=null&&(n.onclick=He);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ks.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),e=t.slice(2,l?t.length-7:void 0),r=n[Jn]||null,r=r!=null?r[t]:null,typeof r=="function"&&n.removeEventListener(e,r,l),typeof a=="function")){typeof r!="function"&&r!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(e,a,l);break n}t in n?n[t]=a:a===!0?n.setAttribute(t,""):Cl(n,t,a)}}}function Qn(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":V("error",n),V("load",n);var a=!1,l=!1,r;for(r in t)if(t.hasOwnProperty(r)){var i=t[r];if(i!=null)switch(r){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(f(137,e));default:rn(n,e,r,i,t,null)}}l&&rn(n,e,"srcSet",t.srcSet,t,null),a&&rn(n,e,"src",t.src,t,null);return;case"input":V("invalid",n);var s=r=i=l=null,c=null,p=null;for(a in t)if(t.hasOwnProperty(a)){var v=t[a];if(v!=null)switch(a){case"name":l=v;break;case"type":i=v;break;case"checked":c=v;break;case"defaultChecked":p=v;break;case"value":r=v;break;case"defaultValue":s=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(f(137,e));break;default:rn(n,e,a,v,t,null)}}Js(n,r,s,c,p,i,l,!1);return;case"select":V("invalid",n),a=i=r=null;for(l in t)if(t.hasOwnProperty(l)&&(s=t[l],s!=null))switch(l){case"value":r=s;break;case"defaultValue":i=s;break;case"multiple":a=s;default:rn(n,e,l,s,t,null)}e=r,t=i,n.multiple=!!a,e!=null?$t(n,!!a,e,!1):t!=null&&$t(n,!!a,t,!0);return;case"textarea":V("invalid",n),r=l=a=null;for(i in t)if(t.hasOwnProperty(i)&&(s=t[i],s!=null))switch(i){case"value":a=s;break;case"defaultValue":l=s;break;case"children":r=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(f(91));break;default:rn(n,e,i,s,t,null)}Fs(n,a,l,r);return;case"option":for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null)&&(c==="selected"?n.selected=a&&typeof a!="function"&&typeof a!="symbol":rn(n,e,c,a,t,null));return;case"dialog":V("beforetoggle",n),V("toggle",n),V("cancel",n),V("close",n);break;case"iframe":case"object":V("load",n);break;case"video":case"audio":for(a=0;a<yl.length;a++)V(yl[a],n);break;case"image":V("error",n),V("load",n);break;case"details":V("toggle",n);break;case"embed":case"source":case"link":V("error",n),V("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in t)if(t.hasOwnProperty(p)&&(a=t[p],a!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(f(137,e));default:rn(n,e,p,a,t,null)}return;default:if(gi(e)){for(v in t)t.hasOwnProperty(v)&&(a=t[v],a!==void 0&&as(n,e,v,a,t,void 0));return}}for(s in t)t.hasOwnProperty(s)&&(a=t[s],a!=null&&rn(n,e,s,a,t,null))}function Lh(n,e,t,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,r=null,i=null,s=null,c=null,p=null,v=null;for(g in t){var _=t[g];if(t.hasOwnProperty(g)&&_!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":c=_;default:a.hasOwnProperty(g)||rn(n,e,g,null,a,_)}}for(var y in a){var g=a[y];if(_=t[y],a.hasOwnProperty(y)&&(g!=null||_!=null))switch(y){case"type":r=g;break;case"name":l=g;break;case"checked":p=g;break;case"defaultChecked":v=g;break;case"value":i=g;break;case"defaultValue":s=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(f(137,e));break;default:g!==_&&rn(n,e,y,g,a,_)}}pi(n,i,s,c,p,v,r,l);return;case"select":g=i=s=y=null;for(r in t)if(c=t[r],t.hasOwnProperty(r)&&c!=null)switch(r){case"value":break;case"multiple":g=c;default:a.hasOwnProperty(r)||rn(n,e,r,null,a,c)}for(l in a)if(r=a[l],c=t[l],a.hasOwnProperty(l)&&(r!=null||c!=null))switch(l){case"value":y=r;break;case"defaultValue":s=r;break;case"multiple":i=r;default:r!==c&&rn(n,e,l,r,a,c)}e=s,t=i,a=g,y!=null?$t(n,!!t,y,!1):!!a!=!!t&&(e!=null?$t(n,!!t,e,!0):$t(n,!!t,t?[]:"",!1));return;case"textarea":g=y=null;for(s in t)if(l=t[s],t.hasOwnProperty(s)&&l!=null&&!a.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:rn(n,e,s,null,a,l)}for(i in a)if(l=a[i],r=t[i],a.hasOwnProperty(i)&&(l!=null||r!=null))switch(i){case"value":y=l;break;case"defaultValue":g=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(f(91));break;default:l!==r&&rn(n,e,i,l,a,r)}Ws(n,y,g);return;case"option":for(var M in t)y=t[M],t.hasOwnProperty(M)&&y!=null&&!a.hasOwnProperty(M)&&(M==="selected"?n.selected=!1:rn(n,e,M,null,a,y));for(c in a)y=a[c],g=t[c],a.hasOwnProperty(c)&&y!==g&&(y!=null||g!=null)&&(c==="selected"?n.selected=y&&typeof y!="function"&&typeof y!="symbol":rn(n,e,c,y,a,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var C in t)y=t[C],t.hasOwnProperty(C)&&y!=null&&!a.hasOwnProperty(C)&&rn(n,e,C,null,a,y);for(p in a)if(y=a[p],g=t[p],a.hasOwnProperty(p)&&y!==g&&(y!=null||g!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(f(137,e));break;default:rn(n,e,p,y,a,g)}return;default:if(gi(e)){for(var un in t)y=t[un],t.hasOwnProperty(un)&&y!==void 0&&!a.hasOwnProperty(un)&&as(n,e,un,void 0,a,y);for(v in a)y=a[v],g=t[v],!a.hasOwnProperty(v)||y===g||y===void 0&&g===void 0||as(n,e,v,y,a,g);return}}for(var d in t)y=t[d],t.hasOwnProperty(d)&&y!=null&&!a.hasOwnProperty(d)&&rn(n,e,d,null,a,y);for(_ in a)y=a[_],g=t[_],!a.hasOwnProperty(_)||y===g||y==null&&g==null||rn(n,e,_,y,a,g)}function em(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function kh(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],r=l.transferSize,i=l.initiatorType,s=l.duration;if(r&&s&&em(i)){for(i=0,s=l.responseEnd,a+=1;a<t.length;a++){var c=t[a],p=c.startTime;if(p>s)break;var v=c.transferSize,_=c.initiatorType;v&&em(_)&&(c=c.responseEnd,i+=v*(c<s?1:(s-p)/(c-p)))}if(--a,e+=8*(r+i)/(l.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var ls=null,rs=null;function Ur(n){return n.nodeType===9?n:n.ownerDocument}function tm(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function am(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function is(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var us=null;function Xh(){var n=window.event;return n&&n.type==="popstate"?n===us?!1:(us=n,!0):(us=null,!1)}var lm=typeof setTimeout=="function"?setTimeout:void 0,Vh=typeof clearTimeout=="function"?clearTimeout:void 0,rm=typeof Promise=="function"?Promise:void 0,Zh=typeof queueMicrotask=="function"?queueMicrotask:typeof rm<"u"?function(n){return rm.resolve(null).then(n).catch(Kh)}:lm;function Kh(n){setTimeout(function(){throw n})}function gt(n){return n==="head"}function im(n,e){var t=e,a=0;do{var l=t.nextSibling;if(n.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){n.removeChild(l),Ma(e);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")vl(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,vl(t);for(var r=t.firstChild;r;){var i=r.nextSibling,s=r.nodeName;r[Ba]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=i}}else t==="body"&&vl(n.ownerDocument.body);t=l}while(t);Ma(e)}function um(n,e){var t=n;n=0;do{var a=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=a}while(t)}function ss(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":ss(t),di(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function Jh(n,e,t,a){for(;n.nodeType===1;){var l=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(a){if(!n[Ba])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(r=n.getAttribute("rel"),r==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(r!==l.rel||n.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||n.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||n.getAttribute("title")!==(l.title==null?null:l.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(r=n.getAttribute("src"),(r!==(l.src==null?null:l.src)||n.getAttribute("type")!==(l.type==null?null:l.type)||n.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&r&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var r=l.name==null?null:""+l.name;if(l.type==="hidden"&&n.getAttribute("name")===r)return n}else return n;if(n=xe(n.nextSibling),n===null)break}return null}function Wh(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=xe(n.nextSibling),n===null))return null;return n}function sm(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=xe(n.nextSibling),n===null))return null;return n}function cs(n){return n.data==="$?"||n.data==="$~"}function os(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function Fh(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var a=function(){e(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),n._reactRetry=a}}function xe(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var fs=null;function cm(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return xe(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function om(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function fm(n,e,t){switch(e=Ur(t),n){case"html":if(n=e.documentElement,!n)throw Error(f(452));return n;case"head":if(n=e.head,!n)throw Error(f(453));return n;case"body":if(n=e.body,!n)throw Error(f(454));return n;default:throw Error(f(451))}}function vl(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);di(n)}var _e=new Map,mm=new Set;function Hr(n){return typeof n.getRootNode=="function"?n.getRootNode():n.nodeType===9?n:n.ownerDocument}var Fe=E.d;E.d={f:$h,r:Ih,D:Ph,C:np,L:ep,m:tp,X:lp,S:ap,M:rp};function $h(){var n=Fe.f(),e=zr();return n||e}function Ih(n){var e=Jt(n);e!==null&&e.tag===5&&e.type==="form"?Eo(e):Fe.r(n)}var Na=typeof document>"u"?null:document;function dm(n,e,t){var a=Na;if(a&&typeof e=="string"&&e){var l=de(e);l='link[rel="'+n+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),mm.has(l)||(mm.add(l),n={rel:n,crossOrigin:t,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),Qn(e,"link",n),Un(e),a.head.appendChild(e)))}}function Ph(n){Fe.D(n),dm("dns-prefetch",n,null)}function np(n,e){Fe.C(n,e),dm("preconnect",n,e)}function ep(n,e,t){Fe.L(n,e,t);var a=Na;if(a&&n&&e){var l='link[rel="preload"][as="'+de(e)+'"]';e==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+de(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+de(t.imageSizes)+'"]')):l+='[href="'+de(n)+'"]';var r=l;switch(e){case"style":r=Aa(n);break;case"script":r=Ea(n)}_e.has(r)||(n=A({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),_e.set(r,n),a.querySelector(l)!==null||e==="style"&&a.querySelector(bl(r))||e==="script"&&a.querySelector(xl(r))||(e=a.createElement("link"),Qn(e,"link",n),Un(e),a.head.appendChild(e)))}}function tp(n,e){Fe.m(n,e);var t=Na;if(t&&n){var a=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+de(a)+'"][href="'+de(n)+'"]',r=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ea(n)}if(!_e.has(r)&&(n=A({rel:"modulepreload",href:n},e),_e.set(r,n),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(xl(r)))return}a=t.createElement("link"),Qn(a,"link",n),Un(a),t.head.appendChild(a)}}}function ap(n,e,t){Fe.S(n,e,t);var a=Na;if(a&&n){var l=Wt(a).hoistableStyles,r=Aa(n);e=e||"default";var i=l.get(r);if(!i){var s={loading:0,preload:null};if(i=a.querySelector(bl(r)))s.loading=5;else{n=A({rel:"stylesheet",href:n,"data-precedence":e},t),(t=_e.get(r))&&ms(n,t);var c=i=a.createElement("link");Un(c),Qn(c,"link",n),c._p=new Promise(function(p,v){c.onload=p,c.onerror=v}),c.addEventListener("load",function(){s.loading|=1}),c.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Cr(i,e,a)}i={type:"stylesheet",instance:i,count:1,state:s},l.set(r,i)}}}function lp(n,e){Fe.X(n,e);var t=Na;if(t&&n){var a=Wt(t).hoistableScripts,l=Ea(n),r=a.get(l);r||(r=t.querySelector(xl(l)),r||(n=A({src:n,async:!0},e),(e=_e.get(l))&&ds(n,e),r=t.createElement("script"),Un(r),Qn(r,"link",n),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function rp(n,e){Fe.M(n,e);var t=Na;if(t&&n){var a=Wt(t).hoistableScripts,l=Ea(n),r=a.get(l);r||(r=t.querySelector(xl(l)),r||(n=A({src:n,async:!0,type:"module"},e),(e=_e.get(l))&&ds(n,e),r=t.createElement("script"),Un(r),Qn(r,"link",n),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function hm(n,e,t,a){var l=(l=$e.current)?Hr(l):null;if(!l)throw Error(f(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=Aa(t.href),t=Wt(l).hoistableStyles,a=t.get(e),a||(a={type:"style",instance:null,count:0,state:null},t.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=Aa(t.href);var r=Wt(l).hoistableStyles,i=r.get(n);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(n,i),(r=l.querySelector(bl(n)))&&!r._p&&(i.instance=r,i.state.loading=5),_e.has(n)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},_e.set(n,t),r||ip(l,n,t,i.state))),e&&a===null)throw Error(f(528,""));return i}if(e&&a!==null)throw Error(f(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Ea(t),t=Wt(l).hoistableScripts,a=t.get(e),a||(a={type:"script",instance:null,count:0,state:null},t.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(f(444,n))}}function Aa(n){return'href="'+de(n)+'"'}function bl(n){return'link[rel="stylesheet"]['+n+"]"}function pm(n){return A({},n,{"data-precedence":n.precedence,precedence:null})}function ip(n,e,t,a){n.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=n.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),Qn(e,"link",t),Un(e),n.head.appendChild(e))}function Ea(n){return'[src="'+de(n)+'"]'}function xl(n){return"script[async]"+n}function ym(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var a=n.querySelector('style[data-href~="'+de(t.href)+'"]');if(a)return e.instance=a,Un(a),a;var l=A({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(n.ownerDocument||n).createElement("style"),Un(a),Qn(a,"style",l),Cr(a,t.precedence,n),e.instance=a;case"stylesheet":l=Aa(t.href);var r=n.querySelector(bl(l));if(r)return e.state.loading|=4,e.instance=r,Un(r),r;a=pm(t),(l=_e.get(l))&&ms(a,l),r=(n.ownerDocument||n).createElement("link"),Un(r);var i=r;return i._p=new Promise(function(s,c){i.onload=s,i.onerror=c}),Qn(r,"link",a),e.state.loading|=4,Cr(r,t.precedence,n),e.instance=r;case"script":return r=Ea(t.src),(l=n.querySelector(xl(r)))?(e.instance=l,Un(l),l):(a=t,(l=_e.get(r))&&(a=A({},t),ds(a,l)),n=n.ownerDocument||n,l=n.createElement("script"),Un(l),Qn(l,"link",a),n.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(f(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Cr(a,t.precedence,n));return e.instance}function Cr(n,e,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,r=l,i=0;i<a.length;i++){var s=a[i];if(s.dataset.precedence===e)r=s;else if(r!==l)break}r?r.parentNode.insertBefore(n,r.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function ms(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function ds(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var Br=null;function gm(n,e,t){if(Br===null){var a=new Map,l=Br=new Map;l.set(t,a)}else l=Br,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(n))return a;for(a.set(n,null),t=t.getElementsByTagName(n),l=0;l<t.length;l++){var r=t[l];if(!(r[Ba]||r[Rn]||n==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var i=r.getAttribute(e)||"";i=n+i;var s=a.get(i);s?s.push(r):a.set(i,[r])}}return a}function vm(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function up(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(n=e.disabled,typeof e.precedence=="string"&&n==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function bm(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function sp(n,e,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=Aa(a.href),r=e.querySelector(bl(l));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=Rr.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=r,Un(r);return}r=e.ownerDocument||e,a=pm(a),(l=_e.get(l))&&ms(a,l),r=r.createElement("link"),Un(r);var i=r;i._p=new Promise(function(s,c){i.onload=s,i.onerror=c}),Qn(r,"link",a),t.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=Rr.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var hs=0;function cp(n,e){return n.stylesheets&&n.count===0&&Yr(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var a=setTimeout(function(){if(n.stylesheets&&Yr(n,n.stylesheets),n.unsuspend){var r=n.unsuspend;n.unsuspend=null,r()}},6e4+e);0<n.imgBytes&&hs===0&&(hs=62500*kh());var l=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&Yr(n,n.stylesheets),n.unsuspend)){var r=n.unsuspend;n.unsuspend=null,r()}},(n.imgBytes>hs?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Rr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Yr(this,this.stylesheets);else if(this.unsuspend){var n=this.unsuspend;this.unsuspend=null,n()}}}var qr=null;function Yr(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,qr=new Map,e.forEach(op,n),qr=null,Rr.call(n))}function op(n,e){if(!(e.state.loading&4)){var t=qr.get(n);if(t)var a=t.get(null);else{t=new Map,qr.set(n,t);for(var l=n.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<l.length;r++){var i=l[r];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(t.set(i.dataset.precedence,i),a=i)}a&&t.set(null,a)}l=e.instance,i=l.getAttribute("data-precedence"),r=t.get(i)||a,r===a&&t.set(null,l),t.set(i,l),this.count++,a=Rr.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),r?r.parentNode.insertBefore(l,r.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(l,n.firstChild)),e.state.loading|=4}}var _l={$$typeof:nn,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function fp(n,e,t,a,l,r,i,s,c){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ci(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ci(0),this.hiddenUpdates=ci(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=r,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function xm(n,e,t,a,l,r,i,s,c,p,v,_){return n=new fp(n,e,t,i,c,p,v,_,s),e=1,r===!0&&(e|=24),r=re(3,null,null,e),n.current=r,r.stateNode=n,e=Ki(),e.refCount++,n.pooledCache=e,e.refCount++,r.memoizedState={element:a,isDehydrated:t,cache:e},$i(r),n}function _m(n){return n?(n=ra,n):ra}function Sm(n,e,t,a,l,r){l=_m(l),a.context===null?a.context=l:a.pendingContext=l,a=it(e),a.payload={element:t},r=r===void 0?null:r,r!==null&&(a.callback=r),t=ut(n,a,e),t!==null&&(ne(t,n,e),Pa(t,n,e))}function jm(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function ps(n,e){jm(n,e),(n=n.alternate)&&jm(n,e)}function Tm(n){if(n.tag===13||n.tag===31){var e=wt(n,67108864);e!==null&&ne(e,n,67108864),ps(n,67108864)}}function zm(n){if(n.tag===13||n.tag===31){var e=oe();e=oi(e);var t=wt(n,e);t!==null&&ne(t,n,e),ps(n,e)}}var Gr=!0;function mp(n,e,t,a){var l=x.T;x.T=null;var r=E.p;try{E.p=2,ys(n,e,t,a)}finally{E.p=r,x.T=l}}function dp(n,e,t,a){var l=x.T;x.T=null;var r=E.p;try{E.p=8,ys(n,e,t,a)}finally{E.p=r,x.T=l}}function ys(n,e,t,a){if(Gr){var l=gs(a);if(l===null)ts(n,e,a,Qr,t),Am(n,a);else if(pp(l,n,e,t,a))a.stopPropagation();else if(Am(n,a),e&4&&-1<hp.indexOf(n)){for(;l!==null;){var r=Jt(l);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var i=zt(r.pendingLanes);if(i!==0){var s=r;for(s.pendingLanes|=2,s.entangledLanes|=2;i;){var c=1<<31-ae(i);s.entanglements[1]|=c,i&=~c}we(r),(P&6)===0&&(jr=ee()+500,pl(0))}}break;case 31:case 13:s=wt(r,2),s!==null&&ne(s,r,2),zr(),ps(r,2)}if(r=gs(a),r===null&&ts(n,e,a,Qr,t),r===l)break;l=r}l!==null&&a.stopPropagation()}else ts(n,e,a,null,t)}}function gs(n){return n=bi(n),vs(n)}var Qr=null;function vs(n){if(Qr=null,n=Kt(n),n!==null){var e=T(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=w(e),n!==null)return n;n=null}else if(t===31){if(n=R(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return Qr=n,null}function Nm(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pm()){case Ds:return 2;case Us:return 8;case wl:case nd:return 32;case Hs:return 268435456;default:return 32}default:return 32}}var bs=!1,vt=null,bt=null,xt=null,Sl=new Map,jl=new Map,_t=[],hp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Am(n,e){switch(n){case"focusin":case"focusout":vt=null;break;case"dragenter":case"dragleave":bt=null;break;case"mouseover":case"mouseout":xt=null;break;case"pointerover":case"pointerout":Sl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":jl.delete(e.pointerId)}}function Tl(n,e,t,a,l,r){return n===null||n.nativeEvent!==r?(n={blockedOn:e,domEventName:t,eventSystemFlags:a,nativeEvent:r,targetContainers:[l]},e!==null&&(e=Jt(e),e!==null&&Tm(e)),n):(n.eventSystemFlags|=a,e=n.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),n)}function pp(n,e,t,a,l){switch(e){case"focusin":return vt=Tl(vt,n,e,t,a,l),!0;case"dragenter":return bt=Tl(bt,n,e,t,a,l),!0;case"mouseover":return xt=Tl(xt,n,e,t,a,l),!0;case"pointerover":var r=l.pointerId;return Sl.set(r,Tl(Sl.get(r)||null,n,e,t,a,l)),!0;case"gotpointercapture":return r=l.pointerId,jl.set(r,Tl(jl.get(r)||null,n,e,t,a,l)),!0}return!1}function Em(n){var e=Kt(n.target);if(e!==null){var t=T(e);if(t!==null){if(e=t.tag,e===13){if(e=w(t),e!==null){n.blockedOn=e,Gs(n.priority,function(){zm(t)});return}}else if(e===31){if(e=R(t),e!==null){n.blockedOn=e,Gs(n.priority,function(){zm(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Lr(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=gs(n.nativeEvent);if(t===null){t=n.nativeEvent;var a=new t.constructor(t.type,t);vi=a,t.target.dispatchEvent(a),vi=null}else return e=Jt(t),e!==null&&Tm(e),n.blockedOn=t,!1;e.shift()}return!0}function Mm(n,e,t){Lr(n)&&t.delete(e)}function yp(){bs=!1,vt!==null&&Lr(vt)&&(vt=null),bt!==null&&Lr(bt)&&(bt=null),xt!==null&&Lr(xt)&&(xt=null),Sl.forEach(Mm),jl.forEach(Mm)}function kr(n,e){n.blockedOn===e&&(n.blockedOn=null,bs||(bs=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,yp)))}var Xr=null;function wm(n){Xr!==n&&(Xr=n,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Xr===n&&(Xr=null);for(var e=0;e<n.length;e+=3){var t=n[e],a=n[e+1],l=n[e+2];if(typeof a!="function"){if(vs(a||t)===null)continue;break}var r=Jt(t);r!==null&&(n.splice(e,3),e-=3,gu(r,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function Ma(n){function e(c){return kr(c,n)}vt!==null&&kr(vt,n),bt!==null&&kr(bt,n),xt!==null&&kr(xt,n),Sl.forEach(e),jl.forEach(e);for(var t=0;t<_t.length;t++){var a=_t[t];a.blockedOn===n&&(a.blockedOn=null)}for(;0<_t.length&&(t=_t[0],t.blockedOn===null);)Em(t),t.blockedOn===null&&_t.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],r=t[a+1],i=l[Jn]||null;if(typeof r=="function")i||wm(t);else if(i){var s=null;if(r&&r.hasAttribute("formAction")){if(l=r,i=r[Jn]||null)s=i.formAction;else if(vs(l)!==null)continue}else s=i.action;typeof s=="function"?t[a+1]=s:(t.splice(a,3),a-=3),wm(t)}}}function Om(){function n(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function xs(n){this._internalRoot=n}Vr.prototype.render=xs.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(f(409));var t=e.current,a=oe();Sm(t,a,n,e,null,null)},Vr.prototype.unmount=xs.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Sm(n.current,2,null,n,null,null),zr(),e[Zt]=null}};function Vr(n){this._internalRoot=n}Vr.prototype.unstable_scheduleHydration=function(n){if(n){var e=Ys();n={blockedOn:null,target:n,priority:e};for(var t=0;t<_t.length&&e!==0&&e<_t[t].priority;t++);_t.splice(t,0,n),t===0&&Em(n)}};var Dm=z.version;if(Dm!=="19.2.4")throw Error(f(527,Dm,"19.2.4"));E.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(f(188)):(n=Object.keys(n).join(","),Error(f(268,n)));return n=H(e),n=n!==null?Z(n):null,n=n===null?null:n.stateNode,n};var gp={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:x,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zr.isDisabled&&Zr.supportsFiber)try{Ua=Zr.inject(gp),te=Zr}catch{}}return zl.createRoot=function(n,e){if(!j(n))throw Error(f(299));var t=!1,a="",l=qo,r=Yo,i=Go;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(r=e.onCaughtError),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=xm(n,1,!1,null,null,t,a,null,l,r,i,Om),n[Zt]=e.current,es(n),new xs(e)},zl.hydrateRoot=function(n,e,t){if(!j(n))throw Error(f(299));var a=!1,l="",r=qo,i=Yo,s=Go,c=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError),t.formState!==void 0&&(c=t.formState)),e=xm(n,1,!0,e,t??null,a,l,c,r,i,s,Om),e.context=_m(null),t=e.current,a=oe(),a=oi(a),l=it(a),l.callback=null,ut(t,l,a),t=a,e.current.lanes=t,Ca(e,t),we(e),n[Zt]=e.current,es(n),new Vr(e)},zl.version="19.2.4",zl}var Ym;function Lp(){if(Ym)return _s.exports;Ym=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(z){console.error(z)}}return o(),_s.exports=Qp(),_s.exports}var kp=Lp();const Xp={siteTitle:"Aitenry · 写代码，也写生活",navigation:{home:"首页",diaries:"日记",articles:"文章",photos:"相册",reading:"书单",tools:"工具箱",search:"搜索",typeToSearch:"输入关键词，搜索文章与日记…",startTypingToSearch:"开始输入以搜索",noArticlesFound:"没有找到相关内容",tryADifferentSearchTerm:"换个关键词试试",toggleTheme:"切换主题",skip:"跳到主内容",kbdHint:"↑↓ 选择 · ⏎ 打开 · ESC 关闭"},notFound:{title:"页面不存在",desc:"你访问的页面不存在或已被移除。",back:"返回首页"},common:{back:"返回",copy:"复制",copied:"已复制",copyCode:"复制代码",publishedOn:"发布于",words:"字",minRead:"分钟",backToArticles:"返回文章",backToDiaries:"返回日记",readMore:"阅读全文",readDiary:"阅读日记",backToTop:"回到顶部",prev:"上一篇",next:"下一篇",tableOfContents:"目录",all:"全部",reading:"阅读进度"},articleNotFound:{title:"文章不存在",desc:"这篇文章可能已被移除，或链接有误。",back:"返回文章"},diaryNotFound:{title:"日记不存在",desc:"这篇日记可能已被移除，或链接有误。",back:"返回日记"},home:{headline1:"写代码，",headline2:"也写生活",roles:"全栈开发者 · 产品设计师 · 开源贡献者",nowPrefix:"现在：正在构建",nowTarget:"RytenBench",ctaArticles:"阅读文章",ctaProjects:"查看项目",statsArticles:"篇文章",statsDiaries:"篇日记",statsProjects:"开源项目",statsSkills:"项技术栈",scroll:"向下滚动",marquee:["全栈开发","AI 应用","开源","TypeScript","Java","Vue","写作","设计","阅读","折腾","咖啡","凌晨"]},about:{eyebrow:"关于",title:"关于我",meta:["坐标 · 中国","状态 · 持续构建中","现在 · RytenBench"],desc1:"我是一名专注于 AI 与 Web 技术融合的开发者，正在构建智能系统与 AI 驱动的应用。相信技术能创造更美好的未来，也相信代码之外还有生活。",desc2:"热衷探索技术前沿，关注 AI 在信息管理领域的落地。注重代码质量与用户体验，追求简单而高效的解决方案——这也是我写每一行代码的标准。",quote:"衡量生命的尺度是思想和行为，而不是时间。",tags:["AI 应用","Web 全栈","开源","设计"]},skills:{eyebrow:"技术栈",title:"技术栈"},projects:{eyebrow:"项目",title:"开源项目",iimsDescription:"AI 驱动的智能信息管理平台（已被收购）",rytenDescription:"轻量级个人 AI 工作台",latticeDescription:"统一消息传输平台：多协议接入、离线补投、高可用部署",viewProject:"查看项目",noRepo:"仓库已关闭",statusActive:"开发中",statusAcquired:"已收购 · 停止更新"},articles:{eyebrow:"文章",title:"文章",total:"篇"},diaries:{eyebrow:"日记",title:"日记",total:"篇"},photos:{eyebrow:"相册",title:"照片",total:"张",all:"全部",travel:"旅行",pet:"宠物",lightbox:"照片查看器",close:"关闭",prev:"上一张",next:"下一张",kbdHint:"← → 切换 · ESC 关闭",featured:"精选",autoplayHint:"悬停暂停 · 点击查看",viewHint:"查看大图",statPhotos:"张照片",statSeries:"个系列",statShotOn:"拍摄于"},reading:{eyebrow:"书单",title:"在读的书",total:"本",statusReading:"在读",statusRead:"已读",statusWant:"想读"},tools:{eyebrow:"工具箱",title:"常用工具",total:"件",visit:"访问"},footer:{eyebrow:"未完待续",closing:"保持好奇，继续折腾。",rights:"保留所有权利"}},Vp={siteTitle:"Aitenry · Write code, live a life",navigation:{home:"Home",diaries:"Diaries",articles:"Articles",photos:"Photos",reading:"Reading",tools:"Toolbox",search:"Search",typeToSearch:"Search articles & diaries…",startTypingToSearch:"Start typing to search",noArticlesFound:"Nothing found",tryADifferentSearchTerm:"Try another keyword",toggleTheme:"Toggle theme",skip:"Skip to content",kbdHint:"↑↓ navigate · ⏎ open · ESC close"},notFound:{title:"Page not found",desc:"The page you are looking for does not exist or has been removed.",back:"Back to Home"},common:{back:"Back",copy:"Copy",copied:"Copied",copyCode:"Copy code",publishedOn:"Published on",words:"words",minRead:"min",backToArticles:"Back to Articles",backToDiaries:"Back to Diaries",readMore:"Read more",readDiary:"Read diary",backToTop:"Back to top",prev:"Previous",next:"Next",tableOfContents:"Contents",all:"All",reading:"Reading"},articleNotFound:{title:"Article not found",desc:"This article may have been removed, or the link is broken.",back:"Back to Articles"},diaryNotFound:{title:"Diary not found",desc:"This diary may have been removed, or the link is broken.",back:"Back to Diaries"},home:{headline1:"Write code,",headline2:"live a life",roles:"Full-Stack Developer · Product Designer · Open-Source Contributor",nowPrefix:"NOW: Building",nowTarget:"RytenBench",ctaArticles:"Read Articles",ctaProjects:"View Projects",statsArticles:"Articles",statsDiaries:"Diaries",statsProjects:"Projects",statsSkills:"Skills",scroll:"Scroll",marquee:["FULL-STACK","AI APPS","OPEN SOURCE","TYPESCRIPT","JAVA","VUE","WRITING","DESIGN","READING","HACKING","COFFEE","MIDNIGHT"]},about:{eyebrow:"About",title:"About Me",meta:["Location · China","Status · Building","Now · RytenBench"],desc1:"A developer focused on blending AI with the web, building intelligent systems and AI-powered applications. I believe technology can create a better future — and that there is more to life than code.",desc2:"I explore the technical frontier, especially how AI lands in information management. I care about code quality and user experience, always chasing simple yet efficient solutions.",quote:"Life is measured by thought and action, not by time.",tags:["AI Apps","Web Full-Stack","Open Source","Design"]},skills:{eyebrow:"Stack",title:"Tech Stack"},projects:{eyebrow:"Projects",title:"Open Source",iimsDescription:"AI-powered intelligent information management platform (acquired)",rytenDescription:"Lightweight personal AI workbench",latticeDescription:"Unified message transport: multi-protocol ingress, offline redelivery, HA deployment",viewProject:"View project",noRepo:"Repository closed",statusActive:"Active",statusAcquired:"Acquired"},articles:{eyebrow:"Articles",title:"Articles",total:"TOTAL"},diaries:{eyebrow:"Diaries",title:"Diaries",total:"TOTAL"},photos:{eyebrow:"Gallery",title:"Photos",total:"PHOTOS",all:"All",travel:"Travel",pet:"Pets",lightbox:"Photo viewer",close:"Close",prev:"Previous",next:"Next",kbdHint:"← → navigate · ESC close",featured:"Featured",autoplayHint:"Hover to pause · Click to view",viewHint:"View Large",statPhotos:"PHOTOS",statSeries:"SERIES",statShotOn:"SHOT ON"},reading:{eyebrow:"Reading",title:"Reading List",total:"BOOKS",statusReading:"Reading",statusRead:"Read",statusWant:"To Read"},tools:{eyebrow:"Toolbox",title:"Toolbox",total:"TOOLS",visit:"Visit"},footer:{eyebrow:"TO BE CONTINUED",closing:"Stay curious, keep building.",rights:"All rights reserved"}},Zp=()=>(navigator.language||navigator.userLanguage||"zh").startsWith("zh")?"zh":"en";Sp.use(jp).init({resources:{zh:{translation:Xp},en:{translation:Vp}},lng:Zp(),fallbackLng:"zh",interpolation:{escapeValue:!1}});const Kp="modulepreload",Jp=function(o){return"/"+o},Gm={},Km=function(z,S,f){let j=Promise.resolve();if(S&&S.length>0){let q=function(H){return Promise.all(H.map(Z=>Promise.resolve(Z).then(A=>({status:"fulfilled",value:A}),A=>({status:"rejected",reason:A}))))};document.getElementsByTagName("link");const w=document.querySelector("meta[property=csp-nonce]"),R=w?.nonce||w?.getAttribute("nonce");j=q(S.map(H=>{if(H=Jp(H),H in Gm)return;Gm[H]=!0;const Z=H.endsWith(".css"),A=Z?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${H}"]${A}`))return;const N=document.createElement("link");if(N.rel=Z?"stylesheet":Kp,Z||(N.as="script"),N.crossOrigin="",N.href=H,R&&N.setAttribute("nonce",R),document.head.appendChild(N),Z)return new Promise((I,cn)=>{N.addEventListener("load",I),N.addEventListener("error",()=>cn(new Error(`Unable to preload CSS for ${H}`)))})}))}function T(w){const R=new Event("vite:preloadError",{cancelable:!0});if(R.payload=w,window.dispatchEvent(R),!R.defaultPrevented)throw w}return j.then(w=>{for(const R of w||[])R.status==="rejected"&&T(R.reason);return z().catch(T)})},Wp='## 分支命名前缀及含义\r\n\r\n| 前缀          | 全称            | 用途             | 示例                                              |\r\n|-------------|---------------|----------------|-------------------------------------------------|\r\n| `feat/`     | feature       | 新功能开发          | `feat/user-auth`, `feat/payment-gateway`        |\r\n| `fix/`      | fix           | Bug 修复         | `fix/login-error`, `fix/null-pointer`           |\r\n| `release/`  | release       | 版本发布准备         | `release/v2.1.0`, `release/2024-q1`             |\r\n| `hotfix/`   | hotfix        | 紧急线上修复         | `hotfix/prod-crash`, `hotfix/security-patch`    |\r\n| `refactor/` | refactor      | 代码重构（不改功能）     | `refactor/api-client`, `refactor/db-layer`      |\r\n| `style/`    | style         | 代码格式调整（空格、分号等） | `style/lint-fix`, `style/format-code`           |\r\n| `docs/`     | documentation | 文档更新           | `docs/readme-update`, `docs/api-docs`           |\r\n| `test/`     | test          | 测试相关           | `test/unit-tests`, `test/e2e-coverage`          |\r\n| `chore/`    | chore         | 构建/工具/依赖更新     | `chore/upgrade-deps`, `chore/ci-config`         |\r\n| `perf/`     | performance   | 性能优化           | `perf/query-optimization`, `perf/image-loading` |\r\n| `ci/`       | ci/cd         | CI/CD 配置       | `ci/github-actions`, `ci/deployment-pipeline`   |\r\n| `build/`    | build         | 构建系统/编译相关      | `build/webpack-config`, `build/dockerfile`      |\r\n\r\n---\r\n\r\n## 实际工作流示例\r\n\r\n### 开发新功能（Jira 集成）\r\n\r\n```bash\r\n# 1. 同步主干\r\ngit checkout main && git pull\r\n\r\n# 2. 创建分支（含任务 ID）\r\ngit checkout -b feat/PROJ-456-add-search-bar\r\n\r\n# 3. 开发并提交（提交信息也用相同规范）\r\ngit commit -m "feat(search): add keyword search bar"\r\ngit commit -m "test(search): add unit tests for search"\r\n\r\n# 4. 推送并创建 PR\r\ngit push -u origin feat/PROJ-456-add-search-bar\r\n# → GitHub/GitLab 会自动识别类型并打标签\r\n```\r\n\r\n### 紧急线上修复\r\n\r\n```bash\r\ngit checkout main && git pull\r\ngit checkout -b fix/PROJ-789-payment-failure\r\n\r\n# 修复后提交\r\ngit commit -m "fix(payment): handle null response from gateway"\r\n\r\n# PR 到 main，快速审批合并\r\ngit push origin fix/PROJ-789-payment-failure\r\n```\r\n\r\n### 准备发布\r\n\r\n```bash\r\n# 从 main 创建发布分支\r\ngit checkout main && git pull\r\ngit checkout -b release/v2.1.0\r\n\r\n# 进行最后测试、更新版本号、CHANGELOG\r\ngit commit -m "chore(release): bump version to 2.1.0"\r\ngit commit -m "docs(changelog): update for v2.1.0"\r\n\r\n# 合并到 main 并打 Tag\r\ngit checkout main\r\ngit merge --no-ff release/v2.1.0\r\ngit tag -a v2.1.0 -m "Release v2.1.0"\r\ngit push origin main --tags\r\n\r\n# （可选）合并到 develop（如果使用 Git Flow）\r\n```\r\n\r\n---',Fp=`## #规范代码格式\r
\r
当学习的程序越来越复杂，就需要一些代码格式设置约定来规范代码，提高代码的可读性...\r
\r
【PEP 8】：[PEP 8 – Style Guide for Python Code | peps.python.org](https://peps.python.org/pep-0008/)\r
\r
- 缩进：【PEP 8】建议每一级缩进都使用四个空格，即一个tab键，这既可以提高可读性，又留下了足够的多级缩进空间，缩进体现了上下代码之间的从属关系；\r
- 行长：建议每行不超过80字符，最初制定这样的指南时，是因为在大多数的计算机中，终端窗口每一行只能容纳79个字符；【PEP\r
  8】建议注释的行长都不超过72字符，因为有一些工具为大型项目自动生成文档时，会在注释开头添加格式化字符;\r
- 空行：要将不同的方法或者不同的部分隔开，都可以使用空行，但不能滥用；\r
\r
**注意：Python解释器根据水平缩进情况来解读代码，但不关心垂直间距...**\r
\r
------\r
\r
## 1. 变量与简单数据类型\r
\r
要注意变量的命名规范，避免出现命名错误.\r
\r
- 变量名只能包含字母、数字和下划线：变量名可以以字母或下划线开头，但是不能以数字开头；\r
- 变量名不能包含空格，但可以使用下划线来分隔其中的单词；\r
- 不要将Python关键字和函数名用做变量名；\r
- 变量名的命名应该简短又具有描述性；\r
- Python应该使用小写来命名变量，虽然不会导致错误，但是为了命名规范；\r
\r
------\r
\r
### 1.1 String\r
\r
字符串就是一系列的字符，在Python中，用引号扩起的都是字符串其中的引号可以是单引号，也可以是双引号.\r
\r
\`\`\`python\r
print("This is a String...")\r
print('This is a String...')\r
print('I told my friend, "Python is my favorite language!"')\r
print("The lanugage 'Python' is named after Monty Python, not the snake.")\r
print("One of Python's strengths is its diverse and supportive community.")\r
\`\`\`\r
\r
| 函数           | 作用                                                                                         |\r
|--------------|--------------------------------------------------------------------------------------------|\r
| title(  )    | 首字母以大写的方式显示每一个单词，即将每一个单词的首字母改成大写：【'line one'】>【'Line One'】                                 |\r
| upper(  )    | 将全部字母转换成大写：【'Luo'】>【'LUO'】                                                                 |\r
| lower(  )    | 将全部字母转换成小写：【'Luo'】>【'luo'】                                                                 |\r
| lstrip(  )   | 删除字符串开头的多余空白字符：【' python'】>【'python'】                                                      |\r
| rstrip(  )   | 删除字符串末尾的多余空白字符：【'python '】>【'python'】                                                      |\r
| strip(  )    | 同时剔除字符串两端的空白字符：【' python '】>【'python'】                                                     |\r
| format(name) | 放入参数name，通过占位符注入到字符串里面："Hello {}, would you like to learn some Python today?".format(name) |\r
\r
| 符号 | 作用                         |\r
|----|----------------------------|\r
| \\n | 换行                         |\r
| \\t | 转义字符，相当于一个tap键，通常宽度相当于8个空格 |\r
\r
\`\`\`python\r
# 替换人名的形式，以小写、大写、首字母大写的方式显示人名\r
def method(name):\r
    print("Hello {}, would you like to learn some Python today?".format(name))\r
\r
\r
if __name__ == '__main__':\r
    method("Eddie".title())\r
    method("Eddie".upper())\r
    method("Eddie".lower())\r
\r
\`\`\`\r
\r
1. f-string 是指以 f ' '开头的字符串，其中以 '{}' 包含的表达式会进行值替换.\r
\r
   \`\`\`python\r
   # 替换人名的形式，以小写、大写、首字母大写的方式显示人名\r
   def method(name):\r
       print(f"Hello {name}, would you like to learn some Python today?")\r
   \r
   \r
   if __name__ == '__main__':\r
       method("Eddie".title())\r
       method("Eddie".upper())\r
       method("Eddie".lower())\r
   \`\`\`\r
\r
\r
2. r-string 是指以 r ' '开头的字符串，可以防止字符串转义，即去掉反斜杠的转移机制.\r
\r
   \`\`\`python\r
   def method():\r
       print(r"Hello Eddie, would you like to learn some Python today?\\n")\r
   \r
   \r
   if __name__ == '__main__':\r
       method()\r
   \`\`\`\r
\r
\r
3. u-string 是指以u' '开头的字符串，表示对字符串进行Unicode编码【一般用在中文字符串前面】\r
\r
   \`\`\`python\r
   def method():\r
       print(u"点击量")\r
   \r
   \r
   if __name__ == '__main__':\r
       method()\r
   \`\`\`\r
\r
   注意：一般英文字符在使用各种编码下，基本都可以正常解析；但是中文，必须表明所需的编码，否则一旦编码转换就会出现乱码，建议所有编码方式采用UTF-8.\r
\r
------\r
\r
5. b-string 是指b' '开头的字符串，表示把字符串转换成byte类型.\r
\r
   \`\`\`python\r
   def method():\r
       print(b'opi')\r
   \r
   \r
   if __name__ == '__main__':\r
       method()\r
   \`\`\`\r
\r
------\r
\r
### 1.2 Number\r
\r
数字经常用来表现可视化数据，存储web应用信息...\r
\r
| 运算符 | 说明 |\r
|-----|----|\r
| +   | 加  |\r
| -   | 减  |\r
| *   | 乘  |\r
| /   | 除  |\r
| **  | 乘方 |\r
\r
\`\`\`python\r
print(2 + 3*4)\r
>> 14\r
\r
print((2 + 3) * 4)\r
>> 20\r
\`\`\`\r
\r
\`\`\`python\r
# 小数点位数可能是不确定的，Python通常都会安装你的期望去处理，即输出的小数点是0.3\r
print(0.2 + 0.1)\r
>> 0.3 or 0.3000000000004\r
\r
print(3 * 0.1)\r
>> 0.3 or 0.3000000000004\r
\`\`\`\r
\r
| 函数名 | 作用                                |\r
|-----|-----------------------------------|\r
| str | 类型转换，为了避免类型错误，把其他类型的数据转换成String类型 |\r
\r
从 Python3 转而用 Python2 或者 从 Python2 转而用 Python3时，会出现这种规范问题，要注意：\r
\r
\`\`\`python\r
# python2.7，编译环境下\r
print(3 / 2)\r
>> 1\r
\r
print(3.0 / 2)\r
>> 1.5\r
\r
print(3 / 2.0)\r
>> 1.5\r
\r
print(3.0 / 2.0)\r
>> 1.5\r
\r
# 在python3，编译环境下\r
print(3 / 2)\r
>> 1.5\r
\`\`\`\r
\r
------\r
\r
## 2. 列表\r
\r
列表由一系列按特定顺序排列的元素组成，列表通常包含多个元素，给列表指定一个表示复数的名称：letters、digits、names...\r
\r
\`\`\`python\r
bicycles = ['trek', 'cannondale', 'redline', 'specialized']\r
print(bicycles)\r
print(bicycles[0])\r
print(bicycles[1])\r
print(bicycles[3])\r
print(bicycles[-1])\r
\`\`\`\r
\r
\`\`\`\r
>> ['trek', 'cannondale', 'redline', 'specialized']\r
>> trek\r
>> cannondale\r
>> specialized\r
>> specialized\r
\`\`\`\r
\r
------\r
\r
### 2.1 修改、添加、删除\r
\r
#### 2.1.1 修改列表元素\r
\r
修改列表元素的语法与访问列表元素的语法类似. 要修改列表元素，可以指定列表名和要修改的元素的索引，再指定该元素的新值.\r
\r
\`\`\`python\r
motorcycles = ['honda', 'yamaha', 'suzuki']\r
print(mortorcycles)\r
motorcycles[0] = 'ducati'\r
print(mortorcycles)\r
\`\`\`\r
\r
\`\`\`\r
>> ['honda', 'yamaha', 'suzuki']\r
>> ['ducati', 'yamaha', 'suzuki']\r
\`\`\`\r
\r
------\r
\r
#### 2.2.2 添加列表元素\r
\r
| 函数         | 作用                      |\r
|------------|-------------------------|\r
| append(  ) | 将元素追加到列表的末尾             |\r
| insert(  ) | 提供下标和要插入的元素，直接插入当前下标的位置 |\r
\r
1. 在末尾添加元素\r
\r
\`\`\`python\r
motorcycles = ['honda', 'yamaha', 'suzuki']\r
print(mortorcycles)\r
motorcycles.append('ducati')\r
print(mortorcycles)\r
\`\`\`\r
\r
\`\`\`\r
>> ['honda', 'yamaha', 'suzuki']\r
>> ['honda', 'yamaha', 'suzuki', 'ducati']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# 这种创建列表的方式及其常见\r
motorcycles = []\r
motorcycles.append('honda')\r
motorcycles.append('yamaha')\r
motorcycles.append('suzuki')\r
print(mortorcycles)\r
\`\`\`\r
\r
\`\`\`\r
>> ['honda', 'yamaha', 'suzuki']\r
\`\`\`\r
\r
------\r
\r
2. 在列表中插入元素\r
\r
\`\`\`python\r
motorcycles = ['honda', 'yamaha', 'suzuki']\r
motorcycles.insert(0, 'ducati')\r
print(mortorcycles)\r
\`\`\`\r
\r
\`\`\`\r
>> ['ducati', 'honda', 'yamaha', 'suzuki']\r
\`\`\`\r
\r
------\r
\r
#### 2.2.3 删除列表元素\r
\r
| 方式         | 作用                                         |\r
|------------|--------------------------------------------|\r
| del        | 该语句可以删除指定的下标元素                             |\r
| pop(  )    | 如果不传值，默认删除列表最后一位；反则，以传入的那一个作为下标，删除当前下标下的元素 |\r
| remove(  ) | 删除列表里面含有的指定元素，以元素值来索检                      |\r
\r
\`\`\`python\r
# del语法\r
motorcycles = ['hona', 'yamaha', 'suzuki']\r
print(motorcycles)\r
del motorcycles[0]\r
print(motorcycles)\r
\`\`\`\r
\r
\`\`\`\r
>> ['hona', 'yamaha', 'suzuki']\r
>> ['yamaha', 'suzuki']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# pop函数\r
motorcycles = ['hona', 'yamaha', 'suzuki']\r
print(motorcycles)\r
poppedF_motorcycle = motorcycles.pop()\r
poppedS_motorcycle = motorcycles.pop(0)\r
print(motorcycles)\r
print(poppedF_motorcycle)\r
print(poppedS_motorcycle)\r
\`\`\`\r
\r
\`\`\`\r
>> ['hona', 'yamaha', 'suzuki']\r
>> ['yamaha']\r
>> suzuki\r
>> hona\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# remove函数\r
motorcycles = ['hona', 'yamaha', 'suzuki']\r
print(motorcycles)\r
motorcycles.remove('yamaha')\r
print(motorcycles)\r
\`\`\`\r
\r
\`\`\`\r
>> ['hona', 'yamaha', 'suzuki']\r
>> ['hona', 'suzuki']\r
\`\`\`\r
\r
------\r
\r
### 2.2 组织列表\r
\r
注意：在索引列表元素时候，要注意索引的下标不能超过索引长度，如果要访问最后一位元素可以用-1作为下标，但是列表不能为空\r
\r
| 方法名         | 作用                                       |\r
|-------------|------------------------------------------|\r
| sort(  )    | 对列表进行永久性排序，传入参数reverse=True可以倒序排列列表里面的元素 |\r
| sorted(  )  | 对列表进行临时排序，传入参数reverse=True可以倒序排列列表里面的元素  |\r
| reverse(  ) | 反转列表元素的排列顺序，并且是永久性修改                     |\r
| len(  )     | 列表长度                                     |\r
\r
\`\`\`python\r
# sort函数\r
cars = ['BMW', 'AUDI', 'TOYOTA', 'SUBARU']\r
cars.sort()  # 传参：reverse=True\r
print(cars)\r
\`\`\`\r
\r
\`\`\`\r
>> ['AUDI', 'BMW', 'SUBARU', 'TOYOTA']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# sorted函数\r
cars = ['BMW', 'AUDI', 'TOYOTA', 'SUBARU']\r
print("Here is the original list:")\r
print(cars)\r
print("Here is the sorted list:")\r
print(sorted(cars))\r
print("Here is the original list again:")\r
print(cars)\r
\`\`\`\r
\r
\`\`\`\r
>> Here is the original list:\r
>> ['BMW', 'AUDI', 'TOYOTA', 'SUBARU']\r
>> Here is the sorted list:\r
>> ['AUDI', 'BMW', 'SUBARU', 'TOYOTA']\r
>> Here is the original list again:\r
>> ['BMW', 'AUDI', 'TOYOTA', 'SUBARU']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# reverse函数\r
cars = ['BMW', 'AUDI', 'TOYOTA', 'SUBARU']\r
print(cars)\r
cars.reverse()\r
print(cars)\r
\`\`\`\r
\r
\`\`\`\r
>> ['BMW', 'AUDI', 'TOYOTA', 'SUBARU']\r
>> ['SUBARU', 'TOYOTA', 'AUDI', 'BMW']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# len函数\r
cars = ['BMW', 'AUDI', 'TOYOTA', 'SUBARU']\r
len(cars)\r
\`\`\`\r
\r
\`\`\`\r
>> 4\r
\`\`\`\r
\r
------\r
\r
### 2.3 操作列表\r
\r
#### 2.3.1 遍历列表元素\r
\r
注意：\r
\r
- Python根据缩进来判断代码行与前一个代码行的关系;\r
- 为了避免出现bug，要严格规范缩进问题;\r
- 一般条件语句后面都要初始结构体里面的内容，所以要用冒号' : '表示语句的开始.\r
\r
\`\`\`python\r
magicians = ['alice', 'david', 'carolina']\r
for magician in magicians:  # 取出列表magicians的元素，并赋值给magician\r
    print(magician)  # 取magician的值，并打印到控制台\r
\`\`\`\r
\r
\`\`\`\r
>> alice    \r
>> david\r
>> carolina\r
\`\`\`\r
\r
------\r
\r
#### 2.3.2 创建数字列表\r
\r
| 函数        | 作用                                             |\r
|-----------|------------------------------------------------|\r
| range(  ) | 生成一系列的数字，具有区间限制：rang(1, 4)只能输出1到3的数字区间是 [1, 3] |\r
| list(  )  | 利用range方法生成一个数字列表                              |\r
| min(  )   | 找出列表里面的最小值                                     |\r
| max(  )   | 找出列表里面的最大值                                     |\r
| sum(  )   | 求列表里面所有数字元素的总和                                 |\r
\r
\`\`\`python\r
# range函数\r
for value in range(1, 5):\r
    print(value)\r
\`\`\`\r
\r
\`\`\`\r
>> 1\r
>> 2\r
>> 3\r
>> 4\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# list函数\r
numbers = list(range(1, 6, 2))  # 取2倍数的数\r
print(number)\r
\`\`\`\r
\r
\`\`\`\r
>> [2, 4, 6, 8, 10]\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# min & max & sum\r
digits = [1, 2, 3, 4, 5, 6, 7, 8, 9]\r
min(digits)\r
max(digits)\r
sum(digits)\r
\`\`\`\r
\r
\`\`\`\r
>> 0\r
>> 9\r
>> 45\r
\`\`\`\r
\r
------\r
\r
\r
\r
进阶写法，用于简化代码\r
\r
\`\`\`python\r
# squares = []\r
# for value in range(1, 11):\r
#     square = value**2\r
#     squares.append(square)\r
# print(squares)\r
\r
# 互相等效，下面是简化后的方式\r
squares = [value**2 for value in range(1, 11)]\r
print(squares)\r
\`\`\`\r
\r
\`\`\`\r
>> [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]\r
\`\`\`\r
\r
------\r
\r
#### 2.3.3 处理列表区间部分\r
\r
##### 1. 列表区间切片\r
\r
| 区间    | 说明                                                                   |\r
|-------|----------------------------------------------------------------------|\r
| [1:3] | 取“下标1”到“下标2”的元素，包含“下标1”和“下标2”，即区间表示[1,3)                             |\r
| [:4]  | 当第一位参数为空的时候默认为起始是列表开头，即取“下标0”到“下标3”的元素，包含“下标0”和“下标3”，区间表示[0,4)       |\r
| [2:]  | 当第二位参数为空的时候默认为取到列表的末尾，即取“下标2”到“下标-1”的元素，包含“下标2”和“下标-1”，区间表示[2,-1]    |\r
| [:-1] | 当第一位参数为空的时候默认为起始是列表开头，即取“下标0”到“下标-1”的元素，包含“下标0”和“下标-1”，区间表示[0,-1]    |\r
| [-3:] | 当第二位参数为空的时候默认为取到列表的末尾，即取“下标-3”到“下标-1”的元素，包含“下标-3”和“下标-1”，区间表示[-3,-1] |\r
\r
\`\`\`python\r
players = ['charles', 'martina', 'michael', 'florence', 'eli']\r
print(players[1:3])\r
\`\`\`\r
\r
\`\`\`\r
>> ['martina', 'michael']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
players = ['charles', 'martina', 'michael', 'florence', 'eli']\r
print(players[:4])\r
\`\`\`\r
\r
\`\`\`\r
>> ['charles', 'martina', 'michael', 'florence']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
players = ['charles', 'martina', 'michael', 'florence', 'eli']\r
print(players[2:])\r
\`\`\`\r
\r
\`\`\`\r
>> ['michael', 'florence', 'eli']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
players = ['charles', 'martina', 'michael', 'florence', 'eli']\r
print(players[-3:])\r
\`\`\`\r
\r
\`\`\`\r
>> ['michael', 'florence', 'eli']\r
\`\`\`\r
\r
------\r
\r
##### 2. 复制列表\r
\r
\`\`\`python\r
my_foods = ['pizza', 'falafel', 'carrot cake']\r
friend_foods = my_foods[:]\r
my_foods.append('cannal')\r
friend_foods.append('ice cream')\r
print(my_foods)\r
print(friend_foods)\r
\`\`\`\r
\r
\`\`\`\r
>> ['pizza', 'falafel', 'carrot cake', 'cannal']\r
>> ['pizza', 'falafel', 'carrot cake', 'ice cream']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# 这里的赋值并不是副本的储存，而是相互关联\r
# 当my_foods收到追加信息的时候，friend_foods也会同步追加信息\r
# 当friend_foods收到追加信息的时候，my_foods也会同步追加信息\r
my_foods = ['pizza', 'falafel', 'carrot cake']\r
friend_foods = my_foods\r
my_foods.append('cannal')\r
friend_foods.append('ice cream')\r
print(my_foods)\r
print(friend_foods)\r
\`\`\`\r
\r
\`\`\`\r
>> ['pizza', 'falafel', 'carrot cake', 'cannal', 'ice cream']\r
>> ['pizza', 'falafel', 'carrot cake', 'cannal', 'ice cream']\r
\`\`\`\r
\r
------\r
\r
#### 2.3.4 元组\r
\r
- 在Python语法里面，将不能修改的值称为不可变的，而不可变的列表被称为元组；\r
- 元组看起来像列表一样，但使用圆括号而不是方括号来标识；\r
- 定义元组之后，就可以使用索引来访问其中的元素，就像访问列表元素一样；\r
- 如果想重新修改元组的元素，可以重新给存储元组的变量赋值.\r
\r
\`\`\`python\r
# 取值\r
dimensions = (30, 60)\r
print(dimensions[0])\r
print(dimensions[1])\r
\`\`\`\r
\r
\`\`\`\r
>> 30\r
>> 60\r
\`\`\`\r
\r
\`\`\`python\r
# 因为元组是不可修改的列表\r
dimensions[0] = 10  # 使用该语句会导致报错\r
\`\`\`\r
\r
\`\`\`python\r
# 利用for循环进行遍历\r
dimensions = (30, 60)\r
for dimension in dimensions:\r
    print(dimension)\r
\`\`\`\r
\r
\`\`\`\r
>> 30\r
>> 60\r
\`\`\`\r
\r
------\r
\r
## 3. 条件语句\r
\r
用if条件语句来处理，需要条件的程序\r
\r
\`\`\`python\r
cars = ['audi', 'bmw', 'subaru', 'toyota']\r
for car in cars:\r
    if car == 'bmw':\r
        print(car.upper())\r
    else:\r
        print(car.title())\r
\`\`\`\r
\r
\`\`\`\r
>> Audi\r
>> BMW\r
>> Subaru\r
>> Toyota\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
# Python中的字符串区分大小写\r
print('Audi' == 'audi')\r
print('Audi'.lower() == 'audi')\r
\`\`\`\r
\r
\`\`\`\r
>> False\r
>> True\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
print("name" != "nmea")\r
\`\`\`\r
\r
\`\`\`\r
>> False\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
print(19 < 21)\r
print(19 <= 21)\r
print(19 > 21)\r
print(19 >= 21)\r
\`\`\`\r
\r
\`\`\`\r
>> True\r
>> True\r
>> False\r
>> False\r
\`\`\`\r
\r
------\r
\r
### 3.1 检查多个条件\r
\r
有时候需要多个条件形成一个条件，这个时候就需要关键字：and 与 or\r
\r
#### 3.1.1 使用 and 检查多个条件\r
\r
要检查是否两个条件都为True，才可以进行if语句体里的语法.\r
\r
\`\`\`python\r
numbers = [60, 40, 67, 80, 92, 32]\r
for number in numbers:\r
    if(number >= 60 and number <= 70):\r
        print("number[60, 70]: " + str(number))\r
\`\`\`\r
\r
------\r
\r
#### 3.1.2 使用 or 检查多个条件\r
\r
只要其中一个条件为True，才可以进行if语句体里的语法.\r
\r
\`\`\`python\r
foods = ['pizza', 'falafel', 'carrot cake', 'cannal', 'ice cream']\r
for food in foods:\r
    if(food == 'ice cream' or food == 'pizza'):\r
        print("I choose " + food)\r
\`\`\`\r
\r
------\r
\r
#### 3.1.3 使用 in 检查列表里是否包含某个元素\r
\r
in关键字能够在创建一个列表后，轻松的检查其中是否包含特定的值.\r
\r
\`\`\`python\r
requested_toppings = ['mushrooms', 'onions', 'pineapple']\r
'mushrooms' in requested_toppings\r
\`\`\`\r
\r
\`\`\`\r
>> True\r
\`\`\`\r
\r
------\r
\r
#### 3.1.4 使用 not in 检查特定值是否不包括在列表中\r
\r
not in 关键字能够在创建一个列表后，轻松的确定特定的值是否不在列表里面\r
\r
\`\`\`python\r
banned_users = ['andrew', 'carolina', 'david']\r
user = 'marie'\r
if user not in banned_users:\r
    print(user.title() + ", you can post a response if you wish.")\r
\`\`\`\r
\r
------\r
\r
#### 3.1.5 使用布尔值：False & True\r
\r
布尔值的结果只能是两种结果：False 或者 True\r
\r
\`\`\`python\r
user_status = [True, False, False, True, False, True]\r
username = ['Luo', 'Lucas', 'KK', 'Aiox', 'Pon', 'Q-Fox']\r
for index, user in enumerate(username):\r
    print(user + " isOnline: " + str(user_status[index]))\r
\`\`\`\r
\r
------\r
\r
### 3.2 形成条件语句的关键字\r
\r
#### 3.2.1 if语句\r
\r
\`\`\`python\r
age = 19\r
if age >= 18:\r
    print("You are old enough to vote!")\r
\`\`\`\r
\r
\`\`\`\r
>> You are old enough to vote!\r
\`\`\`\r
\r
在if语句中将列表名用在条件表达式中时，Python将在列表至少包含一个元素时返回True，并在列表为空时返回False.\r
\r
\`\`\`python\r
requested_topping = []\r
if requested_toppings:\r
    for requested_topping in requested_toppings:\r
        print("Adding " + requested_topping + ".")\r
    print("\\nFinished making your pizza!")\r
else:\r
    print("Are you sure you want a plain pizza?")\r
\`\`\`\r
\r
------\r
\r
#### 3.2.2 if-else语句\r
\r
\`\`\`python\r
age = 17\r
if age >= 18:\r
    print("You are old enough to vote!")\r
    print("Have you registered to vate yet?")\r
else:\r
    print("Sorry, you are too young to vote.")\r
    print("Please register to vote as soon as you turn 18!")\r
\`\`\`\r
\r
\`\`\`\r
>> Sorry, you are too young to vote.\r
>> Please register to vote as soon as you turn 18!\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
available_toppings = ['mushrooms', 'olines', 'green peppers', 'pepperoni', 'extra cheese']\r
requested_toppings = ['mushrooms', 'french fries', 'extra cheese']\r
for requested_topping in requested_toppings:\r
    if requested_topping in available_toppings:\r
        print("Adding " + requested_topping + ".")\r
    else:\r
        print("Sorry, we don't have " + requested_topping + ".")\r
print("\\nFinished making your pizzal!")\r
\`\`\`\r
\r
\`\`\`\r
>> Adding mushrooms.\r
>> Sorry, we don't have french fries.\r
>> Adding extra cheese.\r
\r
>> Finished making your pizzal!\r
\`\`\`\r
\r
------\r
\r
#### 3.2.3 if-elif-else语句\r
\r
Python并不要求 if-elif 结构后面必须有else代码块.\r
\r
在有些情况下，else代码块很有用，而在其他一些情况下，使用一条elif语句来处理特定的情形更加合理.\r
\r
\`\`\`python\r
age = 12\r
if age < 4:\r
    print("Your admission cost is $0.")\r
elif age < 18:\r
    print("Your admission cost is $5.")\r
else:\r
    print("Your admission cost is $10.")\r
\r
# 简化打印\r
age = 12\r
if age < 4:\r
    price = 0;\r
elif age < 18:\r
    price = 5;\r
else:\r
    price = 10;\r
print("Your admission cost is $" + str(price) + ".")\r
\`\`\`\r
\r
------\r
\r
## 4. 字典\r
\r
访问字典中的值，获取与键相关联的值，可依次指定字典名和放在方括号内的键，俗称键值对\r
\r
\`\`\`python\r
alien_style = {\r
    'color': 'green', \r
    'points': 5\r
}\r
print(alien_style['color'])\r
print(alien_style['points'])\r
\`\`\`\r
\r
\`\`\`\r
>> green\r
>> 5\r
\`\`\`\r
\r
------\r
\r
### 4.1 修改、添加、删除\r
\r
#### 4.1.1 修改字典里面Key对应的Value\r
\r
如果在当前字典里面存在相应的Key，则该语句是修改这个Key的值.\r
\r
\`\`\`python\r
alien_style = {\r
    'color': 'green', \r
    'points': 5\r
}\r
alien_style['color'] = 'yellow'\r
print("The alien is now " + alien_style['color'] + ".")\r
\`\`\`\r
\r
\`\`\`\r
>> The alien_style is now yellow.\r
\`\`\`\r
\r
------\r
\r
#### 4.1.2 添加Key-Value对进入字典\r
\r
如果在当前字典里面不存在相应的Key，则该语句是添加这个Key-Value对进入字典里面.\r
\r
\`\`\`python\r
alien_style = {\r
    'color': 'green', \r
    'points': 5\r
}\r
alien_style['translationX'] = 67\r
alien_style['translationY'] = 97\r
print(alien_style)\r
\`\`\`\r
\r
\`\`\`\r
>> {'color': 'green', 'points': 5, 'translationX': 67, 'translationY': 97}\r
\`\`\`\r
\r
------\r
\r
#### 4.1.3 删除字典里面的Key-Value对\r
\r
- 对于字典中不再需要的信息，可以使用del语句将相应的Key-Value对彻底删除.\r
- 使用del语句时，必须指定字典名和要删除的键.\r
\r
\`\`\`python\r
alien_style = {\r
    'color': 'green', \r
    'points': 5\r
}\r
del alien_style['points']\r
print(alien_style)\r
\`\`\`\r
\r
\`\`\`\r
>> {'color': 'green'}\r
\`\`\`\r
\r
------\r
\r
### 4.2 遍历字典\r
\r
一个字典可能只包含几个Key-Value对，也可能包含数百万个Key-Value对.\r
\r
由于数据大量，可以用于各种方式的数据储存，所以字典也支持遍历.\r
\r
遍历方式：1、遍历字典所有的Key；2、遍历字典所有的Value；3、遍历字典所有的Key-Value对.\r
\r
------\r
\r
#### 4.2.1 遍历所有的Key-Value对\r
\r
注意：\r
\r
- 即便遍历字典时，Key-Value对的返回顺序也与存储顺序不同.\r
- Python不关心Key-Value对的存储顺序，而只跟踪建和值之间的关联关系.\r
\r
\`\`\`python\r
user = {\r
    'userId': '0823160946',\r
    'username': 'Lucas',\r
    'age': 18\r
}\r
for key, value in user.items():\r
    print("{Key, Value}: " + "{" + str(key) + ", " + str(value) + "}")\r
\`\`\`\r
\r
\`\`\`\r
>> {Key, Value}: {userId, 0823160946}\r
>> {Key, Value}: {username, Lucas}\r
>> {Key, Value}: {age, 18}\r
\`\`\`\r
\r
------\r
\r
#### 4.2.2 遍历字典中所有的Key\r
\r
\`\`\`python\r
user = {\r
    'userId': '0823160946',\r
    'username': 'Lucas',\r
    'age': 18\r
}\r
for key in user.keys():\r
    print("Key: " + str(key))\r
\`\`\`\r
\r
\`\`\`\r
>> Key: userId\r
>> Key: username\r
>> Key: age\r
\`\`\`\r
\r
------\r
\r
\r
\r
***按照顺序遍历字典中所有的Key***\r
\r
\`\`\`python\r
user = {\r
    'userId': '0823160946',\r
    'username': 'Lucas',\r
    'age': 18\r
}\r
for key in sorted(user.keys()):\r
    print("Key: " + str(key))\r
\`\`\`\r
\r
\`\`\`\r
>> Key: age\r
>> Key: userId\r
>> Key: username\r
\`\`\`\r
\r
------\r
\r
#### 4.2.3 遍历字典中所有的Value\r
\r
\`\`\`python\r
user = {\r
    'userId': '0823160946',\r
    'username': 'Lucas',\r
    'age': 18\r
}\r
for value in user.values():\r
    print("Value: " + str(value))\r
\`\`\`\r
\r
\`\`\`\r
>> Value: 0823160946\r
>> Value: Lucas\r
>> Value: 18\r
\`\`\`\r
\r
------\r
\r
\r
\r
***使用set方法，去除重复的Value***\r
\r
\`\`\`python\r
user_style = {\r
    'Lucas': 'humor',\r
    'Luo': 'boring',\r
    'Aixo': 'optimistic',\r
    'Loping': 'boring'\r
}\r
for value in set(user_style.values()):\r
    print(value.title())\r
\`\`\`\r
\r
------\r
\r
### 4.3 字典嵌套\r
\r
有时候，需要将一系列字典存储在列表中，或将列表作为值存储在字典中，这称之为嵌套.\r
\r
------\r
\r
#### 4.3.1 在列表里面存字典\r
\r
有时候，需要将一系列字典存储在列表中.\r
\r
\`\`\`python\r
aliens = []\r
for index in range(30):\r
    new_alien = {\r
        'color': 'green',\r
        'points': 5,\r
        'speed': 'show'\r
    }\r
    aliens.append(new_alien)\r
for index, alien in enumerate(aliens[:3]):\r
    print("aliens[" + str(index) + "] = " + str(alien))\r
print("...")\r
\`\`\`\r
\r
\`\`\`\r
>> aliens[0] = {'color': 'green', 'points': 5, 'speed': 'show'}\r
>> aliens[1] = {'color': 'green', 'points': 5, 'speed': 'show'}\r
>> aliens[2] = {'color': 'green', 'points': 5, 'speed': 'show'}\r
>> ...\r
\`\`\`\r
\r
------\r
\r
#### 4.3.2 在字典中存储列表\r
\r
有时候，需要将列表存储在字典中，而不是将字典存储在列表中.\r
\r
\`\`\`python\r
favorite_languages = {\r
    'Lucas': ['C#', 'C++'],\r
    'Eddie': ['Java', 'Python', 'C++', 'JavaScript'],\r
    'Luo': ['Java', 'PHP', 'C++']\r
}\r
print("")\r
for user, languages in favorite_languages.items():\r
    print(user + "'s favorite languages are: ")\r
    for language in languages:\r
        print(language, end=" ")\r
    print("\\n")\r
\`\`\`\r
\r
\`\`\`\r
>> Lucas's favorite languages are: \r
>> C# C++ \r
\r
>> Eddie's favorite languages are: \r
>> Java Python C++ JavaScript \r
\r
>> Luo's favorite languages are: \r
>> Java PHP C++ \r
\r
\`\`\`\r
\r
------\r
\r
#### 4.3.3 在字典中存储字典\r
\r
可以在字典中嵌套字典，但这样做时，会提高代码的复杂性，不易于解读.\r
\r
\`\`\`python\r
users = {\r
    'aeinstein': {\r
        'first': 'albert', \r
        'last': 'einstein', \r
        'location': 'princeton'\r
    },\r
    'mcurie': {\r
        'first': 'marie', \r
        'last': 'curie', \r
        'location': 'paris'\r
    }\r
}\r
for username, user_info in users.items():\r
    print("\\nUsername: " + username)\r
    full_name = user_info['first'] + ", " + user_info['last']\r
    location = user_info['location']\r
    \r
    print("\\tFull name: " + full_name.title())\r
    print("\\tLocation: " + location.title())\r
\`\`\`\r
\r
\`\`\`\r
>> Username: aeinstein\r
>> 		Full name: Albert, Einstein\r
>> 		Location: Princeton\r
\r
>> Username: mcurie\r
>> 		Full name: Marie, Curie\r
>> 		Location: Paris\r
\`\`\`\r
\r
------\r
\r
## 5. 用户输入与while循环\r
\r
### 5.1 用户输入\r
\r
- 函数input()让程序暂停运行，等待用户输入一些文本；\r
- 获取用户输入的值之后，再将值赋给一个变量中，供程序使用.\r
\r
\`\`\`python\r
message = input("Tell me something, and I will repeat it back to you: ")\r
print(massage)\r
\`\`\`\r
\r
\`\`\`\r
>> Tell me something, and I will repeat it back to you: Hello everyone!\r
>> Hello everyone!\r
\`\`\`\r
\r
------\r
\r
#### 5.1.1 使用int函数来获取数值输入\r
\r
- 使用input函数的时候，Python将用户输入解读为字符串;\r
- 这个时候，如果需要int类型的数据要用int函数强转类型.\r
\r
\`\`\`python\r
age = int(input("How old are you? "))\r
print("Are you over 18 years old? >> " + age >= 18)\r
\`\`\`\r
\r
------\r
\r
#### 5.1.2 求模运算符\r
\r
在处理数据值信息时，求模运算符\\<%>是一个很有用的符号，作用：将两个数相除并返回余数.\r
\r
\`\`\`python\r
number = int(input("Enter a number, and I'll tell you if it's even or odd: "))\r
if number % 2 == 0:\r
    print("The number " + str(number) + " is even.")\r
else:\r
    print("The number " + str(number) + "is odd.")\r
\`\`\`\r
\r
\`\`\`\r
>> Enter a number, and I'll tell you if it's even or odd: 42\r
>> The number 42 is even.\r
\`\`\`\r
\r
------\r
\r
### 5.2 while循环语句\r
\r
for循环用于针对集合中的每一个元素的一个代码块，而while循环不断地运行，直到指定的条件不满足为止.\r
\r
\`\`\`python\r
current_number = 1\r
while current_number <= 5:\r
    print(current_number, end=" ")\r
    current_number += 1\r
\`\`\`\r
\r
\`\`\`\r
>> 1 2 3 4 5 \r
\`\`\`\r
\r
------\r
\r
#### 5.2.1 用户选择何时退出\r
\r
\`\`\`python\r
prompt = "\\nTell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: "\r
message = ""\r
while message != 'Quit':\r
    message = input(prompt)\r
    if message == 'Quit':\r
        print("Exit loop statement...")\r
    else:\r
        print("You say: " + message)\r
\`\`\`\r
\r
\`\`\`\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: 7966\r
>> You say: 7966\r
\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: again 7966\r
>> You say: again 7966\r
\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: Quit\r
>> Exit loop statement...\r
\`\`\`\r
\r
------\r
\r
#### 5.2.2 使用标志符\r
\r
使用boolean类型的数据作为变量，为while语句的逻辑提供灵活性，即标志符.\r
\r
\`\`\`python\r
prompt = "\\nTell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: "\r
active = True\r
while active:\r
    message = input(prompt)\r
    if message == 'Quit':\r
        print("Exit loop statement...")\r
        active = False\r
    else:\r
        print("You say: " + message)\r
\`\`\`\r
\r
\`\`\`\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: 7966\r
>> You say: 7966\r
\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: again 7966\r
>> You say: again 7966\r
\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: Quit\r
>> Exit loop statement...\r
\`\`\`\r
\r
------\r
\r
#### 5.2.3 使用break关键字\r
\r
如果要立即退出while循环，不再运行循环中余下的代码，可以使用break语句\r
\r
\`\`\`python\r
prompt = "\\nTell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: "\r
while True:\r
    message = input(prompt)\r
    if message == 'Quit':\r
        print("Exit loop statement...")\r
        break\r
    else:\r
        print("You say: " + message)\r
\`\`\`\r
\r
\`\`\`\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: 7966\r
>> You say: 7966\r
\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: again 7966\r
>> You say: again 7966\r
\r
>> Tell me something, and I will repeat it back to you >> [Enter 'Quit' to end the program.]: Quit\r
>> Exit loop statement...\r
\`\`\`\r
\r
------\r
\r
#### 5.2.4 使用continue关键字\r
\r
- 如果要返回到循环开头，并根据条件测试结果决定是否继续执行循环，可以使用continue关键字；\r
- 它不像break语句那样不再执行余下代码并退出整个循环.\r
\r
\`\`\`python\r
current_number = 0\r
while current_number < 10:\r
    current_number += 1\r
    if current_number % 2 == 0:\r
        continue\r
    print(current_number, end=" ")\r
\`\`\`\r
\r
\`\`\`\r
>> 1 3 5 7 9 \r
\`\`\`\r
\r
------\r
\r
#### 5.2.5 要避免无限循环\r
\r
每一个while循环语句都必须有停止运行的途径，为了防止循环一直循环下去，占用大量的内存空间.\r
\r
\`\`\`python\r
# 正确的循环语句\r
x = 1\r
while x <= 5:\r
    print(x, end=" ")\r
    x += 1\r
\`\`\`\r
\r
\`\`\`python\r
# 错误的循环语句\r
x = 1\r
while x <= 5:\r
    print(x)\r
\`\`\`\r
\r
------\r
\r
#### 5.2.6 处理列表和字典\r
\r
- for循环是一种遍历列表的有效方式，但在for循环中不应该修改列表，否则将导致Python难以跟踪其中的元素；\r
- 要在遍历列表的同时对其进行修改，可以使用while循环；\r
- 通过将while循环同列表和字典结合起来使用，可以收集、存储并组织大量输入，供以后查看和显示\r
\r
------\r
\r
##### 1. 在列表之间移动元素\r
\r
\`\`\`python\r
unconfirmed_users = ['alice', 'brian', 'candace']\r
confirmed_users = []\r
\r
while unconfirmed_users:\r
    current_user = unconfirmed_users.pop()\r
    print("Verifying user: " + current_user.title())\r
    confirmed_user.append(currend_user)\r
print("\\nThe following users have been confirmed: ")\r
for confirmed_user in confirmed_users:\r
    print(confirmed_user.title())\r
\`\`\`\r
\r
\`\`\`\r
>> Verifying user: Candace\r
>> Verifying user: Brian\r
>> Verifying user: Alice\r
\r
>> The following users have been confirmed: \r
>> Candace\r
>> Brian\r
>> Alice\r
\`\`\`\r
\r
------\r
\r
##### 2. 删除包含特定值的所有列表元素\r
\r
\`\`\`python\r
pets = ['dog', 'cat', 'goldfish', 'cat', 'rabbit', 'cat']\r
while 'cat' in pets:\r
    pets.remove('cat')\r
print(pets)\r
\`\`\`\r
\r
\`\`\`\r
>> ['dog', 'goldfish', 'rabbit']\r
\`\`\`\r
\r
------\r
\r
##### 3. 使用用户输入来填充字典\r
\r
\`\`\`python\r
responses = {}\r
polling_active = True\r
while polling_active:\r
    name = input("\\nWhat's you name? ")\r
    response = input("Which mountain would you like climb someday? ")\r
    responses[name] = response\r
    repeat = input("Would you like to let another person respond? (Yes / No) >> ")\r
    if repeat == 'No':\r
        polling_active = False\r
print("\\n--- Poll Results ---")\r
for name, response in responses.items():\r
    print(name + " would like to climb " + response + ".")\r
\`\`\`\r
\r
\`\`\`\r
>> What's you name? lucas\r
>> Which mountain would you like climb someday? lkl\r
>> Would you like to let another person respond? (Yes / No) >> Yes\r
\r
>> What's you name? lucas\r
>> Which mountain would you like climb someday? Denali\r
>> Would you like to let another person respond? (Yes / No) >> No\r
\r
>> --- Poll Results ---\r
>> lucas would like to climb Denali.\r
\`\`\`\r
\r
------\r
\r
## 6. 函数\r
\r
### 6.1 定义函数\r
\r
这是最简单的函数结构，使用关键字def来定义一个函数.\r
\r
\`\`\`python\r
def greet_user():\r
    print("Hello!")\r
\r
\r
greet_user()\r
\`\`\`\r
\r
\`\`\`\r
>> Hello!\r
\`\`\`\r
\r
------\r
\r
#### 6.1.1 向函数传递信息\r
\r
\`\`\`python\r
def greet_user(username):\r
    print("Hello, " + username.title() + "!")\r
\r
\r
greet_user("lucas")\r
\`\`\`\r
\r
\`\`\`\r
>> Hello, Lucas!\r
\`\`\`\r
\r
------\r
\r
#### 6.1.2 实参与形参\r
\r
- 实参是调用函数时传递给函数的信息 >> "lucas"；\r
- 形参是调用函数完成其工作所需的一项信息 >> username.\r
\r
\`\`\`python\r
def greet_user(username):\r
    print("Hello, " + username.title() + "!")\r
\r
\r
greet_user("lucas")\r
\`\`\`\r
\r
------\r
\r
### 6.2 传递实参\r
\r
- 鉴于函数定义中可能包含多个形参，因此函数调用中也可能包含多个实参；\r
- 向函数传递实参的方式很多，可以使用位置实参，这要求实参的顺序与形参的顺序相同；\r
- 也可以使用关键字实参，其中每一个实参都由变量名和值组成，还可以使用列表和字典.\r
\r
------\r
\r
#### 6.2.1 位置实参\r
\r
- 调用函数时，Python必须将函数调用中的每一个实参都关联到函数定义中的一个形参；\r
- 为此，最简单的关联方式是基于实参的顺序，这种关联方式被称为位置实参.\r
\r
\`\`\`python\r
def describe_pet(animal_type, pet_name):\r
    print("\\nI have a " + animal_type + ".")\r
    print("My " + animal_type + "'s name is " + pet_name.title() + ".")\r
\r
\r
describe_pet('hamster', 'harry')\r
\`\`\`\r
\r
\`\`\`\r
>> I have a hamster.\r
>> My hamster's name is Harry.\r
\`\`\`\r
\r
------\r
\r
##### 1. 调用函数多次\r
\r
可以根据需要调用函数任意次.\r
\r
\`\`\`python\r
def describe_pet(animal_type, pet_name):\r
    print("\\nI have a " + animal_type + ".")\r
    print("My " + animal_type + "'s name is " + pet_name.title() + ".")\r
\r
\r
describe_pet('hamster', 'harry')\r
describe_pet('dog', 'willie')\r
\`\`\`\r
\r
\`\`\`\r
>> I have a hamster.\r
>> My hamster's name is Harry.\r
\r
>> I have a dog.\r
>> My dog's name is willie.\r
\`\`\`\r
\r
------\r
\r
##### 2. 位置实参的顺序很重要\r
\r
使用位置实参来调用函数时，如果实参的顺序不正确，结果可能会出现偏差.\r
\r
\`\`\`python\r
def describe_pet(animal_type, pet_name):\r
    print("\\nI have a " + animal_type + ".")\r
    print("My " + animal_type + "'s name is " + pet_name.title() + ".")\r
\r
\r
describe_pet('harry', 'hamster')\r
\`\`\`\r
\r
\`\`\`\r
>> I have a harry.\r
>> My harry's name is Hamster.\r
\`\`\`\r
\r
------\r
\r
#### 6.2.2 关键字实参\r
\r
- 关键字实参是传递给函数的<名称-值>对，该形式直接在实参中将名称和值关联起来；\r
- 因此向函数传递实参时不会混淆，关键字实参让开发者无需考虑函数调用中的实参的顺序，还清楚地指出了函数调用中的各个值的用途.\r
\r
注意：使用关键字实参时，务必准确地指定函数定义中的形参名.\r
\r
\`\`\`python\r
def describe_pet(animal_type, pet_name):\r
    print("\\nI have a " + animal_type + ".")\r
    print("My " + animal_type + "'s name is " + pet_name.title() + ".")\r
\r
\r
describe_pet(animal_type='hamster', pet_name='harry')\r
\`\`\`\r
\r
\`\`\`\r
>> I have a harry.\r
>> My harry's name is Hamster.\r
\`\`\`\r
\r
------\r
\r
#### 6.2.3 默认值\r
\r
- 编写函数时，可以给每一个形参指定默认值；\r
- 在调用函数中给形参提供了实参时，Python将使用指定的实参值；\r
- 如果不给拥有默认值的形参提供值，函数将使用形参的默认值；\r
\r
注意：使用默认值时，在形参列表中必须先列出没有默认值的形参，再列出有默认值的形参，这让Python依然能够正确地解读位置实参.\r
\r
\`\`\`python\r
def describe_pet(animal_type, pet_name='harry'):\r
    print("\\nI have a " + animal_type + ".")\r
    print("My " + animal_type + "'s name is " + pet_name.title() + ".")\r
\r
\r
describe_pet(animal_type='hamster')\r
\`\`\`\r
\r
\`\`\`\r
>> I have a harry.\r
>> My harry's name is Hamster.\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
def describe_pet(animal_type, pet_name='harry'):\r
    print("\\nI have a " + animal_type + ".")\r
    print("My " + animal_type + "'s name is " + pet_name.title() + ".")\r
\r
\r
describe_pet('hamster')\r
\`\`\`\r
\r
\`\`\`\r
>> I have a harry.\r
>> My harry's name is Hamster.\r
\`\`\`\r
\r
------\r
\r
### 6.3 返回值\r
\r
- 函数并非总是直接显示输出，相反，它可以处理一些数据，并返回一个或一组值，函数返回的值被称为返回值；\r
- 在函数中，可使用return语句将值返回到调用函数的代码行；\r
- 返回值可以让开发者能够将程序的大部分繁重工作移到函数中去完成，从而简化主程序.\r
\r
------\r
\r
#### 6.3.1 返回简单值\r
\r
\`\`\`python\r
def get_formatted_name(first_name, last_name):\r
    full_name = first_name + ' ' + last_name\r
    return full_name.title()\r
\r
\r
print(get_formatted_name('jimi', 'hendrix'))\r
\`\`\`\r
\r
\`\`\`\r
Jimi Hendrix\r
\`\`\`\r
\r
------\r
\r
#### 6.3.2 让实参变成可选\r
\r
\`\`\`python\r
def get_formatted_name(first_name, last_name, middle_name=''):\r
    if middle_name:\r
        full_name = first_name + ' ' + middle_name + ' ' + last_name\r
    else:\r
        full_name = first_name + ' ' + last_name\r
    return full_name.title()\r
\r
\r
print(get_formatted_name('jimi', 'hendrix'))\r
print(get_formatted_name('john', 'hooker', 'lee'))\r
\`\`\`\r
\r
\`\`\`\r
>> Jimi Hendrix\r
>> John Lee Hooker\r
\`\`\`\r
\r
------\r
\r
#### 6.3.3 返回字典\r
\r
函数可返回任何类型的值，包括列表和字典等较为复杂的数据结构.\r
\r
\`\`\`python\r
def build_person(first_name, last_name):\r
    person = {\r
        'first': first_name, \r
        'last': last_name\r
    }\r
    return person\r
\r
\r
print(build_person('jimi', 'hendrix'))\r
\`\`\`\r
\r
\`\`\`\r
>> {'first': 'jimi', 'last': 'hendrix'}\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
def build_person(first_name, last_name, age=''):\r
    person = {\r
        'first': first_name, \r
        'last': last_name\r
    }\r
    if age:\r
        person['age'] = age\r
    return person\r
\r
\r
print(build_person('jimi', 'hendrix', age=27))\r
\`\`\`\r
\r
\`\`\`\r
>> {'first': 'jimi', 'last': 'hendrix', 'age': 27}\r
\`\`\`\r
\r
------\r
\r
#### 6.3.4 结合使用函数和while循环语句\r
\r
\`\`\`python\r
def get_formatted_name(first_name, last_name):\r
    full_name = first_name + ' ' + last_name\r
    return full_name.title()\r
\r
while True:\r
    print("\\nPlease tell me your name: ")\r
    print("Enter 'Q' at any time to quit")\r
    f_name = input("First name: ")\r
    if f_name == 'Q':\r
        break\r
    l_name = input("Last name: ")\r
    if l_name == 'Q':\r
        break\r
   	\r
    formatted_name = get_formatted_name(f_name, l_name)\r
    print("\\nHello, " + formatted_name + "!")\r
\`\`\`\r
\r
\`\`\`\r
>> Please tell me your name: \r
>> Enter 'Q' at any time to quit\r
>> First name: eric\r
>> Last name: matthes\r
\r
>> Hello, Eric Matthes!\r
\r
>> Please tell me your name: \r
>> Enter 'Q' at any time to quit\r
>> First name: Q\r
\`\`\`\r
\r
------\r
\r
### 6.4 传递列表\r
\r
- 向函数传递列表很有用，列表包含的可能是名字、数字或更复杂的对象<字典>；\r
- 将列表传递给函数后，函数就能直接访问其内容；\r
\r
\`\`\`python\r
def greet_users(names):\r
    for name in names:\r
        msg = "Hello, " + name.title() + "!"\r
        print(msg)\r
\r
\r
usernames = ['hannah', 'ty', 'margot']\r
greet_users(usernames)\r
\`\`\`\r
\r
\`\`\`\r
>> Hello, Hannah!\r
>> Hello, Ty!\r
>> Hello, Margot!\r
\`\`\`\r
\r
------\r
\r
#### 6.4.1 在函数中修改列表\r
\r
- 将列表传递给函数后，函数就可以对其进行修改；\r
- 在函数中对这个列表所做的任何修改都是永久性的，这可以让开发者能够高效的处理大量的数据.\r
\r
\`\`\`python\r
def print_models(unprinted_designs, completed_models):\r
    while unprinted_designs:\r
        current_design = unprinted_designs.pop()\r
        print("Printing model: " + current_design)\r
        completed_models.append(current_design)\r
\r
\r
def show_completed_models(completed_models):\r
    print("\\nThe following models have been printed:")\r
    for completed_model in completed_models:\r
        print(completed_model)\r
\r
\r
unprinted_designs = ['iphone case', 'robot pendant', 'dodecahedron']\r
completed_models = []\r
\r
print_models(unprinted_designs, completed_models)\r
show_completed_models(completed_models)\r
\`\`\`\r
\r
\`\`\`\r
>> Printing model: dodecahedron\r
>> Printing model: robot pendant\r
>> Printing model: iphone case\r
\r
>> The following models have been printed:\r
>> dodecahedron\r
>> robot pendant\r
>> iphone case\r
\`\`\`\r
\r
------\r
\r
#### 6.4.2 禁止函数修改列表\r
\r
通过切片表示法[:]创建列表的副本.\r
\r
\`\`\`python\r
function_name(list_name[:])\r
\`\`\`\r
\r
实例：\r
\r
\`\`\`python\r
def print_models(unprinted_designs, completed_models):\r
    while unprinted_designs:\r
        current_design = unprinted_designs.pop()\r
        print("Printing model: " + current_design)\r
        completed_models.append(current_design)\r
\r
\r
def show_completed_models(completed_models):\r
    print("\\nThe following models have been printed:")\r
    for completed_model in completed_models:\r
        print(completed_model)\r
\r
\r
unprinted_designs = ['iphone case', 'robot pendant', 'dodecahedron']\r
completed_models = []\r
\r
print_models(unprinted_designs[:], completed_models)\r
show_completed_models(completed_models)\r
\`\`\`\r
\r
\`\`\`\r
>> Printing model: dodecahedron\r
>> Printing model: robot pendant\r
>> Printing model: iphone case\r
\r
>> The following models have been printed:\r
>> dodecahedron\r
>> robot pendant\r
>> iphone case\r
\`\`\`\r
\r
------\r
\r
### 6.5 传递任意数量的实参\r
\r
如果预先不知道函数需要接受多少个实参，Python允许函数从调用语句中收集任意数量的实参.\r
\r
\`\`\`python\r
def make_pizza(*toppings):\r
    print("\\nMaking a pizza with the following topping:")\r
    for topping in toppings:\r
        print("- " + topping)\r
\r
\r
make_pizza('pepperoni')\r
make_pizza('mushrooms', 'green peppers', 'extra cheese')\r
\`\`\`\r
\r
\`\`\`\r
>> Making a pizza with the following topping:\r
>> - pepperoni\r
\r
>> Making a pizza with the following topping:\r
>> - mushrooms\r
>> - green peppers\r
>> - extra cheese\r
\`\`\`\r
\r
------\r
\r
#### 6.5.1 结合使用位置实参和任意数量实参\r
\r
- 如果让函数接受不同类型的实参，必须在函数定义中将接纳任意数量实参的形参放在最后；\r
- Python先匹配位置实参和关键字实参，再将余下的实参都收集到最后一个形参中.\r
\r
\`\`\`python\r
def make_pizza(size, *toppings):\r
    print("\\nMaking a " + str(size) + "-inch pizza with the following topping:")\r
    for topping in toppings:\r
        print("- " + topping)\r
\r
\r
make_pizza(16, 'pepperoni')\r
make_pizza(12, 'mushrooms', 'green peppers', 'extra cheese')\r
\`\`\`\r
\r
\`\`\`\r
>> Making a 16-inch pizza with the following topping:\r
>> - pepperoni\r
\r
>> Making a 12-inch pizza with the following topping:\r
>> - mushrooms\r
>> - green peppers\r
>> - extra cheese\r
\`\`\`\r
\r
------\r
\r
#### 6.5.2 使用任意数量的关键字实参\r
\r
- 如果需要接受任意数量的实参，但预先不知道传递给函数的会是什么样的信息；\r
- 在这种情况下，可以将函数编写成能够接受任意数量的Key-Value对；\r
- 函数dict用于创建一个字典.\r
\r
\`\`\`python\r
def build_profile(first, last, **user_info):\r
    profile = dict()\r
    profile['first_name'] = first\r
    profile['last_name'] = last\r
    for key, value in user_info.items():\r
        profile[key] = value\r
    return profile\r
\r
\r
user_profile = build_profile(\r
    'albert', 'einstein', \r
    location='princeton', \r
    field='physics'\r
)\r
print(user_profile)\r
\`\`\`\r
\r
\`\`\`\r
>> {'first_name': 'albert', 'last_name': 'einstein', 'location': 'princeton', 'field': 'physics'}\r
\`\`\`\r
\r
------\r
\r
### 6.6 将函数存储在模块中\r
\r
- 通过将函数存储在独立的文件中，可隐藏程序代码的细节，将重点放在程序的高层逻辑上；\r
- 将函数存储在模块中，可以让不同的程序重用函数，还可以与其他的开发者共享这些封装好的函数库.\r
\r
------\r
\r
#### 6.6.1 导入整个模块\r
\r
\`\`\`python\r
# utiltips.py\r
def element(size, *names):\r
    print("\\nMaking a " + str(size) + " size parts are: ")\r
    for name in names:\r
        print("- " + name.title())\r
\`\`\`\r
\r
\`\`\`python\r
import utiltips\r
\r
utiltips.element(16, 'screw')\r
utiltips.element(12, 'hexagon bolt', 'hexagon nut')\r
\`\`\`\r
\r
\`\`\`\r
>> Making a 16 size parts are: \r
>> - Screw\r
\r
>> Making a 12 size parts are: \r
>> - Hexagon Bolt\r
>> - Hexagon Nut\r
\`\`\`\r
\r
------\r
\r
#### 6.6.2 导入特定的函数\r
\r
导入模块中特定的函数\r
\r
\`\`\`python\r
from module_name import function_name\r
\`\`\`\r
\r
通过用逗号分隔函数名，导入模块中需要的多个函数\r
\r
\`\`\`python\r
from module_name import function_01, function_02, function_03\r
\`\`\`\r
\r
实例：\r
\r
\`\`\`python\r
# utils.py\r
def element(size, *names):\r
    print("\\nMaking a " + str(size) + " size parts are: ")\r
    for name in names:\r
        print("- " + name.title())\r
\`\`\`\r
\r
\`\`\`python\r
from utils import element\r
\r
element(16, 'screw')\r
element(12, 'hexagon bolt', 'hexagon nut')\r
\`\`\`\r
\r
\`\`\`\r
>> Making a 16 size parts are: \r
>> - Screw\r
\r
>> Making a 12 size parts are: \r
>> - Hexagon Bolt\r
>> - Hexagon Nut\r
\`\`\`\r
\r
------\r
\r
#### 6.6.3 使用as给函数指定别名\r
\r
给函数指定别名的语法\r
\r
\`\`\`python\r
from module_name import function_name as fn\r
\`\`\`\r
\r
实例：\r
\r
\`\`\`python\r
# utils.py\r
def element(size, *names):\r
    print("\\nMaking a " + str(size) + " size parts are: ")\r
    for name in names:\r
        print("- " + name.title())\r
\`\`\`\r
\r
\`\`\`python\r
from utils import element as el\r
\r
el(16, 'screw')\r
el(12, 'hexagon bolt', 'hexagon nut')\r
\`\`\`\r
\r
\`\`\`\r
>> Making a 16 size parts are: \r
>> - Screw\r
\r
>> Making a 12 size parts are: \r
>> - Hexagon Bolt\r
>> - Hexagon Nut\r
\`\`\`\r
\r
------\r
\r
#### 6.6.4 使用as给模块指定别名\r
\r
给模块指定别名用法\r
\r
\`\`\`python\r
import module_name as mn\r
\`\`\`\r
\r
实例：\r
\r
\`\`\`python\r
# utils.py\r
def element(size, *names):\r
    print("\\nMaking a " + str(size) + " size parts are: ")\r
    for name in names:\r
        print("- " + name.title())\r
\`\`\`\r
\r
\`\`\`python\r
import utils as us\r
\r
us.element(16, 'screw')\r
us.element(12, 'hexagon bolt', 'hexagon nut')\r
\`\`\`\r
\r
\`\`\`\r
>> Making a 16 size parts are: \r
>> - Screw\r
\r
>> Making a 12 size parts are: \r
>> - Hexagon Bolt\r
>> - Hexagon Nut\r
\`\`\`\r
\r
------\r
\r
#### 6.6.5 导入模块中的所有函数\r
\r
- 使用星号<*>运算符可以让Python导入模块中的所有函数，很少用，最好不要用这种方法导入函数；\r
- 当项目大的时候，把所有函数都导入进来，会占用资源，因为有一些的函数用不到；\r
- 如果模块中有函数的名称与项目里面使用的名称相同，可能会导致函数被覆盖掉.\r
\r
\`\`\`python\r
from module_name import *\r
\`\`\`\r
\r
实例：\r
\r
\`\`\`python\r
# utils.py\r
def element(size, *names):\r
    print("\\nMaking a " + str(size) + " size parts are: ")\r
    for name in names:\r
        print("- " + name.title())\r
\`\`\`\r
\r
\`\`\`python\r
from utils import *\r
\r
us.element(16, 'screw')\r
us.element(12, 'hexagon bolt', 'hexagon nut')\r
\`\`\`\r
\r
\`\`\`\r
>> Making a 16 size parts are: \r
>> - Screw\r
\r
>> Making a 12 size parts are: \r
>> - Hexagon Bolt\r
>> - Hexagon Nut\r
\`\`\`\r
\r
------\r
\r
## 7. 类\r
\r
### 7.1 创建与使用类\r
\r
#### 7.1.1 创建Dog类\r
\r
根据开发者需要的属性和函数，创建相应的类.\r
\r
| 运用             | 作用                        |\r
|----------------|---------------------------|\r
| \\__init__(   ) | 初始化类结构体内的变量               |\r
| self           | 以self为前缀的变量都可以提供给；类中的方法使用 |\r
\r
\`\`\`python\r
class Dog:\r
    \r
    def __init__(self, name, age):\r
        self.name = name\r
        self.age = age\r
    \r
    def sit(self):\r
        print(self.name.title() + " is now sitting.")\r
    \r
    def roll_over(self):\r
        print(self.name.title() + " rolled over!")\r
\`\`\`\r
\r
------\r
\r
#### 7.1.2 根据类创建实例\r
\r
\`\`\`python\r
my_dog = Dog('willie', 6)\r
print("My dog's name is " + my_dog.name.title() + " and it's " + str(my_dog.age) + " years old.")\r
\`\`\`\r
\r
\`\`\`\r
>> My dog's name is Willie and he's 6 years old.\r
\`\`\`\r
\r
------\r
\r
1. 访问属性\r
\r
\`\`\`python\r
my_dog.name\r
my_dog.age\r
\`\`\`\r
\r
------\r
\r
2. 调用方法\r
\r
\`\`\`python\r
my_dog = Dog('willie', 6)\r
my_dog.sit()\r
my_dog.roll_over()\r
\`\`\`\r
\r
------\r
\r
3. 创建多个实例\r
\r
\`\`\`python\r
my_dog = Dog('willie', 6)\r
my_dog.sit()\r
my_dog.roll_over()\r
\r
your_dog = Dog('lucy', 3)\r
your_dog.sit()\r
your_dog.roll_over()\r
\`\`\`\r
\r
------\r
\r
### 7.2 使用类与实例\r
\r
#### 7.2.1 创建Car类\r
\r
\`\`\`python\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
my_new_car = Car('audi', 'a4', 2016)\r
print(my_new_car.get_descriptive_name())\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Audi A4\r
\`\`\`\r
\r
------\r
\r
#### 7.2.2 给属性指定默认值\r
\r
- 类中的每一个属性都必须有初始值，哪怕这个值是0或者空字符串；\r
- 在有些情况下，如果设置默认值的时候，在方法\\__init__( )内指定这种初始值是可行的；\r
- 如果对某一个属性这样做了，就不需要包含为它提供初始值的形参.\r
\r
\`\`\`python\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
    \r
my_new_car = Car('audi', 'a4', 2016)\r
print(my_new_car.get_descriptive_name())\r
my_new_car.read_odometer()\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Audi A4\r
>> This car has 0 miles on it.\r
\`\`\`\r
\r
------\r
\r
#### 7.2.3 修改属性的值\r
\r
1. 直接修改属性的值\r
\r
不推荐：要修改一个值，最简单粗暴的方法就是通过实例直接访问它，并赋值.\r
\r
\`\`\`python\r
# utils.py\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
\`\`\`\r
\r
\`\`\`python\r
from utils import Car\r
\r
my_new_car = Car('audi', 'a4', 2016)\r
print(my_new_car.get_descriptive_name())\r
\r
my_new_car.odometer_reading = 23\r
my_new_car.read_odometer()\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Audi A4\r
>> This car has 23 miles on it.\r
\`\`\`\r
\r
------\r
\r
2. 通过方法修改属性的值\r
\r
推荐使用：一般通过创建一个更新方法，就不需要直接访问属性，直接将值传递给一个方法，让它的内部进行更新.\r
\r
\`\`\`python\r
# utils.py\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
        \r
    def update_odometer(self, mileage):\r
        self.odometer_reading = mileage\r
\`\`\`\r
\r
\`\`\`python\r
from utils import Car\r
\r
my_new_car = Car('audi', 'a4', 2016)\r
print(my_new_car.get_descriptive_name())\r
\r
my_new_car.update_odometer(23)\r
my_new_car.read_odometer()\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Audi A4\r
>> This car has 23 miles on it.\r
\`\`\`\r
\r
------\r
\r
3. 通过方法对属性的值进行递增\r
\r
- 有时候需要将属性值递增特定的量，而不是将其设置为全新的值.\r
- 有时候，需要注意安全问题：当要增加里程数的时候，为了避免黑客的恶意注入，要禁止任何人将里程表读数往回调.\r
\r
\`\`\`python\r
# utils.py\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
        \r
    def update_odometer(self, mileage):\r
        if mileage >= self.odometer_reading:\r
        	self.odometer_reading = mileage\r
        else:\r
            print("You can't roll back an odometer!")\r
        \r
    def increment_odometer(self, miles):\r
        self.odometer_reading += miles\r
\`\`\`\r
\r
\`\`\`python\r
from utils import Car\r
\r
my_new_car = Car('audi', 'a4', 2016)\r
print(my_new_car.get_descriptive_name())\r
\r
my_new_car.update_odometer(23500)\r
my_new_car.read_odometer()\r
\r
my_new_car.increment_odometer(100)\r
my_new_car.read_odometer()\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Audi A4\r
>> This car has 23500 miles on it.\r
>> This car has 23600 miles on it.\r
\`\`\`\r
\r
------\r
\r
### 7.3 类的继承关系\r
\r
- 一个类继承另一个类时，它将自动获得另一个类的所有属性和方法；\r
- 原有的类称为父类，而新类称为子类；\r
- 子类继承了其父类的所有属性和方法，同时还可以定义自己的属性和方法.\r
\r
------\r
\r
#### 7.3.1 子类的\\__init__(  )方法\r
\r
\`\`\`python\r
# utils.py\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
        \r
    def update_odometer(self, mileage):\r
        if mileage >= self.odometer_reading:\r
        	self.odometer_reading = mileage\r
        else:\r
            print("You can't roll back an odometer!")\r
        \r
    def increment_odometer(self, miles):\r
        self.odometer_reading += miles\r
\`\`\`\r
\r
\`\`\`python\r
from utils import Car\r
\r
\r
class ElectricCar(Car):\r
    def __init__(self, make, model, year):\r
        super().__init__(make, model, year)  # 初始化父类的属性\r
\r
\r
my_tesla = ElectricCar('tesla', 'model s', 2016)\r
print(my_tesla.get_descriptive_name())\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Tesla Model S\r
\`\`\`\r
\r
------\r
\r
#### 7.3.2 给子类定义属性和方法\r
\r
让一个类继承另一个类后，可以添加区分子类和父类所需的新属性和方法.\r
\r
\`\`\`python\r
# utils.py\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
        \r
    def update_odometer(self, mileage):\r
        if mileage >= self.odometer_reading:\r
        	self.odometer_reading = mileage\r
        else:\r
            print("You can't roll back an odometer!")\r
        \r
    def increment_odometer(self, miles):\r
        self.odometer_reading += miles\r
\`\`\`\r
\r
\`\`\`python\r
from utils import Car\r
\r
\r
class ElectricCar(Car):\r
    def __init__(self, make, model, year):\r
        super().__init__(make, model, year)  # 初始化父类的属性\r
        self.battery_size = 70 # 再初始化子类特有的属性\r
    \r
    def describe_battery(self):\r
        print("This car has a " + str(self.battery_size) + "-KWH battery.")\r
\r
\r
my_tesla = ElectricCar('tesla', 'model s', 2016)\r
print(my_tesla.get_descriptive_name())\r
my_tesla.describe_battery()\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Tesla Model S\r
>> This car has a 70-KWH battery.\r
\`\`\`\r
\r
------\r
\r
#### 7.3.3 重写父类的方法\r
\r
- 对于父类的方法，只要它不符合子类模拟实物的行为，都可以对其进行重写；\r
- 所以，可以在子类中定义一个这样的方法，即它与需要重写的父类方法同名.\r
\r
\`\`\`python\r
# utils.py\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
        \r
    def fill_gas_tank(self):\r
        print("Be Meaningless...")\r
        \r
    def update_odometer(self, mileage):\r
        if mileage >= self.odometer_reading:\r
        	self.odometer_reading = mileage\r
        else:\r
            print("You can't roll back an odometer!")\r
        \r
    def increment_odometer(self, miles):\r
        self.odometer_reading += miles\r
\`\`\`\r
\r
\`\`\`python\r
from utils import Car\r
\r
\r
class ElectricCar(Car):\r
    def __init__(self, make, model, year):\r
        super().__init__(make, model, year)  # 初始化父类的属性\r
        self.battery_size = 70 # 再初始化子类特有的属性\r
    \r
    def describe_battery(self):\r
        print("This car has a " + str(self.battery_size) + "-KWH battery.")\r
    \r
    # 重写该方法\r
    def fill_gas_tank(self):\r
        print("This car doesn't need a gas tank!")\r
\r
\r
my_tesla = ElectricCar('tesla', 'model s', 2016)\r
print(my_tesla.get_descriptive_name())\r
my_tesla.describe_battery()\r
my_tesla.fill_gas_tank()\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Tesla Model S\r
>> This car has a 70-KWH battery.\r
>> This car doesn't need a gas tank!\r
\`\`\`\r
\r
------\r
\r
#### 7.3.4 将实例用做属性\r
\r
- 当属性和方法清单以及文件行数越来越长，就需要将类的一部分作为一个独立的类提取出来；\r
- 可以将大型类拆分成多个协同的小类，并不断给这些小类添加细节，即需求方法.\r
\r
\`\`\`python\r
# utils.py\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
    \r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
    \r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
        \r
    def update_odometer(self, mileage):\r
        if mileage >= self.odometer_reading:\r
        	self.odometer_reading = mileage\r
        else:\r
            print("You can't roll back an odometer!")\r
        \r
    def increment_odometer(self, miles):\r
        self.odometer_reading += miles\r
\r
\r
\r
class Battery:\r
    def __init__(self, battery_size=70):\r
        self.battery_size = battery_size\r
    \r
    def describe_battery(self):\r
        print("This car has a " + str(self.battery_size) + "-KWH battery.")\r
\`\`\`\r
\r
\`\`\`python\r
import utils\r
\r
\r
class ElectricCar(utils.Car):\r
    def __init__(self, make, model, year):\r
        super().__init__(make, model, year)  # 初始化父类的属性\r
        self.battery = utils.Battery()  # 再初始化子类特有的属性\r
\r
\r
my_tesla = ElectricCar('tesla', 'model s', 2016)\r
print(my_tesla.get_descriptive_name())\r
my_tesla.battery.describe_battery()  # 调用新类里面的方法\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Tesla Model S\r
>> This car has a 70-KWH battery.\r
\`\`\`\r
\r
注意：当需要新类的方法时候，调用的方式如下\r
\r
\`\`\`python\r
object_variable.new_object_class.function()\r
\`\`\`\r
\r
------\r
\r
### 7.4 导入类\r
\r
1. 导入单个类\r
\r
\`\`\`python\r
from module_name import class_name\r
\`\`\`\r
\r
------\r
\r
2. 从一个模块中导入多个类\r
\r
\`\`\`python\r
class Car:\r
    def __init__(self, make, model, year):\r
        self.make = make\r
        self.model = model\r
        self.year = year\r
        self.odometer_reading = 0\r
\r
    def get_descriptive_name(self):\r
        long_name = str(self.year) + ' ' + self.make + ' ' + self.model\r
        return long_name.title()\r
\r
    def read_odometer(self):\r
        print("This car has " + str(self.odometer_reading) + " miles on it.")\r
\r
    def update_odometer(self, mileage):\r
        if mileage >= self.odometer_reading:\r
            self.odometer_reading = mileage\r
        else:\r
            print("You can't roll back an odometer!")\r
\r
    def increment_odometer(self, miles):\r
        self.odometer_reading += miles\r
\r
\r
class Battery:\r
    def __init__(self, battery_size=70):\r
        self.battery_size = battery_size\r
\r
    def describe_battery(self):\r
        print("This car has a " + str(self.battery_size) + "-KWH battery.")\r
\r
\r
class ElectricCar(Car):\r
    def __init__(self, make, model, year):\r
        super().__init__(make, model, year)  # 初始化父类的属性\r
        self.battery = Battery()  # 再初始化子类特有的属性\r
\r
\`\`\`\r
\r
\`\`\`python\r
from utils import Car, ElectricCar\r
\r
\r
my_beetle = Car('volkswagen', 'beetle', 2016)\r
print(my_beetle.get_descriptive_name())\r
\r
my_tesla = ElectricCar('tesla', 'model s', 2016)\r
print(my_tesla.get_descriptive_name())\r
\`\`\`\r
\r
\`\`\`\r
>> 2016 Volkswagen Beetle\r
>> 2016 Tesla Model S\r
\`\`\`\r
\r
------\r
\r
3. 导入整个模块\r
\r
\`\`\`python\r
import module_name\r
\`\`\`\r
\r
------\r
\r
4. 导入模块中的所有类\r
\r
\`\`\`python\r
from module_name import *\r
\`\`\`\r
\r
------\r
\r
5. 在模块中导入另一个模块\r
\r
\`\`\`python\r
from utils import Car\r
\r
class Battery:\r
    --snip--\r
\r
class ElectricCar(Car):\r
    --snip--\r
\`\`\`\r
\r
------\r
\r
## 8. 文件与异常\r
\r
### 8.1 从文件中读取数据\r
\r
#### 8.1.1 读取整个文件\r
\r
1. 创建TXT文件，并放入数据.\r
\r
\`\`\`\r
3.1415926535\r
\`\`\`\r
\r
------\r
\r
2. 代码部分\r
\r
\`\`\`python\r
# 要注意路径问题\r
with open('PI.txt') as file:\r
    contents = file.read()\r
    print(contents)\r
\`\`\`\r
\r
------\r
\r
3. 结果\r
\r
\`\`\`\r
>> 3.1415926535\r
\`\`\`\r
\r
------\r
\r
#### 8.1.2 文件路径\r
\r
注意：\r
\r
- Windows系统有时能够正确地解读文件路径中的斜杠，如果使用Windows系统，且结果不符合预期，请确保在文件路径中使用的是反斜杠；\r
- 由于反斜杠在Python中被视为转义标记，为了在Windows中确保正确读取路径，应在原始字符串的方式指定路径，即在开头的单引号前加上r.\r
\r
在Linux与OSX系统中，绝对路径如下：\r
\r
\`\`\`\r
/home/ehmatthes/other_files/text_files/filename.txt\r
\`\`\`\r
\r
------\r
\r
\r
\r
在Windows系统，绝对路径如下：\r
\r
\`\`\`\r
C:\\Users\\ehmatthes\\other_files\\text_files\\filename.txt\r
\`\`\`\r
\r
------\r
\r
#### 8.1.3 逐行读取\r
\r
- 关键字with，负责妥善地打开和关闭文件.\r
- 要以每次一行的方式检查文件，可对文件对象使用for循环.\r
- 消除多余的空白行，用rstrip().\r
\r
***PI.txt***\r
\r
\`\`\`\r
3.415926535\r
  897932384\r
  626433832\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
filename = 'PI.txt'\r
\r
with open(filename) as file_object:\r
    for line in file_object:\r
        print(line.rstrip())\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
filename = 'PI.txt'\r
\r
with open(filename) as file_object:\r
    lines = file_object.readlines()\r
\r
for line in lines:\r
    print(line.rstrip)\r
\`\`\`\r
\r
------\r
\r
#### 8.1.4 使用文件内容\r
\r
\`\`\`python\r
filename = 'PI.txt'\r
\r
with open(filename) as file_object:\r
    lines = file_object.readlines()\r
    \r
pi_string = ''\r
for line in lines:\r
    pi_string += line.strip()\r
\r
print(pi_string)\r
print("PI Length: " + str(len(pi_string)))\r
\`\`\`\r
\r
------\r
\r
#### 8.1.5 截取圆周率位数\r
\r
\`\`\`python\r
filename = 'PI.txt'\r
\r
with open(filename) as file_object:\r
    lines file_object.readlines()\r
    \r
pi_string = ''\r
for line in lines:\r
    pi_string += line.strip()\r
\r
print(pi_string[:52] + "...")\r
print("PI Length: " + str(len(pi_string)))\r
\`\`\`\r
\r
------\r
\r
### 8.2 写入文件\r
\r
- 保存数据的最简单的方式之一是将其写入到文件中.\r
- 通过将输出写入文件，即便关闭包含程序输出的终端窗口，这些输出也依然存在.\r
- 开发者可以在程序结束运行后查看这些输出，可以和别人分享输出文件，还可以编写程序来将这些输出读取到内存中并进行处理.\r
\r
------\r
\r
#### 8.2.1 写入空文件\r
\r
注意：Python只能将字符串写入文本文件，要将数值数据存储到文本文件中，必须先使用函数str( )将其转换为字符串格式.\r
\r
\`\`\`python\r
filename = 'programming.txt'\r
\r
with open(filename, 'w') as file_object:\r
    file_object.write("I love programming.")\r
\`\`\`\r
\r
\`\`\`\r
I love programming.\r
\`\`\`\r
\r
------\r
\r
#### 8.2.2 写入多行数据\r
\r
注意：要每一个字符串占一行，这个时候就需要换行符 >> \\n\r
\r
\`\`\`python\r
filename = 'programming.txt'\r
\r
with open(filename, 'w') as file_object:\r
    file_object.write("I love programming.\\n")\r
    file_object.write("I love creating new games.\\n")\r
\`\`\`\r
\r
\`\`\`\r
I love programming.\r
I love creating new games.\r
\`\`\`\r
\r
------\r
\r
#### 8.2.3 将信息追加到文件\r
\r
如果需要给文件添加内容，而不是覆盖原有的内容，可以使用追加的方式打开文件；\r
\r
\`\`\`python\r
filename = 'programming.txt'\r
\r
with open(filename, 'a') as file_object:\r
    file_object.write("I also love finding meaning in large datasets.\\n")\r
    file_object.write("I love creating app that can run in a browser.\\n")\r
\`\`\`\r
\r
\`\`\`\r
I love programming.\r
I love creating new games.\r
I also love finding meaning in large datasets.\r
I love creating app that can run in a browser.\r
\`\`\`\r
\r
------\r
\r
### 8.3 异常\r
\r
- 异常的特殊对象来管理程序执行期间发生的错误；\r
- Python在处理py文件的时候，发生的错误，它都会创建一个异常对象；\r
- 如果开发者编写了处理该异常的代码，程序将继续运行；\r
- 如果开发者未对异常进行处理，程序将停止，并显示traceback，其中包含有关异常的报告.\r
\r
------\r
\r
#### 8.3.1 使用异常避免崩溃\r
\r
- 使用try-except代码块，来处理异常导致的程序崩溃.\r
- 在except语句里面使用pass关键字，表示当遇到错误，什么都不用管直接跳过异常.\r
\r
\`\`\`python\r
# 原程序\r
# 当输入0的时候，程序会报错，程序被强制性停止\r
print("Give me two numbers, and I'll divide them.")\r
print("Enter 'Q' to quit.")\r
\r
while True:\r
    first_number = input("\\nFirst number: ")\r
    if first_number == 'Q':\r
        break\r
    second_number = input("\\nSecond number: ")\r
    if second_number == 'Q':\r
        break\r
    answer = int(first_number) / int(second_number)\r
    print(answer)\r
\`\`\`\r
\r
------\r
\r
**基于ZeroDivisionError的异常处理**\r
\r
\`\`\`python\r
# 使用try-except改进程序\r
print("Give me two numbers, and I'll divide them.")\r
print("Enter 'Q' to quit.")\r
\r
while True:\r
    first_number = input("\\nFirst number: ")\r
    if first_number == 'Q':\r
        break\r
    second_number = input("\\nSecond number: ")\r
    if second_number == 'Q':\r
        break\r
    try:\r
    	answer = int(first_number) / int(second_number)\r
    except ZeroDivisionError:\r
        print("You can't divide by 0!")\r
    else:\r
    	print(answer)\r
\`\`\`\r
\r
------\r
\r
#### 8.3.2 处理FileNotFoundError异常\r
\r
\`\`\`python\r
filename = 'alice.txt'\r
\r
try:\r
    with open(filename) as file:\r
        contents = file.read()\r
except FileNotFoundError:\r
    msg = "Sorry, the file " + filename + " does not exist."\r
    print(msg)\r
\`\`\`\r
\r
\`\`\`\r
>> Sorry, the file alice.txt does not exist.\r
\`\`\`\r
\r
------\r
\r
#### 8.3.3 分析文本\r
\r
| 函数名       | 作用                                 |\r
|-----------|------------------------------------|\r
| split(  ) | 以空格为分隔符将字符串分拆成多个部分，并将这些部分都存储到一个列表中 |\r
\r
\`\`\`python\r
title = "Alice in Wonderland"\r
print(title.split())\r
\`\`\`\r
\r
\`\`\`\r
>> ['Alice', 'in', 'Wonderland']\r
\`\`\`\r
\r
------\r
\r
\`\`\`python\r
filename = 'alice.txt'\r
\r
try:\r
    with open(filename) as file:\r
        contents = file.read()\r
except FileNotFoundError:\r
    msg = "Sorry, the file " + filename + " does not exist."\r
    print(msg)\r
else:\r
    words = contents.split()\r
    num_words = len(words)\r
    print("The file " + filename + " has about " + str(num_words) + " words.")\r
\`\`\`\r
\r
\`\`\`\r
>> The file alice.txt has about 29461 words.\r
\`\`\`\r
\r
------\r
\r
#### 8.3.4 使用多个文件\r
\r
\`\`\`python\r
def count_words(filename):\r
    try:\r
        with open(filename) as file:\r
            contents = file.read()\r
    except FileNotFoundError:\r
        msg = "Sorry, the file " + filename + " does not exist."\r
        print(msg)\r
    else:\r
        words = contents.split()\r
        num_words = len(words)\r
        print("The file " + filename + " has about " + str(num_words) + " words.")\r
\r
\r
filenames = ['alice.txt', 'siddhartha.txt', 'moby_dick.txt', 'little_women.txt']\r
for filename in filenames:\r
    count_words(filename)\r
\`\`\`\r
\r
\`\`\`\r
>> The file alice.txt has about 29461 words.\r
>> Sorry, the file siddhartha.txt does not exist.\r
>> The file moby_dick.txt has about 215136 words.\r
>> The file little_women.txt has about 189079 words.\r
\`\`\`\r
\r
------\r
\r
### 8.4 存储数据\r
\r
一般来说，存储数据最常用的格式存储是JOSN数据格式；\r
\r
注意：JSON ( JavaScript Object Notation ) 格式最初是为JavaScript开发的，但随后成了一种常见格式，被包括Python在内的众多语言采用.\r
\r
------\r
\r
#### 8.4.1 使用 json.dump() 与 json.load()\r
\r
1. 使用json.dump()存储数据：\r
\r
\`\`\`python\r
import json\r
\r
numbers = [2, 3, 5, 7, 11, 13]\r
\r
filename = 'numbers.json'\r
with open(filename, 'w') as file:\r
    json.dump(numbers, file)\r
\`\`\`\r
\r
文件里面的信息：\r
\r
\`\`\`\r
[2, 3, 5, 7, 11, 13]\r
\`\`\`\r
\r
------\r
\r
2. 使用json.load()加载存储的数据：\r
\r
\`\`\`python\r
import json\r
\r
filename = 'numbers.json'\r
with open(filename) as file:\r
    numbers = json.load(file)\r
\r
print(numbers)\r
\`\`\`\r
\r
\`\`\`\r
>> [2, 3, 5, 7, 11, 13]\r
\`\`\`\r
\r
------\r
\r
#### 8.4.2 保存和读取用户生成的数据\r
\r
对于用户生成的数据，使用json保存会方便传输与读取，因为如果不以某种方式进行存储，等程序停止运行时用户的信息将丢失.\r
\r
1. 把数据存储后打印.\r
\r
\`\`\`python\r
import json\r
\r
username = input("What is you name? ")\r
filename = 'username.json'\r
with open(filename, 'w') as file:\r
    json.dump(username, file)\r
    print("We'll remember you when you come back, " + username + "!")\r
\`\`\`\r
\r
\`\`\`\r
>> What is your name? Eric\r
>> We'll remember you when you come back, Eric!\r
\`\`\`\r
\r
------\r
\r
2. 读取被存储的用户，并打印出来.\r
\r
\`\`\`python\r
import json\r
\r
filename = 'username.json'\r
\r
with open(filename) as file:\r
    username = json.load(file)\r
    print("welcome back, " + username + "!")\r
\`\`\`\r
\r
\`\`\`\r
>> Welcome back, Eric!\r
\`\`\`\r
\r
------\r
\r
3. 合并上面两个程序\r
\r
\`\`\`python\r
import json\r
\r
filename = 'username.json'\r
try:\r
    with open(filename) as file:\r
        username = json.load(file)\r
except FileNotFoundError:\r
    username = input("What is your name? ")\r
    with open(filename, "w") as file:\r
        json.dump(username, file)\r
        print("We'll remember you when you come back, " + username + "!")\r
else:\r
    print("Welcome back, " + username + "!")\r
\`\`\`\r
\r
第一次运行结果：\r
\r
\`\`\`\r
>> What is your name? Eric\r
>> We'll remember you when you come back, Eric!\r
\`\`\`\r
\r
第二次运行结果：\r
\r
\`\`\`\r
>> Welcome back, Eric!\r
\`\`\`\r
\r
------\r
\r
#### 8.4.3 重构\r
\r
- 代码能够正常的运行，但可以做进一步的改进，即将代码划分为一系列完成具体工作的函数，这样的过程被称为重构；\r
- 重构让代码更清晰、更易于理解、更容易拓展.\r
\r
\`\`\`python\r
import json\r
\r
def get_stored_username():\r
    filename = 'username.json'\r
    try:\r
        with open(filename) as file:\r
            username = json.load(file)\r
    except FileNotFoundError:\r
        return None\r
    else:\r
        return username\r
    \r
def greet_user():\r
    username = get_stored_username()\r
    if username:\r
        print("Welcome back, " + username + "!")\r
    else:\r
        username = input("what is your name?")\r
        filename = 'username.json'\r
        with open(filename, 'w') as file:\r
            json.dump(username, file)\r
            print("We'll remember you when you come back, " + username + "!")\r
\r
greet_user()\r
\`\`\`\r
\r
代码重构之后：\r
\r
\`\`\`python\r
import json\r
\r
def get_stored_username():\r
    filename = 'username.json'\r
    try:\r
        with open(filename) as file:\r
            username = json.load(file)\r
    except FileNotFoundError:\r
        return None\r
    else:\r
        return username\r
    \r
def get_new_username():\r
    username = input("What is you name? ")\r
    filename = 'username.json'\r
    with open(filename, 'w') as file:\r
        json.dump(username, file)\r
    return username\r
\r
def greet_user():\r
    username = get_stored_username()\r
    if username:\r
        print("Welcome back, " + username + "!")\r
    else:\r
        username = get_new_username()\r
        print("We'll remember you when you come back, " + username + "!")\r
\r
greet_user()\r
\`\`\`\r
\r
------\r
\r
## 9. 测试代码\r
\r
- 在编写函数或类时，还可以为其编写测试。通过测试，可以确定代码面对各种输入都能够按照要求的那样工作；\r
- 每一个开发者都会犯错误，因此每一个开发者都必须掌握测试代码的技能.\r
\r
------\r
\r
### 9.1 测试函数\r
\r
\`\`\`python\r
def get_formatted_name(first, last):\r
    full_name = first + ' ' + last\r
    return full_name.title()\r
\`\`\`\r
\r
\`\`\`python\r
from name_function import get_formatted_name\r
print("Enter 'Q' at any time to quit.\\nEnter 'K' at any time to keep going.")\r
while True:\r
    choose = input("Please, enter you choose: \\n")\r
    if choose == 'K':\r
        first = input("\\nPlease give me a first name: ")\r
        last = input("Please give me a last name: ")\r
        formatted_name = get_formatted_name(first, last)\r
        print("\\tNeatly formatted name: " + formatted_name + '.')\r
    elif choose == 'Q':\r
        break\r
    else:\r
        print("Please re-enter your selection.")\r
        \r
\`\`\`\r
\r
\`\`\`\r
>> Enter 'Q' at any time to quit.\r
>> Enter 'K' at any time to keep going.\r
>> \r
>> Please, enter you choose: K\r
>> Please give me a first name: janis\r
>> Please give me a last name: joplin\r
>> 		Neatly formatted name: Janis Joplin.\r
>> \r
>> Please, enter you choose: K\r
>> Please give me a first name: bob\r
>> Please give me a last name: dylan\r
>> 		Neatly formatted name: Bob Dylan.\r
>> \r
>> Please, enter you choose: Q\r
\`\`\`\r
\r
- Python标准库中的模块unittest提供了代码测试工具；\r
- 单元测试用于核实函数的某个方面没有问题；\r
- 测试用例是一组单元测试，单元测试一起核实函数在各种情形下的行为都符合要求；\r
- 良好的测试用例考虑到了函数可能收到的各种输入，包含针对所有这些情形的测试；\r
- 全覆盖式测试用例包含一套单元测试，涵盖了各种可能的函数所有方法.\r
\r
\`\`\`python\r
import unittest\r
from name_function import get_formatted_name\r
\r
class NamesTestCase(unittest.TestCase):\r
    def test_first_last_name(self):\r
        formatted_name = get_formatted_name('janis', 'joplin')\r
        self.assertEqual(formatted_name, 'Janis Joplin')\r
\r
unittest.main()\r
\`\`\`\r
\r
------\r
\r
### 9.2 测试类\r
\r
描述了6个常用的断言方法，使用这些方法可以核实返回的值等于或不等于预期的值、返回的值为True或False、返回的值在列表中或不在列表中.\r
\r
| 方法                      | 用途            |\r
|-------------------------|---------------|\r
| assertEqual(a, b)       | 核实 a == b     |\r
| assertNotEqual(a, b)    | 核实 a != b     |\r
| assertTrue(x)           | 核实x为Ture      |\r
| assertFalse(x)          | 核实x为False     |\r
| assertIn(item, list)    | 核实item在list中  |\r
| assertNotIn(item, list) | 核实item不在list中 |\r
\r
\`\`\`python\r
# survey.py\r
class AnonymousSurvey():\r
    def __init__(self, question):\r
        self.question question\r
        self.reponses = []\r
    \r
    def show_question(self):\r
        print(self.question)\r
    \r
    def store_response(self, new_response):\r
        self.responses.append(new_response)\r
    \r
    def show_results(self):\r
        print("Survey results: ")\r
        for response in self.responses:\r
            print('- ' + response)\r
        \r
\`\`\`\r
\r
\`\`\`python\r
from survey import AnonymousSurvey\r
\r
question = "What language did you first learn to speak?"\r
my_survey = AnonymousSurvey(question)\r
\r
my_survey.show_question()\r
print("Enter 'Q' at any time to quit.\\n")\r
while True:\r
    response = input("Language: ")\r
    if response == 'Q':\r
        break\r
    my_survay.store_response(response)\r
\r
print("\\nThank you to everyone who participated in the survey!")\r
my_survay.show_results()\r
\`\`\`\r
\r
\`\`\`\r
>> What language did you first learn to speak?\r
>> Enter 'Q' at any time to quit.\r
>> \r
>> Language: English\r
>> Language: Spanish\r
>> Language: Mandarin\r
>> Language: Q\r
>>\r
>> Thank you to everyone who participated in the survey!\r
>> Survey results: \r
>> - English\r
>> - Spanish\r
>> - Mandarin\r
\`\`\`\r
\r
------\r
\r
\r
\r
**测试AnonymousSurvey类**\r
\r
\`\`\`python\r
import unittest\r
from survey import AnonymousSurvey\r
\r
class TestAnonymousSurvey(unittest.TestCase):\r
    \r
    def test_store_three_responses(self):\r
        question = "What language did you first learn to speak?"\r
        my_survey = ['English', 'Spanish', 'Mandarin']\r
        for response in responses:\r
            my_survey.store_response(response)\r
        \r
        for response in responses:\r
            self.assertIn(response, my_survey.responses)\r
\r
unittest.main()\r
\`\`\`\r
\r
- 利用方法setUp( )，来初始化测试参数；\r
- 创建一个调查对象，创建一个答案列表.\r
\r
\`\`\`python\r
import unittest\r
from survey import AnonymousSurvey\r
\r
class TestAnonymousSurvey(unittest.TestCase):\r
    \r
    def setUp(self):\r
        question = "What language did you first learn to speak?"\r
        self.my_survey = AnonymousSurvey(question)\r
        self.responses = ['English', 'Spanish', 'Mandarin']\r
	\r
    def test_store_three_responses(self):\r
        for response in self.responses:\r
            my_survey.store_response(response)\r
        \r
        for response in self.responses:\r
            self.assertIn(response, my_survey.responses)\r
\r
unittest.main()\r
\r
\`\`\`\r
\r
运行测试用例时，每完成一个单元测试，Python都会打印一个字符：\r
\r
- 测试通过时打印一个 ‘ . ’\r
- 测试引发错误时打印一个 ‘ E ’\r
- 测试导致断言失败时打印一个 ‘ F ’\r
\r
------\r
\r
`,wa=[{id:"1",title:"Python 编程指南",date:"2024-03-15",excerpt:"Python 基础语法和编程技巧指南。",content:Fp,tags:["Python","Programming","Beginner"]},{id:"2",title:"Git 分支命名规则",date:"2024-03-10",excerpt:"规范化的 Git 分支命名规范和最佳实践。",content:Wp,tags:["Git","Version Control","Best Practices"]}],$p=`<div style="text-align: center;">\r
\r
## 忆思首\r
\r
吾坐台前思旧事，月光透雾照台前。\r
\r
感伤往事催泪下，哭过笑过封尘心！\r
\r
门前柳枝随风飘，枯叶残花润入土。\r
\r
事如诸多烦心志，明了知了又如何？\r
\r
</div>\r
`,Ip=`<div style="text-align: center;">\r
\r
## 别离\r
\r
亭院门前叶纷飞，落日西下人憔悴。\r
\r
晚霞夕阳终散去，残月寒风凝叶霜。\r
\r
盏灯落尽千辉絮，纸上终是戚戚言。\r
\r
世间百态为情生，唯我一人对愁眠。\r
\r
</div>\r
`,Pp="RytenBench 是一个本地优先的桌面工作台：文档与知识库、AI 助手、插件中心三块能力在同一个窗口里，数据存在本机。底座是 Electron 44、React 19 与 TypeScript 5.9，渲染层用 React Router 的 hash 路由，数据库是 PGlite（PostgreSQL 的 WASM 构建）配 Drizzle ORM，编辑器基于 TipTap 3。除插件目录与账号同步，其余功能不依赖网络。\n\n它针对的是三处具体的割裂：文档、待办、知识图谱分属三个工具，彼此不认识；AI 会话与真实工作目录脱钩，只能贴代码、改不了文件；插件生态要么绑定某个云账号，要么只分发打包产物，模型拿不到源码。\n\n## 核与插件的边界\n\nNotes、AI 助手、插件中心三个核心面编译进主程序，使用普通的 `harness:*` / `notes:*` / `lattice:*` IPC 命名空间，不进入插件注册表，也没有安装、启用、卸载这些状态。其余能力都是插件：官方提供任务规划与音乐播放器两个，第三方扩展同样从磁盘包加载。\n\n切分判据是能否在不影响其他部分的前提下卸载。核心面之间存在直接的数据引用：助手通过贡献点取得文档、待办与图谱工具，两者共用同一个数据库实例，shell 也依赖它们注册的通道；插件只通过宿主契约与贡献点交互，因此可以整体撤除。\n\n## 文档与知识库\n\n编辑器是 TipTap 3 的所见即所得实现，Markdown 双向转换；MDX 的 `import` / `export` / JSX 在编辑与预览中都原样保留，不被转义。支持斜杠块菜单、表格、任务列表、KaTeX 公式与 Mermaid 图表。粘贴或拖入的图片按类型压缩：截图保持 PNG，其他格式转 JPEG（q0.85），GIF 直通。导入覆盖 `txt` / `md` / `docx` / `html`（DOCX 走 mammoth，网页正文走 Readability，两者统一转 Markdown），导出为 Markdown。\n\n知识库是带嵌套目录的 wiki，文档与目录是多对多关系，同一篇文档可以同时挂在多个知识库里。待办有优先级、状态、分类、Markdown 正文和任务间依赖图。\n\n知识图谱由配置的模型从知识库文档中抽取，流程是：按标题分块 → 实体与关系抽取（LLM 调用带缓存）→ 跨块同名实体合并 → 可选的 gleaning 二次补漏 → 新文档增量追加。结果用 ECharts 渲染，节点位置持久化，构建进度以流式事件推进度浮层。并发数、分块大小、gleaning 阈值，以及图谱与嵌入所使用的模型，均在设置中调整。\n\n## 助手运行时\n\n工作区绑定磁盘上的真实目录，会话、子代理与记忆按工作区隔离，切换工作区不会串历史。\n\n会话层提供的能力包括：流式输出与思考内容展示、工具调用卡片、逐轮用量统计（缓存读/写、推理占比、调用次数）；持久目标（带轮次上限，自动续跑以独立轮次呈现）；计划模式（先探索再通过 `exit_plan_mode` 提交方案，人工批准后才执行）；子代理与后台代理（可并行、有独立系统提示与记忆目录，也可由主代理用 `agent_create` 自行创建）；Agent Teams 的共享任务板（带 `blockedBy` 依赖、写入范围提示与 `revision` 乐观校验，避免并行 worker 争抢同一任务）。\n\n工具面覆盖文件读写、`grep` / `glob`、`web_fetch` / `web_search`、`read_document`（docx / xlsx / pptx）、`read_image`、`apply_patch` 多文件补丁、`str_replace_editor`、`execute`（支持后台作业）、持久 PTY 终端、`run_code`（在 `node:vm` 中以 `await tools.<name>()` 调用只读工具）、`workflow` 编排、定时任务与 `mnemon_*` 记忆工具。一条回复里的多个只读调用并发执行，写操作或命令构成屏障并保持原顺序；工具可声明协作式超时，超时返回可读结果而不是挂住整轮。\n\n权限分三档：`read-only`、`workspace-write`（默认）、`danger-full-access`。`execute` 的每条命令都进 OS 级沙箱——Windows 用受限令牌加 capability SID，Linux 用自建的 Landlock 启动器（装了 `bwrap` 则优先用它），macOS 用系统 `sandbox-exec`。越界写入由内核拒绝，并以 `[sandbox: …]` 标记回给模型；检测不到可用后端时不执行命令，不做无沙箱降级。\n\n写入全部留痕：磁盘上保留前像快照，diff 视图支持按 hunk 保留或回退。上下文靠两套机制维持——回放历史时零成本裁剪工具结果，以及把最旧的对话折叠成结构化摘要检查点。长期记忆是三层结构（每轮注入的 runtime 记忆、按冷热分级的项目文档、带关系图的长期空间），以 13 个工具暴露给模型。\n\n此外还有 MCP 服务接入（stdio 与 Streamable HTTP / SSE，资源可读）、Skills 目录（默认不启用，选中后只注入名称与描述索引，正文按需加载）和定时任务（一次性、每 N 分钟、每天定时，错过的运行跳过而不回放）。\n\n## 插件体系\n\n插件包结构固定：`plugin.json` 声明 id、名称、版本、入口与图标，`main.cjs` 与 `renderer.mjs` 分别是主进程与渲染进程入口，可带懒加载 chunk 与样式文件。宿主在构建期把指向内核的 import 改写为 `@host/**`，运行期注入自己的单实例——主进程侧是数据库、provider、i18n、`safe-send` 等模块表，渲染侧是 15 个宿主 UI 模块加 react、react-dom、antd 等依赖——因此插件不会打包第二份 React 或 antd，provider 上下文与组件实例保持共享。\n\n可逆性是宿主契约的核心：安装返回 dispose 函数，副作用按后进先出回滚，禁用时路由、菜单、设置页、IPC 与事件通道、i18n 资源、注入给模型的工具全部撤销。IPC 通道按 `plugin:<id>:<channel>` 命名，宿主校验归属并拒绝重复注册，插件加载或卸载后把权威通道列表推给预加载白名单。卸载只删代码，数据删除需要单独确认；重装后数据仍在。\n\n## 插件中心\n\n插件中心是可选的。不登录也能用助手、文档与本地插件安装；登录后才出现目录、发布与跨设备同步。会话设计偏保守：access token 只在主进程内存里，refresh token 经系统 keystore 加密并绑定签发节点，换服务器地址旧会话立即失效；渲染进程从不直接向平台发 HTTP 请求。\n\n安装走 hub 或本地包，两条路径最终进同一个包内核：校验 `sha256`、拒绝路径穿越、校验 `plugin.json`，再落到 `userData/plugins/<id>/`。版本可单独升级或回退，也可一次更新全部已过期插件。带源码的版本会额外解出源码并写 `source.json` 标记；选择在对话里编辑时，该目录被当作插件工作区打开，模型直接修改文件。\n\n同步的对象是安装记录（版本、启用状态）与插件数据快照，不是工作区。同步时机：启动、登录后、每 60 秒、窗口重新获得焦点时拉取；插件变更后 5 秒推送。插件可以自己声明快照内容，没有声明的回落到 `userData/plugin-state/<id>.json`（≤256 KiB）。冲突用 `data_rev` 检测，记下来让用户选，不静默覆盖；平台侧已删除的插件，安装记录标为孤儿，本地文件不动。账号数据按 `userData/profiles/<baseURL + userId>/` 隔离，切换账号时原地换容器，不必重启进程。\n\n## 进程结构\n\n```text\nrenderer · React 19 · hash routing\n  ├─ 系统页：助手 / Library / 插件仓库 / More\n  └─ 插件 UI：plugin:// 加载，仅可占用宿主槽位\n        │\n        │ preload · contextBridge\n        │ window.api.system / .lattice / .plugin\n        ▼\nmain · Node\n  ├─ AI 运行时：messages / tools / chat-model / graph\n  ├─ 工具注册表 → 权限模式（只读·工作区·完全访问）→ OS 沙箱\n  ├─ PGlite + Drizzle：单集群，启动期加锁迁移\n  ├─ 插件宿主：可逆加载，effect 按 LIFO 回滚\n  └─ Lattice 客户端：session / hub / sync\n        │\n        ├── 工作区目录：文件工具、前像快照、diff\n        ├── userData：数据库、插件、密钥、会话\n        └── HTTP(S) /v1 ──► Lattice 节点\n```\n\n分工是单向的：渲染进程只负责界面，不持有令牌，也不发网络请求；主进程持有会话、数据库、模型密钥和全部文件权限；预加载层是两者之间唯一的门，通道白名单由主进程下发。模型能做的每一件事，都是主进程显式注册的一个工具——这是允许它改文件的前提。\n\n## 三个设计取舍\n\n**1. 自研 AI 运行时，不用第三方 agent 框架。** `src/main/ai/` 只覆盖需要的表面：消息类型、工具工厂、chat model 契约、一个最小状态图。几处刻意的选择：`invoke()` 内部恒走流式，把增量喂给图；`bindTools()` 返回轻量包装，并发代理不会互相污染工具集；不内置重试，重试预算集中在 `model-recovery.ts`，谁能重试、重几次、从哪一步续跑都是可读代码。其中一处值得说明的是空响应处理：部分网关会用 2xx 返回空流或错误页，上游框架通常视为成功，得到一个空回合；这里的做法是先用非流式再请求一次，仍为空则抛 `ModelEmptyResponseError`，附带 `finish_reason` 与两份原始响应。OpenAI 兼容层同样偏宽容：base URL 两种写法都试，SSE、仅 CR 的分帧、裸 NDJSON、JSON 数组都能解析；网关因不认识 `stream_options`、`thinking` 之类可选字段返回 400/422 时，退成最小请求体再试一次。\n\n**2. 把权限下沉到操作系统。** 应用层校验容易被绕过，因此每次命令执行都经过内核级边界，越界写入以内核拒绝的形式返回给模型。代价是沙箱后端不可用时只能拒绝执行，没有无沙箱回退。\n\n**3. 插件宿主坚持单实例注入。** 若允许插件各自打包 React 或 antd，provider 上下文会分裂，样式与 hooks 也会出现两套语义。代价是插件必须遵守 `@host/**` 的导入约定与槽位契约，收益是禁用、替换、升级都不会留下半生效的状态。\n\n## 与 Lattice 的分工\n\n插件中心只是这个仓库的一半，另一半在 [Lattice](/diary/5)：目录、版本、审核、安装记录与数据快照都存在平台侧。\n\n```text\nRytenBench（制作端）\n  插件源码 + 打包 zip\n        │  POST /v1/hub/plugins（包 + 源码 + 版本 + changelog）\n        ▼\nLattice（送达端）\n  草稿版本 pending ──► 管理员审核 ──► published（版本不可变）\n        │\n        ▼\n  目录 / 版本历史 / 安装记录 / 插件数据快照\n        │  GET .../download → 302 /t/{token}\n        ▼\n另一台机器：userData/plugins/<id>/\n        └──► 解出源码进对话 ──► 模型修改 ──► 再发新版本\n```\n\n这条线是闭合的：在一台机器上写插件、打包、发布；审核通过后另一台机器登录即可安装；装下来的版本自带源码，可以直接进对话修改。中间不需要手工拷文件或记住上次放在哪个目录。\n\n## 现状\n\n| 项 | 现状 |\n| --- | --- |\n| 代码规模 | `src/` 下 666 个 TypeScript 文件、约 16.8 万行；47 个离线回归测试文件（`node:assert`，逐个进程执行） |\n| 运行时 | Electron 44，主 / 预加载 / 渲染三进程 |\n| 存储 | PGlite + Drizzle，单集群，迁移启动期加锁应用 |\n| 模型接入 | 13 个协议条目：OpenAI 兼容、Anthropic、Gemini、Vertex、Bedrock Converse、Cloudflare Workers AI、Mistral、Ollama、OpenRouter、xAI 及两种自定义端点 |\n| 插件 | 官方两个（`task-planner`、`music-player`）；全新安装的插件表为空 |\n| 平台 | Windows / macOS / Linux 安装包，无 Web 与移动端 |\n\n已知限制：\n\n- **同步范围只有插件。** 工作区文件、会话、笔记与数据库都不上云。这是隐私上的取舍，代价是换机器不是无缝迁移。\n- **两个工具只在完全访问模式下可用。** `terminal_open` 与 `run_code` 需要真实 PTY 和 `node:vm`，两者都不是安全边界，因此被限制在 `danger-full-access`。\n- **核心里没有内置插件。** 新装的客户端插件列表是空的。\n- **只有桌面端。** 没有浏览器版本，也没有移动端。\n\n## 运行\n\n```bash\ngit clone https://github.com/Aitenry/ryten-bench.git\ncd ryten-bench\npnpm install\npnpm dev\n```\n\nNode ≥ 20.19（推荐 22 LTS），pnpm ≥ 9。不登录即可使用助手、文档和本地插件安装；插件中心需要指向一个 Lattice 节点的账号。\n\n仓库地址：[github.com/Aitenry/ryten-bench](https://github.com/Aitenry/ryten-bench)，Apache-2.0 许可。\n",ny=`Lattice 是一个统一消息传输平台：多协议接入、任意格式消息、离线补投、高可用部署。它由三部分组成——单二进制的 Rust 节点、一套 React 管理控制台，以及面向开发与生产形态的部署资产。

它不承载业务语义。消息是什么格式、属于哪个业务，平台不关心；平台关心的是信封结构、投递状态、顺序与可达性。插件中心、录音分发、大文件传输都是这套机制的用法，而不是它的目的。

## 设计原则

三条约束贯穿整个设计：

- **默认零知识。** 服务不解析、不解密消息体，只处理统一信封——\`id\`、会话、发送方、类型、内容类型、编码、压缩、分片表、路由目标、时间戳、校验和。需要看内容必须显式启用 \`inspectable\` 模式；这条边界一旦松动，平台就会逐渐长出业务逻辑。
- **中间件是组件，不是实现细节。** PostgreSQL 是权威存储，Redis 提供热态与默认总线，NATS JetStream 可作主总线，MinIO 存大对象、媒体分片与插件包。全部部署在进程之外：故障时能定位到具体组件，扩容时能单独扩。
- **能力按需编译。** QUIC、WebTransport、WASM 插件宿主、OTLP 追踪都是 feature flag，默认不编译进节点。

## 架构

\`\`\`text
客户端：桌面 / Web / 设备 / 服务
   │  REST · WebSocket · gRPC · MQTT · QUIC · WebTransport
   ▼
lattice-node（单二进制，无状态，可水平扩展）
   ├─ ingress   协议适配 · RS256 验签 · 设备指纹 · 限流
   ├─ pipeline  校验 → 幂等去重 → 分片 → 压缩 / 加密
   ├─ routing   在线多端投递 · 离线队列与补投 · 话题广播
   ├─ media     信令 · WS 隧道兜底 · TURN 票据 · 录制旁路
   └─ admin     /v1/admin/* · Prometheus 指标 · 审计日志
        │                 │                  │
        ▼                 ▼                  ▼
   PostgreSQL        Redis / NATS         MinIO
   权威存储           热态 + 总线         对象 / 分片 / 媒体
        │
        ▼
lattice-transfer（无状态）
   HMAC 票据 → Range · 断点续传 · 多端点故障转移
\`\`\`

节点本身无状态，连接落在哪个节点由 Redis 的在线索引记录，跨节点投递走总线（默认 Redis Pub/Sub，可切 NATS JetStream）。

一条 WebSocket 消息的路径：\`hello\` 携带 access token 与设备指纹，服务端验签、查设备、登记在线索引；消息到达后先做幂等判定，超过阈值则切片，小消息直接进管道；路由层检查接收方是否在线，在线推到对应连接，离线写入待投队列，重试到上限进死信；持久化完成后回 \`receipt\`。

接入层把六种协议收敛到同一套信封。WebSocket 与 REST 共用端口，靠升级请求区分；MQTT 支持 TLS / mTLS、QoS 2、通配符订阅与共享订阅，入站消息同样进入管道持久化，并支持按 topic 的离线补投；QUIC 与 WebTransport 默认不编译，需要用 \`--features quic,webtransport\` 构建；gRPC 是节点间接口（\`Route\` / \`FetchChunks\` / \`Heartbeat\` / \`WatermarkSync\`），用于跨节点投递与 Redis 故障后的序号水位对账。媒体面单独处理信令与隧道：信令走信封，媒体优先 WebRTC，失败回退到 WS 二进制隧道，TURN 凭证由节点临时签发；录制旁路只在隧道回退路径上开启，写入有界队列，队列满则丢弃并计数。

## 传输路径矩阵

同一条消息走哪条路径由大小和类型决定，边界在文档中是一张唯一权威的表，避免两端各自取值：

| 条件 | 路径 | 说明 |
| --- | --- | --- |
| ≤ 1 MB | 单信封，payload 内联 | 落 \`messages\` 表，WS \`envelope\` 帧传输 |
| 1 MB – 32 MB（可配） | WS 分片信封 | 256 KB 每片，片级 xxhash64，整体 sha256，缺片用 \`request-chunks\` 定向重传 |
| > 32 MB 或文件 / 图像 / 媒体 | MinIO Multipart | 8 MB 每片，\`chunks_index\` 记录进度，支持断点续传 |
| 流（音视频） | 媒体面 | 不走分片管道；信令走信封，媒体走 WebRTC / QUIC / WS 隧道 |

分片信封不落 \`messages\`、不分配会话序号，幂等键是 \`<id>.c<i>\`；只有重组校验通过时才产生逻辑消息并获得 \`seq\`。这条归属规则写在设计文档里，因为一旦分片被当成独立消息入库，消息列表会重复、序号会膨胀。

## 可靠性

**幂等判定分两层，顺序另有一层保障。** 去重热层是 Redis 的 \`dedup:{id}\` SETNX 加 TTL，冷层是 PG 表 \`message_dedup(id)\` 的唯一约束——插入冲突即判重，直接回 \`ack(state=delivered)\`。保留期取 \`max(消息 TTL, 重传窗口)\`，默认 24 小时；永不过期消息的去重记录随消息一起保留。顺序由会话序号承担：Redis 递增、PG 侧留水位，用于排序与故障后对账，不参与去重判定。

压测期间出现过一次反向验证：清空 Redis 后重跑同一批消息 id，热层失效，PG 冷层仍然拦住了它们，回了 \`delivered\` 却不路由。排查结果是压测脚本的消息 id 不唯一——脚本缺陷，但正好验证了冷层的必要性。

**离线投递分三个粒度。** \`pending:{user}\` 用户级、\`pending:{user}:{device}\` 设备定向、\`pending:{user}:topic:{t}\` 广播离线，都是以序号为 score 的 ZSET。多端语义是默认全端投递、设备级独立 ACK、任一设备 acked 即视为回执完成、已读水位按 \`(conversation, device)\` 单独记录。这三套待投队列是 Redis 中唯一无法自证的数据，所以有一个周期 5 分钟的重建对账任务，专门处理主从切换后条目静默消失的情况。

**降级路径逐条写明。** PG 暂时不可写时，节点把满足条件的小消息写进本地 WAL——只收 payload 内联、无对象引用、≤1 MB、非分片的消息，文件超过 64 MiB 明确拒绝并计数，恢复后按 2 秒周期回放，回放只补持久化，依靠去重保证幂等，不重复路由、不重发回执。Redis 抖动时用本地路由缓存兜底并标记 stale，同时禁止跨节点投递。NATS 不可用时广播退回 Redis Pub/Sub。哪些在承诺内、哪些不在，文档分开写：PG 与 Redis 同时失效不在承诺内。

## 下载传递平面

比发消息更麻烦的是下载：几十兆的安装包、源码归档或一段录制，要稳定送到一台网络一般的机器上，还要能断点续传、能重试，同时不把对象存储的地址与签名暴露给客户端。

控制面与数据面因此拆成两个进程。节点只做一件事：为 \`/v1/hub/.../download\`、源码归档、大消息、分片、录制段签一张短期 HMAC 票据，返回 \`302 /t/{token}\`；字节由 \`lattice-transfer\` 流式输出，支持 \`Range\`、断点续传与多端点故障转移，可独立水平扩展。节点本身不代理对象字节，客户端也不需要知道 MinIO 在哪、桶叫什么。关掉 transfer 后回退为对象存储预签名重定向，行为等价但少一层隔离。

边界同样明确：transfer 不做 JWT 鉴权（只认能力票据）、不解析或转码内容（零知识边界不变）、不做 CDN 缓存失效（内容按 sha256 标记 immutable）。

## 插件目录

83 条 REST / WS / SSE 路径里，有 13 条属于插件中心：

\`\`\`text
GET    /v1/hub/plugins — 目录（搜索、分类、分页）
POST   /v1/hub/plugins — 发布，创建草稿版本
GET    /v1/hub/plugins/{id} — 详情（版本列表与 README）
DELETE /v1/hub/plugins/{id} — 下架
PUT    /v1/hub/plugins/{id}/versions/{v}/blob — 上传安装包字节
GET    /v1/hub/plugins/{id}/versions/{v}/source — 源码归档（PUT 上传）
GET    /v1/hub/plugins/{id}/versions/{v}/download — 带票据的下载跳转
GET    /v1/hub/installs — 拉取安装记录
PUT    /v1/hub/installs/{id} — 上报单条记录（DELETE 移除）
GET    /v1/hub/mine — 我发布的
GET    /v1/hub/stats — 下载计数
GET    /v1/admin/hub/reviews — 待审列表
POST   /v1/admin/hub/plugins/{id}/versions/{v}/approve — 批准
POST   /v1/admin/hub/plugins/{id}/versions/{v}/reject — 驳回
\`\`\`

规则是：用户发布的版本先进待审队列，批准后才对他人可见；已批准版本不可变，修改必须发新版本；未上传包体的草稿 30 分钟后清理。元数据走 REST，字节走 transfer。这套接口不知道插件是什么，只知道版本、字节与可见性——正因如此，同一套机制可以同时承载消息、分片、录制片段与同步记录。

## 安全与可观测

访问令牌是 RS256 签名的 JWT，刷新令牌轮换且只存哈希；签名密钥支持双 key 重叠窗口，轮换期间新旧令牌都能验过。每个安装登记设备指纹，角色分 \`admin\` / \`ops\` / \`user\`，最低权限的 \`user\` 只能访问自己的资料、设备、会话、消息、话题与插件提交。交付形态上，密钥只从环境变量或密钥管理器注入，不写 TOML、ConfigMap、镜像或日志。

可观测由 Prometheus 指标、Grafana 看板与分级告警组成：P1 覆盖服务不可用、消息积压超阈值、去重全层失效；P2 覆盖延迟超标、重传率升高、WAL 增长；P3 覆盖磁盘与内存水位。OTLP 追踪是可选编译项。核心指标包括连接数、消息计数、端到端延迟与背压丢弃计数——最后一项在媒体压测中做到了逐帧对账。

## 与 RytenBench 的分工

这条线的另一端是 [RytenBench](/diary/1)：客户端知道插件是什么，Lattice 不知道。

\`\`\`text
RytenBench（制作端）
  插件源码 + 打包 zip
        │  POST /v1/hub/plugins（包 + 源码 + 版本 + changelog）
        ▼
Lattice（送达端）
  草稿版本 pending ──► 管理员审核 ──► published（版本不可变）
        │
        ▼
  目录 / 版本历史 / 安装记录 / 插件数据快照
        │  GET .../download → 302 /t/{token}
        ▼
另一台机器：userData/plugins/<id>/
        └──► 解出源码进对话 ──► 模型修改 ──► 再发新版本
\`\`\`

边界是明确的：知道插件语义的一侧不负责送达，负责送达的一侧不理解插件。代价是多一层协议，收益是两侧可以各自演进——客户端的插件模型变化不需要平台跟着改，平台的传输机制升级也不需要客户端参与。

## 实测与未验证项

压测脚本与原始数据都在仓库的 \`perf/reports/\` 下，失败档位保留。

| 场景 | 实测 | 判定 |
| --- | --- | --- |
| 连接风暴（单节点） | 5000 WS 连接，建连 P99 144 ms，稳定 30 秒无异常断开，RSS 249.5 MB | PASS |
| 消息吞吐 500 msg/s | receipt P99 145 ms | PASS |
| 消息吞吐 1000 msg/s | 全部收齐，receipt P99 4.57 s | 饱和拐点 |
| 消息吞吐 2000 msg/s | 服务端 ingest 上限约 1203 msg/s，收齐率 60% | FAIL |
| 离线补投 | 1000 用户 × 10 条，10000 条补投耗时 5.65 s（约 1770 msg/s），0 重复、0 缺口 | PASS |
| 媒体隧道 | 100 路 × 64 KiB 帧，中继 P99 243–300 ms | PASS |
| 三节点（每节点 400 msg/s） | 聚合 1199.5 msg/s，线性度 1.0004，到达率 100% | PASS |

设计目标是单节点 5 万连接、1 万 msg/s、同机房 P2P 延迟 P99 低于 50 ms。当前实测分别是目标的 10%、12%，延迟指标尚未有真实观测——\`lattice_e2e_latency_seconds\` 仍是占位值。另外几项没有验收条件：跨主机集群的线性度、NATS 总线下的多节点结果、5 万台设备离线补投、5000 路媒体流。所有数字都来自一台共享笔记本，PG 与 Redis 为单容器单实例，多节点档位的失败大多源于共享依赖先饱和，而不是节点本身——这一点在报告里单独标注，没有当作生产容量。

## 部署与运行

\`\`\`bash
cargo vendor cargo-vendor2
docker compose -f deploy/compose/dev.yaml up -d --build
\`\`\`

开发栈起来后：控制台 \`127.0.0.1:8088\`（nginx 反代 \`/v1\` 与 \`/t\`），节点 8080，transfer 8090，MinIO 控制台 9001，Prometheus 指标 9100 / 9101，MQTT 1883，NATS 4222。控制台 19 个页面，中英双语，覆盖节点、队列、死信、话题、会话、设备、审计、密钥、插件审核与数据同步。开发栈首次启动会创建管理员账号，口令在 \`deploy/config/dev.toml\` 中，仅限本地，对外开放前必须更换。

部署资产分四类：\`compose/dev.yaml\` 单机开发栈，\`compose/prod.yaml\` 单机生产形态（生成密钥、中间件带口令、只暴露控制台端口），\`compose/ha-dev.yaml\` 多节点演练栈，\`deploy/helm/lattice\` 带自动扩缩、中断预算、网络策略与备份的 Helm chart。\`deploy/production/\` 里的 Patroni、etcd、Sentinel、纠删码拓扑是组件级起点，不是开箱即用的集群，文档逐条说明哪些性质仍需要在目标环境验证。

仓库规模：90 个 Rust 文件、约 7.3 万行，三个 crate（\`lattice-core\` / \`lattice-node\` / \`lattice-plugins\`），12 个数据库迁移，83 条 OpenAPI 路径。设计文档集共 8 份（仓库根 2 份，\`client/docs\` 与 \`platform/docs\` 各 3 份），跨文档的约定以「定义处 + 引用处」的形式维护，同一参数不允许出现第二种取值。

仓库地址：[github.com/Aitenry/lattice](https://github.com/Aitenry/lattice)，Apache-2.0 许可。
`,Oa=[{id:"1",title:"RytenBench：一个本地优先的桌面工作台",date:"2026-11-22",weather:"晴",mood:"踏实",excerpt:"三个核心面加可卸载的插件体系，数据落在本地 PGlite。",content:Pp,tags:["项目","Electron","AI","架构"]},{id:"5",title:"Lattice：多协议消息传输平台",date:"2026-11-22",weather:"晴",mood:"兴奋",excerpt:"单二进制 Rust 节点，多协议接入、离线补投与无状态下载面。",content:ny,tags:["项目","Rust","分布式","消息平台"]},{id:"3",title:"题记-2020.12.28.夜",date:"2020-12-28",weather:"夜",mood:"别离",excerpt:"别离 - 亭院门前叶纷飞，落日西下人憔悴。",content:Ip,tags:["诗","别离","感悟"]},{id:"4",title:"题记-2020.6.12.夜",date:"2020-06-12",weather:"夜",mood:"感伤",excerpt:"忆思首 - 吾坐台前思旧事，月光透雾照台前。",content:$p,tags:["诗","感悟","生活"]}],Qm=["home","diaries","articles","photos","reading","tools"],ey=({activeSection:o,isDarkMode:z,onToggleTheme:S,handleNavClick:f})=>{const{t:j}=_n(),T=ni(),[w,R]=Q.useState(!1),[q,H]=Q.useState(!1),[Z,A]=Q.useState(""),[N,I]=Q.useState(!1),[cn,on]=Q.useState(0),Sn=Q.useRef(null),Xn=Q.useRef(null),{scrollY:fe}=Ms();Zm(fe,"change",O=>R(O>24)),Q.useEffect(()=>(document.body.style.overflow=q||N?"hidden":"",()=>{document.body.style.overflow=""}),[q,N]),Q.useEffect(()=>{const O=L=>{(L.metaKey||L.ctrlKey)&&L.key.toLowerCase()==="k"&&(L.preventDefault(),H(vn=>!vn))};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[]),Q.useEffect(()=>{if(q){const O=setTimeout(()=>Sn.current?.focus(),60);return()=>clearTimeout(O)}},[q]);const nn=Z.trim().toLowerCase(),Cn=nn?wa.filter(O=>O.title.toLowerCase().includes(nn)||O.excerpt.toLowerCase().includes(nn)||O.tags.some(L=>L.toLowerCase().includes(nn))):[],k=nn?Oa.filter(O=>O.title.toLowerCase().includes(nn)||O.excerpt.toLowerCase().includes(nn)||O.tags.some(L=>L.toLowerCase().includes(nn))):[],Bn=[...k.map(O=>({to:`/diary/${O.id}`,title:O.title,excerpt:O.excerpt})),...Cn.map(O=>({to:`/article/${O.id}`,title:O.title,excerpt:O.excerpt}))],Ln=Q.useRef(Bn),wn=Q.useRef(cn);Q.useEffect(()=>{Ln.current=Bn}),Q.useEffect(()=>{wn.current=cn}),Q.useEffect(()=>{if(!q)return;const O=L=>{if(L.key==="Escape"){H(!1);return}const vn=Ln.current;if(vn.length!==0){if(L.key==="ArrowDown")L.preventDefault(),on(On=>Math.min(On+1,vn.length-1));else if(L.key==="ArrowUp")L.preventDefault(),on(On=>Math.max(On-1,0));else if(L.key==="Enter"){L.preventDefault();const On=vn[wn.current];On&&(H(!1),A(""),T(On.to))}}};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[q,T]),Q.useEffect(()=>{Xn.current?.scrollIntoView({block:"nearest"})},[cn]);const kn="flex h-9 w-9 items-center justify-center border border-line text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)] cursor-pointer",Oe=()=>nn?k.length===0&&Cn.length===0?u.jsxs("div",{className:"py-14 text-center",children:[u.jsx("p",{className:"text-sm font-medium",children:j("navigation.noArticlesFound")}),u.jsx("p",{className:"mt-1 eyebrow text-mute",children:j("navigation.tryADifferentSearchTerm")})]}):u.jsxs("div",{className:"space-y-6",children:[k.length>0&&u.jsxs("div",{children:[u.jsx("h4",{className:"eyebrow mb-1 px-1 text-mute",children:j("navigation.diaries")}),u.jsx("div",{className:"h-rule"}),k.map((O,L)=>{const vn=L===cn;return u.jsxs(jt,{prefetch:"intent",to:`/diary/${O.id}`,ref:vn?On=>{Xn.current=On}:void 0,onClick:()=>{H(!1),A("")},className:`group flex items-start justify-between gap-3 border-b border-line px-1 py-3 transition-colors ${vn?"bg-soft":""}`,children:[u.jsxs("div",{className:"min-w-0",children:[u.jsx("p",{className:`truncate font-display text-base font-medium ${vn?"text-[var(--accent)]":""}`,children:O.title}),u.jsx("p",{className:"mt-0.5 line-clamp-1 text-xs text-mute",children:O.excerpt})]}),u.jsx(Ns,{size:16,className:"mt-1 shrink-0 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"})]},`d-${O.id}`)})]}),Cn.length>0&&u.jsxs("div",{children:[u.jsx("h4",{className:"eyebrow mb-1 px-1 text-mute",children:j("navigation.articles")}),u.jsx("div",{className:"h-rule"}),Cn.map((O,L)=>{const vn=k.length+L===cn;return u.jsxs(jt,{prefetch:"intent",to:`/article/${O.id}`,ref:vn?On=>{Xn.current=On}:void 0,onClick:()=>{H(!1),A("")},className:`group flex items-start justify-between gap-3 border-b border-line px-1 py-3 transition-colors ${vn?"bg-soft":""}`,children:[u.jsxs("div",{className:"min-w-0",children:[u.jsx("p",{className:`truncate font-display text-base font-medium ${vn?"text-[var(--accent)]":""}`,children:O.title}),u.jsx("p",{className:"mt-0.5 line-clamp-1 text-xs text-mute",children:O.excerpt})]}),u.jsx(Ns,{size:16,className:"mt-1 shrink-0 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"})]},`a-${O.id}`)})]})]}):u.jsx("div",{className:"py-14 text-center eyebrow text-mute",children:j("navigation.startTypingToSearch")});return u.jsxs(u.Fragment,{children:[u.jsx("header",{className:`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${w?"border-b border-line bg-[var(--paper)]/90 backdrop-blur-md":"border-b border-transparent"}`,children:u.jsxs("nav",{className:"mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:px-8",children:[u.jsxs(jt,{to:"/home",onClick:O=>f(O,"home"),className:"font-display text-xl font-semibold tracking-tight transition-colors duration-200 hover:text-[var(--accent)]",children:["Aitenry",u.jsx("span",{className:"text-accent",children:"."})]}),u.jsx("div",{className:"hidden items-center gap-5 md:flex lg:gap-7",children:Qm.map((O,L)=>{const vn=o===O;return u.jsxs(jt,{to:`/${O}`,onClick:On=>f(On,O),className:`eyebrow link-underline transition-colors duration-200 ${vn?"text-accent":"text-mute hover:text-ink"}`,children:[u.jsxs("span",{className:"mr-1 opacity-60",children:["0",L+1]}),j(`navigation.${O}`)]},O)})}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("button",{onClick:()=>H(!0),"aria-label":j("navigation.search"),className:kn,children:u.jsx(Op,{size:16})}),u.jsx("button",{onClick:S,"aria-label":j("navigation.toggleTheme"),className:`${kn} hidden sm:flex`,children:z?u.jsx(Hm,{size:16}):u.jsx(Cm,{size:16})}),u.jsx("a",{href:"https://github.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",className:`${kn} hidden lg:flex`,children:u.jsx(Ir,{size:16})}),u.jsx("a",{href:"https://gitee.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"Gitee",className:`${kn} hidden lg:flex`,children:u.jsx(zs,{size:16})}),u.jsx("button",{onClick:()=>I(O=>!O),"aria-label":"menu",className:`${kn} md:hidden`,children:N?u.jsx(Wr,{size:17}):u.jsx(Dp,{size:17})})]})]})}),u.jsx($r,{children:N&&u.jsxs(Kn.div,{initial:{opacity:0,y:-12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{duration:.25,ease:"easeOut"},className:"fixed inset-0 z-50 bg-[var(--paper)] md:hidden",children:[u.jsx("button",{onClick:()=>I(!1),"aria-label":"close menu",className:"absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-line text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(Wr,{size:17})}),u.jsxs("div",{className:"flex h-full flex-col overflow-y-auto px-6 pb-10 pt-24",children:[Qm.map((O,L)=>u.jsx(Kn.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},transition:{delay:.06*L,duration:.35},className:"border-b border-line",children:u.jsxs(jt,{to:`/${O}`,onClick:vn=>{f(vn,O),I(!1)},className:"flex items-baseline gap-4 py-5",children:[u.jsxs("span",{className:"eyebrow text-accent",children:["0",L+1]}),u.jsx("span",{className:"font-display text-4xl font-semibold",children:j(`navigation.${O}`)})]})},O)),u.jsxs(Kn.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.25},className:"mt-auto flex items-center justify-between",children:[u.jsxs("div",{className:"flex gap-3",children:[u.jsx("a",{href:"https://github.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",className:"flex h-11 w-11 items-center justify-center border border-line text-mute transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(Ir,{size:19})}),u.jsx("a",{href:"https://gitee.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"Gitee",className:"flex h-11 w-11 items-center justify-center border border-line text-mute transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(zs,{size:19})})]}),u.jsxs("button",{onClick:S,className:"eyebrow flex h-11 items-center gap-2 border border-line px-4 text-mute transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",children:[z?u.jsx(Hm,{size:16}):u.jsx(Cm,{size:16}),j("navigation.toggleTheme")]})]})]})]})}),u.jsx($r,{children:q&&u.jsx(Kn.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.18},className:"fixed inset-0 z-50 bg-[var(--paper)]/70 backdrop-blur-sm",onClick:()=>H(!1),children:u.jsxs(Kn.div,{initial:{opacity:0,y:-14},animate:{opacity:1,y:0},exit:{opacity:0,y:-14},transition:{duration:.25,ease:"easeOut"},className:"mx-auto mt-24 w-[calc(100%-2rem)] max-w-2xl border border-line bg-[var(--paper)] p-6 shadow-[8px_8px_0_0_var(--ink)] sm:p-8",onClick:O=>O.stopPropagation(),children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"eyebrow text-accent",children:j("navigation.search")}),u.jsx("button",{onClick:()=>H(!1),"aria-label":"close",className:"flex h-8 w-8 items-center justify-center border border-line text-mute transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(Wr,{size:16})})]}),u.jsxs("div",{className:"mt-5 flex items-center gap-3 border-b-2 border-[var(--ink)] pb-3",children:[u.jsx(Up,{size:18,className:"text-mute"}),u.jsx("input",{ref:Sn,type:"text",value:Z,onChange:O=>{A(O.target.value),on(0)},placeholder:j("navigation.typeToSearch"),className:"h-9 flex-1 bg-transparent font-mono text-base text-ink placeholder:text-mute focus:outline-none"}),u.jsx("kbd",{className:"hidden border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-mute sm:block",children:"esc"})]}),u.jsx("div",{className:"nice-scroll mt-4 max-h-[52vh] overflow-y-auto",children:Oe()}),u.jsx("p",{className:"eyebrow mt-4 border-t border-line pt-3 text-mute",children:j("navigation.kbdHint")})]})})})]})},ty=({scaleX:o})=>u.jsx(Kn.div,{className:"fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[var(--accent)]",style:{scaleX:o},"aria-hidden":!0}),ay=["home","diaries","articles","photos","reading","tools"],ly=()=>{const{t:o}=_n(),z=new Date().getFullYear();return u.jsxs("footer",{className:"relative z-10 border-t border-line",children:[u.jsx("div",{className:"mx-auto max-w-6xl px-4 py-20 sm:px-6 md:px-8",children:u.jsxs("div",{className:"flex flex-col justify-between gap-10 md:flex-row md:items-end",children:[u.jsxs("div",{children:[u.jsxs("p",{className:"eyebrow text-accent",children:["/ ",o("footer.eyebrow")]}),u.jsx("h2",{className:"mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl",children:o("footer.closing")})]}),u.jsxs("div",{className:"flex flex-col gap-4 md:items-end",children:[u.jsxs("div",{className:"flex gap-3",children:[u.jsx("a",{href:"https://github.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",className:"flex h-11 w-11 items-center justify-center border border-line text-mute transition-all duration-200 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:u.jsx(Ir,{size:19})}),u.jsx("a",{href:"https://gitee.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"Gitee",className:"flex h-11 w-11 items-center justify-center border border-line text-mute transition-all duration-200 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:u.jsx(zs,{size:19})})]}),u.jsx("nav",{className:"flex max-w-xs flex-wrap gap-x-6 gap-y-2 md:max-w-none md:justify-end",children:ay.map(S=>u.jsx(jt,{to:`/${S}`,className:"eyebrow link-underline text-mute transition-colors hover:text-ink",children:o(`navigation.${S}`)},S))})]})]})}),u.jsx("div",{className:"border-t border-line",children:u.jsx("div",{className:"mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 sm:flex-row sm:px-6 md:px-8",children:u.jsxs("p",{className:"eyebrow text-mute",children:["© ",z," Aitenry · ",o("footer.rights")]})})})]})},ry=()=>{const{t:o}=_n(),[z,S]=Q.useState(!1),{scrollY:f}=Ms();return Zm(f,"change",j=>S(j>480)),u.jsx($r,{children:z&&u.jsx(Kn.button,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:12},transition:{duration:.2},onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),"aria-label":o("common.backToTop"),title:o("common.backToTop"),className:"fixed bottom-6 right-6 z-40 flex h-11 w-11 cursor-pointer items-center justify-center border border-line bg-[var(--paper)] text-ink transition-all duration-200 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:u.jsx(Hp,{size:17})})})},iy=()=>u.jsx("div",{"aria-hidden":!0,className:"noise"}),uy=({quantity:o=80,color:z=[.106,.098,.082],size:S=1.5,className:f=""})=>{const j=Q.useRef(null);return Q.useEffect(()=>{const T=j.current;if(!T)return;const w=T.getContext("2d");if(!w)return;const R=window.matchMedia("(prefers-reduced-motion: reduce)").matches,q=Math.min(window.devicePixelRatio||1,2),H={x:-9999,y:-9999};let Z=0,A=0,N=0;const I=[],cn=()=>{Z=window.innerWidth,A=window.innerHeight,T.width=Z*q,T.height=A*q,T.style.width=`${Z}px`,T.style.height=`${A}px`,w.setTransform(q,0,0,q,0,0)},on=()=>{I.length=0;for(let nn=0;nn<o;nn++)I.push({x:Math.random()*Z,y:Math.random()*A,vx:(Math.random()-.5)*.22,vy:-(Math.random()*.18+.04),size:Math.random()*S+S*.4,alpha:Math.random()*.22+.1,pushX:0,pushY:0})},Sn=()=>{w.clearRect(0,0,Z,A);const nn=`${Math.round(z[0]*255)}, ${Math.round(z[1]*255)}, ${Math.round(z[2]*255)}`,Cn=130;for(const k of I){const Bn=k.x-H.x,Ln=k.y-H.y,wn=Bn*Bn+Ln*Ln;if(wn<Cn*Cn&&wn>.01){const kn=Math.sqrt(wn),Oe=(1-kn/Cn)*.6;k.pushX+=Bn/kn*Oe,k.pushY+=Ln/kn*Oe}k.pushX*=.88,k.pushY*=.88,R||(k.x+=k.vx+k.pushX*.35,k.y+=k.vy+k.pushY*.35),k.y<-10&&(k.y=A+10,k.x=Math.random()*Z),k.x<-10&&(k.x=Z+10),k.x>Z+10&&(k.x=-10),w.beginPath(),w.arc(k.x,k.y,k.size,0,Math.PI*2),w.fillStyle=`rgba(${nn}, ${k.alpha})`,w.fill()}N=requestAnimationFrame(Sn)},Xn=nn=>{H.x=nn.clientX,H.y=nn.clientY},fe=()=>{document.hidden?cancelAnimationFrame(N):N=requestAnimationFrame(Sn)};return cn(),on(),R?(Sn(),cancelAnimationFrame(N)):N=requestAnimationFrame(Sn),window.addEventListener("resize",cn),window.addEventListener("mousemove",Xn),document.addEventListener("visibilitychange",fe),()=>{cancelAnimationFrame(N),window.removeEventListener("resize",cn),window.removeEventListener("mousemove",Xn),document.removeEventListener("visibilitychange",fe)}},[o,z,S]),u.jsx("canvas",{ref:j,"aria-hidden":!0,className:`pointer-events-none fixed inset-0 ${f}`})},As=({value:o,duration:z=1.4,suffix:S="",className:f=""})=>{const j=Q.useRef(null),T=bp(j,{once:!0,margin:"-40px"}),[w,R]=Q.useState(0);return Q.useEffect(()=>{if(!T)return;const q=xp(0,o,{duration:z,ease:"easeOut",onUpdate:H=>R(H)});return()=>q.stop()},[T,o,z]),u.jsxs("span",{ref:j,className:`font-mono tabular-nums ${f}`,children:[String(Math.round(w)).padStart(2,"0"),S]})},Pr=[.16,1,.3,1],pn=({children:o,delay:z=0,y:S=18,className:f=""})=>u.jsx(Kn.div,{initial:{opacity:0,y:S},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-60px"},transition:{duration:.6,delay:z,ease:Pr},className:f,children:o}),Fr=[{id:1,title:"RytenBench",descriptionKey:"projects.rytenDescription",tech:["Electron","React","TypeScript","AI"],imageLight:"/ryten-light.svg",imageDark:"/ryten-dark.svg",github:"https://github.com/Aitenry/ryten-bench",status:"active"},{id:2,title:"Lattice",descriptionKey:"projects.latticeDescription",tech:["Rust","React","PostgreSQL","Redis","NATS"],imageLight:"/lattice-light.svg",imageDark:"/lattice-dark.svg",github:"https://github.com/Aitenry/lattice",status:"active"},{id:3,title:"IIMS-By-AI",descriptionKey:"projects.iimsDescription",tech:["Java","Vue","SpringBoot","TypeScript","AI"],imageLight:"/iims-light.svg",imageDark:"/iims-dark.svg",status:"acquired"}],Jm=[{name:"Java",level:90},{name:"Vue",level:79},{name:"JavaScript",level:79},{name:"TypeScript",level:73},{name:"React",level:72},{name:"Electron",level:70}],sy=()=>{const{t:o}=_n(),z=ni(),S=[{value:wa.length,label:o("home.statsArticles")},{value:Oa.length,label:o("home.statsDiaries")},{value:Fr.length,label:o("home.statsProjects")},{value:Jm.length,label:o("home.statsSkills")}];return u.jsx("section",{id:"home",className:"relative flex min-h-[calc(100svh-4rem)] flex-col justify-center px-4 py-10 sm:px-6 sm:py-12 md:px-8",children:u.jsxs("div",{className:"mx-auto w-full max-w-6xl",children:[u.jsxs("h1",{className:"font-display text-[13vw] font-semibold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl",children:[u.jsx("span",{className:"block overflow-hidden pb-1",children:u.jsx(Kn.span,{initial:{y:"110%"},animate:{y:0},transition:{duration:.8,ease:Pr},className:"block",children:o("home.headline1")})}),u.jsx("span",{className:"block overflow-hidden pb-2",children:u.jsxs(Kn.span,{initial:{y:"110%"},animate:{y:0},transition:{duration:.8,delay:.12,ease:Pr},className:"block italic",children:[o("home.headline2"),u.jsx("span",{className:"text-accent not-italic",children:"。"})]})})]}),u.jsx(pn,{delay:.3,children:u.jsx("p",{className:"mt-6 font-mono text-sm text-mute sm:text-base",children:o("home.roles")})}),u.jsx(pn,{delay:.38,children:u.jsxs("p",{className:"mt-3 flex items-center gap-2 font-mono text-sm sm:text-base",children:[u.jsx("span",{className:"blink inline-block h-3 w-2 shrink-0 bg-[var(--accent)]"}),u.jsx("span",{children:o("home.nowPrefix")}),u.jsx("a",{href:"https://github.com/Aitenry/ryten-bench",target:"_blank",rel:"noopener noreferrer",className:"link-underline text-accent transition-opacity duration-200 hover:opacity-70",children:o("home.nowTarget")})]})}),u.jsx(pn,{delay:.46,children:u.jsxs("div",{className:"mt-8 flex flex-col gap-3 sm:flex-row",children:[u.jsxs("button",{onClick:()=>z("/articles"),className:"group inline-flex cursor-pointer items-center justify-center gap-2 border border-[var(--ink)] bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:[o("home.ctaArticles"),u.jsx(ei,{size:16,className:"transition-transform duration-300 group-hover:translate-x-1"})]}),u.jsxs("button",{onClick:()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"}),className:"group inline-flex cursor-pointer items-center justify-center gap-2 border border-line px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-[var(--ink)]",children:[o("home.ctaProjects"),u.jsx(Cp,{size:16,className:"transition-transform duration-300 group-hover:translate-y-0.5"})]})]})}),u.jsx(pn,{delay:.55,children:u.jsx("div",{className:"mt-12 grid grid-cols-2 border-t border-line sm:grid-cols-4",children:S.map((f,j)=>u.jsxs("div",{className:`px-4 py-6 ${j>0?"border-l border-line":""} ${j>=2?"border-t border-line sm:border-t-0":""}`,children:[u.jsx(As,{value:f.value,className:"text-3xl font-medium sm:text-4xl"}),u.jsx("p",{className:"eyebrow mt-2 text-mute",children:f.label})]},f.label))})})]})})},Wm=({children:o,className:z=""})=>u.jsx("span",{className:`eyebrow text-accent ${z}`,children:o}),cy=()=>{const{t:o}=_n(),z=o("about.meta",{returnObjects:!0}),S=o("about.tags",{returnObjects:!0});return u.jsx("section",{id:"about",className:"h-rule px-4 py-28 sm:px-6 sm:py-36 md:px-8",children:u.jsxs("div",{className:"mx-auto grid max-w-6xl gap-14 lg:grid-cols-12",children:[u.jsxs("div",{className:"lg:col-span-4",children:[u.jsx(pn,{children:u.jsxs(Wm,{children:["01 — ",o("about.eyebrow")]})}),u.jsx(pn,{delay:.05,children:u.jsx("h2",{className:"mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl",children:o("about.title")})}),u.jsx(pn,{delay:.12,children:u.jsx("dl",{className:"mt-12 border-t border-line",children:z.map((f,j)=>{const[T,w]=f.split(" · ");return u.jsxs("div",{className:"flex items-baseline justify-between gap-4 border-b border-line py-3.5",children:[u.jsx("dt",{className:"eyebrow text-mute",children:T}),u.jsx("dd",{className:"font-mono text-sm",children:w})]},j)})})})]}),u.jsxs("div",{className:"lg:col-span-7 lg:col-start-6",children:[u.jsx(pn,{delay:.1,children:u.jsx("p",{className:"text-lg leading-relaxed sm:text-xl",children:o("about.desc1")})}),u.jsx(pn,{delay:.16,children:u.jsx("p",{className:"mt-6 leading-relaxed text-mute",children:o("about.desc2")})}),u.jsx(pn,{delay:.22,children:u.jsx("blockquote",{className:"mt-14 border-l-2 border-[var(--accent)] pl-6",children:u.jsxs("p",{className:"font-display text-2xl italic leading-snug sm:text-3xl",children:["“",o("about.quote"),"”"]})})}),u.jsx(pn,{delay:.28,children:u.jsx("div",{className:"mt-10 flex flex-wrap gap-2",children:S.map(f=>u.jsx("span",{className:"border border-line px-3 py-1.5 font-mono text-xs text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]",children:f},f))})})]})]})})},oy=({text:o,className:z="",stagger:S=.045,delay:f=0})=>{const j=o.split("");return u.jsx("span",{className:z,"aria-label":o,role:"text",children:j.map((T,w)=>u.jsx(Kn.span,{"aria-hidden":"true",initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-80px"},transition:{duration:.65,delay:f+w*S,ease:Pr},className:"inline-block whitespace-pre",children:T},`${T}-${w}`))})},Xt=({index:o,label:z,title:S,extra:f,className:j="",animateTitle:T=!1})=>u.jsxs("div",{className:`flex items-end justify-between gap-6 ${j}`,children:[u.jsxs("div",{children:[u.jsxs(Wm,{children:[String(o).padStart(2,"0")," — ",z]}),u.jsx("h2",{className:"mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl",children:T?u.jsx(oy,{text:S}):S})]}),f&&u.jsx("div",{className:"hidden pb-2 sm:block",children:f})]}),fy=()=>{const{t:o}=_n();return u.jsx("section",{id:"skills",className:"px-4 py-28 sm:px-6 sm:py-36 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-6xl",children:[u.jsx(Xt,{index:2,label:o("skills.eyebrow"),title:o("skills.title")}),u.jsx("div",{className:"mt-14 border-b border-line",children:Jm.map((z,S)=>u.jsx(pn,{delay:S*.04,children:u.jsxs("div",{className:"group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-t border-line px-2 py-5 transition-colors duration-200 hover:bg-soft sm:py-6",children:[u.jsx("span",{className:"col-span-4 font-display text-lg font-medium transition-all duration-300 group-hover:italic group-hover:pl-1 sm:col-span-3 sm:text-xl",children:z.name}),u.jsx("div",{className:"col-span-5 h-[2px] overflow-hidden bg-[var(--line)] sm:col-span-7",children:u.jsx(Kn.div,{initial:{width:0},whileInView:{width:`${z.level}%`},viewport:{once:!0},transition:{duration:1.1,delay:.15+S*.06,ease:"easeOut"},className:"h-full bg-[var(--accent)]"})}),u.jsxs("span",{className:"col-span-3 text-right font-mono text-sm text-mute sm:col-span-2",children:[String(z.level).padStart(2,"0"),"%"]})]})},z.name))})]})})},my=({project:o,isDarkMode:z})=>{const{t:S}=_n(),f=!!o.github,j=o.status==="active",T=f?"a":"div",w=f?{href:o.github,target:"_blank",rel:"noopener noreferrer"}:{};return u.jsxs(T,{...w,className:`group flex h-full flex-col bg-[var(--paper)] p-5 transition-colors duration-300 sm:p-7 ${f?"hover:bg-soft":""}`,children:[u.jsxs("div",{className:"relative aspect-[16/9] overflow-hidden border border-line",children:[u.jsx("img",{src:z?o.imageDark:o.imageLight,alt:`${o.title} — ${S(o.descriptionKey)}`,width:600,height:400,loading:"lazy",decoding:"async",className:`h-full w-full object-cover transition-transform duration-700 ease-out ${f?"group-hover:scale-[1.04]":""}`}),f&&u.jsx("span",{"aria-hidden":"true",className:"absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100"})]}),u.jsxs("div",{className:"mt-5 flex items-center justify-between gap-4",children:[u.jsxs("span",{className:"flex items-center gap-2",children:[u.jsx("span",{"aria-hidden":"true",className:`h-1.5 w-1.5 ${j?"bg-[var(--accent)]":"bg-[var(--mute)]"}`}),u.jsx("span",{className:"eyebrow text-mute",children:S(j?"projects.statusActive":"projects.statusAcquired")})]}),u.jsxs("span",{className:"font-mono text-[11px] text-mute",children:["NO.",String(o.id).padStart(2,"0")]})]}),u.jsx("h3",{className:`mt-3 font-display text-2xl font-semibold tracking-tight transition-all duration-300 sm:text-[28px] ${f?"group-hover:text-[var(--accent)]":""}`,children:o.title}),u.jsx("p",{className:"mt-2 line-clamp-2 leading-relaxed text-mute",children:S(o.descriptionKey)}),u.jsx("ul",{className:"mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-wide text-mute",children:o.tech.map((R,q)=>u.jsxs("li",{className:"flex items-center gap-2.5",children:[q>0&&u.jsx("span",{"aria-hidden":"true",className:"h-2.5 w-px bg-[var(--line)]"}),u.jsx("span",{className:f?"transition-colors duration-300 group-hover:text-[var(--ink)]":"",children:R})]},R))}),u.jsx("div",{className:"mt-auto pt-8",children:u.jsxs("div",{className:"flex items-center justify-between gap-4 border-t border-line pt-4",children:[f?u.jsxs("span",{className:"inline-flex items-center gap-1.5 text-sm font-medium",children:[u.jsxs("span",{className:"relative",children:[S("projects.viewProject"),u.jsx("span",{"aria-hidden":"true",className:"absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100"})]}),u.jsx(ei,{size:15,className:"transition-transform duration-300 group-hover:translate-x-1"})]}):u.jsx("span",{className:"font-mono text-[11px] uppercase tracking-widest text-mute",children:S("projects.noRepo")}),u.jsx(Ir,{size:18,className:`text-mute ${f?"transition-colors duration-300 group-hover:text-[var(--accent)]":"opacity-40"}`})]})})]})},dy=({isDarkMode:o})=>{const{t:z}=_n();return u.jsx("section",{id:"projects",className:"h-rule bg-soft px-4 py-28 sm:px-6 sm:py-36 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-6xl",children:[u.jsx(Xt,{index:3,label:z("projects.eyebrow"),title:z("projects.title"),extra:u.jsx("span",{className:"font-mono text-sm text-mute",children:String(Fr.length).padStart(2,"0")})}),u.jsxs("div",{className:"mt-14 grid gap-px border border-line bg-[var(--line)] md:grid-cols-2",children:[Fr.map((S,f)=>u.jsx(pn,{delay:f*.08,className:"h-full",children:u.jsx(my,{project:S,isDarkMode:o})},S.id)),Fr.length%2===1&&u.jsx("div",{className:"hidden bg-[var(--paper)] md:block","aria-hidden":"true"})]})]})})},hy=({items:o,className:z=""})=>{const S=u.jsx("div",{className:"marquee-track items-center",children:[...o,...o].map((f,j)=>u.jsxs("span",{className:"mx-6 inline-flex items-center gap-6 whitespace-nowrap",children:[f,u.jsx("span",{"aria-hidden":!0,className:"text-[0.6em]",children:"✦"})]},j))});return u.jsx("div",{"aria-hidden":!0,className:`marquee overflow-hidden border-y border-[var(--accent)] bg-accent py-3 text-[var(--accent-ink)] ${z}`,children:u.jsx("div",{className:"eyebrow font-semibold",children:S})})},py=({isDarkMode:o})=>{const{t:z}=_n(),S=z("home.marquee",{returnObjects:!0});return u.jsxs(u.Fragment,{children:[u.jsx(sy,{}),u.jsx("div",{className:"relative z-10 -mx-2 -mt-8 rotate-[-1.2deg] sm:mx-0 sm:-mt-10",children:u.jsx(hy,{items:S})}),u.jsx(cy,{}),u.jsx(fy,{}),u.jsx(dy,{isDarkMode:o})]})},Es=o=>typeof o=="string"?o:Array.isArray(o)?o.map(Es).join(""):o&&typeof o=="object"&&Q.isValidElement(o)?Es(o.props.children):"",Vy=o=>{const z=o.replace(/[#*`[\]()_~]/g,"").replace(/\r?\n/g," ").trim(),S=(z.match(/[\u4e00-\u9fa5]/g)||[]).length,f=z.split(/\s+/).filter(j=>j.length>0).length;return S+f},yy=o=>{const z=o.replace(/[#*`[\]()_~]/g,"").replace(/\r?\n/g," ").trim(),S=(z.match(/[\u4e00-\u9fa5]/g)||[]).length,f=z.split(/\s+/).filter(T=>T.length>0).length,j=S/400+f/200;return Math.max(1,Math.round(j))},gy=o=>o.trim().toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g,"-").replace(/^-+|-+$/g,""),vy=o=>gy(o.replace(/[`*_]/g,"").trim()),Zy=o=>{const z=[];for(const S of o.split(/\r?\n/)){const f=S.match(/^(#{2,3})\s+(.+)$/);if(!f)continue;const j=Es(f[2]).trim();j&&z.push({level:f[1].length,title:j,id:vy(j)})}return z},Lm=o=>`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors duration-200 ${o?"border-[var(--accent)] bg-accent text-[var(--accent-ink)]":"border-line text-mute hover:border-[var(--accent)] hover:text-[var(--accent)]"}`,by=()=>{const{t:o}=_n(),z=Array.from(new Set(wa.flatMap(T=>T.tags))),[S,f]=Q.useState(null),j=S?wa.filter(T=>T.tags.includes(S)):wa;return u.jsx("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-5xl",children:[u.jsx(Xt,{index:1,label:o("articles.eyebrow"),title:o("articles.title"),extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(j.length).padStart(2,"0")," / ",String(wa.length).padStart(2,"0")]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-8 flex flex-wrap gap-2 border-b border-line pb-5",children:[u.jsx("button",{onClick:()=>f(null),className:Lm(S===null),children:o("common.all")}),z.map(T=>u.jsx("button",{onClick:()=>f(T===S?null:T),className:Lm(T===S),children:T},T))]})}),u.jsx("div",{className:"border-b border-line",children:j.map((T,w)=>u.jsx(pn,{delay:w*.04,children:u.jsxs(jt,{prefetch:"intent",to:`/article/${T.id}`,className:"group grid grid-cols-12 items-baseline gap-x-4 gap-y-1.5 border-t border-line px-2 py-6 transition-colors duration-200 hover:bg-soft sm:py-8",children:[u.jsx("span",{className:"col-span-12 font-mono text-xs text-mute sm:col-span-2",children:T.date}),u.jsxs("div",{className:"col-span-12 sm:col-span-8",children:[u.jsx("h3",{className:"font-display text-xl font-semibold tracking-tight transition-all duration-300 group-hover:italic group-hover:text-[var(--accent)] sm:text-2xl",children:T.title}),u.jsx("p",{className:"mt-1 line-clamp-1 text-sm text-mute",children:T.excerpt})]}),u.jsxs("div",{className:"col-span-12 flex items-center justify-between sm:col-span-2 sm:justify-end",children:[u.jsxs("span",{className:"font-mono text-xs text-mute",children:[yy(T.content)," ",o("common.minRead")]}),u.jsx(ei,{size:17,className:"text-mute transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent)]"})]})]})},T.id))})]})})},Da=o=>{const{t:z}=_n();Q.useEffect(()=>(document.title=o?`${o} — Aitenry`:z("siteTitle"),()=>{document.title=z("siteTitle")}),[o,z])},xy=()=>{const{t:o}=_n();return Da(o("articles.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(by,{})})},km=o=>`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors duration-200 ${o?"border-[var(--accent)] bg-accent text-[var(--accent-ink)]":"border-line text-mute hover:border-[var(--accent)] hover:text-[var(--accent)]"}`,_y=()=>{const{t:o}=_n(),z=Array.from(new Set(Oa.flatMap(T=>T.tags))),[S,f]=Q.useState(null),j=S?Oa.filter(T=>T.tags.includes(S)):Oa;return u.jsx("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-5xl",children:[u.jsx(Xt,{index:2,label:o("diaries.eyebrow"),title:o("diaries.title"),extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(j.length).padStart(2,"0")," / ",String(Oa.length).padStart(2,"0")]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-8 flex flex-wrap gap-2 border-b border-line pb-5",children:[u.jsx("button",{onClick:()=>f(null),className:km(S===null),children:o("common.all")}),z.map(T=>u.jsx("button",{onClick:()=>f(T===S?null:T),className:km(T===S),children:T},T))]})}),u.jsx("div",{className:"border-b border-line",children:j.map((T,w)=>u.jsx(pn,{delay:w*.04,children:u.jsxs(jt,{prefetch:"intent",to:`/diary/${T.id}`,className:"group grid grid-cols-12 items-baseline gap-x-4 gap-y-1.5 border-t border-line px-2 py-6 transition-colors duration-200 hover:bg-soft sm:py-8",children:[u.jsxs("div",{className:"col-span-12 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-mute sm:col-span-3",children:[u.jsx("span",{children:T.date}),T.weather&&u.jsx("span",{className:"border border-line px-1.5 py-0.5",children:T.weather}),T.mood&&u.jsx("span",{className:"border border-line px-1.5 py-0.5",children:T.mood})]}),u.jsxs("div",{className:"col-span-12 sm:col-span-7",children:[u.jsx("h3",{className:"font-display text-xl font-semibold tracking-tight transition-all duration-300 group-hover:italic group-hover:text-[var(--accent)] sm:text-2xl",children:T.title}),u.jsx("p",{className:"mt-1 line-clamp-1 text-sm text-mute",children:T.excerpt})]}),u.jsx("div",{className:"col-span-12 flex justify-end sm:col-span-2",children:u.jsx(ei,{size:17,className:"text-mute transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent)]"})})]})},T.id))})]})})},Sy=()=>{const{t:o}=_n();return Da(o("diaries.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(_y,{})})},kt=[{no:1,category:"pet",src:"/pet/thumbs/20260815082344_1_3.jpg",date:"2026.08.15"},{no:2,category:"pet",src:"/pet/thumbs/20260815082345_2_3.jpg",date:"2026.08.15"},{no:3,category:"pet",src:"/pet/thumbs/20260815082346_3_3.jpg",date:"2026.08.15"},{no:4,category:"travel",src:"/travel/thumbs/20260815082348_4_3.jpg",date:"2026.08.15"},{no:5,category:"pet",src:"/pet/thumbs/20260815082348_5_3.jpg",date:"2026.08.15"},{no:6,category:"pet",src:"/pet/thumbs/20260815082349_6_3.jpg",date:"2026.08.15"},{no:7,category:"travel",src:"/travel/thumbs/20260815082351_7_3.jpg",date:"2026.08.15"},{no:8,category:"travel",src:"/travel/thumbs/20260815082352_8_3.jpg",date:"2026.08.15"},{no:9,category:"travel",src:"/travel/thumbs/20260815082353_9_3.jpg",date:"2026.08.15"},{no:10,category:"travel",src:"/travel/thumbs/20260815082354_10_3.jpg",date:"2026.08.15"},{no:11,category:"travel",src:"/travel/thumbs/20260815082355_11_3.jpg",date:"2026.08.15"},{no:12,category:"travel",src:"/travel/thumbs/20260815082356_12_3.jpg",date:"2026.08.15"},{no:13,category:"pet",src:"/pet/thumbs/20260817174248_13_3.jpg",date:"2026.08.17"},{no:14,category:"pet",src:"/pet/thumbs/20260817174248_14_3.jpg",date:"2026.08.17"},{no:15,category:"pet",src:"/pet/thumbs/20260817195806_15_3.jpg",date:"2026.08.17"},{no:16,category:"pet",src:"/pet/thumbs/20260817195806_16_3.jpg",date:"2026.08.17"},{no:17,category:"pet",src:"/pet/thumbs/20260817195808_17_3.jpg",date:"2026.08.17"},{no:18,category:"pet",src:"/pet/thumbs/20260817195809_18_3.jpg",date:"2026.08.17"},{no:19,category:"pet",src:"/pet/thumbs/20260817195811_19_3.jpg",date:"2026.08.17"},{no:20,category:"pet",src:"/pet/thumbs/20260817195812_20_3.jpg",date:"2026.08.17"}],jy=({items:o,onSelect:z,cardClass:S="w-64 sm:w-80",duration:f=42})=>{if(o.length===0)return null;const j=T=>u.jsx("div",{className:"flex shrink-0","aria-hidden":T===1,children:o.map((w,R)=>u.jsxs("button",{onClick:()=>z?.(R),"aria-label":w.alt,className:`group block shrink-0 cursor-pointer border-r border-line bg-[var(--paper)] text-left transition-colors duration-300 hover:bg-soft ${S}`,children:[u.jsx("div",{className:"aspect-[16/7] overflow-hidden border-b border-line",children:u.jsx("img",{src:w.src,alt:w.alt,loading:"lazy",draggable:!1,className:"h-full w-full object-cover select-none transition-transform duration-700 group-hover:scale-[1.03]"})}),u.jsxs("div",{className:"flex items-baseline justify-between gap-3 px-3 py-2.5 font-mono text-[10px] uppercase tracking-widest",children:[u.jsx("span",{className:"text-[var(--accent)]",children:w.caption}),u.jsx("span",{className:"text-mute",children:w.sub})]})]},`${T}-${R}`))});return u.jsx("div",{className:"marquee overflow-hidden border-y border-line",children:u.jsxs("div",{className:"marquee-track",style:{animationDuration:`${f}s`},children:[j(0),j(1)]})})},Kr={damping:30,stiffness:100,mass:2},Ty=({imageSrc:o,altText:z,overlay:S,className:f="",rotateAmplitude:j=14,scaleOnHover:T=1.04,onClick:w})=>{const R=Q.useRef(null),q=Nl(Um(0),Kr),H=Nl(Um(0),Kr),Z=Nl(1,Kr),A=Nl(0,Kr),N=on=>{if(!R.current)return;const Sn=R.current.getBoundingClientRect(),Xn=on.clientX-Sn.left-Sn.width/2,fe=on.clientY-Sn.top-Sn.height/2;q.set(fe/(Sn.height/2)*-j),H.set(Xn/(Sn.width/2)*j)},I=()=>{Z.set(T),A.set(1)},cn=()=>{A.set(0),Z.set(1),q.set(0),H.set(0)};return u.jsx("div",{ref:R,className:f,style:{perspective:900},onMouseMove:N,onMouseEnter:I,onMouseLeave:cn,onClick:w,role:w?"button":void 0,tabIndex:w?0:void 0,onKeyDown:w?on=>{(on.key==="Enter"||on.key===" ")&&(on.preventDefault(),w())}:void 0,children:u.jsxs(Kn.div,{style:{rotateX:q,rotateY:H,scale:Z},className:"relative h-full w-full",children:[u.jsx("img",{src:o,alt:z,loading:"lazy",draggable:!1,className:"h-full w-full object-cover select-none"}),S&&u.jsx(Kn.div,{style:{opacity:A},className:"pointer-events-none absolute inset-0 flex items-end justify-start p-3",children:S})]})})},Xm=o=>`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors duration-200 ${o?"border-[var(--accent)] bg-accent text-[var(--accent-ink)]":"border-line text-mute hover:border-[var(--accent)] hover:text-[var(--accent)]"}`,zy=()=>{const{t:o}=_n(),[z,S]=Q.useState("all"),[f,j]=Q.useState(null),T=z==="all"?kt:kt.filter(N=>N.category===z),w=N=>o(`photos.${N}`),R=Q.useCallback(()=>j(null),[]),q=Q.useCallback(N=>{j(I=>I===null?I:(I+N+T.length)%T.length)},[T.length]);Q.useEffect(()=>{if(f===null)return;document.body.style.overflow="hidden";const N=I=>{I.key==="Escape"?R():I.key==="ArrowLeft"?q(-1):I.key==="ArrowRight"&&q(1)};return window.addEventListener("keydown",N),()=>{document.body.style.overflow="",window.removeEventListener("keydown",N)}},[f,R,q]);const H=f!==null?T[f]:null,Z=kt.map(N=>({src:N.src,alt:`${w(N.category)}照片 ${String(N.no).padStart(2,"0")}`,caption:`${w(N.category)} / ${String(N.no).padStart(2,"0")}`,sub:N.date})),A=new Set(kt.map(N=>N.category)).size;return u.jsxs("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:[u.jsxs("div",{className:"mx-auto max-w-6xl",children:[u.jsx(Xt,{index:4,label:o("photos.eyebrow"),title:o("photos.title"),animateTitle:!0,extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(T.length).padStart(2,"0")," / ",String(kt.length).padStart(2,"0")]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-10",children:[u.jsxs("div",{className:"flex items-baseline justify-between border-b border-line pb-3",children:[u.jsxs("h3",{className:"eyebrow text-accent",children:["// ",o("photos.featured")]}),u.jsx("span",{className:"font-mono text-[10px] uppercase tracking-widest text-mute",children:o("photos.autoplayHint")})]}),u.jsx(jy,{items:Z,onSelect:N=>j(N)})]})}),u.jsx(pn,{children:u.jsxs("div",{className:"flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-line py-5 font-mono text-xs text-mute",children:[u.jsxs("span",{children:[u.jsx(As,{value:kt.length,className:"text-lg text-[var(--accent)]"}),u.jsx("span",{className:"ml-1.5 uppercase tracking-widest",children:o("photos.statPhotos")})]}),u.jsxs("span",{children:[u.jsx(As,{value:A,className:"text-lg text-[var(--accent)]"}),u.jsx("span",{className:"ml-1.5 uppercase tracking-widest",children:o("photos.statSeries")})]}),u.jsxs("span",{className:"uppercase tracking-widest",children:[o("photos.statShotOn")," ",kt[0]?.date??""]})]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-8 flex flex-wrap gap-2 border-b border-line pb-5",children:[u.jsx("button",{onClick:()=>S("all"),className:Xm(z==="all"),children:o("common.all")}),["travel","pet"].map(N=>u.jsx("button",{onClick:()=>S(N),className:Xm(z===N),children:o(`photos.${N}`)},N))]})}),u.jsx("div",{className:"mt-8 grid grid-cols-1 gap-px border border-line bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3",children:T.map((N,I)=>u.jsx(pn,{delay:I%3*.06,children:u.jsxs("div",{className:"group bg-[var(--paper)] transition-colors duration-300 hover:bg-soft",children:[u.jsx(Ty,{imageSrc:N.src,altText:`${w(N.category)}照片 ${String(N.no).padStart(2,"0")}`,className:"aspect-[16/7] cursor-pointer overflow-hidden border-b border-line",onClick:()=>j(I),overlay:u.jsxs("span",{className:"border border-[var(--accent)] bg-[var(--paper)]/90 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]",children:[o("photos.viewHint")," ↗"]})}),u.jsxs("div",{className:"flex items-baseline justify-between gap-3 px-3 py-2.5 font-mono text-[10px] uppercase tracking-widest",children:[u.jsxs("span",{className:"text-mute transition-colors duration-300 group-hover:text-[var(--accent)]",children:[w(N.category)," / ",String(N.no).padStart(2,"0")]}),u.jsx("span",{className:"text-mute",children:N.date})]})]})},N.no))})]}),zp.createPortal(u.jsx($r,{children:H&&f!==null&&u.jsxs(Kn.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},className:"fixed inset-0 z-[70] flex flex-col bg-[var(--paper)]/95 backdrop-blur-sm",onClick:R,role:"dialog","aria-modal":"true","aria-label":o("photos.lightbox"),children:[u.jsxs("div",{className:"flex items-center justify-between border-b border-line px-4 py-3 sm:px-6",children:[u.jsxs("span",{className:"eyebrow text-accent",children:[String(f+1).padStart(2,"0")," / ",String(T.length).padStart(2,"0")]}),u.jsx("button",{onClick:R,"aria-label":o("photos.close"),className:"flex h-9 w-9 items-center justify-center border border-line text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(Wr,{size:17})})]}),u.jsxs("div",{className:"relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20",children:[u.jsx("button",{onClick:N=>{N.stopPropagation(),q(-1)},"aria-label":o("photos.prev"),className:"absolute left-2 z-10 flex h-10 w-10 items-center justify-center border border-line bg-[var(--paper)] text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] sm:left-5",children:u.jsx(Bp,{size:22})}),u.jsx("img",{src:H.src,alt:`${w(H.category)}照片 ${String(H.no).padStart(2,"0")}`,className:"max-h-[70vh] max-w-full border border-line bg-[var(--paper-soft)] object-contain",onClick:N=>N.stopPropagation()}),u.jsx("button",{onClick:N=>{N.stopPropagation(),q(1)},"aria-label":o("photos.next"),className:"absolute right-2 z-10 flex h-10 w-10 items-center justify-center border border-line bg-[var(--paper)] text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] sm:right-5",children:u.jsx(Rp,{size:22})})]}),u.jsx("div",{className:"border-t border-line px-4 py-3 sm:px-6",children:u.jsxs("p",{className:"font-mono text-[11px] uppercase tracking-widest text-mute",children:[w(H.category)," / ",String(H.no).padStart(2,"0"),u.jsx("span",{className:"mx-2 text-[var(--line)]",children:"/"}),H.date,u.jsx("span",{className:"mx-2 text-[var(--line)]",children:"/"}),o("photos.kbdHint")]})})]})}),document.body)]})},Ny=()=>{const{t:o}=_n();return Da(o("photos.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(zy,{})})},Ts=[{id:"1",title:"代码大全（第 2 版）",author:"Steve McConnell",category:"编程",status:"read"},{id:"2",title:"重构：改善既有代码的设计（第 2 版）",author:"Martin Fowler",category:"编程",status:"read"},{id:"3",title:"人月神话",author:"Frederick P. Brooks Jr.",category:"编程",status:"read"},{id:"4",title:"黑客与画家",author:"Paul Graham",category:"编程",status:"read"},{id:"5",title:"计算机程序的构造和解释（SICP）",author:"Harold Abelson / Gerald Jay Sussman",category:"编程",status:"want"},{id:"6",title:"编程珠玑",author:"Jon Bentley",category:"编程",status:"want"},{id:"7",title:"代码整洁之道",author:"Robert C. Martin",category:"编程",status:"want"},{id:"8",title:"深入理解计算机系统",author:"Randal E. Bryant / David R. O’Hallaron",category:"编程",status:"want"},{id:"9",title:"设计中的设计",author:"原研哉",category:"设计",status:"reading",progress:60},{id:"10",title:"写给大家看的设计书",author:"Robin Williams",category:"设计",status:"read"},{id:"11",title:"秩序感：装饰艺术的心理学研究",author:"E. H. Gombrich",category:"设计",status:"want"},{id:"12",title:"活着",author:"余华",category:"文学",status:"read"},{id:"13",title:"百年孤独",author:"加西亚·马尔克斯",category:"文学",status:"reading",progress:35},{id:"14",title:"围城",author:"钱锺书",category:"文学",status:"read"},{id:"15",title:"平凡的世界",author:"路遥",category:"文学",status:"read"},{id:"16",title:"红楼梦",author:"曹雪芹",category:"文学",status:"want"}],Ay={reading:"border-[var(--accent)] text-[var(--accent)]",read:"border-line text-mute",want:"border-line text-mute"},Ey=(o,z)=>z(o==="reading"?"reading.statusReading":o==="read"?"reading.statusRead":"reading.statusWant"),My=()=>{const{t:o}=_n(),z=S=>Ts.filter(f=>f.status===S).length;return u.jsx("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-5xl",children:[u.jsx(Xt,{index:5,label:o("reading.eyebrow"),title:o("reading.title"),extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(Ts.length).padStart(2,"0")," ",o("reading.total")]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-line pb-5 font-mono text-xs text-mute",children:[u.jsxs("span",{children:[u.jsx("span",{className:"text-[var(--accent)]",children:String(z("reading")).padStart(2,"0")})," ",o("reading.statusReading")]}),u.jsxs("span",{children:[u.jsx("span",{className:"text-ink",children:String(z("read")).padStart(2,"0")})," ",o("reading.statusRead")]}),u.jsxs("span",{children:[u.jsx("span",{children:String(z("want")).padStart(2,"0")})," ",o("reading.statusWant")]})]})}),u.jsx("div",{className:"border-b border-line",children:Ts.map((S,f)=>u.jsx(pn,{delay:f*.03,children:u.jsxs("div",{className:"group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-t border-line px-2 py-5 transition-colors duration-200 hover:bg-soft sm:py-6",children:[u.jsx("div",{className:"col-span-3 sm:col-span-2",children:u.jsx("span",{className:`inline-block border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${Ay[S.status]}`,children:Ey(S.status,o)})}),u.jsxs("div",{className:"col-span-9 sm:col-span-7",children:[u.jsx("h3",{className:"font-display text-lg font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-xl",children:S.title}),u.jsx("p",{className:"mt-0.5 font-mono text-xs text-mute",children:S.author})]}),u.jsxs("div",{className:"col-span-12 flex items-center justify-between gap-4 pl-0 sm:col-span-3 sm:justify-end",children:[u.jsx("span",{className:"border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-mute",children:S.category}),S.status==="reading"&&S.progress!==void 0?u.jsxs("span",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"h-1 w-16 overflow-hidden bg-[var(--line)] sm:w-20",children:u.jsx("span",{className:"block h-full bg-[var(--accent)]",style:{width:`${S.progress}%`}})}),u.jsxs("span",{className:"font-mono text-[10px] text-[var(--accent)]",children:[S.progress,"%"]})]}):u.jsx("span",{className:"font-mono text-xs text-mute",children:"—"})]})]})},S.id))})]})})},wy=()=>{const{t:o}=_n();return Da(o("reading.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(My,{})})},Jr=[{name:"GitHub",url:"https://github.com",category:"开发",desc:"代码托管与开源协作，世界的版本库。"},{name:"Vite",url:"https://vite.dev",category:"开发",desc:"下一代前端构建工具，秒级冷启动。"},{name:"TypeScript",url:"https://www.typescriptlang.org",category:"开发",desc:"带类型的 JavaScript，规模化的底气。"},{name:"pnpm",url:"https://pnpm.io",category:"开发",desc:"快速、省磁盘的包管理器。"},{name:"Docker",url:"https://www.docker.com",category:"开发",desc:"容器化交付，环境一致性的答案。"},{name:"Figma",url:"https://www.figma.com",category:"设计",desc:"界面设计与原型协作的一站式画布。"},{name:"Google Fonts",url:"https://fonts.google.com",category:"设计",desc:"开源字体库，本站字体也来自这里。"},{name:"Excalidraw",url:"https://excalidraw.com",category:"设计",desc:"手绘风白板，画架构图的手感利器。"},{name:"Coolors",url:"https://coolors.co",category:"设计",desc:"配色方案生成器，快速搭调色板。"},{name:"Obsidian",url:"https://obsidian.md",category:"效率",desc:"本地优先的双链笔记，知识沉淀的仓库。"},{name:"Raycast",url:"https://www.raycast.com",category:"效率",desc:"macOS 启动器，一切皆可快捷键。"},{name:"Notion",url:"https://www.notion.so",category:"效率",desc:"一体化工作区，文档、数据库与看板。"},{name:"Todoist",url:"https://todoist.com",category:"效率",desc:"跨平台任务清单，GTD 的轻量落地。"},{name:"语雀",url:"https://www.yuque.com",category:"效率",desc:"结构化文档与团队知识库。"}],Oy=()=>{const{t:o}=_n(),z=Array.from(new Set(Jr.map(S=>S.category)));return u.jsx("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-6xl",children:[u.jsx(Xt,{index:6,label:o("tools.eyebrow"),title:o("tools.title"),extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(Jr.length).padStart(2,"0")," ",o("tools.total")]})}),u.jsx("div",{className:"mt-10 space-y-14",children:z.map((S,f)=>u.jsxs("div",{children:[u.jsx(pn,{children:u.jsxs("div",{className:"flex items-baseline justify-between border-b border-line pb-3",children:[u.jsxs("h3",{className:"eyebrow text-accent",children:[String(f+1).padStart(2,"0")," — ",S]}),u.jsxs("span",{className:"font-mono text-[10px] uppercase tracking-widest text-mute",children:[String(Jr.filter(j=>j.category===S).length).padStart(2,"0")," ITEMS"]})]})}),u.jsx("div",{className:"mt-6 grid gap-px border border-line bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3",children:Jr.filter(j=>j.category===S).map((j,T)=>u.jsx(pn,{delay:T%3*.06,className:"h-full",children:u.jsxs("a",{href:j.url,target:"_blank",rel:"noopener noreferrer",className:"group flex h-full flex-col bg-[var(--paper)] p-5 transition-colors duration-300 hover:bg-soft sm:p-6",children:[u.jsxs("div",{className:"flex items-start justify-between gap-3",children:[u.jsx("h4",{className:"font-display text-lg font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)]",children:j.name}),u.jsx(Ns,{size:17,className:"mt-1 shrink-0 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"})]}),u.jsx("p",{className:"mt-2 text-sm leading-relaxed text-mute",children:j.desc}),u.jsxs("div",{className:"mt-auto flex items-center justify-between pt-5",children:[u.jsx("span",{className:"font-mono text-[10px] uppercase tracking-widest text-mute",children:j.url.replace(/^https?:\/\/(www\.)?/,"")}),u.jsx("span",{className:"font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]",children:o("tools.visit")})]})]})},j.name))})]},S))})]})})},Dy=()=>{const{t:o}=_n();return Da(o("tools.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(Oy,{})})},Uy=({code:o,title:z,desc:S,backLabel:f,onBack:j,fullScreen:T=!1})=>u.jsx("div",{className:`relative flex items-center justify-center px-4 ${T?"min-h-[100svh]":"min-h-[70vh]"}`,children:u.jsxs("div",{className:"w-full max-w-md border border-line bg-[var(--paper)] p-10 shadow-[8px_8px_0_0_var(--ink)]",children:[u.jsx("p",{className:"eyebrow text-accent",children:o}),u.jsx("h1",{className:"mt-4 font-display text-4xl font-semibold",children:z}),u.jsx("p",{className:"mt-3 text-sm text-mute",children:S}),u.jsxs("button",{onClick:j,className:"mt-8 inline-flex cursor-pointer items-center gap-2 border border-[var(--ink)] bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:[u.jsx(qp,{size:15}),f]})]})}),Hy=()=>{const{t:o}=_n(),z=ni();return Da("404"),u.jsx(Uy,{fullScreen:!0,code:"404 — PAGE NOT FOUND",title:o("notFound.title"),desc:o("notFound.desc"),backLabel:o("notFound.back"),onBack:()=>z("/home")})},Cy=Q.lazy(()=>Km(()=>import("./ArticlePage-DuOBxNF7.js"),__vite__mapDeps([0,1,2,3,4,5,6]))),By=Q.lazy(()=>Km(()=>import("./DiaryPage-DR1IpsYz.js"),__vite__mapDeps([7,1,2,3,4,5,6]))),Ry=()=>u.jsx("div",{className:"flex min-h-[60vh] items-center justify-center",children:u.jsxs("p",{className:"eyebrow text-mute",children:["LOADING",u.jsx("span",{className:"blink ml-1 inline-block h-3 w-2 translate-y-0.5 bg-[var(--accent)]"})]})}),qy=()=>{try{const o=localStorage.getItem("blog-theme");if(o==="light")return!1;if(o==="dark")return!0}catch{}return window.matchMedia("(prefers-color-scheme: dark)").matches},Yy=()=>{const[o,z]=Q.useState(qy),{t:S}=_n(),f=Ap(),j=ni(),{scrollYProgress:T}=Ms(),w=Nl(T,{stiffness:100,damping:30,restDelta:.001});let R="";f.pathname==="/home"?R="home":f.pathname==="/diaries"||f.pathname.startsWith("/diary/")?R="diaries":f.pathname==="/articles"||f.pathname.startsWith("/article/")?R="articles":f.pathname==="/photos"?R="photos":f.pathname==="/reading"?R="reading":f.pathname==="/tools"&&(R="tools"),Q.useEffect(()=>{window.scrollTo(0,0)},[f.pathname]),Q.useEffect(()=>{document.documentElement.setAttribute("data-theme",o?"dark":"light"),document.querySelector('meta[name="theme-color"]')?.setAttribute("content",o?"#14120E":"#F3F0E9")},[o]);const q=Q.useCallback(()=>{z(Z=>{const A=!Z;try{localStorage.setItem("blog-theme",A?"dark":"light")}catch{}return A})},[]),H=(Z,A)=>{Z.preventDefault(),A==="home"?j("/home"):A==="diaries"?j("/diaries"):A==="articles"?j("/articles"):A==="photos"?j("/photos"):A==="reading"?j("/reading"):A==="tools"&&j("/tools")};return u.jsxs("div",{className:"font-sans relative min-h-screen overflow-x-clip bg-[var(--paper)] text-ink transition-colors duration-300",children:[u.jsx(iy,{}),u.jsx(uy,{quantity:80,size:1.5,color:o?[.929,.914,.875]:[.106,.098,.082]}),u.jsxs(Ep,{children:[u.jsx(ze,{path:"/",element:u.jsx(Mp,{to:"/home",replace:!0})}),u.jsxs(ze,{element:u.jsxs(u.Fragment,{children:[u.jsx("a",{href:"#main",onClick:Z=>{Z.preventDefault();const A=document.getElementById("main");A?.focus(),A?.scrollIntoView()},className:"sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper",children:S("navigation.skip")}),u.jsx(ty,{scaleX:w}),u.jsx(ey,{activeSection:R,isDarkMode:o,onToggleTheme:q,handleNavClick:H}),u.jsx("main",{id:"main",tabIndex:-1,className:"relative z-10 pt-16 focus:outline-none",children:u.jsx(Q.Suspense,{fallback:u.jsx(Ry,{}),children:u.jsx(wp,{})})}),u.jsx(ly,{}),u.jsx(ry,{})]}),children:[u.jsx(ze,{path:"/home",element:u.jsx(py,{isDarkMode:o})}),u.jsx(ze,{path:"/articles",element:u.jsx(xy,{})}),u.jsx(ze,{path:"/article/:id",element:u.jsx(Cy,{})}),u.jsx(ze,{path:"/diaries",element:u.jsx(Sy,{})}),u.jsx(ze,{path:"/diary/:id",element:u.jsx(By,{})}),u.jsx(ze,{path:"/photos",element:u.jsx(Ny,{})}),u.jsx(ze,{path:"/reading",element:u.jsx(wy,{})}),u.jsx(ze,{path:"/tools",element:u.jsx(Dy,{})})]}),u.jsx(ze,{path:"*",element:u.jsx(Hy,{})})]})]})},Gy=()=>u.jsx(Np,{children:u.jsx(Yy,{})}),Vm=sessionStorage.getItem("redirect");Vm&&(sessionStorage.removeItem("redirect"),window.history.replaceState(null,"",Vm));window.location.hash.startsWith("#/")&&window.history.replaceState(null,"",window.location.hash.slice(1));kp.createRoot(document.getElementById("root")).render(u.jsx(Q.StrictMode,{children:u.jsx(Gy,{})}));export{Pr as E,Uy as N,wa as a,Es as b,Vy as c,Oa as d,Zy as e,vy as h,yy as r,Da as u};
