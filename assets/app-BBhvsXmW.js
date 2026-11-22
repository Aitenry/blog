const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ArticlePage-BNJvfvT6.js","assets/motion-D3VPq0fv.js","assets/i18n-Clk0yT6c.js","assets/icons-B3ev_rn4.js","assets/TocPanel-Dtj86LJC.js","assets/markdown-D8IRBaPa.js","assets/react-VYqzLfsW.js","assets/DiaryPage-DA9S2Orl.js"])))=>i.map(i=>d[i]);
import{u as Es,a as Vm,j as u,A as Fr,m as Zn,b as bp,c as xp,d as Al,e as Dm}from"./motion-D3VPq0fv.js";import{a as _p,i as Sp,b as jp,u as Tn,r as k}from"./i18n-Clk0yT6c.js";import{r as Tp,u as Pr,L as jt,a as zp,B as Ap,b as Np,R as Ep,c as ze,N as Mp,O as wp}from"./react-VYqzLfsW.js";import{p as Op,Q as Um,$ as Cm,C as $r,u as Ts,P as Wr,O as Dp,Z as Up,o as zs,h as Cp,i as ni,a as Hp,J as Bp,r as Rp,K as qp}from"./icons-B3ev_rn4.js";(function(){const T=document.createElement("link").relList;if(T&&T.supports&&T.supports("modulepreload"))return;for(const j of document.querySelectorAll('link[rel="modulepreload"]'))m(j);new MutationObserver(j=>{for(const z of j)if(z.type==="childList")for(const D of z.addedNodes)D.tagName==="LINK"&&D.rel==="modulepreload"&&m(D)}).observe(document,{childList:!0,subtree:!0});function x(j){const z={};return j.integrity&&(z.integrity=j.integrity),j.referrerPolicy&&(z.referrerPolicy=j.referrerPolicy),j.crossOrigin==="use-credentials"?z.credentials="include":j.crossOrigin==="anonymous"?z.credentials="omit":z.credentials="same-origin",z}function m(j){if(j.ep)return;j.ep=!0;const z=x(j);fetch(j.href,z)}})();var xs={exports:{}},zl={},_s={exports:{}},Ss={};var Hm;function Yp(){return Hm||(Hm=1,(function(o){function T(_,E){var B=_.length;_.push(E);n:for(;0<B;){var fn=B-1>>>1,mn=_[fn];if(0<j(mn,E))_[fn]=E,_[B]=mn,B=fn;else break n}}function x(_){return _.length===0?null:_[0]}function m(_){if(_.length===0)return null;var E=_[0],B=_.pop();if(B!==E){_[0]=B;n:for(var fn=0,mn=_.length,Vn=mn>>>1;fn<Vn;){var gn=2*(fn+1)-1,en=_[gn],Dn=gn+1,Ae=_[Dn];if(0>j(en,B))Dn<mn&&0>j(Ae,en)?(_[fn]=Ae,_[Dn]=B,fn=Dn):(_[fn]=en,_[gn]=B,fn=gn);else if(Dn<mn&&0>j(Ae,B))_[fn]=Ae,_[Dn]=B,fn=Dn;else break n}}return E}function j(_,E){var B=_.sortIndex-E.sortIndex;return B!==0?B:_.id-E.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var z=performance;o.unstable_now=function(){return z.now()}}else{var D=Date,q=D.now();o.unstable_now=function(){return D.now()-q}}var Y=[],C=[],K=1,N=null,A=3,I=!1,cn=!1,on=!1,_n=!1,Xn=typeof setTimeout=="function"?setTimeout:null,fe=typeof clearTimeout=="function"?clearTimeout:null,nn=typeof setImmediate<"u"?setImmediate:null;function Hn(_){for(var E=x(C);E!==null;){if(E.callback===null)m(C);else if(E.startTime<=_)m(C),E.sortIndex=E.expirationTime,T(Y,E);else break;E=x(C)}}function L(_){if(on=!1,Hn(_),!cn)if(x(Y)!==null)cn=!0,Bn||(Bn=!0,Q());else{var E=x(C);E!==null&&De(L,E.startTime-_)}}var Bn=!1,Qn=-1,wn=5,Ln=-1;function Oe(){return _n?!0:!(o.unstable_now()-Ln<wn)}function w(){if(_n=!1,Bn){var _=o.unstable_now();Ln=_;var E=!0;try{n:{cn=!1,on&&(on=!1,fe(Qn),Qn=-1),I=!0;var B=A;try{e:{for(Hn(_),N=x(Y);N!==null&&!(N.expirationTime>_&&Oe());){var fn=N.callback;if(typeof fn=="function"){N.callback=null,A=N.priorityLevel;var mn=fn(N.expirationTime<=_);if(_=o.unstable_now(),typeof mn=="function"){N.callback=mn,Hn(_),E=!0;break e}N===x(Y)&&m(Y),Hn(_)}else m(Y);N=x(Y)}if(N!==null)E=!0;else{var Vn=x(C);Vn!==null&&De(L,Vn.startTime-_),E=!1}}break n}finally{N=null,A=B,I=!1}E=void 0}}finally{E?Q():Bn=!1}}}var Q;if(typeof nn=="function")Q=function(){nn(w)};else if(typeof MessageChannel<"u"){var vn=new MessageChannel,On=vn.port2;vn.port1.onmessage=w,Q=function(){On.postMessage(null)}}else Q=function(){Xn(w,0)};function De(_,E){Qn=Xn(function(){_(o.unstable_now())},E)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(_){_.callback=null},o.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):wn=0<_?Math.floor(1e3/_):5},o.unstable_getCurrentPriorityLevel=function(){return A},o.unstable_next=function(_){switch(A){case 1:case 2:case 3:var E=3;break;default:E=A}var B=A;A=E;try{return _()}finally{A=B}},o.unstable_requestPaint=function(){_n=!0},o.unstable_runWithPriority=function(_,E){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var B=A;A=_;try{return E()}finally{A=B}},o.unstable_scheduleCallback=function(_,E,B){var fn=o.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?fn+B:fn):B=fn,_){case 1:var mn=-1;break;case 2:mn=250;break;case 5:mn=1073741823;break;case 4:mn=1e4;break;default:mn=5e3}return mn=B+mn,_={id:K++,callback:E,priorityLevel:_,startTime:B,expirationTime:mn,sortIndex:-1},B>fn?(_.sortIndex=B,T(C,_),x(Y)===null&&_===x(C)&&(on?(fe(Qn),Qn=-1):on=!0,De(L,B-fn))):(_.sortIndex=mn,T(Y,_),cn||I||(cn=!0,Bn||(Bn=!0,Q()))),_},o.unstable_shouldYield=Oe,o.unstable_wrapCallback=function(_){var E=A;return function(){var B=A;A=E;try{return _.apply(this,arguments)}finally{A=B}}}})(Ss)),Ss}var Bm;function Gp(){return Bm||(Bm=1,_s.exports=Yp()),_s.exports}var Rm;function kp(){if(Rm)return zl;Rm=1;var o=Gp(),T=_p(),x=Tp();function m(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function j(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function z(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function D(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function q(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Y(n){if(z(n)!==n)throw Error(m(188))}function C(n){var e=n.alternate;if(!e){if(e=z(n),e===null)throw Error(m(188));return e!==n?null:n}for(var t=n,a=e;;){var l=t.return;if(l===null)break;var r=l.alternate;if(r===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===t)return Y(l),n;if(r===a)return Y(l),e;r=r.sibling}throw Error(m(188))}if(t.return!==a.return)t=l,a=r;else{for(var i=!1,s=l.child;s;){if(s===t){i=!0,t=l,a=r;break}if(s===a){i=!0,a=l,t=r;break}s=s.sibling}if(!i){for(s=r.child;s;){if(s===t){i=!0,t=r,a=l;break}if(s===a){i=!0,a=r,t=l;break}s=s.sibling}if(!i)throw Error(m(189))}}if(t.alternate!==a)throw Error(m(190))}if(t.tag!==3)throw Error(m(188));return t.stateNode.current===t?n:e}function K(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=K(n),e!==null)return e;n=n.sibling}return null}var N=Object.assign,A=Symbol.for("react.element"),I=Symbol.for("react.transitional.element"),cn=Symbol.for("react.portal"),on=Symbol.for("react.fragment"),_n=Symbol.for("react.strict_mode"),Xn=Symbol.for("react.profiler"),fe=Symbol.for("react.consumer"),nn=Symbol.for("react.context"),Hn=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),Bn=Symbol.for("react.suspense_list"),Qn=Symbol.for("react.memo"),wn=Symbol.for("react.lazy"),Ln=Symbol.for("react.activity"),Oe=Symbol.for("react.memo_cache_sentinel"),w=Symbol.iterator;function Q(n){return n===null||typeof n!="object"?null:(n=w&&n[w]||n["@@iterator"],typeof n=="function"?n:null)}var vn=Symbol.for("react.client.reference");function On(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===vn?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case on:return"Fragment";case Xn:return"Profiler";case _n:return"StrictMode";case L:return"Suspense";case Bn:return"SuspenseList";case Ln:return"Activity"}if(typeof n=="object")switch(n.$$typeof){case cn:return"Portal";case nn:return n.displayName||"Context";case fe:return(n._context.displayName||"Context")+".Consumer";case Hn:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Qn:return e=n.displayName||null,e!==null?e:On(n.type)||"Memo";case wn:e=n._payload,n=n._init;try{return On(n(e))}catch{}}return null}var De=Array.isArray,_=T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=x.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},fn=[],mn=-1;function Vn(n){return{current:n}}function gn(n){0>mn||(n.current=fn[mn],fn[mn]=null,mn--)}function en(n,e){mn++,fn[mn]=n.current,n.current=e}var Dn=Vn(null),Ae=Vn(null),$e=Vn(null),Nl=Vn(null);function El(n,e){switch(en($e,e),en(Ae,n),en(Dn,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?em(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=em(e),n=tm(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}gn(Dn),en(Dn,n)}function Vt(){gn(Dn),gn(Ae),gn($e)}function ei(n){n.memoizedState!==null&&en(Nl,n);var e=Dn.current,t=tm(e,n.type);e!==t&&(en(Ae,n),en(Dn,t))}function Ml(n){Ae.current===n&&(gn(Dn),gn(Ae)),Nl.current===n&&(gn(Nl),_l._currentValue=B)}var ti,Ms;function Tt(n){if(ti===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ti=e&&e[1]||"",Ms=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ti+n+Ms}var ai=!1;function li(n,e){if(!n||ai)return"";ai=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var S=function(){throw Error()};if(Object.defineProperty(S.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(S,[])}catch(g){var y=g}Reflect.construct(n,[],S)}else{try{S.call()}catch(g){y=g}n.call(S.prototype)}}else{try{throw Error()}catch(g){y=g}(S=n())&&typeof S.catch=="function"&&S.catch(function(){})}}catch(g){if(g&&y&&typeof g.stack=="string")return[g.stack,y.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),i=r[0],s=r[1];if(i&&s){var c=i.split(`
`),p=s.split(`
`);for(l=a=0;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;for(;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;if(a===c.length||l===p.length)for(a=c.length-1,l=p.length-1;1<=a&&0<=l&&c[a]!==p[l];)l--;for(;1<=a&&0<=l;a--,l--)if(c[a]!==p[l]){if(a!==1||l!==1)do if(a--,l--,0>l||c[a]!==p[l]){var v=`
`+c[a].replace(" at new "," at ");return n.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",n.displayName)),v}while(1<=a&&0<=l);break}}}finally{ai=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?Tt(t):""}function Fm(n,e){switch(n.tag){case 26:case 27:case 5:return Tt(n.type);case 16:return Tt("Lazy");case 13:return n.child!==e&&e!==null?Tt("Suspense Fallback"):Tt("Suspense");case 19:return Tt("SuspenseList");case 0:case 15:return li(n.type,!1);case 11:return li(n.type.render,!1);case 1:return li(n.type,!0);case 31:return Tt("Activity");default:return""}}function ws(n){try{var e="",t=null;do e+=Fm(n,t),t=n,n=n.return;while(n);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ri=Object.prototype.hasOwnProperty,ii=o.unstable_scheduleCallback,ui=o.unstable_cancelCallback,$m=o.unstable_shouldYield,Im=o.unstable_requestPaint,ee=o.unstable_now,Pm=o.unstable_getCurrentPriorityLevel,Os=o.unstable_ImmediatePriority,Ds=o.unstable_UserBlockingPriority,wl=o.unstable_NormalPriority,nd=o.unstable_LowPriority,Us=o.unstable_IdlePriority,ed=o.log,td=o.unstable_setDisableYieldValue,Ua=null,te=null;function Ie(n){if(typeof ed=="function"&&td(n),te&&typeof te.setStrictMode=="function")try{te.setStrictMode(Ua,n)}catch{}}var ae=Math.clz32?Math.clz32:rd,ad=Math.log,ld=Math.LN2;function rd(n){return n>>>=0,n===0?32:31-(ad(n)/ld|0)|0}var Ol=256,Dl=262144,Ul=4194304;function zt(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&261888;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function Cl(n,e,t){var a=n.pendingLanes;if(a===0)return 0;var l=0,r=n.suspendedLanes,i=n.pingedLanes;n=n.warmLanes;var s=a&134217727;return s!==0?(a=s&~r,a!==0?l=zt(a):(i&=s,i!==0?l=zt(i):t||(t=s&~n,t!==0&&(l=zt(t))))):(s=a&~r,s!==0?l=zt(s):i!==0?l=zt(i):t||(t=a&~n,t!==0&&(l=zt(t)))),l===0?0:e!==0&&e!==l&&(e&r)===0&&(r=l&-l,t=e&-e,r>=t||r===32&&(t&4194048)!==0)?e:l}function Ca(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function id(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cs(){var n=Ul;return Ul<<=1,(Ul&62914560)===0&&(Ul=4194304),n}function si(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ha(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function ud(n,e,t,a,l,r){var i=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var s=n.entanglements,c=n.expirationTimes,p=n.hiddenUpdates;for(t=i&~t;0<t;){var v=31-ae(t),S=1<<v;s[v]=0,c[v]=-1;var y=p[v];if(y!==null)for(p[v]=null,v=0;v<y.length;v++){var g=y[v];g!==null&&(g.lane&=-536870913)}t&=~S}a!==0&&Hs(n,a,0),r!==0&&l===0&&n.tag!==0&&(n.suspendedLanes|=r&~(i&~e))}function Hs(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var a=31-ae(e);n.entangledLanes|=e,n.entanglements[a]=n.entanglements[a]|1073741824|t&261930}function Bs(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var a=31-ae(t),l=1<<a;l&e|n[a]&e&&(n[a]|=e),t&=~l}}function Rs(n,e){var t=e&-e;return t=(t&42)!==0?1:ci(t),(t&(n.suspendedLanes|e))!==0?0:t}function ci(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function oi(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function qs(){var n=E.p;return n!==0?n:(n=window.event,n===void 0?32:zm(n.type))}function Ys(n,e){var t=E.p;try{return E.p=n,e()}finally{E.p=t}}var Pe=Math.random().toString(36).slice(2),Rn="__reactFiber$"+Pe,Jn="__reactProps$"+Pe,Kt="__reactContainer$"+Pe,fi="__reactEvents$"+Pe,sd="__reactListeners$"+Pe,cd="__reactHandles$"+Pe,Gs="__reactResources$"+Pe,Ba="__reactMarker$"+Pe;function mi(n){delete n[Rn],delete n[Jn],delete n[fi],delete n[sd],delete n[cd]}function Zt(n){var e=n[Rn];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Kt]||t[Rn]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=cm(n);n!==null;){if(t=n[Rn])return t;n=cm(n)}return e}n=t,t=n.parentNode}return null}function Jt(n){if(n=n[Rn]||n[Kt]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function Ra(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(m(33))}function Wt(n){var e=n[Gs];return e||(e=n[Gs]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Un(n){n[Ba]=!0}var ks=new Set,Qs={};function At(n,e){Ft(n,e),Ft(n+"Capture",e)}function Ft(n,e){for(Qs[n]=e,n=0;n<e.length;n++)ks.add(e[n])}var od=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ls={},Xs={};function fd(n){return ri.call(Xs,n)?!0:ri.call(Ls,n)?!1:od.test(n)?Xs[n]=!0:(Ls[n]=!0,!1)}function Hl(n,e,t){if(fd(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,""+t)}}function Bl(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,""+t)}}function Ue(n,e,t,a){if(a===null)n.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,""+a)}}function me(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Vs(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function md(n,e,t){var a=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,r=a.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return l.call(this)},set:function(i){t=""+i,r.call(this,i)}}),Object.defineProperty(n,e,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(i){t=""+i},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function di(n){if(!n._valueTracker){var e=Vs(n)?"checked":"value";n._valueTracker=md(n,e,""+n[e])}}function Ks(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),a="";return n&&(a=Vs(n)?n.checked?"true":"false":n.value),n=a,n!==t?(e.setValue(n),!0):!1}function Rl(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}var dd=/[\n"\\]/g;function de(n){return n.replace(dd,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function hi(n,e,t,a,l,r,i,s){n.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?n.type=i:n.removeAttribute("type"),e!=null?i==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+me(e)):n.value!==""+me(e)&&(n.value=""+me(e)):i!=="submit"&&i!=="reset"||n.removeAttribute("value"),e!=null?pi(n,i,me(e)):t!=null?pi(n,i,me(t)):a!=null&&n.removeAttribute("value"),l==null&&r!=null&&(n.defaultChecked=!!r),l!=null&&(n.checked=l&&typeof l!="function"&&typeof l!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?n.name=""+me(s):n.removeAttribute("name")}function Zs(n,e,t,a,l,r,i,s){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(n.type=r),e!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||e!=null)){di(n);return}t=t!=null?""+me(t):"",e=e!=null?""+me(e):t,s||e===n.value||(n.value=e),n.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,n.checked=s?n.checked:!!a,n.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(n.name=i),di(n)}function pi(n,e,t){e==="number"&&Rl(n.ownerDocument)===n||n.defaultValue===""+t||(n.defaultValue=""+t)}function $t(n,e,t,a){if(n=n.options,e){e={};for(var l=0;l<t.length;l++)e["$"+t[l]]=!0;for(t=0;t<n.length;t++)l=e.hasOwnProperty("$"+n[t].value),n[t].selected!==l&&(n[t].selected=l),l&&a&&(n[t].defaultSelected=!0)}else{for(t=""+me(t),e=null,l=0;l<n.length;l++){if(n[l].value===t){n[l].selected=!0,a&&(n[l].defaultSelected=!0);return}e!==null||n[l].disabled||(e=n[l])}e!==null&&(e.selected=!0)}}function Js(n,e,t){if(e!=null&&(e=""+me(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+me(t):""}function Ws(n,e,t,a){if(e==null){if(a!=null){if(t!=null)throw Error(m(92));if(De(a)){if(1<a.length)throw Error(m(93));a=a[0]}t=a}t==null&&(t=""),e=t}t=me(e),n.defaultValue=t,a=n.textContent,a===t&&a!==""&&a!==null&&(n.value=a),di(n)}function It(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var hd=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fs(n,e,t){var a=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":a?n.setProperty(e,t):typeof t!="number"||t===0||hd.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function $s(n,e,t){if(e!=null&&typeof e!="object")throw Error(m(62));if(n=n.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?n.setProperty(a,""):a==="float"?n.cssFloat="":n[a]="");for(var l in e)a=e[l],e.hasOwnProperty(l)&&t[l]!==a&&Fs(n,l,a)}else for(var r in e)e.hasOwnProperty(r)&&Fs(n,r,e[r])}function yi(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pd=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yd=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ql(n){return yd.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function Ce(){}var gi=null;function vi(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Pt=null,na=null;function Is(n){var e=Jt(n);if(e&&(n=e.stateNode)){var t=n[Jn]||null;n:switch(n=e.stateNode,e.type){case"input":if(hi(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+de(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var a=t[e];if(a!==n&&a.form===n.form){var l=a[Jn]||null;if(!l)throw Error(m(90));hi(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<t.length;e++)a=t[e],a.form===n.form&&Ks(a)}break n;case"textarea":Js(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&$t(n,!!t.multiple,e,!1)}}}var bi=!1;function Ps(n,e,t){if(bi)return n(e,t);bi=!0;try{var a=n(e);return a}finally{if(bi=!1,(Pt!==null||na!==null)&&(zr(),Pt&&(e=Pt,n=na,na=Pt=null,Is(e),n)))for(e=0;e<n.length;e++)Is(n[e])}}function qa(n,e){var t=n.stateNode;if(t===null)return null;var a=t[Jn]||null;if(a===null)return null;t=a[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(n=n.type,a=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!a;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(m(231,e,typeof t));return t}var He=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xi=!1;if(He)try{var Ya={};Object.defineProperty(Ya,"passive",{get:function(){xi=!0}}),window.addEventListener("test",Ya,Ya),window.removeEventListener("test",Ya,Ya)}catch{xi=!1}var nt=null,_i=null,Yl=null;function nc(){if(Yl)return Yl;var n,e=_i,t=e.length,a,l="value"in nt?nt.value:nt.textContent,r=l.length;for(n=0;n<t&&e[n]===l[n];n++);var i=t-n;for(a=1;a<=i&&e[t-a]===l[r-a];a++);return Yl=l.slice(n,1<a?1-a:void 0)}function Gl(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function kl(){return!0}function ec(){return!1}function Wn(n){function e(t,a,l,r,i){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=r,this.target=i,this.currentTarget=null;for(var s in n)n.hasOwnProperty(s)&&(t=n[s],this[s]=t?t(r):r[s]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?kl:ec,this.isPropagationStopped=ec,this}return N(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=kl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=kl)},persist:function(){},isPersistent:kl}),e}var Nt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ql=Wn(Nt),Ga=N({},Nt,{view:0,detail:0}),gd=Wn(Ga),Si,ji,ka,Ll=N({},Ga,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zi,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ka&&(ka&&n.type==="mousemove"?(Si=n.screenX-ka.screenX,ji=n.screenY-ka.screenY):ji=Si=0,ka=n),Si)},movementY:function(n){return"movementY"in n?n.movementY:ji}}),tc=Wn(Ll),vd=N({},Ll,{dataTransfer:0}),bd=Wn(vd),xd=N({},Ga,{relatedTarget:0}),Ti=Wn(xd),_d=N({},Nt,{animationName:0,elapsedTime:0,pseudoElement:0}),Sd=Wn(_d),jd=N({},Nt,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Td=Wn(jd),zd=N({},Nt,{data:0}),ac=Wn(zd),Ad={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ed={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Md(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Ed[n])?!!e[n]:!1}function zi(){return Md}var wd=N({},Ga,{key:function(n){if(n.key){var e=Ad[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Gl(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Nd[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zi,charCode:function(n){return n.type==="keypress"?Gl(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Gl(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Od=Wn(wd),Dd=N({},Ll,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lc=Wn(Dd),Ud=N({},Ga,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zi}),Cd=Wn(Ud),Hd=N({},Nt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bd=Wn(Hd),Rd=N({},Ll,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),qd=Wn(Rd),Yd=N({},Nt,{newState:0,oldState:0}),Gd=Wn(Yd),kd=[9,13,27,32],Ai=He&&"CompositionEvent"in window,Qa=null;He&&"documentMode"in document&&(Qa=document.documentMode);var Qd=He&&"TextEvent"in window&&!Qa,rc=He&&(!Ai||Qa&&8<Qa&&11>=Qa),ic=" ",uc=!1;function sc(n,e){switch(n){case"keyup":return kd.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cc(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ea=!1;function Ld(n,e){switch(n){case"compositionend":return cc(e);case"keypress":return e.which!==32?null:(uc=!0,ic);case"textInput":return n=e.data,n===ic&&uc?null:n;default:return null}}function Xd(n,e){if(ea)return n==="compositionend"||!Ai&&sc(n,e)?(n=nc(),Yl=_i=nt=null,ea=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return rc&&e.locale!=="ko"?null:e.data;default:return null}}var Vd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function oc(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!Vd[n.type]:e==="textarea"}function fc(n,e,t,a){Pt?na?na.push(a):na=[a]:Pt=a,e=Dr(e,"onChange"),0<e.length&&(t=new Ql("onChange","change",null,t,a),n.push({event:t,listeners:e}))}var La=null,Xa=null;function Kd(n){Wf(n,0)}function Xl(n){var e=Ra(n);if(Ks(e))return n}function mc(n,e){if(n==="change")return e}var dc=!1;if(He){var Ni;if(He){var Ei="oninput"in document;if(!Ei){var hc=document.createElement("div");hc.setAttribute("oninput","return;"),Ei=typeof hc.oninput=="function"}Ni=Ei}else Ni=!1;dc=Ni&&(!document.documentMode||9<document.documentMode)}function pc(){La&&(La.detachEvent("onpropertychange",yc),Xa=La=null)}function yc(n){if(n.propertyName==="value"&&Xl(Xa)){var e=[];fc(e,Xa,n,vi(n)),Ps(Kd,e)}}function Zd(n,e,t){n==="focusin"?(pc(),La=e,Xa=t,La.attachEvent("onpropertychange",yc)):n==="focusout"&&pc()}function Jd(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Xl(Xa)}function Wd(n,e){if(n==="click")return Xl(e)}function Fd(n,e){if(n==="input"||n==="change")return Xl(e)}function $d(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var le=typeof Object.is=="function"?Object.is:$d;function Va(n,e){if(le(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),a=Object.keys(e);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!ri.call(e,l)||!le(n[l],e[l]))return!1}return!0}function gc(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function vc(n,e){var t=gc(n);n=0;for(var a;t;){if(t.nodeType===3){if(a=n+t.textContent.length,n<=e&&a>=e)return{node:t,offset:e-n};n=a}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=gc(t)}}function bc(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?bc(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function xc(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=Rl(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Rl(n.document)}return e}function Mi(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var Id=He&&"documentMode"in document&&11>=document.documentMode,ta=null,wi=null,Ka=null,Oi=!1;function _c(n,e,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Oi||ta==null||ta!==Rl(a)||(a=ta,"selectionStart"in a&&Mi(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ka&&Va(Ka,a)||(Ka=a,a=Dr(wi,"onSelect"),0<a.length&&(e=new Ql("onSelect","select",null,e,t),n.push({event:e,listeners:a}),e.target=ta)))}function Et(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var aa={animationend:Et("Animation","AnimationEnd"),animationiteration:Et("Animation","AnimationIteration"),animationstart:Et("Animation","AnimationStart"),transitionrun:Et("Transition","TransitionRun"),transitionstart:Et("Transition","TransitionStart"),transitioncancel:Et("Transition","TransitionCancel"),transitionend:Et("Transition","TransitionEnd")},Di={},Sc={};He&&(Sc=document.createElement("div").style,"AnimationEvent"in window||(delete aa.animationend.animation,delete aa.animationiteration.animation,delete aa.animationstart.animation),"TransitionEvent"in window||delete aa.transitionend.transition);function Mt(n){if(Di[n])return Di[n];if(!aa[n])return n;var e=aa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Sc)return Di[n]=e[t];return n}var jc=Mt("animationend"),Tc=Mt("animationiteration"),zc=Mt("animationstart"),Pd=Mt("transitionrun"),nh=Mt("transitionstart"),eh=Mt("transitioncancel"),Ac=Mt("transitionend"),Nc=new Map,Ui="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ui.push("scrollEnd");function Se(n,e){Nc.set(n,e),At(e,[n])}var Vl=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},he=[],la=0,Ci=0;function Kl(){for(var n=la,e=Ci=la=0;e<n;){var t=he[e];he[e++]=null;var a=he[e];he[e++]=null;var l=he[e];he[e++]=null;var r=he[e];if(he[e++]=null,a!==null&&l!==null){var i=a.pending;i===null?l.next=l:(l.next=i.next,i.next=l),a.pending=l}r!==0&&Ec(t,l,r)}}function Zl(n,e,t,a){he[la++]=n,he[la++]=e,he[la++]=t,he[la++]=a,Ci|=a,n.lanes|=a,n=n.alternate,n!==null&&(n.lanes|=a)}function Hi(n,e,t,a){return Zl(n,e,t,a),Jl(n)}function wt(n,e){return Zl(n,null,null,e),Jl(n)}function Ec(n,e,t){n.lanes|=t;var a=n.alternate;a!==null&&(a.lanes|=t);for(var l=!1,r=n.return;r!==null;)r.childLanes|=t,a=r.alternate,a!==null&&(a.childLanes|=t),r.tag===22&&(n=r.stateNode,n===null||n._visibility&1||(l=!0)),n=r,r=r.return;return n.tag===3?(r=n.stateNode,l&&e!==null&&(l=31-ae(t),n=r.hiddenUpdates,a=n[l],a===null?n[l]=[e]:a.push(e),e.lane=t|536870912),r):null}function Jl(n){if(50<hl)throw hl=0,Xu=null,Error(m(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var ra={};function th(n,e,t,a){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function re(n,e,t,a){return new th(n,e,t,a)}function Bi(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Be(n,e){var t=n.alternate;return t===null?(t=re(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&65011712,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function Mc(n,e){n.flags&=65011714;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function Wl(n,e,t,a,l,r){var i=0;if(a=n,typeof n=="function")Bi(n)&&(i=1);else if(typeof n=="string")i=up(n,t,Dn.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(n){case Ln:return n=re(31,t,e,l),n.elementType=Ln,n.lanes=r,n;case on:return Ot(t.children,l,r,e);case _n:i=8,l|=24;break;case Xn:return n=re(12,t,e,l|2),n.elementType=Xn,n.lanes=r,n;case L:return n=re(13,t,e,l),n.elementType=L,n.lanes=r,n;case Bn:return n=re(19,t,e,l),n.elementType=Bn,n.lanes=r,n;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case nn:i=10;break n;case fe:i=9;break n;case Hn:i=11;break n;case Qn:i=14;break n;case wn:i=16,a=null;break n}i=29,t=Error(m(130,n===null?"null":typeof n,"")),a=null}return e=re(i,t,e,l),e.elementType=n,e.type=a,e.lanes=r,e}function Ot(n,e,t,a){return n=re(7,n,a,e),n.lanes=t,n}function Ri(n,e,t){return n=re(6,n,null,e),n.lanes=t,n}function wc(n){var e=re(18,null,null,0);return e.stateNode=n,e}function qi(n,e,t){return e=re(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var Oc=new WeakMap;function pe(n,e){if(typeof n=="object"&&n!==null){var t=Oc.get(n);return t!==void 0?t:(e={value:n,source:e,stack:ws(e)},Oc.set(n,e),e)}return{value:n,source:e,stack:ws(e)}}var ia=[],ua=0,Fl=null,Za=0,ye=[],ge=0,et=null,Ne=1,Ee="";function Re(n,e){ia[ua++]=Za,ia[ua++]=Fl,Fl=n,Za=e}function Dc(n,e,t){ye[ge++]=Ne,ye[ge++]=Ee,ye[ge++]=et,et=n;var a=Ne;n=Ee;var l=32-ae(a)-1;a&=~(1<<l),t+=1;var r=32-ae(e)+l;if(30<r){var i=l-l%5;r=(a&(1<<i)-1).toString(32),a>>=i,l-=i,Ne=1<<32-ae(e)+l|t<<l|a,Ee=r+n}else Ne=1<<r|t<<l|a,Ee=n}function Yi(n){n.return!==null&&(Re(n,1),Dc(n,1,0))}function Gi(n){for(;n===Fl;)Fl=ia[--ua],ia[ua]=null,Za=ia[--ua],ia[ua]=null;for(;n===et;)et=ye[--ge],ye[ge]=null,Ee=ye[--ge],ye[ge]=null,Ne=ye[--ge],ye[ge]=null}function Uc(n,e){ye[ge++]=Ne,ye[ge++]=Ee,ye[ge++]=et,Ne=e.id,Ee=e.overflow,et=n}var qn=null,dn=null,W=!1,tt=null,ve=!1,ki=Error(m(519));function at(n){var e=Error(m(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ja(pe(e,n)),ki}function Cc(n){var e=n.stateNode,t=n.type,a=n.memoizedProps;switch(e[Rn]=n,e[Jn]=a,t){case"dialog":V("cancel",e),V("close",e);break;case"iframe":case"object":case"embed":V("load",e);break;case"video":case"audio":for(t=0;t<yl.length;t++)V(yl[t],e);break;case"source":V("error",e);break;case"img":case"image":case"link":V("error",e),V("load",e);break;case"details":V("toggle",e);break;case"input":V("invalid",e),Zs(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":V("invalid",e);break;case"textarea":V("invalid",e),Ws(e,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||a.suppressHydrationWarning===!0||Pf(e.textContent,t)?(a.popover!=null&&(V("beforetoggle",e),V("toggle",e)),a.onScroll!=null&&V("scroll",e),a.onScrollEnd!=null&&V("scrollend",e),a.onClick!=null&&(e.onclick=Ce),e=!0):e=!1,e||at(n,!0)}function Hc(n){for(qn=n.return;qn;)switch(qn.tag){case 5:case 31:case 13:ve=!1;return;case 27:case 3:ve=!0;return;default:qn=qn.return}}function sa(n){if(n!==qn)return!1;if(!W)return Hc(n),W=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||rs(n.type,n.memoizedProps)),t=!t),t&&dn&&at(n),Hc(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(m(317));dn=sm(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(m(317));dn=sm(n)}else e===27?(e=dn,gt(n.type)?(n=os,os=null,dn=n):dn=e):dn=qn?xe(n.stateNode.nextSibling):null;return!0}function Dt(){dn=qn=null,W=!1}function Qi(){var n=tt;return n!==null&&(Pn===null?Pn=n:Pn.push.apply(Pn,n),tt=null),n}function Ja(n){tt===null?tt=[n]:tt.push(n)}var Li=Vn(null),Ut=null,qe=null;function lt(n,e,t){en(Li,e._currentValue),e._currentValue=t}function Ye(n){n._currentValue=Li.current,gn(Li)}function Xi(n,e,t){for(;n!==null;){var a=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),n===t)break;n=n.return}}function Vi(n,e,t,a){var l=n.child;for(l!==null&&(l.return=n);l!==null;){var r=l.dependencies;if(r!==null){var i=l.child;r=r.firstContext;n:for(;r!==null;){var s=r;r=l;for(var c=0;c<e.length;c++)if(s.context===e[c]){r.lanes|=t,s=r.alternate,s!==null&&(s.lanes|=t),Xi(r.return,t,n),a||(i=null);break n}r=s.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(m(341));i.lanes|=t,r=i.alternate,r!==null&&(r.lanes|=t),Xi(i,t,n),i=null}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===n){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function ca(n,e,t,a){n=null;for(var l=e,r=!1;l!==null;){if(!r){if((l.flags&524288)!==0)r=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(m(387));if(i=i.memoizedProps,i!==null){var s=l.type;le(l.pendingProps.value,i.value)||(n!==null?n.push(s):n=[s])}}else if(l===Nl.current){if(i=l.alternate,i===null)throw Error(m(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(n!==null?n.push(_l):n=[_l])}l=l.return}n!==null&&Vi(e,n,t,a),e.flags|=262144}function $l(n){for(n=n.firstContext;n!==null;){if(!le(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function Ct(n){Ut=n,qe=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function Yn(n){return Bc(Ut,n)}function Il(n,e){return Ut===null&&Ct(n),Bc(n,e)}function Bc(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},qe===null){if(n===null)throw Error(m(308));qe=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else qe=qe.next=e;return t}var ah=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,a){n.push(a)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},lh=o.unstable_scheduleCallback,rh=o.unstable_NormalPriority,zn={$$typeof:nn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ki(){return{controller:new ah,data:new Map,refCount:0}}function Wa(n){n.refCount--,n.refCount===0&&lh(rh,function(){n.controller.abort()})}var Fa=null,Zi=0,oa=0,fa=null;function ih(n,e){if(Fa===null){var t=Fa=[];Zi=0,oa=Fu(),fa={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Zi++,e.then(Rc,Rc),e}function Rc(){if(--Zi===0&&Fa!==null){fa!==null&&(fa.status="fulfilled");var n=Fa;Fa=null,oa=0,fa=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function uh(n,e){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return n.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<t.length;l++)(0,t[l])(e)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var qc=_.S;_.S=function(n,e){jf=ee(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&ih(n,e),qc!==null&&qc(n,e)};var Ht=Vn(null);function Ji(){var n=Ht.current;return n!==null?n:sn.pooledCache}function Pl(n,e){e===null?en(Ht,Ht.current):en(Ht,e.pool)}function Yc(){var n=Ji();return n===null?null:{parent:zn._currentValue,pool:n}}var ma=Error(m(460)),Wi=Error(m(474)),nr=Error(m(542)),er={then:function(){}};function Gc(n){return n=n.status,n==="fulfilled"||n==="rejected"}function kc(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(Ce,Ce),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,Lc(n),n;default:if(typeof e.status=="string")e.then(Ce,Ce);else{if(n=sn,n!==null&&100<n.shellSuspendCounter)throw Error(m(482));n=e,n.status="pending",n.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,Lc(n),n}throw Rt=e,ma}}function Bt(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Rt=t,ma):t}}var Rt=null;function Qc(){if(Rt===null)throw Error(m(459));var n=Rt;return Rt=null,n}function Lc(n){if(n===ma||n===nr)throw Error(m(483))}var da=null,$a=0;function tr(n){var e=$a;return $a+=1,da===null&&(da=[]),kc(da,n,e)}function Ia(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function ar(n,e){throw e.$$typeof===A?Error(m(525)):(n=Object.prototype.toString.call(e),Error(m(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function Xc(n){function e(d,f){if(n){var h=d.deletions;h===null?(d.deletions=[f],d.flags|=16):h.push(f)}}function t(d,f){if(!n)return null;for(;f!==null;)e(d,f),f=f.sibling;return null}function a(d){for(var f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function l(d,f){return d=Be(d,f),d.index=0,d.sibling=null,d}function r(d,f,h){return d.index=h,n?(h=d.alternate,h!==null?(h=h.index,h<f?(d.flags|=67108866,f):h):(d.flags|=67108866,f)):(d.flags|=1048576,f)}function i(d){return n&&d.alternate===null&&(d.flags|=67108866),d}function s(d,f,h,b){return f===null||f.tag!==6?(f=Ri(h,d.mode,b),f.return=d,f):(f=l(f,h),f.return=d,f)}function c(d,f,h,b){var U=h.type;return U===on?v(d,f,h.props.children,b,h.key):f!==null&&(f.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===wn&&Bt(U)===f.type)?(f=l(f,h.props),Ia(f,h),f.return=d,f):(f=Wl(h.type,h.key,h.props,null,d.mode,b),Ia(f,h),f.return=d,f)}function p(d,f,h,b){return f===null||f.tag!==4||f.stateNode.containerInfo!==h.containerInfo||f.stateNode.implementation!==h.implementation?(f=qi(h,d.mode,b),f.return=d,f):(f=l(f,h.children||[]),f.return=d,f)}function v(d,f,h,b,U){return f===null||f.tag!==7?(f=Ot(h,d.mode,b,U),f.return=d,f):(f=l(f,h),f.return=d,f)}function S(d,f,h){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=Ri(""+f,d.mode,h),f.return=d,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case I:return h=Wl(f.type,f.key,f.props,null,d.mode,h),Ia(h,f),h.return=d,h;case cn:return f=qi(f,d.mode,h),f.return=d,f;case wn:return f=Bt(f),S(d,f,h)}if(De(f)||Q(f))return f=Ot(f,d.mode,h,null),f.return=d,f;if(typeof f.then=="function")return S(d,tr(f),h);if(f.$$typeof===nn)return S(d,Il(d,f),h);ar(d,f)}return null}function y(d,f,h,b){var U=f!==null?f.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return U!==null?null:s(d,f,""+h,b);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case I:return h.key===U?c(d,f,h,b):null;case cn:return h.key===U?p(d,f,h,b):null;case wn:return h=Bt(h),y(d,f,h,b)}if(De(h)||Q(h))return U!==null?null:v(d,f,h,b,null);if(typeof h.then=="function")return y(d,f,tr(h),b);if(h.$$typeof===nn)return y(d,f,Il(d,h),b);ar(d,h)}return null}function g(d,f,h,b,U){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return d=d.get(h)||null,s(f,d,""+b,U);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case I:return d=d.get(b.key===null?h:b.key)||null,c(f,d,b,U);case cn:return d=d.get(b.key===null?h:b.key)||null,p(f,d,b,U);case wn:return b=Bt(b),g(d,f,h,b,U)}if(De(b)||Q(b))return d=d.get(h)||null,v(f,d,b,U,null);if(typeof b.then=="function")return g(d,f,h,tr(b),U);if(b.$$typeof===nn)return g(d,f,h,Il(f,b),U);ar(f,b)}return null}function M(d,f,h,b){for(var U=null,F=null,O=f,G=f=0,J=null;O!==null&&G<h.length;G++){O.index>G?(J=O,O=null):J=O.sibling;var $=y(d,O,h[G],b);if($===null){O===null&&(O=J);break}n&&O&&$.alternate===null&&e(d,O),f=r($,f,G),F===null?U=$:F.sibling=$,F=$,O=J}if(G===h.length)return t(d,O),W&&Re(d,G),U;if(O===null){for(;G<h.length;G++)O=S(d,h[G],b),O!==null&&(f=r(O,f,G),F===null?U=O:F.sibling=O,F=O);return W&&Re(d,G),U}for(O=a(O);G<h.length;G++)J=g(O,d,G,h[G],b),J!==null&&(n&&J.alternate!==null&&O.delete(J.key===null?G:J.key),f=r(J,f,G),F===null?U=J:F.sibling=J,F=J);return n&&O.forEach(function(St){return e(d,St)}),W&&Re(d,G),U}function H(d,f,h,b){if(h==null)throw Error(m(151));for(var U=null,F=null,O=f,G=f=0,J=null,$=h.next();O!==null&&!$.done;G++,$=h.next()){O.index>G?(J=O,O=null):J=O.sibling;var St=y(d,O,$.value,b);if(St===null){O===null&&(O=J);break}n&&O&&St.alternate===null&&e(d,O),f=r(St,f,G),F===null?U=St:F.sibling=St,F=St,O=J}if($.done)return t(d,O),W&&Re(d,G),U;if(O===null){for(;!$.done;G++,$=h.next())$=S(d,$.value,b),$!==null&&(f=r($,f,G),F===null?U=$:F.sibling=$,F=$);return W&&Re(d,G),U}for(O=a(O);!$.done;G++,$=h.next())$=g(O,d,G,$.value,b),$!==null&&(n&&$.alternate!==null&&O.delete($.key===null?G:$.key),f=r($,f,G),F===null?U=$:F.sibling=$,F=$);return n&&O.forEach(function(vp){return e(d,vp)}),W&&Re(d,G),U}function un(d,f,h,b){if(typeof h=="object"&&h!==null&&h.type===on&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case I:n:{for(var U=h.key;f!==null;){if(f.key===U){if(U=h.type,U===on){if(f.tag===7){t(d,f.sibling),b=l(f,h.props.children),b.return=d,d=b;break n}}else if(f.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===wn&&Bt(U)===f.type){t(d,f.sibling),b=l(f,h.props),Ia(b,h),b.return=d,d=b;break n}t(d,f);break}else e(d,f);f=f.sibling}h.type===on?(b=Ot(h.props.children,d.mode,b,h.key),b.return=d,d=b):(b=Wl(h.type,h.key,h.props,null,d.mode,b),Ia(b,h),b.return=d,d=b)}return i(d);case cn:n:{for(U=h.key;f!==null;){if(f.key===U)if(f.tag===4&&f.stateNode.containerInfo===h.containerInfo&&f.stateNode.implementation===h.implementation){t(d,f.sibling),b=l(f,h.children||[]),b.return=d,d=b;break n}else{t(d,f);break}else e(d,f);f=f.sibling}b=qi(h,d.mode,b),b.return=d,d=b}return i(d);case wn:return h=Bt(h),un(d,f,h,b)}if(De(h))return M(d,f,h,b);if(Q(h)){if(U=Q(h),typeof U!="function")throw Error(m(150));return h=U.call(h),H(d,f,h,b)}if(typeof h.then=="function")return un(d,f,tr(h),b);if(h.$$typeof===nn)return un(d,f,Il(d,h),b);ar(d,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,f!==null&&f.tag===6?(t(d,f.sibling),b=l(f,h),b.return=d,d=b):(t(d,f),b=Ri(h,d.mode,b),b.return=d,d=b),i(d)):t(d,f)}return function(d,f,h,b){try{$a=0;var U=un(d,f,h,b);return da=null,U}catch(O){if(O===ma||O===nr)throw O;var F=re(29,O,null,d.mode);return F.lanes=b,F.return=d,F}}}var qt=Xc(!0),Vc=Xc(!1),rt=!1;function Fi(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $i(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function it(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function ut(n,e,t){var a=n.updateQueue;if(a===null)return null;if(a=a.shared,(P&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=Jl(n),Ec(n,null,t),e}return Zl(n,a,e,t),Jl(n)}function Pa(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,Bs(n,t)}}function Ii(n,e){var t=n.updateQueue,a=n.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var i={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?l=r=i:r=r.next=i,t=t.next}while(t!==null);r===null?l=r=e:r=r.next=e}else l=r=e;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var Pi=!1;function nl(){if(Pi){var n=fa;if(n!==null)throw n}}function el(n,e,t,a){Pi=!1;var l=n.updateQueue;rt=!1;var r=l.firstBaseUpdate,i=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var c=s,p=c.next;c.next=null,i===null?r=p:i.next=p,i=c;var v=n.alternate;v!==null&&(v=v.updateQueue,s=v.lastBaseUpdate,s!==i&&(s===null?v.firstBaseUpdate=p:s.next=p,v.lastBaseUpdate=c))}if(r!==null){var S=l.baseState;i=0,v=p=c=null,s=r;do{var y=s.lane&-536870913,g=y!==s.lane;if(g?(Z&y)===y:(a&y)===y){y!==0&&y===oa&&(Pi=!0),v!==null&&(v=v.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});n:{var M=n,H=s;y=e;var un=t;switch(H.tag){case 1:if(M=H.payload,typeof M=="function"){S=M.call(un,S,y);break n}S=M;break n;case 3:M.flags=M.flags&-65537|128;case 0:if(M=H.payload,y=typeof M=="function"?M.call(un,S,y):M,y==null)break n;S=N({},S,y);break n;case 2:rt=!0}}y=s.callback,y!==null&&(n.flags|=64,g&&(n.flags|=8192),g=l.callbacks,g===null?l.callbacks=[y]:g.push(y))}else g={lane:y,tag:s.tag,payload:s.payload,callback:s.callback,next:null},v===null?(p=v=g,c=S):v=v.next=g,i|=y;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;g=s,s=g.next,g.next=null,l.lastBaseUpdate=g,l.shared.pending=null}}while(!0);v===null&&(c=S),l.baseState=c,l.firstBaseUpdate=p,l.lastBaseUpdate=v,r===null&&(l.shared.lanes=0),mt|=i,n.lanes=i,n.memoizedState=S}}function Kc(n,e){if(typeof n!="function")throw Error(m(191,n));n.call(e)}function Zc(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)Kc(t[n],e)}var ha=Vn(null),lr=Vn(0);function Jc(n,e){n=Je,en(lr,n),en(ha,e),Je=n|e.baseLanes}function nu(){en(lr,Je),en(ha,ha.current)}function eu(){Je=lr.current,gn(ha),gn(lr)}var ie=Vn(null),be=null;function st(n){var e=n.alternate;en(Sn,Sn.current&1),en(ie,n),be===null&&(e===null||ha.current!==null||e.memoizedState!==null)&&(be=n)}function tu(n){en(Sn,Sn.current),en(ie,n),be===null&&(be=n)}function Wc(n){n.tag===22?(en(Sn,Sn.current),en(ie,n),be===null&&(be=n)):ct()}function ct(){en(Sn,Sn.current),en(ie,ie.current)}function ue(n){gn(ie),be===n&&(be=null),gn(Sn)}var Sn=Vn(0);function rr(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||ss(t)||cs(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ge=0,R=null,ln=null,An=null,ir=!1,pa=!1,Yt=!1,ur=0,tl=0,ya=null,sh=0;function bn(){throw Error(m(321))}function au(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!le(n[t],e[t]))return!1;return!0}function lu(n,e,t,a,l,r){return Ge=r,R=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,_.H=n===null||n.memoizedState===null?Uo:bu,Yt=!1,r=t(a,l),Yt=!1,pa&&(r=$c(e,t,a,l)),Fc(n),r}function Fc(n){_.H=rl;var e=ln!==null&&ln.next!==null;if(Ge=0,An=ln=R=null,ir=!1,tl=0,ya=null,e)throw Error(m(300));n===null||Nn||(n=n.dependencies,n!==null&&$l(n)&&(Nn=!0))}function $c(n,e,t,a){R=n;var l=0;do{if(pa&&(ya=null),tl=0,pa=!1,25<=l)throw Error(m(301));if(l+=1,An=ln=null,n.updateQueue!=null){var r=n.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}_.H=Co,r=e(t,a)}while(pa);return r}function ch(){var n=_.H,e=n.useState()[0];return e=typeof e.then=="function"?al(e):e,n=n.useState()[0],(ln!==null?ln.memoizedState:null)!==n&&(R.flags|=1024),e}function ru(){var n=ur!==0;return ur=0,n}function iu(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function uu(n){if(ir){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}ir=!1}Ge=0,An=ln=R=null,pa=!1,tl=ur=0,ya=null}function Kn(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return An===null?R.memoizedState=An=n:An=An.next=n,An}function jn(){if(ln===null){var n=R.alternate;n=n!==null?n.memoizedState:null}else n=ln.next;var e=An===null?R.memoizedState:An.next;if(e!==null)An=e,ln=n;else{if(n===null)throw R.alternate===null?Error(m(467)):Error(m(310));ln=n,n={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},An===null?R.memoizedState=An=n:An=An.next=n}return An}function sr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function al(n){var e=tl;return tl+=1,ya===null&&(ya=[]),n=kc(ya,n,e),e=R,(An===null?e.memoizedState:An.next)===null&&(e=e.alternate,_.H=e===null||e.memoizedState===null?Uo:bu),n}function cr(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return al(n);if(n.$$typeof===nn)return Yn(n)}throw Error(m(438,String(n)))}function su(n){var e=null,t=R.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var a=R.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=sr(),R.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),a=0;a<n;a++)t[a]=Oe;return e.index++,t}function ke(n,e){return typeof e=="function"?e(n):e}function or(n){var e=jn();return cu(e,ln,n)}function cu(n,e,t){var a=n.queue;if(a===null)throw Error(m(311));a.lastRenderedReducer=t;var l=n.baseQueue,r=a.pending;if(r!==null){if(l!==null){var i=l.next;l.next=r.next,r.next=i}e.baseQueue=l=r,a.pending=null}if(r=n.baseState,l===null)n.memoizedState=r;else{e=l.next;var s=i=null,c=null,p=e,v=!1;do{var S=p.lane&-536870913;if(S!==p.lane?(Z&S)===S:(Ge&S)===S){var y=p.revertLane;if(y===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),S===oa&&(v=!0);else if((Ge&y)===y){p=p.next,y===oa&&(v=!0);continue}else S={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},c===null?(s=c=S,i=r):c=c.next=S,R.lanes|=y,mt|=y;S=p.action,Yt&&t(r,S),r=p.hasEagerState?p.eagerState:t(r,S)}else y={lane:S,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},c===null?(s=c=y,i=r):c=c.next=y,R.lanes|=S,mt|=S;p=p.next}while(p!==null&&p!==e);if(c===null?i=r:c.next=s,!le(r,n.memoizedState)&&(Nn=!0,v&&(t=fa,t!==null)))throw t;n.memoizedState=r,n.baseState=i,n.baseQueue=c,a.lastRenderedState=r}return l===null&&(a.lanes=0),[n.memoizedState,a.dispatch]}function ou(n){var e=jn(),t=e.queue;if(t===null)throw Error(m(311));t.lastRenderedReducer=n;var a=t.dispatch,l=t.pending,r=e.memoizedState;if(l!==null){t.pending=null;var i=l=l.next;do r=n(r,i.action),i=i.next;while(i!==l);le(r,e.memoizedState)||(Nn=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),t.lastRenderedState=r}return[r,a]}function Ic(n,e,t){var a=R,l=jn(),r=W;if(r){if(t===void 0)throw Error(m(407));t=t()}else t=e();var i=!le((ln||l).memoizedState,t);if(i&&(l.memoizedState=t,Nn=!0),l=l.queue,du(eo.bind(null,a,l,n),[n]),l.getSnapshot!==e||i||An!==null&&An.memoizedState.tag&1){if(a.flags|=2048,ga(9,{destroy:void 0},no.bind(null,a,l,t,e),null),sn===null)throw Error(m(349));r||(Ge&127)!==0||Pc(a,e,t)}return t}function Pc(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=R.updateQueue,e===null?(e=sr(),R.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function no(n,e,t,a){e.value=t,e.getSnapshot=a,to(e)&&ao(n)}function eo(n,e,t){return t(function(){to(e)&&ao(n)})}function to(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!le(n,t)}catch{return!0}}function ao(n){var e=wt(n,2);e!==null&&ne(e,n,2)}function fu(n){var e=Kn();if(typeof n=="function"){var t=n;if(n=t(),Yt){Ie(!0);try{t()}finally{Ie(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ke,lastRenderedState:n},e}function lo(n,e,t,a){return n.baseState=t,cu(n,ln,typeof a=="function"?a:ke)}function oh(n,e,t,a,l){if(dr(n))throw Error(m(485));if(n=e.action,n!==null){var r={payload:l,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){r.listeners.push(i)}};_.T!==null?t(!0):r.isTransition=!1,a(r),t=e.pending,t===null?(r.next=e.pending=r,ro(e,r)):(r.next=t.next,e.pending=t.next=r)}}function ro(n,e){var t=e.action,a=e.payload,l=n.state;if(e.isTransition){var r=_.T,i={};_.T=i;try{var s=t(l,a),c=_.S;c!==null&&c(i,s),io(n,e,s)}catch(p){mu(n,e,p)}finally{r!==null&&i.types!==null&&(r.types=i.types),_.T=r}}else try{r=t(l,a),io(n,e,r)}catch(p){mu(n,e,p)}}function io(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){uo(n,e,a)},function(a){return mu(n,e,a)}):uo(n,e,t)}function uo(n,e,t){e.status="fulfilled",e.value=t,so(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,ro(n,t)))}function mu(n,e,t){var a=n.pending;if(n.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=t,so(e),e=e.next;while(e!==a)}n.action=null}function so(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function co(n,e){return e}function oo(n,e){if(W){var t=sn.formState;if(t!==null){n:{var a=R;if(W){if(dn){e:{for(var l=dn,r=ve;l.nodeType!==8;){if(!r){l=null;break e}if(l=xe(l.nextSibling),l===null){l=null;break e}}r=l.data,l=r==="F!"||r==="F"?l:null}if(l){dn=xe(l.nextSibling),a=l.data==="F!";break n}}at(a)}a=!1}a&&(e=t[0])}}return t=Kn(),t.memoizedState=t.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:co,lastRenderedState:e},t.queue=a,t=wo.bind(null,R,a),a.dispatch=t,a=fu(!1),r=vu.bind(null,R,!1,a.queue),a=Kn(),l={state:e,dispatch:null,action:n,pending:null},a.queue=l,t=oh.bind(null,R,l,r,t),l.dispatch=t,a.memoizedState=n,[e,t,!1]}function fo(n){var e=jn();return mo(e,ln,n)}function mo(n,e,t){if(e=cu(n,e,co)[0],n=or(ke)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=al(e)}catch(i){throw i===ma?nr:i}else a=e;e=jn();var l=e.queue,r=l.dispatch;return t!==e.memoizedState&&(R.flags|=2048,ga(9,{destroy:void 0},fh.bind(null,l,t),null)),[a,r,n]}function fh(n,e){n.action=e}function ho(n){var e=jn(),t=ln;if(t!==null)return mo(e,t,n);jn(),e=e.memoizedState,t=jn();var a=t.queue.dispatch;return t.memoizedState=n,[e,a,!1]}function ga(n,e,t,a){return n={tag:n,create:t,deps:a,inst:e,next:null},e=R.updateQueue,e===null&&(e=sr(),R.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(a=t.next,t.next=n,n.next=a,e.lastEffect=n),n}function po(){return jn().memoizedState}function fr(n,e,t,a){var l=Kn();R.flags|=n,l.memoizedState=ga(1|e,{destroy:void 0},t,a===void 0?null:a)}function mr(n,e,t,a){var l=jn();a=a===void 0?null:a;var r=l.memoizedState.inst;ln!==null&&a!==null&&au(a,ln.memoizedState.deps)?l.memoizedState=ga(e,r,t,a):(R.flags|=n,l.memoizedState=ga(1|e,r,t,a))}function yo(n,e){fr(8390656,8,n,e)}function du(n,e){mr(2048,8,n,e)}function mh(n){R.flags|=4;var e=R.updateQueue;if(e===null)e=sr(),R.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function go(n){var e=jn().memoizedState;return mh({ref:e,nextImpl:n}),function(){if((P&2)!==0)throw Error(m(440));return e.impl.apply(void 0,arguments)}}function vo(n,e){return mr(4,2,n,e)}function bo(n,e){return mr(4,4,n,e)}function xo(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function _o(n,e,t){t=t!=null?t.concat([n]):null,mr(4,4,xo.bind(null,e,n),t)}function hu(){}function So(n,e){var t=jn();e=e===void 0?null:e;var a=t.memoizedState;return e!==null&&au(e,a[1])?a[0]:(t.memoizedState=[n,e],n)}function jo(n,e){var t=jn();e=e===void 0?null:e;var a=t.memoizedState;if(e!==null&&au(e,a[1]))return a[0];if(a=n(),Yt){Ie(!0);try{n()}finally{Ie(!1)}}return t.memoizedState=[a,e],a}function pu(n,e,t){return t===void 0||(Ge&1073741824)!==0&&(Z&261930)===0?n.memoizedState=e:(n.memoizedState=t,n=zf(),R.lanes|=n,mt|=n,t)}function To(n,e,t,a){return le(t,e)?t:ha.current!==null?(n=pu(n,t,a),le(n,e)||(Nn=!0),n):(Ge&42)===0||(Ge&1073741824)!==0&&(Z&261930)===0?(Nn=!0,n.memoizedState=t):(n=zf(),R.lanes|=n,mt|=n,e)}function zo(n,e,t,a,l){var r=E.p;E.p=r!==0&&8>r?r:8;var i=_.T,s={};_.T=s,vu(n,!1,e,t);try{var c=l(),p=_.S;if(p!==null&&p(s,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var v=uh(c,a);ll(n,e,v,oe(n))}else ll(n,e,a,oe(n))}catch(S){ll(n,e,{then:function(){},status:"rejected",reason:S},oe())}finally{E.p=r,i!==null&&s.types!==null&&(i.types=s.types),_.T=i}}function dh(){}function yu(n,e,t,a){if(n.tag!==5)throw Error(m(476));var l=Ao(n).queue;zo(n,l,e,B,t===null?dh:function(){return No(n),t(a)})}function Ao(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ke,lastRenderedState:B},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ke,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function No(n){var e=Ao(n);e.next===null&&(e=n.alternate.memoizedState),ll(n,e.next.queue,{},oe())}function gu(){return Yn(_l)}function Eo(){return jn().memoizedState}function Mo(){return jn().memoizedState}function hh(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=oe();n=it(t);var a=ut(e,n,t);a!==null&&(ne(a,e,t),Pa(a,e,t)),e={cache:Ki()},n.payload=e;return}e=e.return}}function ph(n,e,t){var a=oe();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},dr(n)?Oo(e,t):(t=Hi(n,e,t,a),t!==null&&(ne(t,n,a),Do(t,e,a)))}function wo(n,e,t){var a=oe();ll(n,e,t,a)}function ll(n,e,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(dr(n))Oo(e,l);else{var r=n.alternate;if(n.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var i=e.lastRenderedState,s=r(i,t);if(l.hasEagerState=!0,l.eagerState=s,le(s,i))return Zl(n,e,l,0),sn===null&&Kl(),!1}catch{}if(t=Hi(n,e,l,a),t!==null)return ne(t,n,a),Do(t,e,a),!0}return!1}function vu(n,e,t,a){if(a={lane:2,revertLane:Fu(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dr(n)){if(e)throw Error(m(479))}else e=Hi(n,t,a,2),e!==null&&ne(e,n,2)}function dr(n){var e=n.alternate;return n===R||e!==null&&e===R}function Oo(n,e){pa=ir=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Do(n,e,t){if((t&4194048)!==0){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,Bs(n,t)}}var rl={readContext:Yn,use:cr,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useLayoutEffect:bn,useInsertionEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useSyncExternalStore:bn,useId:bn,useHostTransitionStatus:bn,useFormState:bn,useActionState:bn,useOptimistic:bn,useMemoCache:bn,useCacheRefresh:bn};rl.useEffectEvent=bn;var Uo={readContext:Yn,use:cr,useCallback:function(n,e){return Kn().memoizedState=[n,e===void 0?null:e],n},useContext:Yn,useEffect:yo,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,fr(4194308,4,xo.bind(null,e,n),t)},useLayoutEffect:function(n,e){return fr(4194308,4,n,e)},useInsertionEffect:function(n,e){fr(4,2,n,e)},useMemo:function(n,e){var t=Kn();e=e===void 0?null:e;var a=n();if(Yt){Ie(!0);try{n()}finally{Ie(!1)}}return t.memoizedState=[a,e],a},useReducer:function(n,e,t){var a=Kn();if(t!==void 0){var l=t(e);if(Yt){Ie(!0);try{t(e)}finally{Ie(!1)}}}else l=e;return a.memoizedState=a.baseState=l,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:l},a.queue=n,n=n.dispatch=ph.bind(null,R,n),[a.memoizedState,n]},useRef:function(n){var e=Kn();return n={current:n},e.memoizedState=n},useState:function(n){n=fu(n);var e=n.queue,t=wo.bind(null,R,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:hu,useDeferredValue:function(n,e){var t=Kn();return pu(t,n,e)},useTransition:function(){var n=fu(!1);return n=zo.bind(null,R,n.queue,!0,!1),Kn().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var a=R,l=Kn();if(W){if(t===void 0)throw Error(m(407));t=t()}else{if(t=e(),sn===null)throw Error(m(349));(Z&127)!==0||Pc(a,e,t)}l.memoizedState=t;var r={value:t,getSnapshot:e};return l.queue=r,yo(eo.bind(null,a,r,n),[n]),a.flags|=2048,ga(9,{destroy:void 0},no.bind(null,a,r,t,e),null),t},useId:function(){var n=Kn(),e=sn.identifierPrefix;if(W){var t=Ee,a=Ne;t=(a&~(1<<32-ae(a)-1)).toString(32)+t,e="_"+e+"R_"+t,t=ur++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=sh++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:gu,useFormState:oo,useActionState:oo,useOptimistic:function(n){var e=Kn();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=vu.bind(null,R,!0,t),t.dispatch=e,[n,e]},useMemoCache:su,useCacheRefresh:function(){return Kn().memoizedState=hh.bind(null,R)},useEffectEvent:function(n){var e=Kn(),t={impl:n};return e.memoizedState=t,function(){if((P&2)!==0)throw Error(m(440));return t.impl.apply(void 0,arguments)}}},bu={readContext:Yn,use:cr,useCallback:So,useContext:Yn,useEffect:du,useImperativeHandle:_o,useInsertionEffect:vo,useLayoutEffect:bo,useMemo:jo,useReducer:or,useRef:po,useState:function(){return or(ke)},useDebugValue:hu,useDeferredValue:function(n,e){var t=jn();return To(t,ln.memoizedState,n,e)},useTransition:function(){var n=or(ke)[0],e=jn().memoizedState;return[typeof n=="boolean"?n:al(n),e]},useSyncExternalStore:Ic,useId:Eo,useHostTransitionStatus:gu,useFormState:fo,useActionState:fo,useOptimistic:function(n,e){var t=jn();return lo(t,ln,n,e)},useMemoCache:su,useCacheRefresh:Mo};bu.useEffectEvent=go;var Co={readContext:Yn,use:cr,useCallback:So,useContext:Yn,useEffect:du,useImperativeHandle:_o,useInsertionEffect:vo,useLayoutEffect:bo,useMemo:jo,useReducer:ou,useRef:po,useState:function(){return ou(ke)},useDebugValue:hu,useDeferredValue:function(n,e){var t=jn();return ln===null?pu(t,n,e):To(t,ln.memoizedState,n,e)},useTransition:function(){var n=ou(ke)[0],e=jn().memoizedState;return[typeof n=="boolean"?n:al(n),e]},useSyncExternalStore:Ic,useId:Eo,useHostTransitionStatus:gu,useFormState:ho,useActionState:ho,useOptimistic:function(n,e){var t=jn();return ln!==null?lo(t,ln,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:su,useCacheRefresh:Mo};Co.useEffectEvent=go;function xu(n,e,t,a){e=n.memoizedState,t=t(a,e),t=t==null?e:N({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var _u={enqueueSetState:function(n,e,t){n=n._reactInternals;var a=oe(),l=it(a);l.payload=e,t!=null&&(l.callback=t),e=ut(n,l,a),e!==null&&(ne(e,n,a),Pa(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var a=oe(),l=it(a);l.tag=1,l.payload=e,t!=null&&(l.callback=t),e=ut(n,l,a),e!==null&&(ne(e,n,a),Pa(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=oe(),a=it(t);a.tag=2,e!=null&&(a.callback=e),e=ut(n,a,t),e!==null&&(ne(e,n,t),Pa(e,n,t))}};function Ho(n,e,t,a,l,r,i){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(a,r,i):e.prototype&&e.prototype.isPureReactComponent?!Va(t,a)||!Va(l,r):!0}function Bo(n,e,t,a){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,a),e.state!==n&&_u.enqueueReplaceState(e,e.state,null)}function Gt(n,e){var t=e;if("ref"in e){t={};for(var a in e)a!=="ref"&&(t[a]=e[a])}if(n=n.defaultProps){t===e&&(t=N({},t));for(var l in n)t[l]===void 0&&(t[l]=n[l])}return t}function Ro(n){Vl(n)}function qo(n){console.error(n)}function Yo(n){Vl(n)}function hr(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Go(n,e,t){try{var a=n.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Su(n,e,t){return t=it(t),t.tag=3,t.payload={element:null},t.callback=function(){hr(n,e)},t}function ko(n){return n=it(n),n.tag=3,n}function Qo(n,e,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var r=a.value;n.payload=function(){return l(r)},n.callback=function(){Go(e,t,a)}}var i=t.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Go(e,t,a),typeof l!="function"&&(dt===null?dt=new Set([this]):dt.add(this));var s=a.stack;this.componentDidCatch(a.value,{componentStack:s!==null?s:""})})}function yh(n,e,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=t.alternate,e!==null&&ca(e,t,l,!0),t=ie.current,t!==null){switch(t.tag){case 31:case 13:return be===null?Ar():t.alternate===null&&xn===0&&(xn=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===er?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([a]):e.add(a),Zu(n,a,l)),!1;case 22:return t.flags|=65536,a===er?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([a]):t.add(a)),Zu(n,a,l)),!1}throw Error(m(435,t.tag))}return Zu(n,a,l),Ar(),!1}if(W)return e=ie.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==ki&&(n=Error(m(422),{cause:a}),Ja(pe(n,t)))):(a!==ki&&(e=Error(m(423),{cause:a}),Ja(pe(e,t))),n=n.current.alternate,n.flags|=65536,l&=-l,n.lanes|=l,a=pe(a,t),l=Su(n.stateNode,a,l),Ii(n,l),xn!==4&&(xn=2)),!1;var r=Error(m(520),{cause:a});if(r=pe(r,t),dl===null?dl=[r]:dl.push(r),xn!==4&&(xn=2),e===null)return!0;a=pe(a,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=l&-l,t.lanes|=n,n=Su(t.stateNode,a,n),Ii(t,n),!1;case 1:if(e=t.type,r=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(dt===null||!dt.has(r))))return t.flags|=65536,l&=-l,t.lanes|=l,l=ko(l),Qo(l,n,t,a),Ii(t,l),!1}t=t.return}while(t!==null);return!1}var ju=Error(m(461)),Nn=!1;function Gn(n,e,t,a){e.child=n===null?Vc(e,null,t,a):qt(e,n.child,t,a)}function Lo(n,e,t,a,l){t=t.render;var r=e.ref;if("ref"in a){var i={};for(var s in a)s!=="ref"&&(i[s]=a[s])}else i=a;return Ct(e),a=lu(n,e,t,i,r,l),s=ru(),n!==null&&!Nn?(iu(n,e,l),Qe(n,e,l)):(W&&s&&Yi(e),e.flags|=1,Gn(n,e,a,l),e.child)}function Xo(n,e,t,a,l){if(n===null){var r=t.type;return typeof r=="function"&&!Bi(r)&&r.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=r,Vo(n,e,r,a,l)):(n=Wl(t.type,null,a,e,e.mode,l),n.ref=e.ref,n.return=e,e.child=n)}if(r=n.child,!Ou(n,l)){var i=r.memoizedProps;if(t=t.compare,t=t!==null?t:Va,t(i,a)&&n.ref===e.ref)return Qe(n,e,l)}return e.flags|=1,n=Be(r,a),n.ref=e.ref,n.return=e,e.child=n}function Vo(n,e,t,a,l){if(n!==null){var r=n.memoizedProps;if(Va(r,a)&&n.ref===e.ref)if(Nn=!1,e.pendingProps=a=r,Ou(n,l))(n.flags&131072)!==0&&(Nn=!0);else return e.lanes=n.lanes,Qe(n,e,l)}return Tu(n,e,t,a,l)}function Ko(n,e,t,a){var l=a.children,r=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(r=r!==null?r.baseLanes|t:t,n!==null){for(a=e.child=n.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~r}else a=0,e.child=null;return Zo(n,e,r,t,a)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&Pl(e,r!==null?r.cachePool:null),r!==null?Jc(e,r):nu(),Wc(e);else return a=e.lanes=536870912,Zo(n,e,r!==null?r.baseLanes|t:t,t,a)}else r!==null?(Pl(e,r.cachePool),Jc(e,r),ct(),e.memoizedState=null):(n!==null&&Pl(e,null),nu(),ct());return Gn(n,e,l,t),e.child}function il(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Zo(n,e,t,a,l){var r=Ji();return r=r===null?null:{parent:zn._currentValue,pool:r},e.memoizedState={baseLanes:t,cachePool:r},n!==null&&Pl(e,null),nu(),Wc(e),n!==null&&ca(n,e,a,!0),e.childLanes=l,null}function pr(n,e){return e=gr({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function Jo(n,e,t){return qt(e,n.child,null,t),n=pr(e,e.pendingProps),n.flags|=2,ue(e),e.memoizedState=null,n}function gh(n,e,t){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(W){if(a.mode==="hidden")return n=pr(e,a),e.lanes=536870912,il(null,n);if(tu(e),(n=dn)?(n=um(n,ve),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:et!==null?{id:Ne,overflow:Ee}:null,retryLane:536870912,hydrationErrors:null},t=wc(n),t.return=e,e.child=t,qn=e,dn=null)):n=null,n===null)throw at(e);return e.lanes=536870912,null}return pr(e,a)}var r=n.memoizedState;if(r!==null){var i=r.dehydrated;if(tu(e),l)if(e.flags&256)e.flags&=-257,e=Jo(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(m(558));else if(Nn||ca(n,e,t,!1),l=(t&n.childLanes)!==0,Nn||l){if(a=sn,a!==null&&(i=Rs(a,t),i!==0&&i!==r.retryLane))throw r.retryLane=i,wt(n,i),ne(a,n,i),ju;Ar(),e=Jo(n,e,t)}else n=r.treeContext,dn=xe(i.nextSibling),qn=e,W=!0,tt=null,ve=!1,n!==null&&Uc(e,n),e=pr(e,a),e.flags|=4096;return e}return n=Be(n.child,{mode:a.mode,children:a.children}),n.ref=e.ref,e.child=n,n.return=e,n}function yr(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(m(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function Tu(n,e,t,a,l){return Ct(e),t=lu(n,e,t,a,void 0,l),a=ru(),n!==null&&!Nn?(iu(n,e,l),Qe(n,e,l)):(W&&a&&Yi(e),e.flags|=1,Gn(n,e,t,l),e.child)}function Wo(n,e,t,a,l,r){return Ct(e),e.updateQueue=null,t=$c(e,a,t,l),Fc(n),a=ru(),n!==null&&!Nn?(iu(n,e,r),Qe(n,e,r)):(W&&a&&Yi(e),e.flags|=1,Gn(n,e,t,r),e.child)}function Fo(n,e,t,a,l){if(Ct(e),e.stateNode===null){var r=ra,i=t.contextType;typeof i=="object"&&i!==null&&(r=Yn(i)),r=new t(a,r),e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=_u,e.stateNode=r,r._reactInternals=e,r=e.stateNode,r.props=a,r.state=e.memoizedState,r.refs={},Fi(e),i=t.contextType,r.context=typeof i=="object"&&i!==null?Yn(i):ra,r.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(xu(e,t,i,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(i=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),i!==r.state&&_u.enqueueReplaceState(r,r.state,null),el(e,a,r,l),nl(),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(n===null){r=e.stateNode;var s=e.memoizedProps,c=Gt(t,s);r.props=c;var p=r.context,v=t.contextType;i=ra,typeof v=="object"&&v!==null&&(i=Yn(v));var S=t.getDerivedStateFromProps;v=typeof S=="function"||typeof r.getSnapshotBeforeUpdate=="function",s=e.pendingProps!==s,v||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s||p!==i)&&Bo(e,r,a,i),rt=!1;var y=e.memoizedState;r.state=y,el(e,a,r,l),nl(),p=e.memoizedState,s||y!==p||rt?(typeof S=="function"&&(xu(e,t,S,a),p=e.memoizedState),(c=rt||Ho(e,t,c,a,y,p,i))?(v||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(e.flags|=4194308)):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=p),r.props=a,r.state=p,r.context=i,a=c):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{r=e.stateNode,$i(n,e),i=e.memoizedProps,v=Gt(t,i),r.props=v,S=e.pendingProps,y=r.context,p=t.contextType,c=ra,typeof p=="object"&&p!==null&&(c=Yn(p)),s=t.getDerivedStateFromProps,(p=typeof s=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(i!==S||y!==c)&&Bo(e,r,a,c),rt=!1,y=e.memoizedState,r.state=y,el(e,a,r,l),nl();var g=e.memoizedState;i!==S||y!==g||rt||n!==null&&n.dependencies!==null&&$l(n.dependencies)?(typeof s=="function"&&(xu(e,t,s,a),g=e.memoizedState),(v=rt||Ho(e,t,v,a,y,g,c)||n!==null&&n.dependencies!==null&&$l(n.dependencies))?(p||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,g,c),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,g,c)),typeof r.componentDidUpdate=="function"&&(e.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof r.componentDidUpdate!="function"||i===n.memoizedProps&&y===n.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||i===n.memoizedProps&&y===n.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=g),r.props=a,r.state=g,r.context=c,a=v):(typeof r.componentDidUpdate!="function"||i===n.memoizedProps&&y===n.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||i===n.memoizedProps&&y===n.memoizedState||(e.flags|=1024),a=!1)}return r=a,yr(n,e),a=(e.flags&128)!==0,r||a?(r=e.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:r.render(),e.flags|=1,n!==null&&a?(e.child=qt(e,n.child,null,l),e.child=qt(e,null,t,l)):Gn(n,e,t,l),e.memoizedState=r.state,n=e.child):n=Qe(n,e,l),n}function $o(n,e,t,a){return Dt(),e.flags|=256,Gn(n,e,t,a),e.child}var zu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Au(n){return{baseLanes:n,cachePool:Yc()}}function Nu(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=ce),n}function Io(n,e,t){var a=e.pendingProps,l=!1,r=(e.flags&128)!==0,i;if((i=r)||(i=n!==null&&n.memoizedState===null?!1:(Sn.current&2)!==0),i&&(l=!0,e.flags&=-129),i=(e.flags&32)!==0,e.flags&=-33,n===null){if(W){if(l?st(e):ct(),(n=dn)?(n=um(n,ve),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:et!==null?{id:Ne,overflow:Ee}:null,retryLane:536870912,hydrationErrors:null},t=wc(n),t.return=e,e.child=t,qn=e,dn=null)):n=null,n===null)throw at(e);return cs(n)?e.lanes=32:e.lanes=536870912,null}var s=a.children;return a=a.fallback,l?(ct(),l=e.mode,s=gr({mode:"hidden",children:s},l),a=Ot(a,l,t,null),s.return=e,a.return=e,s.sibling=a,e.child=s,a=e.child,a.memoizedState=Au(t),a.childLanes=Nu(n,i,t),e.memoizedState=zu,il(null,a)):(st(e),Eu(e,s))}var c=n.memoizedState;if(c!==null&&(s=c.dehydrated,s!==null)){if(r)e.flags&256?(st(e),e.flags&=-257,e=Mu(n,e,t)):e.memoizedState!==null?(ct(),e.child=n.child,e.flags|=128,e=null):(ct(),s=a.fallback,l=e.mode,a=gr({mode:"visible",children:a.children},l),s=Ot(s,l,t,null),s.flags|=2,a.return=e,s.return=e,a.sibling=s,e.child=a,qt(e,n.child,null,t),a=e.child,a.memoizedState=Au(t),a.childLanes=Nu(n,i,t),e.memoizedState=zu,e=il(null,a));else if(st(e),cs(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var p=i.dgst;i=p,a=Error(m(419)),a.stack="",a.digest=i,Ja({value:a,source:null,stack:null}),e=Mu(n,e,t)}else if(Nn||ca(n,e,t,!1),i=(t&n.childLanes)!==0,Nn||i){if(i=sn,i!==null&&(a=Rs(i,t),a!==0&&a!==c.retryLane))throw c.retryLane=a,wt(n,a),ne(i,n,a),ju;ss(s)||Ar(),e=Mu(n,e,t)}else ss(s)?(e.flags|=192,e.child=n.child,e=null):(n=c.treeContext,dn=xe(s.nextSibling),qn=e,W=!0,tt=null,ve=!1,n!==null&&Uc(e,n),e=Eu(e,a.children),e.flags|=4096);return e}return l?(ct(),s=a.fallback,l=e.mode,c=n.child,p=c.sibling,a=Be(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&65011712,p!==null?s=Be(p,s):(s=Ot(s,l,t,null),s.flags|=2),s.return=e,a.return=e,a.sibling=s,e.child=a,il(null,a),a=e.child,s=n.child.memoizedState,s===null?s=Au(t):(l=s.cachePool,l!==null?(c=zn._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=Yc(),s={baseLanes:s.baseLanes|t,cachePool:l}),a.memoizedState=s,a.childLanes=Nu(n,i,t),e.memoizedState=zu,il(n.child,a)):(st(e),t=n.child,n=t.sibling,t=Be(t,{mode:"visible",children:a.children}),t.return=e,t.sibling=null,n!==null&&(i=e.deletions,i===null?(e.deletions=[n],e.flags|=16):i.push(n)),e.child=t,e.memoizedState=null,t)}function Eu(n,e){return e=gr({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function gr(n,e){return n=re(22,n,null,e),n.lanes=0,n}function Mu(n,e,t){return qt(e,n.child,null,t),n=Eu(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Po(n,e,t){n.lanes|=e;var a=n.alternate;a!==null&&(a.lanes|=e),Xi(n.return,e,t)}function wu(n,e,t,a,l,r){var i=n.memoizedState;i===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:r}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=t,i.tailMode=l,i.treeForkCount=r)}function nf(n,e,t){var a=e.pendingProps,l=a.revealOrder,r=a.tail;a=a.children;var i=Sn.current,s=(i&2)!==0;if(s?(i=i&1|2,e.flags|=128):i&=1,en(Sn,i),Gn(n,e,a,t),a=W?Za:0,!s&&n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Po(n,t,e);else if(n.tag===19)Po(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(l){case"forwards":for(t=e.child,l=null;t!==null;)n=t.alternate,n!==null&&rr(n)===null&&(l=t),t=t.sibling;t=l,t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null),wu(e,!1,l,t,r,a);break;case"backwards":case"unstable_legacy-backwards":for(t=null,l=e.child,e.child=null;l!==null;){if(n=l.alternate,n!==null&&rr(n)===null){e.child=l;break}n=l.sibling,l.sibling=t,t=l,l=n}wu(e,!0,t,null,r,a);break;case"together":wu(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function Qe(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),mt|=e.lanes,(t&e.childLanes)===0)if(n!==null){if(ca(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(m(153));if(e.child!==null){for(n=e.child,t=Be(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Be(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Ou(n,e){return(n.lanes&e)!==0?!0:(n=n.dependencies,!!(n!==null&&$l(n)))}function vh(n,e,t){switch(e.tag){case 3:El(e,e.stateNode.containerInfo),lt(e,zn,n.memoizedState.cache),Dt();break;case 27:case 5:ei(e);break;case 4:El(e,e.stateNode.containerInfo);break;case 10:lt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,tu(e),null;break;case 13:var a=e.memoizedState;if(a!==null)return a.dehydrated!==null?(st(e),e.flags|=128,null):(t&e.child.childLanes)!==0?Io(n,e,t):(st(e),n=Qe(n,e,t),n!==null?n.sibling:null);st(e);break;case 19:var l=(n.flags&128)!==0;if(a=(t&e.childLanes)!==0,a||(ca(n,e,t,!1),a=(t&e.childLanes)!==0),l){if(a)return nf(n,e,t);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),en(Sn,Sn.current),a)break;return null;case 22:return e.lanes=0,Ko(n,e,t,e.pendingProps);case 24:lt(e,zn,n.memoizedState.cache)}return Qe(n,e,t)}function ef(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)Nn=!0;else{if(!Ou(n,t)&&(e.flags&128)===0)return Nn=!1,vh(n,e,t);Nn=(n.flags&131072)!==0}else Nn=!1,W&&(e.flags&1048576)!==0&&Dc(e,Za,e.index);switch(e.lanes=0,e.tag){case 16:n:{var a=e.pendingProps;if(n=Bt(e.elementType),e.type=n,typeof n=="function")Bi(n)?(a=Gt(n,a),e.tag=1,e=Fo(null,e,n,a,t)):(e.tag=0,e=Tu(null,e,n,a,t));else{if(n!=null){var l=n.$$typeof;if(l===Hn){e.tag=11,e=Lo(null,e,n,a,t);break n}else if(l===Qn){e.tag=14,e=Xo(null,e,n,a,t);break n}}throw e=On(n)||n,Error(m(306,e,""))}}return e;case 0:return Tu(n,e,e.type,e.pendingProps,t);case 1:return a=e.type,l=Gt(a,e.pendingProps),Fo(n,e,a,l,t);case 3:n:{if(El(e,e.stateNode.containerInfo),n===null)throw Error(m(387));a=e.pendingProps;var r=e.memoizedState;l=r.element,$i(n,e),el(e,a,null,t);var i=e.memoizedState;if(a=i.cache,lt(e,zn,a),a!==r.cache&&Vi(e,[zn],t,!0),nl(),a=i.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:i.cache},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){e=$o(n,e,a,t);break n}else if(a!==l){l=pe(Error(m(424)),e),Ja(l),e=$o(n,e,a,t);break n}else for(n=e.stateNode.containerInfo,n.nodeType===9?n=n.body:n=n.nodeName==="HTML"?n.ownerDocument.body:n,dn=xe(n.firstChild),qn=e,W=!0,tt=null,ve=!0,t=Vc(e,null,a,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Dt(),a===l){e=Qe(n,e,t);break n}Gn(n,e,a,t)}e=e.child}return e;case 26:return yr(n,e),n===null?(t=dm(e.type,null,e.pendingProps,null))?e.memoizedState=t:W||(t=e.type,n=e.pendingProps,a=Ur($e.current).createElement(t),a[Rn]=e,a[Jn]=n,kn(a,t,n),Un(a),e.stateNode=a):e.memoizedState=dm(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return ei(e),n===null&&W&&(a=e.stateNode=om(e.type,e.pendingProps,$e.current),qn=e,ve=!0,l=dn,gt(e.type)?(os=l,dn=xe(a.firstChild)):dn=l),Gn(n,e,e.pendingProps.children,t),yr(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&W&&((l=a=dn)&&(a=Jh(a,e.type,e.pendingProps,ve),a!==null?(e.stateNode=a,qn=e,dn=xe(a.firstChild),ve=!1,l=!0):l=!1),l||at(e)),ei(e),l=e.type,r=e.pendingProps,i=n!==null?n.memoizedProps:null,a=r.children,rs(l,r)?a=null:i!==null&&rs(l,i)&&(e.flags|=32),e.memoizedState!==null&&(l=lu(n,e,ch,null,null,t),_l._currentValue=l),yr(n,e),Gn(n,e,a,t),e.child;case 6:return n===null&&W&&((n=t=dn)&&(t=Wh(t,e.pendingProps,ve),t!==null?(e.stateNode=t,qn=e,dn=null,n=!0):n=!1),n||at(e)),null;case 13:return Io(n,e,t);case 4:return El(e,e.stateNode.containerInfo),a=e.pendingProps,n===null?e.child=qt(e,null,a,t):Gn(n,e,a,t),e.child;case 11:return Lo(n,e,e.type,e.pendingProps,t);case 7:return Gn(n,e,e.pendingProps,t),e.child;case 8:return Gn(n,e,e.pendingProps.children,t),e.child;case 12:return Gn(n,e,e.pendingProps.children,t),e.child;case 10:return a=e.pendingProps,lt(e,e.type,a.value),Gn(n,e,a.children,t),e.child;case 9:return l=e.type._context,a=e.pendingProps.children,Ct(e),l=Yn(l),a=a(l),e.flags|=1,Gn(n,e,a,t),e.child;case 14:return Xo(n,e,e.type,e.pendingProps,t);case 15:return Vo(n,e,e.type,e.pendingProps,t);case 19:return nf(n,e,t);case 31:return gh(n,e,t);case 22:return Ko(n,e,t,e.pendingProps);case 24:return Ct(e),a=Yn(zn),n===null?(l=Ji(),l===null&&(l=sn,r=Ki(),l.pooledCache=r,r.refCount++,r!==null&&(l.pooledCacheLanes|=t),l=r),e.memoizedState={parent:a,cache:l},Fi(e),lt(e,zn,l)):((n.lanes&t)!==0&&($i(n,e),el(e,null,null,t),nl()),l=n.memoizedState,r=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),lt(e,zn,a)):(a=r.cache,lt(e,zn,a),a!==l.cache&&Vi(e,[zn],t,!0))),Gn(n,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(m(156,e.tag))}function Le(n){n.flags|=4}function Du(n,e,t,a,l){if((e=(n.mode&32)!==0)&&(e=!1),e){if(n.flags|=16777216,(l&335544128)===l)if(n.stateNode.complete)n.flags|=8192;else if(Mf())n.flags|=8192;else throw Rt=er,Wi}else n.flags&=-16777217}function tf(n,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!vm(e))if(Mf())n.flags|=8192;else throw Rt=er,Wi}function vr(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?Cs():536870912,n.lanes|=e,_a|=e)}function ul(n,e){if(!W)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:a.sibling=null}}function hn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,a=0;if(e)for(var l=n.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=n,l=l.sibling;else for(l=n.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=n,l=l.sibling;return n.subtreeFlags|=a,n.childLanes=t,e}function bh(n,e,t){var a=e.pendingProps;switch(Gi(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(e),null;case 1:return hn(e),null;case 3:return t=e.stateNode,a=null,n!==null&&(a=n.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ye(zn),Vt(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(sa(e)?Le(e):n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Qi())),hn(e),null;case 26:var l=e.type,r=e.memoizedState;return n===null?(Le(e),r!==null?(hn(e),tf(e,r)):(hn(e),Du(e,l,null,a,t))):r?r!==n.memoizedState?(Le(e),hn(e),tf(e,r)):(hn(e),e.flags&=-16777217):(n=n.memoizedProps,n!==a&&Le(e),hn(e),Du(e,l,n,a,t)),null;case 27:if(Ml(e),t=$e.current,l=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&Le(e);else{if(!a){if(e.stateNode===null)throw Error(m(166));return hn(e),null}n=Dn.current,sa(e)?Cc(e):(n=om(l,a,t),e.stateNode=n,Le(e))}return hn(e),null;case 5:if(Ml(e),l=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&Le(e);else{if(!a){if(e.stateNode===null)throw Error(m(166));return hn(e),null}if(r=Dn.current,sa(e))Cc(e);else{var i=Ur($e.current);switch(r){case 1:r=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=i.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?i.createElement(l,{is:a.is}):i.createElement(l)}}r[Rn]=e,r[Jn]=a;n:for(i=e.child;i!==null;){if(i.tag===5||i.tag===6)r.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break n;for(;i.sibling===null;){if(i.return===null||i.return===e)break n;i=i.return}i.sibling.return=i.return,i=i.sibling}e.stateNode=r;n:switch(kn(r,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break n;case"img":a=!0;break n;default:a=!1}a&&Le(e)}}return hn(e),Du(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==a&&Le(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(m(166));if(n=$e.current,sa(e)){if(n=e.stateNode,t=e.memoizedProps,a=null,l=qn,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}n[Rn]=e,n=!!(n.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||Pf(n.nodeValue,t)),n||at(e,!0)}else n=Ur(n).createTextNode(a),n[Rn]=e,e.stateNode=n}return hn(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(a=sa(e),t!==null){if(n===null){if(!a)throw Error(m(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(m(557));n[Rn]=e}else Dt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;hn(e),n=!1}else t=Qi(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(ue(e),e):(ue(e),null);if((e.flags&128)!==0)throw Error(m(558))}return hn(e),null;case 13:if(a=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(l=sa(e),a!==null&&a.dehydrated!==null){if(n===null){if(!l)throw Error(m(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(m(317));l[Rn]=e}else Dt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;hn(e),l=!1}else l=Qi(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ue(e),e):(ue(e),null)}return ue(e),(e.flags&128)!==0?(e.lanes=t,e):(t=a!==null,n=n!==null&&n.memoizedState!==null,t&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==l&&(a.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),vr(e,e.updateQueue),hn(e),null);case 4:return Vt(),n===null&&ns(e.stateNode.containerInfo),hn(e),null;case 10:return Ye(e.type),hn(e),null;case 19:if(gn(Sn),a=e.memoizedState,a===null)return hn(e),null;if(l=(e.flags&128)!==0,r=a.rendering,r===null)if(l)ul(a,!1);else{if(xn!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(r=rr(n),r!==null){for(e.flags|=128,ul(a,!1),n=r.updateQueue,e.updateQueue=n,vr(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)Mc(t,n),t=t.sibling;return en(Sn,Sn.current&1|2),W&&Re(e,a.treeForkCount),e.child}n=n.sibling}a.tail!==null&&ee()>jr&&(e.flags|=128,l=!0,ul(a,!1),e.lanes=4194304)}else{if(!l)if(n=rr(r),n!==null){if(e.flags|=128,l=!0,n=n.updateQueue,e.updateQueue=n,vr(e,n),ul(a,!0),a.tail===null&&a.tailMode==="hidden"&&!r.alternate&&!W)return hn(e),null}else 2*ee()-a.renderingStartTime>jr&&t!==536870912&&(e.flags|=128,l=!0,ul(a,!1),e.lanes=4194304);a.isBackwards?(r.sibling=e.child,e.child=r):(n=a.last,n!==null?n.sibling=r:e.child=r,a.last=r)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=ee(),n.sibling=null,t=Sn.current,en(Sn,l?t&1|2:t&1),W&&Re(e,a.treeForkCount),n):(hn(e),null);case 22:case 23:return ue(e),eu(),a=e.memoizedState!==null,n!==null?n.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(t&536870912)!==0&&(e.flags&128)===0&&(hn(e),e.subtreeFlags&6&&(e.flags|=8192)):hn(e),t=e.updateQueue,t!==null&&vr(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(e.flags|=2048),n!==null&&gn(Ht),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Ye(zn),hn(e),null;case 25:return null;case 30:return null}throw Error(m(156,e.tag))}function xh(n,e){switch(Gi(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ye(zn),Vt(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return Ml(e),null;case 31:if(e.memoizedState!==null){if(ue(e),e.alternate===null)throw Error(m(340));Dt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(ue(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(m(340));Dt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return gn(Sn),null;case 4:return Vt(),null;case 10:return Ye(e.type),null;case 22:case 23:return ue(e),eu(),n!==null&&gn(Ht),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return Ye(zn),null;case 25:return null;default:return null}}function af(n,e){switch(Gi(e),e.tag){case 3:Ye(zn),Vt();break;case 26:case 27:case 5:Ml(e);break;case 4:Vt();break;case 31:e.memoizedState!==null&&ue(e);break;case 13:ue(e);break;case 19:gn(Sn);break;case 10:Ye(e.type);break;case 22:case 23:ue(e),eu(),n!==null&&gn(Ht);break;case 24:Ye(zn)}}function sl(n,e){try{var t=e.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&n)===n){a=void 0;var r=t.create,i=t.inst;a=r(),i.destroy=a}t=t.next}while(t!==l)}}catch(s){an(e,e.return,s)}}function ot(n,e,t){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var r=l.next;a=r;do{if((a.tag&n)===n){var i=a.inst,s=i.destroy;if(s!==void 0){i.destroy=void 0,l=e;var c=t,p=s;try{p()}catch(v){an(l,c,v)}}}a=a.next}while(a!==r)}}catch(v){an(e,e.return,v)}}function lf(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{Zc(e,t)}catch(a){an(n,n.return,a)}}}function rf(n,e,t){t.props=Gt(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(a){an(n,e,a)}}function cl(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var a=n.stateNode;break;case 30:a=n.stateNode;break;default:a=n.stateNode}typeof t=="function"?n.refCleanup=t(a):t.current=a}}catch(l){an(n,e,l)}}function Me(n,e){var t=n.ref,a=n.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){an(n,e,l)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){an(n,e,l)}else t.current=null}function uf(n){var e=n.type,t=n.memoizedProps,a=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break n;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){an(n,n.return,l)}}function Uu(n,e,t){try{var a=n.stateNode;Qh(a,n.type,t,e),a[Jn]=e}catch(l){an(n,n.return,l)}}function sf(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&gt(n.type)||n.tag===4}function Cu(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||sf(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&gt(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Hu(n,e,t){var a=n.tag;if(a===5||a===6)n=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(n,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(n),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ce));else if(a!==4&&(a===27&&gt(n.type)&&(t=n.stateNode,e=null),n=n.child,n!==null))for(Hu(n,e,t),n=n.sibling;n!==null;)Hu(n,e,t),n=n.sibling}function br(n,e,t){var a=n.tag;if(a===5||a===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(a!==4&&(a===27&&gt(n.type)&&(t=n.stateNode),n=n.child,n!==null))for(br(n,e,t),n=n.sibling;n!==null;)br(n,e,t),n=n.sibling}function cf(n){var e=n.stateNode,t=n.memoizedProps;try{for(var a=n.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);kn(e,a,t),e[Rn]=n,e[Jn]=t}catch(r){an(n,n.return,r)}}var Xe=!1,En=!1,Bu=!1,of=typeof WeakSet=="function"?WeakSet:Set,Cn=null;function _h(n,e){if(n=n.containerInfo,as=Gr,n=xc(n),Mi(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var a=t.getSelection&&t.getSelection();if(a&&a.rangeCount!==0){t=a.anchorNode;var l=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{t.nodeType,r.nodeType}catch{t=null;break n}var i=0,s=-1,c=-1,p=0,v=0,S=n,y=null;e:for(;;){for(var g;S!==t||l!==0&&S.nodeType!==3||(s=i+l),S!==r||a!==0&&S.nodeType!==3||(c=i+a),S.nodeType===3&&(i+=S.nodeValue.length),(g=S.firstChild)!==null;)y=S,S=g;for(;;){if(S===n)break e;if(y===t&&++p===l&&(s=i),y===r&&++v===a&&(c=i),(g=S.nextSibling)!==null)break;S=y,y=S.parentNode}S=g}t=s===-1||c===-1?null:{start:s,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(ls={focusedElem:n,selectionRange:t},Gr=!1,Cn=e;Cn!==null;)if(e=Cn,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Cn=n;else for(;Cn!==null;){switch(e=Cn,r=e.alternate,n=e.flags,e.tag){case 0:if((n&4)!==0&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(t=0;t<n.length;t++)l=n[t],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((n&1024)!==0&&r!==null){n=void 0,t=e,l=r.memoizedProps,r=r.memoizedState,a=t.stateNode;try{var M=Gt(t.type,l);n=a.getSnapshotBeforeUpdate(M,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(H){an(t,t.return,H)}}break;case 3:if((n&1024)!==0){if(n=e.stateNode.containerInfo,t=n.nodeType,t===9)us(n);else if(t===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":us(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((n&1024)!==0)throw Error(m(163))}if(n=e.sibling,n!==null){n.return=e.return,Cn=n;break}Cn=e.return}}function ff(n,e,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ke(n,t),a&4&&sl(5,t);break;case 1:if(Ke(n,t),a&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(i){an(t,t.return,i)}else{var l=Gt(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(l,e,n.__reactInternalSnapshotBeforeUpdate)}catch(i){an(t,t.return,i)}}a&64&&lf(t),a&512&&cl(t,t.return);break;case 3:if(Ke(n,t),a&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{Zc(n,e)}catch(i){an(t,t.return,i)}}break;case 27:e===null&&a&4&&cf(t);case 26:case 5:Ke(n,t),e===null&&a&4&&uf(t),a&512&&cl(t,t.return);break;case 12:Ke(n,t);break;case 31:Ke(n,t),a&4&&hf(n,t);break;case 13:Ke(n,t),a&4&&pf(n,t),a&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=wh.bind(null,t),Fh(n,t))));break;case 22:if(a=t.memoizedState!==null||Xe,!a){e=e!==null&&e.memoizedState!==null||En,l=Xe;var r=En;Xe=a,(En=e)&&!r?Ze(n,t,(t.subtreeFlags&8772)!==0):Ke(n,t),Xe=l,En=r}break;case 30:break;default:Ke(n,t)}}function mf(n){var e=n.alternate;e!==null&&(n.alternate=null,mf(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&mi(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var yn=null,Fn=!1;function Ve(n,e,t){for(t=t.child;t!==null;)df(n,e,t),t=t.sibling}function df(n,e,t){if(te&&typeof te.onCommitFiberUnmount=="function")try{te.onCommitFiberUnmount(Ua,t)}catch{}switch(t.tag){case 26:En||Me(t,e),Ve(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:En||Me(t,e);var a=yn,l=Fn;gt(t.type)&&(yn=t.stateNode,Fn=!1),Ve(n,e,t),vl(t.stateNode),yn=a,Fn=l;break;case 5:En||Me(t,e);case 6:if(a=yn,l=Fn,yn=null,Ve(n,e,t),yn=a,Fn=l,yn!==null)if(Fn)try{(yn.nodeType===9?yn.body:yn.nodeName==="HTML"?yn.ownerDocument.body:yn).removeChild(t.stateNode)}catch(r){an(t,e,r)}else try{yn.removeChild(t.stateNode)}catch(r){an(t,e,r)}break;case 18:yn!==null&&(Fn?(n=yn,rm(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),Ma(n)):rm(yn,t.stateNode));break;case 4:a=yn,l=Fn,yn=t.stateNode.containerInfo,Fn=!0,Ve(n,e,t),yn=a,Fn=l;break;case 0:case 11:case 14:case 15:ot(2,t,e),En||ot(4,t,e),Ve(n,e,t);break;case 1:En||(Me(t,e),a=t.stateNode,typeof a.componentWillUnmount=="function"&&rf(t,e,a)),Ve(n,e,t);break;case 21:Ve(n,e,t);break;case 22:En=(a=En)||t.memoizedState!==null,Ve(n,e,t),En=a;break;default:Ve(n,e,t)}}function hf(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{Ma(n)}catch(t){an(e,e.return,t)}}}function pf(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{Ma(n)}catch(t){an(e,e.return,t)}}function Sh(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new of),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new of),e;default:throw Error(m(435,n.tag))}}function xr(n,e){var t=Sh(n);e.forEach(function(a){if(!t.has(a)){t.add(a);var l=Oh.bind(null,n,a);a.then(l,l)}})}function $n(n,e){var t=e.deletions;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a],r=n,i=e,s=i;n:for(;s!==null;){switch(s.tag){case 27:if(gt(s.type)){yn=s.stateNode,Fn=!1;break n}break;case 5:yn=s.stateNode,Fn=!1;break n;case 3:case 4:yn=s.stateNode.containerInfo,Fn=!0;break n}s=s.return}if(yn===null)throw Error(m(160));df(r,i,l),yn=null,Fn=!1,r=l.alternate,r!==null&&(r.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)yf(e,n),e=e.sibling}var je=null;function yf(n,e){var t=n.alternate,a=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:$n(e,n),In(n),a&4&&(ot(3,n,n.return),sl(3,n),ot(5,n,n.return));break;case 1:$n(e,n),In(n),a&512&&(En||t===null||Me(t,t.return)),a&64&&Xe&&(n=n.updateQueue,n!==null&&(a=n.callbacks,a!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:var l=je;if($n(e,n),In(n),a&512&&(En||t===null||Me(t,t.return)),a&4){var r=t!==null?t.memoizedState:null;if(a=n.memoizedState,t===null)if(a===null)if(n.stateNode===null){n:{a=n.type,t=n.memoizedProps,l=l.ownerDocument||l;e:switch(a){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ba]||r[Rn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(a),l.head.insertBefore(r,l.querySelector("head > title"))),kn(r,a,t),r[Rn]=n,Un(r),a=r;break n;case"link":var i=ym("link","href",l).get(a+(t.href||""));if(i){for(var s=0;s<i.length;s++)if(r=i[s],r.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&r.getAttribute("rel")===(t.rel==null?null:t.rel)&&r.getAttribute("title")===(t.title==null?null:t.title)&&r.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(s,1);break e}}r=l.createElement(a),kn(r,a,t),l.head.appendChild(r);break;case"meta":if(i=ym("meta","content",l).get(a+(t.content||""))){for(s=0;s<i.length;s++)if(r=i[s],r.getAttribute("content")===(t.content==null?null:""+t.content)&&r.getAttribute("name")===(t.name==null?null:t.name)&&r.getAttribute("property")===(t.property==null?null:t.property)&&r.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&r.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(s,1);break e}}r=l.createElement(a),kn(r,a,t),l.head.appendChild(r);break;default:throw Error(m(468,a))}r[Rn]=n,Un(r),a=r}n.stateNode=a}else gm(l,n.type,n.stateNode);else n.stateNode=pm(l,a,n.memoizedProps);else r!==a?(r===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):r.count--,a===null?gm(l,n.type,n.stateNode):pm(l,a,n.memoizedProps)):a===null&&n.stateNode!==null&&Uu(n,n.memoizedProps,t.memoizedProps)}break;case 27:$n(e,n),In(n),a&512&&(En||t===null||Me(t,t.return)),t!==null&&a&4&&Uu(n,n.memoizedProps,t.memoizedProps);break;case 5:if($n(e,n),In(n),a&512&&(En||t===null||Me(t,t.return)),n.flags&32){l=n.stateNode;try{It(l,"")}catch(M){an(n,n.return,M)}}a&4&&n.stateNode!=null&&(l=n.memoizedProps,Uu(n,l,t!==null?t.memoizedProps:l)),a&1024&&(Bu=!0);break;case 6:if($n(e,n),In(n),a&4){if(n.stateNode===null)throw Error(m(162));a=n.memoizedProps,t=n.stateNode;try{t.nodeValue=a}catch(M){an(n,n.return,M)}}break;case 3:if(Br=null,l=je,je=Cr(e.containerInfo),$n(e,n),je=l,In(n),a&4&&t!==null&&t.memoizedState.isDehydrated)try{Ma(e.containerInfo)}catch(M){an(n,n.return,M)}Bu&&(Bu=!1,gf(n));break;case 4:a=je,je=Cr(n.stateNode.containerInfo),$n(e,n),In(n),je=a;break;case 12:$n(e,n),In(n);break;case 31:$n(e,n),In(n),a&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,xr(n,a)));break;case 13:$n(e,n),In(n),n.child.flags&8192&&n.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Sr=ee()),a&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,xr(n,a)));break;case 22:l=n.memoizedState!==null;var c=t!==null&&t.memoizedState!==null,p=Xe,v=En;if(Xe=p||l,En=v||c,$n(e,n),En=v,Xe=p,In(n),a&8192)n:for(e=n.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(t===null||c||Xe||En||kt(n)),t=null,e=n;;){if(e.tag===5||e.tag===26){if(t===null){c=t=e;try{if(r=c.stateNode,l)i=r.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none";else{s=c.stateNode;var S=c.memoizedProps.style,y=S!=null&&S.hasOwnProperty("display")?S.display:null;s.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(M){an(c,c.return,M)}}}else if(e.tag===6){if(t===null){c=e;try{c.stateNode.nodeValue=l?"":c.memoizedProps}catch(M){an(c,c.return,M)}}}else if(e.tag===18){if(t===null){c=e;try{var g=c.stateNode;l?im(g,!0):im(c.stateNode,!1)}catch(M){an(c,c.return,M)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===n)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break n;for(;e.sibling===null;){if(e.return===null||e.return===n)break n;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=n.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,xr(n,t))));break;case 19:$n(e,n),In(n),a&4&&(a=n.updateQueue,a!==null&&(n.updateQueue=null,xr(n,a)));break;case 30:break;case 21:break;default:$n(e,n),In(n)}}function In(n){var e=n.flags;if(e&2){try{for(var t,a=n.return;a!==null;){if(sf(a)){t=a;break}a=a.return}if(t==null)throw Error(m(160));switch(t.tag){case 27:var l=t.stateNode,r=Cu(n);br(n,r,l);break;case 5:var i=t.stateNode;t.flags&32&&(It(i,""),t.flags&=-33);var s=Cu(n);br(n,s,i);break;case 3:case 4:var c=t.stateNode.containerInfo,p=Cu(n);Hu(n,p,c);break;default:throw Error(m(161))}}catch(v){an(n,n.return,v)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function gf(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;gf(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),n=n.sibling}}function Ke(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ff(n,e.alternate,e),e=e.sibling}function kt(n){for(n=n.child;n!==null;){var e=n;switch(e.tag){case 0:case 11:case 14:case 15:ot(4,e,e.return),kt(e);break;case 1:Me(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&rf(e,e.return,t),kt(e);break;case 27:vl(e.stateNode);case 26:case 5:Me(e,e.return),kt(e);break;case 22:e.memoizedState===null&&kt(e);break;case 30:kt(e);break;default:kt(e)}n=n.sibling}}function Ze(n,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var a=e.alternate,l=n,r=e,i=r.flags;switch(r.tag){case 0:case 11:case 15:Ze(l,r,t),sl(4,r);break;case 1:if(Ze(l,r,t),a=r,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(p){an(a,a.return,p)}if(a=r,l=a.updateQueue,l!==null){var s=a.stateNode;try{var c=l.shared.hiddenCallbacks;if(c!==null)for(l.shared.hiddenCallbacks=null,l=0;l<c.length;l++)Kc(c[l],s)}catch(p){an(a,a.return,p)}}t&&i&64&&lf(r),cl(r,r.return);break;case 27:cf(r);case 26:case 5:Ze(l,r,t),t&&a===null&&i&4&&uf(r),cl(r,r.return);break;case 12:Ze(l,r,t);break;case 31:Ze(l,r,t),t&&i&4&&hf(l,r);break;case 13:Ze(l,r,t),t&&i&4&&pf(l,r);break;case 22:r.memoizedState===null&&Ze(l,r,t),cl(r,r.return);break;case 30:break;default:Ze(l,r,t)}e=e.sibling}}function Ru(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&Wa(t))}function qu(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Wa(n))}function Te(n,e,t,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vf(n,e,t,a),e=e.sibling}function vf(n,e,t,a){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Te(n,e,t,a),l&2048&&sl(9,e);break;case 1:Te(n,e,t,a);break;case 3:Te(n,e,t,a),l&2048&&(n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Wa(n)));break;case 12:if(l&2048){Te(n,e,t,a),n=e.stateNode;try{var r=e.memoizedProps,i=r.id,s=r.onPostCommit;typeof s=="function"&&s(i,e.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(c){an(e,e.return,c)}}else Te(n,e,t,a);break;case 31:Te(n,e,t,a);break;case 13:Te(n,e,t,a);break;case 23:break;case 22:r=e.stateNode,i=e.alternate,e.memoizedState!==null?r._visibility&2?Te(n,e,t,a):ol(n,e):r._visibility&2?Te(n,e,t,a):(r._visibility|=2,va(n,e,t,a,(e.subtreeFlags&10256)!==0||!1)),l&2048&&Ru(i,e);break;case 24:Te(n,e,t,a),l&2048&&qu(e.alternate,e);break;default:Te(n,e,t,a)}}function va(n,e,t,a,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var r=n,i=e,s=t,c=a,p=i.flags;switch(i.tag){case 0:case 11:case 15:va(r,i,s,c,l),sl(8,i);break;case 23:break;case 22:var v=i.stateNode;i.memoizedState!==null?v._visibility&2?va(r,i,s,c,l):ol(r,i):(v._visibility|=2,va(r,i,s,c,l)),l&&p&2048&&Ru(i.alternate,i);break;case 24:va(r,i,s,c,l),l&&p&2048&&qu(i.alternate,i);break;default:va(r,i,s,c,l)}e=e.sibling}}function ol(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,a=e,l=a.flags;switch(a.tag){case 22:ol(t,a),l&2048&&Ru(a.alternate,a);break;case 24:ol(t,a),l&2048&&qu(a.alternate,a);break;default:ol(t,a)}e=e.sibling}}var fl=8192;function ba(n,e,t){if(n.subtreeFlags&fl)for(n=n.child;n!==null;)bf(n,e,t),n=n.sibling}function bf(n,e,t){switch(n.tag){case 26:ba(n,e,t),n.flags&fl&&n.memoizedState!==null&&sp(t,je,n.memoizedState,n.memoizedProps);break;case 5:ba(n,e,t);break;case 3:case 4:var a=je;je=Cr(n.stateNode.containerInfo),ba(n,e,t),je=a;break;case 22:n.memoizedState===null&&(a=n.alternate,a!==null&&a.memoizedState!==null?(a=fl,fl=16777216,ba(n,e,t),fl=a):ba(n,e,t));break;default:ba(n,e,t)}}function xf(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function ml(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];Cn=a,Sf(a,n)}xf(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)_f(n),n=n.sibling}function _f(n){switch(n.tag){case 0:case 11:case 15:ml(n),n.flags&2048&&ot(9,n,n.return);break;case 3:ml(n);break;case 12:ml(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,_r(n)):ml(n);break;default:ml(n)}}function _r(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];Cn=a,Sf(a,n)}xf(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:ot(8,e,e.return),_r(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,_r(e));break;default:_r(e)}n=n.sibling}}function Sf(n,e){for(;Cn!==null;){var t=Cn;switch(t.tag){case 0:case 11:case 15:ot(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Wa(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Cn=a;else n:for(t=n;Cn!==null;){a=Cn;var l=a.sibling,r=a.return;if(mf(a),a===t){Cn=null;break n}if(l!==null){l.return=r,Cn=l;break n}Cn=r}}}var jh={getCacheForType:function(n){var e=Yn(zn),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return Yn(zn).controller.signal}},Th=typeof WeakMap=="function"?WeakMap:Map,P=0,sn=null,X=null,Z=0,tn=0,se=null,ft=!1,xa=!1,Yu=!1,Je=0,xn=0,mt=0,Qt=0,Gu=0,ce=0,_a=0,dl=null,Pn=null,ku=!1,Sr=0,jf=0,jr=1/0,Tr=null,dt=null,Mn=0,ht=null,Sa=null,We=0,Qu=0,Lu=null,Tf=null,hl=0,Xu=null;function oe(){return(P&2)!==0&&Z!==0?Z&-Z:_.T!==null?Fu():qs()}function zf(){if(ce===0)if((Z&536870912)===0||W){var n=Dl;Dl<<=1,(Dl&3932160)===0&&(Dl=262144),ce=n}else ce=536870912;return n=ie.current,n!==null&&(n.flags|=32),ce}function ne(n,e,t){(n===sn&&(tn===2||tn===9)||n.cancelPendingCommit!==null)&&(ja(n,0),pt(n,Z,ce,!1)),Ha(n,t),((P&2)===0||n!==sn)&&(n===sn&&((P&2)===0&&(Qt|=t),xn===4&&pt(n,Z,ce,!1)),we(n))}function Af(n,e,t){if((P&6)!==0)throw Error(m(327));var a=!t&&(e&127)===0&&(e&n.expiredLanes)===0||Ca(n,e),l=a?Nh(n,e):Ku(n,e,!0),r=a;do{if(l===0){xa&&!a&&pt(n,e,0,!1);break}else{if(t=n.current.alternate,r&&!zh(t)){l=Ku(n,e,!1),r=!1;continue}if(l===2){if(r=e,n.errorRecoveryDisabledLanes&r)var i=0;else i=n.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){e=i;n:{var s=n;l=dl;var c=s.current.memoizedState.isDehydrated;if(c&&(ja(s,i).flags|=256),i=Ku(s,i,!1),i!==2){if(Yu&&!c){s.errorRecoveryDisabledLanes|=r,Qt|=r,l=4;break n}r=Pn,Pn=l,r!==null&&(Pn===null?Pn=r:Pn.push.apply(Pn,r))}l=i}if(r=!1,l!==2)continue}}if(l===1){ja(n,0),pt(n,e,0,!0);break}n:{switch(a=n,r=l,r){case 0:case 1:throw Error(m(345));case 4:if((e&4194048)!==e)break;case 6:pt(a,e,ce,!ft);break n;case 2:Pn=null;break;case 3:case 5:break;default:throw Error(m(329))}if((e&62914560)===e&&(l=Sr+300-ee(),10<l)){if(pt(a,e,ce,!ft),Cl(a,0,!0)!==0)break n;We=e,a.timeoutHandle=am(Nf.bind(null,a,t,Pn,Tr,ku,e,ce,Qt,_a,ft,r,"Throttled",-0,0),l);break n}Nf(a,t,Pn,Tr,ku,e,ce,Qt,_a,ft,r,null,-0,0)}}break}while(!0);we(n)}function Nf(n,e,t,a,l,r,i,s,c,p,v,S,y,g){if(n.timeoutHandle=-1,S=e.subtreeFlags,S&8192||(S&16785408)===16785408){S={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ce},bf(e,r,S);var M=(r&62914560)===r?Sr-ee():(r&4194048)===r?jf-ee():0;if(M=cp(S,M),M!==null){We=r,n.cancelPendingCommit=M(Hf.bind(null,n,e,r,t,a,l,i,s,c,v,S,null,y,g)),pt(n,r,i,!p);return}}Hf(n,e,r,t,a,l,i,s,c)}function zh(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],r=l.getSnapshot;l=l.value;try{if(!le(r(),l))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function pt(n,e,t,a){e&=~Gu,e&=~Qt,n.suspendedLanes|=e,n.pingedLanes&=~e,a&&(n.warmLanes|=e),a=n.expirationTimes;for(var l=e;0<l;){var r=31-ae(l),i=1<<r;a[r]=-1,l&=~i}t!==0&&Hs(n,t,e)}function zr(){return(P&6)===0?(pl(0),!1):!0}function Vu(){if(X!==null){if(tn===0)var n=X.return;else n=X,qe=Ut=null,uu(n),da=null,$a=0,n=X;for(;n!==null;)af(n.alternate,n),n=n.return;X=null}}function ja(n,e){var t=n.timeoutHandle;t!==-1&&(n.timeoutHandle=-1,Vh(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),We=0,Vu(),sn=n,X=t=Be(n.current,null),Z=e,tn=0,se=null,ft=!1,xa=Ca(n,e),Yu=!1,_a=ce=Gu=Qt=mt=xn=0,Pn=dl=null,ku=!1,(e&8)!==0&&(e|=e&32);var a=n.entangledLanes;if(a!==0)for(n=n.entanglements,a&=e;0<a;){var l=31-ae(a),r=1<<l;e|=n[l],a&=~r}return Je=e,Kl(),t}function Ef(n,e){R=null,_.H=rl,e===ma||e===nr?(e=Qc(),tn=3):e===Wi?(e=Qc(),tn=4):tn=e===ju?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,se=e,X===null&&(xn=1,hr(n,pe(e,n.current)))}function Mf(){var n=ie.current;return n===null?!0:(Z&4194048)===Z?be===null:(Z&62914560)===Z||(Z&536870912)!==0?n===be:!1}function wf(){var n=_.H;return _.H=rl,n===null?rl:n}function Of(){var n=_.A;return _.A=jh,n}function Ar(){xn=4,ft||(Z&4194048)!==Z&&ie.current!==null||(xa=!0),(mt&134217727)===0&&(Qt&134217727)===0||sn===null||pt(sn,Z,ce,!1)}function Ku(n,e,t){var a=P;P|=2;var l=wf(),r=Of();(sn!==n||Z!==e)&&(Tr=null,ja(n,e)),e=!1;var i=xn;n:do try{if(tn!==0&&X!==null){var s=X,c=se;switch(tn){case 8:Vu(),i=6;break n;case 3:case 2:case 9:case 6:ie.current===null&&(e=!0);var p=tn;if(tn=0,se=null,Ta(n,s,c,p),t&&xa){i=0;break n}break;default:p=tn,tn=0,se=null,Ta(n,s,c,p)}}Ah(),i=xn;break}catch(v){Ef(n,v)}while(!0);return e&&n.shellSuspendCounter++,qe=Ut=null,P=a,_.H=l,_.A=r,X===null&&(sn=null,Z=0,Kl()),i}function Ah(){for(;X!==null;)Df(X)}function Nh(n,e){var t=P;P|=2;var a=wf(),l=Of();sn!==n||Z!==e?(Tr=null,jr=ee()+500,ja(n,e)):xa=Ca(n,e);n:do try{if(tn!==0&&X!==null){e=X;var r=se;e:switch(tn){case 1:tn=0,se=null,Ta(n,e,r,1);break;case 2:case 9:if(Gc(r)){tn=0,se=null,Uf(e);break}e=function(){tn!==2&&tn!==9||sn!==n||(tn=7),we(n)},r.then(e,e);break n;case 3:tn=7;break n;case 4:tn=5;break n;case 7:Gc(r)?(tn=0,se=null,Uf(e)):(tn=0,se=null,Ta(n,e,r,7));break;case 5:var i=null;switch(X.tag){case 26:i=X.memoizedState;case 5:case 27:var s=X;if(i?vm(i):s.stateNode.complete){tn=0,se=null;var c=s.sibling;if(c!==null)X=c;else{var p=s.return;p!==null?(X=p,Nr(p)):X=null}break e}}tn=0,se=null,Ta(n,e,r,5);break;case 6:tn=0,se=null,Ta(n,e,r,6);break;case 8:Vu(),xn=6;break n;default:throw Error(m(462))}}Eh();break}catch(v){Ef(n,v)}while(!0);return qe=Ut=null,_.H=a,_.A=l,P=t,X!==null?0:(sn=null,Z=0,Kl(),xn)}function Eh(){for(;X!==null&&!$m();)Df(X)}function Df(n){var e=ef(n.alternate,n,Je);n.memoizedProps=n.pendingProps,e===null?Nr(n):X=e}function Uf(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=Wo(t,e,e.pendingProps,e.type,void 0,Z);break;case 11:e=Wo(t,e,e.pendingProps,e.type.render,e.ref,Z);break;case 5:uu(e);default:af(t,e),e=X=Mc(e,Je),e=ef(t,e,Je)}n.memoizedProps=n.pendingProps,e===null?Nr(n):X=e}function Ta(n,e,t,a){qe=Ut=null,uu(e),da=null,$a=0;var l=e.return;try{if(yh(n,l,e,t,Z)){xn=1,hr(n,pe(t,n.current)),X=null;return}}catch(r){if(l!==null)throw X=l,r;xn=1,hr(n,pe(t,n.current)),X=null;return}e.flags&32768?(W||a===1?n=!0:xa||(Z&536870912)!==0?n=!1:(ft=n=!0,(a===2||a===9||a===3||a===6)&&(a=ie.current,a!==null&&a.tag===13&&(a.flags|=16384))),Cf(e,n)):Nr(e)}function Nr(n){var e=n;do{if((e.flags&32768)!==0){Cf(e,ft);return}n=e.return;var t=bh(e.alternate,e,Je);if(t!==null){X=t;return}if(e=e.sibling,e!==null){X=e;return}X=e=n}while(e!==null);xn===0&&(xn=5)}function Cf(n,e){do{var t=xh(n.alternate,n);if(t!==null){t.flags&=32767,X=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){X=n;return}X=n=t}while(n!==null);xn=6,X=null}function Hf(n,e,t,a,l,r,i,s,c){n.cancelPendingCommit=null;do Er();while(Mn!==0);if((P&6)!==0)throw Error(m(327));if(e!==null){if(e===n.current)throw Error(m(177));if(r=e.lanes|e.childLanes,r|=Ci,ud(n,t,r,i,s,c),n===sn&&(X=sn=null,Z=0),Sa=e,ht=n,We=t,Qu=r,Lu=l,Tf=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(n.callbackNode=null,n.callbackPriority=0,Dh(wl,function(){return Gf(),null})):(n.callbackNode=null,n.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=_.T,_.T=null,l=E.p,E.p=2,i=P,P|=4;try{_h(n,e,t)}finally{P=i,E.p=l,_.T=a}}Mn=1,Bf(),Rf(),qf()}}function Bf(){if(Mn===1){Mn=0;var n=ht,e=Sa,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=_.T,_.T=null;var a=E.p;E.p=2;var l=P;P|=4;try{yf(e,n);var r=ls,i=xc(n.containerInfo),s=r.focusedElem,c=r.selectionRange;if(i!==s&&s&&s.ownerDocument&&bc(s.ownerDocument.documentElement,s)){if(c!==null&&Mi(s)){var p=c.start,v=c.end;if(v===void 0&&(v=p),"selectionStart"in s)s.selectionStart=p,s.selectionEnd=Math.min(v,s.value.length);else{var S=s.ownerDocument||document,y=S&&S.defaultView||window;if(y.getSelection){var g=y.getSelection(),M=s.textContent.length,H=Math.min(c.start,M),un=c.end===void 0?H:Math.min(c.end,M);!g.extend&&H>un&&(i=un,un=H,H=i);var d=vc(s,H),f=vc(s,un);if(d&&f&&(g.rangeCount!==1||g.anchorNode!==d.node||g.anchorOffset!==d.offset||g.focusNode!==f.node||g.focusOffset!==f.offset)){var h=S.createRange();h.setStart(d.node,d.offset),g.removeAllRanges(),H>un?(g.addRange(h),g.extend(f.node,f.offset)):(h.setEnd(f.node,f.offset),g.addRange(h))}}}}for(S=[],g=s;g=g.parentNode;)g.nodeType===1&&S.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<S.length;s++){var b=S[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}Gr=!!as,ls=as=null}finally{P=l,E.p=a,_.T=t}}n.current=e,Mn=2}}function Rf(){if(Mn===2){Mn=0;var n=ht,e=Sa,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=_.T,_.T=null;var a=E.p;E.p=2;var l=P;P|=4;try{ff(n,e.alternate,e)}finally{P=l,E.p=a,_.T=t}}Mn=3}}function qf(){if(Mn===4||Mn===3){Mn=0,Im();var n=ht,e=Sa,t=We,a=Tf;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Mn=5:(Mn=0,Sa=ht=null,Yf(n,n.pendingLanes));var l=n.pendingLanes;if(l===0&&(dt=null),oi(t),e=e.stateNode,te&&typeof te.onCommitFiberRoot=="function")try{te.onCommitFiberRoot(Ua,e,void 0,(e.current.flags&128)===128)}catch{}if(a!==null){e=_.T,l=E.p,E.p=2,_.T=null;try{for(var r=n.onRecoverableError,i=0;i<a.length;i++){var s=a[i];r(s.value,{componentStack:s.stack})}}finally{_.T=e,E.p=l}}(We&3)!==0&&Er(),we(n),l=n.pendingLanes,(t&261930)!==0&&(l&42)!==0?n===Xu?hl++:(hl=0,Xu=n):hl=0,pl(0)}}function Yf(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,Wa(e)))}function Er(){return Bf(),Rf(),qf(),Gf()}function Gf(){if(Mn!==5)return!1;var n=ht,e=Qu;Qu=0;var t=oi(We),a=_.T,l=E.p;try{E.p=32>t?32:t,_.T=null,t=Lu,Lu=null;var r=ht,i=We;if(Mn=0,Sa=ht=null,We=0,(P&6)!==0)throw Error(m(331));var s=P;if(P|=4,_f(r.current),vf(r,r.current,i,t),P=s,pl(0,!1),te&&typeof te.onPostCommitFiberRoot=="function")try{te.onPostCommitFiberRoot(Ua,r)}catch{}return!0}finally{E.p=l,_.T=a,Yf(n,e)}}function kf(n,e,t){e=pe(t,e),e=Su(n.stateNode,e,2),n=ut(n,e,2),n!==null&&(Ha(n,2),we(n))}function an(n,e,t){if(n.tag===3)kf(n,n,t);else for(;e!==null;){if(e.tag===3){kf(e,n,t);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(dt===null||!dt.has(a))){n=pe(t,n),t=ko(2),a=ut(e,t,2),a!==null&&(Qo(t,a,e,n),Ha(a,2),we(a));break}}e=e.return}}function Zu(n,e,t){var a=n.pingCache;if(a===null){a=n.pingCache=new Th;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(t)||(Yu=!0,l.add(t),n=Mh.bind(null,n,e,t),e.then(n,n))}function Mh(n,e,t){var a=n.pingCache;a!==null&&a.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,sn===n&&(Z&t)===t&&(xn===4||xn===3&&(Z&62914560)===Z&&300>ee()-Sr?(P&2)===0&&ja(n,0):Gu|=t,_a===Z&&(_a=0)),we(n)}function Qf(n,e){e===0&&(e=Cs()),n=wt(n,e),n!==null&&(Ha(n,e),we(n))}function wh(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Qf(n,t)}function Oh(n,e){var t=0;switch(n.tag){case 31:case 13:var a=n.stateNode,l=n.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=n.stateNode;break;case 22:a=n.stateNode._retryCache;break;default:throw Error(m(314))}a!==null&&a.delete(e),Qf(n,t)}function Dh(n,e){return ii(n,e)}var Mr=null,za=null,Ju=!1,wr=!1,Wu=!1,yt=0;function we(n){n!==za&&n.next===null&&(za===null?Mr=za=n:za=za.next=n),wr=!0,Ju||(Ju=!0,Ch())}function pl(n,e){if(!Wu&&wr){Wu=!0;do for(var t=!1,a=Mr;a!==null;){if(n!==0){var l=a.pendingLanes;if(l===0)var r=0;else{var i=a.suspendedLanes,s=a.pingedLanes;r=(1<<31-ae(42|n)+1)-1,r&=l&~(i&~s),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,Kf(a,r))}else r=Z,r=Cl(a,a===sn?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||Ca(a,r)||(t=!0,Kf(a,r));a=a.next}while(t);Wu=!1}}function Uh(){Lf()}function Lf(){wr=Ju=!1;var n=0;yt!==0&&Xh()&&(n=yt);for(var e=ee(),t=null,a=Mr;a!==null;){var l=a.next,r=Xf(a,e);r===0?(a.next=null,t===null?Mr=l:t.next=l,l===null&&(za=t)):(t=a,(n!==0||(r&3)!==0)&&(wr=!0)),a=l}Mn!==0&&Mn!==5||pl(n),yt!==0&&(yt=0)}function Xf(n,e){for(var t=n.suspendedLanes,a=n.pingedLanes,l=n.expirationTimes,r=n.pendingLanes&-62914561;0<r;){var i=31-ae(r),s=1<<i,c=l[i];c===-1?((s&t)===0||(s&a)!==0)&&(l[i]=id(s,e)):c<=e&&(n.expiredLanes|=s),r&=~s}if(e=sn,t=Z,t=Cl(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a=n.callbackNode,t===0||n===e&&(tn===2||tn===9)||n.cancelPendingCommit!==null)return a!==null&&a!==null&&ui(a),n.callbackNode=null,n.callbackPriority=0;if((t&3)===0||Ca(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(a!==null&&ui(a),oi(t)){case 2:case 8:t=Ds;break;case 32:t=wl;break;case 268435456:t=Us;break;default:t=wl}return a=Vf.bind(null,n),t=ii(t,a),n.callbackPriority=e,n.callbackNode=t,e}return a!==null&&a!==null&&ui(a),n.callbackPriority=2,n.callbackNode=null,2}function Vf(n,e){if(Mn!==0&&Mn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(Er()&&n.callbackNode!==t)return null;var a=Z;return a=Cl(n,n===sn?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a===0?null:(Af(n,a,e),Xf(n,ee()),n.callbackNode!=null&&n.callbackNode===t?Vf.bind(null,n):null)}function Kf(n,e){if(Er())return null;Af(n,e,!0)}function Ch(){Kh(function(){(P&6)!==0?ii(Os,Uh):Lf()})}function Fu(){if(yt===0){var n=oa;n===0&&(n=Ol,Ol<<=1,(Ol&261888)===0&&(Ol=256)),yt=n}return yt}function Zf(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:ql(""+n)}function Jf(n,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,n.id&&t.setAttribute("form",n.id),e.parentNode.insertBefore(t,e),n=new FormData(n),t.parentNode.removeChild(t),n}function Hh(n,e,t,a,l){if(e==="submit"&&t&&t.stateNode===l){var r=Zf((l[Jn]||null).action),i=a.submitter;i&&(e=(e=i[Jn]||null)?Zf(e.formAction):i.getAttribute("formAction"),e!==null&&(r=e,i=null));var s=new Ql("action","action",null,a,l);n.push({event:s,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(yt!==0){var c=i?Jf(l,i):new FormData(l);yu(t,{pending:!0,data:c,method:l.method,action:r},null,c)}}else typeof r=="function"&&(s.preventDefault(),c=i?Jf(l,i):new FormData(l),yu(t,{pending:!0,data:c,method:l.method,action:r},r,c))},currentTarget:l}]})}}for(var $u=0;$u<Ui.length;$u++){var Iu=Ui[$u],Bh=Iu.toLowerCase(),Rh=Iu[0].toUpperCase()+Iu.slice(1);Se(Bh,"on"+Rh)}Se(jc,"onAnimationEnd"),Se(Tc,"onAnimationIteration"),Se(zc,"onAnimationStart"),Se("dblclick","onDoubleClick"),Se("focusin","onFocus"),Se("focusout","onBlur"),Se(Pd,"onTransitionRun"),Se(nh,"onTransitionStart"),Se(eh,"onTransitionCancel"),Se(Ac,"onTransitionEnd"),Ft("onMouseEnter",["mouseout","mouseover"]),Ft("onMouseLeave",["mouseout","mouseover"]),Ft("onPointerEnter",["pointerout","pointerover"]),Ft("onPointerLeave",["pointerout","pointerover"]),At("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),At("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),At("onBeforeInput",["compositionend","keypress","textInput","paste"]),At("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),At("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),At("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qh=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl));function Wf(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var a=n[t],l=a.event;a=a.listeners;n:{var r=void 0;if(e)for(var i=a.length-1;0<=i;i--){var s=a[i],c=s.instance,p=s.currentTarget;if(s=s.listener,c!==r&&l.isPropagationStopped())break n;r=s,l.currentTarget=p;try{r(l)}catch(v){Vl(v)}l.currentTarget=null,r=c}else for(i=0;i<a.length;i++){if(s=a[i],c=s.instance,p=s.currentTarget,s=s.listener,c!==r&&l.isPropagationStopped())break n;r=s,l.currentTarget=p;try{r(l)}catch(v){Vl(v)}l.currentTarget=null,r=c}}}}function V(n,e){var t=e[fi];t===void 0&&(t=e[fi]=new Set);var a=n+"__bubble";t.has(a)||(Ff(e,n,2,!1),t.add(a))}function Pu(n,e,t){var a=0;e&&(a|=4),Ff(t,n,a,e)}var Or="_reactListening"+Math.random().toString(36).slice(2);function ns(n){if(!n[Or]){n[Or]=!0,ks.forEach(function(t){t!=="selectionchange"&&(qh.has(t)||Pu(t,!1,n),Pu(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Or]||(e[Or]=!0,Pu("selectionchange",!1,e))}}function Ff(n,e,t,a){switch(zm(e)){case 2:var l=mp;break;case 8:l=dp;break;default:l=ps}t=l.bind(null,e,t,n),l=void 0,!xi||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?n.addEventListener(e,t,{capture:!0,passive:l}):n.addEventListener(e,t,!0):l!==void 0?n.addEventListener(e,t,{passive:l}):n.addEventListener(e,t,!1)}function es(n,e,t,a,l){var r=a;if((e&1)===0&&(e&2)===0&&a!==null)n:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var s=a.stateNode.containerInfo;if(s===l)break;if(i===4)for(i=a.return;i!==null;){var c=i.tag;if((c===3||c===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;s!==null;){if(i=Zt(s),i===null)return;if(c=i.tag,c===5||c===6||c===26||c===27){a=r=i;continue n}s=s.parentNode}}a=a.return}Ps(function(){var p=r,v=vi(t),S=[];n:{var y=Nc.get(n);if(y!==void 0){var g=Ql,M=n;switch(n){case"keypress":if(Gl(t)===0)break n;case"keydown":case"keyup":g=Od;break;case"focusin":M="focus",g=Ti;break;case"focusout":M="blur",g=Ti;break;case"beforeblur":case"afterblur":g=Ti;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=tc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=bd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Cd;break;case jc:case Tc:case zc:g=Sd;break;case Ac:g=Bd;break;case"scroll":case"scrollend":g=gd;break;case"wheel":g=qd;break;case"copy":case"cut":case"paste":g=Td;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=lc;break;case"toggle":case"beforetoggle":g=Gd}var H=(e&4)!==0,un=!H&&(n==="scroll"||n==="scrollend"),d=H?y!==null?y+"Capture":null:y;H=[];for(var f=p,h;f!==null;){var b=f;if(h=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||h===null||d===null||(b=qa(f,d),b!=null&&H.push(gl(f,b,h))),un)break;f=f.return}0<H.length&&(y=new g(y,M,null,t,v),S.push({event:y,listeners:H}))}}if((e&7)===0){n:{if(y=n==="mouseover"||n==="pointerover",g=n==="mouseout"||n==="pointerout",y&&t!==gi&&(M=t.relatedTarget||t.fromElement)&&(Zt(M)||M[Kt]))break n;if((g||y)&&(y=v.window===v?v:(y=v.ownerDocument)?y.defaultView||y.parentWindow:window,g?(M=t.relatedTarget||t.toElement,g=p,M=M?Zt(M):null,M!==null&&(un=z(M),H=M.tag,M!==un||H!==5&&H!==27&&H!==6)&&(M=null)):(g=null,M=p),g!==M)){if(H=tc,b="onMouseLeave",d="onMouseEnter",f="mouse",(n==="pointerout"||n==="pointerover")&&(H=lc,b="onPointerLeave",d="onPointerEnter",f="pointer"),un=g==null?y:Ra(g),h=M==null?y:Ra(M),y=new H(b,f+"leave",g,t,v),y.target=un,y.relatedTarget=h,b=null,Zt(v)===p&&(H=new H(d,f+"enter",M,t,v),H.target=h,H.relatedTarget=un,b=H),un=b,g&&M)e:{for(H=Yh,d=g,f=M,h=0,b=d;b;b=H(b))h++;b=0;for(var U=f;U;U=H(U))b++;for(;0<h-b;)d=H(d),h--;for(;0<b-h;)f=H(f),b--;for(;h--;){if(d===f||f!==null&&d===f.alternate){H=d;break e}d=H(d),f=H(f)}H=null}else H=null;g!==null&&$f(S,y,g,H,!1),M!==null&&un!==null&&$f(S,un,M,H,!0)}}n:{if(y=p?Ra(p):window,g=y.nodeName&&y.nodeName.toLowerCase(),g==="select"||g==="input"&&y.type==="file")var F=mc;else if(oc(y))if(dc)F=Fd;else{F=Jd;var O=Zd}else g=y.nodeName,!g||g.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?p&&yi(p.elementType)&&(F=mc):F=Wd;if(F&&(F=F(n,p))){fc(S,F,t,v);break n}O&&O(n,y,p),n==="focusout"&&p&&y.type==="number"&&p.memoizedProps.value!=null&&pi(y,"number",y.value)}switch(O=p?Ra(p):window,n){case"focusin":(oc(O)||O.contentEditable==="true")&&(ta=O,wi=p,Ka=null);break;case"focusout":Ka=wi=ta=null;break;case"mousedown":Oi=!0;break;case"contextmenu":case"mouseup":case"dragend":Oi=!1,_c(S,t,v);break;case"selectionchange":if(Id)break;case"keydown":case"keyup":_c(S,t,v)}var G;if(Ai)n:{switch(n){case"compositionstart":var J="onCompositionStart";break n;case"compositionend":J="onCompositionEnd";break n;case"compositionupdate":J="onCompositionUpdate";break n}J=void 0}else ea?sc(n,t)&&(J="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(J="onCompositionStart");J&&(rc&&t.locale!=="ko"&&(ea||J!=="onCompositionStart"?J==="onCompositionEnd"&&ea&&(G=nc()):(nt=v,_i="value"in nt?nt.value:nt.textContent,ea=!0)),O=Dr(p,J),0<O.length&&(J=new ac(J,n,null,t,v),S.push({event:J,listeners:O}),G?J.data=G:(G=cc(t),G!==null&&(J.data=G)))),(G=Qd?Ld(n,t):Xd(n,t))&&(J=Dr(p,"onBeforeInput"),0<J.length&&(O=new ac("onBeforeInput","beforeinput",null,t,v),S.push({event:O,listeners:J}),O.data=G)),Hh(S,n,p,t,v)}Wf(S,e)})}function gl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Dr(n,e){for(var t=e+"Capture",a=[];n!==null;){var l=n,r=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||r===null||(l=qa(n,t),l!=null&&a.unshift(gl(n,l,r)),l=qa(n,e),l!=null&&a.push(gl(n,l,r))),n.tag===3)return a;n=n.return}return[]}function Yh(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function $f(n,e,t,a,l){for(var r=e._reactName,i=[];t!==null&&t!==a;){var s=t,c=s.alternate,p=s.stateNode;if(s=s.tag,c!==null&&c===a)break;s!==5&&s!==26&&s!==27||p===null||(c=p,l?(p=qa(t,r),p!=null&&i.unshift(gl(t,p,c))):l||(p=qa(t,r),p!=null&&i.push(gl(t,p,c)))),t=t.return}i.length!==0&&n.push({event:e,listeners:i})}var Gh=/\r\n?/g,kh=/\u0000|\uFFFD/g;function If(n){return(typeof n=="string"?n:""+n).replace(Gh,`
`).replace(kh,"")}function Pf(n,e){return e=If(e),If(n)===e}function rn(n,e,t,a,l,r){switch(t){case"children":typeof a=="string"?e==="body"||e==="textarea"&&a===""||It(n,a):(typeof a=="number"||typeof a=="bigint")&&e!=="body"&&It(n,""+a);break;case"className":Bl(n,"class",a);break;case"tabIndex":Bl(n,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Bl(n,t,a);break;case"style":$s(n,a,r);break;case"data":if(e!=="object"){Bl(n,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=ql(""+a),n.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(e!=="input"&&rn(n,e,"name",l.name,l,null),rn(n,e,"formEncType",l.formEncType,l,null),rn(n,e,"formMethod",l.formMethod,l,null),rn(n,e,"formTarget",l.formTarget,l,null)):(rn(n,e,"encType",l.encType,l,null),rn(n,e,"method",l.method,l,null),rn(n,e,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=ql(""+a),n.setAttribute(t,a);break;case"onClick":a!=null&&(n.onclick=Ce);break;case"onScroll":a!=null&&V("scroll",n);break;case"onScrollEnd":a!=null&&V("scrollend",n);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(m(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(m(60));n.innerHTML=t}}break;case"multiple":n.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":n.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){n.removeAttribute("xlink:href");break}t=ql(""+a),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,""+a):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":a===!0?n.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?n.setAttribute(t,a):n.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?n.removeAttribute(t):n.setAttribute(t,a);break;case"popover":V("beforetoggle",n),V("toggle",n),Hl(n,"popover",a);break;case"xlinkActuate":Ue(n,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ue(n,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Ue(n,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ue(n,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Ue(n,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ue(n,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Ue(n,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ue(n,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Ue(n,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Hl(n,"is",a);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=pd.get(t)||t,Hl(n,t,a))}}function ts(n,e,t,a,l,r){switch(t){case"style":$s(n,a,r);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(m(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(m(60));n.innerHTML=t}}break;case"children":typeof a=="string"?It(n,a):(typeof a=="number"||typeof a=="bigint")&&It(n,""+a);break;case"onScroll":a!=null&&V("scroll",n);break;case"onScrollEnd":a!=null&&V("scrollend",n);break;case"onClick":a!=null&&(n.onclick=Ce);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Qs.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),e=t.slice(2,l?t.length-7:void 0),r=n[Jn]||null,r=r!=null?r[t]:null,typeof r=="function"&&n.removeEventListener(e,r,l),typeof a=="function")){typeof r!="function"&&r!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(e,a,l);break n}t in n?n[t]=a:a===!0?n.setAttribute(t,""):Hl(n,t,a)}}}function kn(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":V("error",n),V("load",n);var a=!1,l=!1,r;for(r in t)if(t.hasOwnProperty(r)){var i=t[r];if(i!=null)switch(r){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(m(137,e));default:rn(n,e,r,i,t,null)}}l&&rn(n,e,"srcSet",t.srcSet,t,null),a&&rn(n,e,"src",t.src,t,null);return;case"input":V("invalid",n);var s=r=i=l=null,c=null,p=null;for(a in t)if(t.hasOwnProperty(a)){var v=t[a];if(v!=null)switch(a){case"name":l=v;break;case"type":i=v;break;case"checked":c=v;break;case"defaultChecked":p=v;break;case"value":r=v;break;case"defaultValue":s=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(m(137,e));break;default:rn(n,e,a,v,t,null)}}Zs(n,r,s,c,p,i,l,!1);return;case"select":V("invalid",n),a=i=r=null;for(l in t)if(t.hasOwnProperty(l)&&(s=t[l],s!=null))switch(l){case"value":r=s;break;case"defaultValue":i=s;break;case"multiple":a=s;default:rn(n,e,l,s,t,null)}e=r,t=i,n.multiple=!!a,e!=null?$t(n,!!a,e,!1):t!=null&&$t(n,!!a,t,!0);return;case"textarea":V("invalid",n),r=l=a=null;for(i in t)if(t.hasOwnProperty(i)&&(s=t[i],s!=null))switch(i){case"value":a=s;break;case"defaultValue":l=s;break;case"children":r=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(m(91));break;default:rn(n,e,i,s,t,null)}Ws(n,a,l,r);return;case"option":for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null)&&(c==="selected"?n.selected=a&&typeof a!="function"&&typeof a!="symbol":rn(n,e,c,a,t,null));return;case"dialog":V("beforetoggle",n),V("toggle",n),V("cancel",n),V("close",n);break;case"iframe":case"object":V("load",n);break;case"video":case"audio":for(a=0;a<yl.length;a++)V(yl[a],n);break;case"image":V("error",n),V("load",n);break;case"details":V("toggle",n);break;case"embed":case"source":case"link":V("error",n),V("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in t)if(t.hasOwnProperty(p)&&(a=t[p],a!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(m(137,e));default:rn(n,e,p,a,t,null)}return;default:if(yi(e)){for(v in t)t.hasOwnProperty(v)&&(a=t[v],a!==void 0&&ts(n,e,v,a,t,void 0));return}}for(s in t)t.hasOwnProperty(s)&&(a=t[s],a!=null&&rn(n,e,s,a,t,null))}function Qh(n,e,t,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,r=null,i=null,s=null,c=null,p=null,v=null;for(g in t){var S=t[g];if(t.hasOwnProperty(g)&&S!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":c=S;default:a.hasOwnProperty(g)||rn(n,e,g,null,a,S)}}for(var y in a){var g=a[y];if(S=t[y],a.hasOwnProperty(y)&&(g!=null||S!=null))switch(y){case"type":r=g;break;case"name":l=g;break;case"checked":p=g;break;case"defaultChecked":v=g;break;case"value":i=g;break;case"defaultValue":s=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(m(137,e));break;default:g!==S&&rn(n,e,y,g,a,S)}}hi(n,i,s,c,p,v,r,l);return;case"select":g=i=s=y=null;for(r in t)if(c=t[r],t.hasOwnProperty(r)&&c!=null)switch(r){case"value":break;case"multiple":g=c;default:a.hasOwnProperty(r)||rn(n,e,r,null,a,c)}for(l in a)if(r=a[l],c=t[l],a.hasOwnProperty(l)&&(r!=null||c!=null))switch(l){case"value":y=r;break;case"defaultValue":s=r;break;case"multiple":i=r;default:r!==c&&rn(n,e,l,r,a,c)}e=s,t=i,a=g,y!=null?$t(n,!!t,y,!1):!!a!=!!t&&(e!=null?$t(n,!!t,e,!0):$t(n,!!t,t?[]:"",!1));return;case"textarea":g=y=null;for(s in t)if(l=t[s],t.hasOwnProperty(s)&&l!=null&&!a.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:rn(n,e,s,null,a,l)}for(i in a)if(l=a[i],r=t[i],a.hasOwnProperty(i)&&(l!=null||r!=null))switch(i){case"value":y=l;break;case"defaultValue":g=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(m(91));break;default:l!==r&&rn(n,e,i,l,a,r)}Js(n,y,g);return;case"option":for(var M in t)y=t[M],t.hasOwnProperty(M)&&y!=null&&!a.hasOwnProperty(M)&&(M==="selected"?n.selected=!1:rn(n,e,M,null,a,y));for(c in a)y=a[c],g=t[c],a.hasOwnProperty(c)&&y!==g&&(y!=null||g!=null)&&(c==="selected"?n.selected=y&&typeof y!="function"&&typeof y!="symbol":rn(n,e,c,y,a,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var H in t)y=t[H],t.hasOwnProperty(H)&&y!=null&&!a.hasOwnProperty(H)&&rn(n,e,H,null,a,y);for(p in a)if(y=a[p],g=t[p],a.hasOwnProperty(p)&&y!==g&&(y!=null||g!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(m(137,e));break;default:rn(n,e,p,y,a,g)}return;default:if(yi(e)){for(var un in t)y=t[un],t.hasOwnProperty(un)&&y!==void 0&&!a.hasOwnProperty(un)&&ts(n,e,un,void 0,a,y);for(v in a)y=a[v],g=t[v],!a.hasOwnProperty(v)||y===g||y===void 0&&g===void 0||ts(n,e,v,y,a,g);return}}for(var d in t)y=t[d],t.hasOwnProperty(d)&&y!=null&&!a.hasOwnProperty(d)&&rn(n,e,d,null,a,y);for(S in a)y=a[S],g=t[S],!a.hasOwnProperty(S)||y===g||y==null&&g==null||rn(n,e,S,y,a,g)}function nm(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Lh(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],r=l.transferSize,i=l.initiatorType,s=l.duration;if(r&&s&&nm(i)){for(i=0,s=l.responseEnd,a+=1;a<t.length;a++){var c=t[a],p=c.startTime;if(p>s)break;var v=c.transferSize,S=c.initiatorType;v&&nm(S)&&(c=c.responseEnd,i+=v*(c<s?1:(s-p)/(c-p)))}if(--a,e+=8*(r+i)/(l.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var as=null,ls=null;function Ur(n){return n.nodeType===9?n:n.ownerDocument}function em(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function tm(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function rs(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var is=null;function Xh(){var n=window.event;return n&&n.type==="popstate"?n===is?!1:(is=n,!0):(is=null,!1)}var am=typeof setTimeout=="function"?setTimeout:void 0,Vh=typeof clearTimeout=="function"?clearTimeout:void 0,lm=typeof Promise=="function"?Promise:void 0,Kh=typeof queueMicrotask=="function"?queueMicrotask:typeof lm<"u"?function(n){return lm.resolve(null).then(n).catch(Zh)}:am;function Zh(n){setTimeout(function(){throw n})}function gt(n){return n==="head"}function rm(n,e){var t=e,a=0;do{var l=t.nextSibling;if(n.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){n.removeChild(l),Ma(e);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")vl(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,vl(t);for(var r=t.firstChild;r;){var i=r.nextSibling,s=r.nodeName;r[Ba]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=i}}else t==="body"&&vl(n.ownerDocument.body);t=l}while(t);Ma(e)}function im(n,e){var t=n;n=0;do{var a=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=a}while(t)}function us(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":us(t),mi(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function Jh(n,e,t,a){for(;n.nodeType===1;){var l=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(a){if(!n[Ba])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(r=n.getAttribute("rel"),r==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(r!==l.rel||n.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||n.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||n.getAttribute("title")!==(l.title==null?null:l.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(r=n.getAttribute("src"),(r!==(l.src==null?null:l.src)||n.getAttribute("type")!==(l.type==null?null:l.type)||n.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&r&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var r=l.name==null?null:""+l.name;if(l.type==="hidden"&&n.getAttribute("name")===r)return n}else return n;if(n=xe(n.nextSibling),n===null)break}return null}function Wh(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=xe(n.nextSibling),n===null))return null;return n}function um(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=xe(n.nextSibling),n===null))return null;return n}function ss(n){return n.data==="$?"||n.data==="$~"}function cs(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function Fh(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var a=function(){e(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),n._reactRetry=a}}function xe(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var os=null;function sm(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return xe(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function cm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function om(n,e,t){switch(e=Ur(t),n){case"html":if(n=e.documentElement,!n)throw Error(m(452));return n;case"head":if(n=e.head,!n)throw Error(m(453));return n;case"body":if(n=e.body,!n)throw Error(m(454));return n;default:throw Error(m(451))}}function vl(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);mi(n)}var _e=new Map,fm=new Set;function Cr(n){return typeof n.getRootNode=="function"?n.getRootNode():n.nodeType===9?n:n.ownerDocument}var Fe=E.d;E.d={f:$h,r:Ih,D:Ph,C:np,L:ep,m:tp,X:lp,S:ap,M:rp};function $h(){var n=Fe.f(),e=zr();return n||e}function Ih(n){var e=Jt(n);e!==null&&e.tag===5&&e.type==="form"?No(e):Fe.r(n)}var Aa=typeof document>"u"?null:document;function mm(n,e,t){var a=Aa;if(a&&typeof e=="string"&&e){var l=de(e);l='link[rel="'+n+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),fm.has(l)||(fm.add(l),n={rel:n,crossOrigin:t,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),kn(e,"link",n),Un(e),a.head.appendChild(e)))}}function Ph(n){Fe.D(n),mm("dns-prefetch",n,null)}function np(n,e){Fe.C(n,e),mm("preconnect",n,e)}function ep(n,e,t){Fe.L(n,e,t);var a=Aa;if(a&&n&&e){var l='link[rel="preload"][as="'+de(e)+'"]';e==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+de(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+de(t.imageSizes)+'"]')):l+='[href="'+de(n)+'"]';var r=l;switch(e){case"style":r=Na(n);break;case"script":r=Ea(n)}_e.has(r)||(n=N({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),_e.set(r,n),a.querySelector(l)!==null||e==="style"&&a.querySelector(bl(r))||e==="script"&&a.querySelector(xl(r))||(e=a.createElement("link"),kn(e,"link",n),Un(e),a.head.appendChild(e)))}}function tp(n,e){Fe.m(n,e);var t=Aa;if(t&&n){var a=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+de(a)+'"][href="'+de(n)+'"]',r=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ea(n)}if(!_e.has(r)&&(n=N({rel:"modulepreload",href:n},e),_e.set(r,n),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(xl(r)))return}a=t.createElement("link"),kn(a,"link",n),Un(a),t.head.appendChild(a)}}}function ap(n,e,t){Fe.S(n,e,t);var a=Aa;if(a&&n){var l=Wt(a).hoistableStyles,r=Na(n);e=e||"default";var i=l.get(r);if(!i){var s={loading:0,preload:null};if(i=a.querySelector(bl(r)))s.loading=5;else{n=N({rel:"stylesheet",href:n,"data-precedence":e},t),(t=_e.get(r))&&fs(n,t);var c=i=a.createElement("link");Un(c),kn(c,"link",n),c._p=new Promise(function(p,v){c.onload=p,c.onerror=v}),c.addEventListener("load",function(){s.loading|=1}),c.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Hr(i,e,a)}i={type:"stylesheet",instance:i,count:1,state:s},l.set(r,i)}}}function lp(n,e){Fe.X(n,e);var t=Aa;if(t&&n){var a=Wt(t).hoistableScripts,l=Ea(n),r=a.get(l);r||(r=t.querySelector(xl(l)),r||(n=N({src:n,async:!0},e),(e=_e.get(l))&&ms(n,e),r=t.createElement("script"),Un(r),kn(r,"link",n),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function rp(n,e){Fe.M(n,e);var t=Aa;if(t&&n){var a=Wt(t).hoistableScripts,l=Ea(n),r=a.get(l);r||(r=t.querySelector(xl(l)),r||(n=N({src:n,async:!0,type:"module"},e),(e=_e.get(l))&&ms(n,e),r=t.createElement("script"),Un(r),kn(r,"link",n),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function dm(n,e,t,a){var l=(l=$e.current)?Cr(l):null;if(!l)throw Error(m(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=Na(t.href),t=Wt(l).hoistableStyles,a=t.get(e),a||(a={type:"style",instance:null,count:0,state:null},t.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=Na(t.href);var r=Wt(l).hoistableStyles,i=r.get(n);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(n,i),(r=l.querySelector(bl(n)))&&!r._p&&(i.instance=r,i.state.loading=5),_e.has(n)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},_e.set(n,t),r||ip(l,n,t,i.state))),e&&a===null)throw Error(m(528,""));return i}if(e&&a!==null)throw Error(m(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Ea(t),t=Wt(l).hoistableScripts,a=t.get(e),a||(a={type:"script",instance:null,count:0,state:null},t.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(m(444,n))}}function Na(n){return'href="'+de(n)+'"'}function bl(n){return'link[rel="stylesheet"]['+n+"]"}function hm(n){return N({},n,{"data-precedence":n.precedence,precedence:null})}function ip(n,e,t,a){n.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=n.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),kn(e,"link",t),Un(e),n.head.appendChild(e))}function Ea(n){return'[src="'+de(n)+'"]'}function xl(n){return"script[async]"+n}function pm(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var a=n.querySelector('style[data-href~="'+de(t.href)+'"]');if(a)return e.instance=a,Un(a),a;var l=N({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(n.ownerDocument||n).createElement("style"),Un(a),kn(a,"style",l),Hr(a,t.precedence,n),e.instance=a;case"stylesheet":l=Na(t.href);var r=n.querySelector(bl(l));if(r)return e.state.loading|=4,e.instance=r,Un(r),r;a=hm(t),(l=_e.get(l))&&fs(a,l),r=(n.ownerDocument||n).createElement("link"),Un(r);var i=r;return i._p=new Promise(function(s,c){i.onload=s,i.onerror=c}),kn(r,"link",a),e.state.loading|=4,Hr(r,t.precedence,n),e.instance=r;case"script":return r=Ea(t.src),(l=n.querySelector(xl(r)))?(e.instance=l,Un(l),l):(a=t,(l=_e.get(r))&&(a=N({},t),ms(a,l)),n=n.ownerDocument||n,l=n.createElement("script"),Un(l),kn(l,"link",a),n.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(m(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Hr(a,t.precedence,n));return e.instance}function Hr(n,e,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,r=l,i=0;i<a.length;i++){var s=a[i];if(s.dataset.precedence===e)r=s;else if(r!==l)break}r?r.parentNode.insertBefore(n,r.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function fs(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function ms(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var Br=null;function ym(n,e,t){if(Br===null){var a=new Map,l=Br=new Map;l.set(t,a)}else l=Br,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(n))return a;for(a.set(n,null),t=t.getElementsByTagName(n),l=0;l<t.length;l++){var r=t[l];if(!(r[Ba]||r[Rn]||n==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var i=r.getAttribute(e)||"";i=n+i;var s=a.get(i);s?s.push(r):a.set(i,[r])}}return a}function gm(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function up(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(n=e.disabled,typeof e.precedence=="string"&&n==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function vm(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function sp(n,e,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=Na(a.href),r=e.querySelector(bl(l));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=Rr.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=r,Un(r);return}r=e.ownerDocument||e,a=hm(a),(l=_e.get(l))&&fs(a,l),r=r.createElement("link"),Un(r);var i=r;i._p=new Promise(function(s,c){i.onload=s,i.onerror=c}),kn(r,"link",a),t.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=Rr.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var ds=0;function cp(n,e){return n.stylesheets&&n.count===0&&Yr(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var a=setTimeout(function(){if(n.stylesheets&&Yr(n,n.stylesheets),n.unsuspend){var r=n.unsuspend;n.unsuspend=null,r()}},6e4+e);0<n.imgBytes&&ds===0&&(ds=62500*Lh());var l=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&Yr(n,n.stylesheets),n.unsuspend)){var r=n.unsuspend;n.unsuspend=null,r()}},(n.imgBytes>ds?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Rr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Yr(this,this.stylesheets);else if(this.unsuspend){var n=this.unsuspend;this.unsuspend=null,n()}}}var qr=null;function Yr(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,qr=new Map,e.forEach(op,n),qr=null,Rr.call(n))}function op(n,e){if(!(e.state.loading&4)){var t=qr.get(n);if(t)var a=t.get(null);else{t=new Map,qr.set(n,t);for(var l=n.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<l.length;r++){var i=l[r];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(t.set(i.dataset.precedence,i),a=i)}a&&t.set(null,a)}l=e.instance,i=l.getAttribute("data-precedence"),r=t.get(i)||a,r===a&&t.set(null,l),t.set(i,l),this.count++,a=Rr.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),r?r.parentNode.insertBefore(l,r.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(l,n.firstChild)),e.state.loading|=4}}var _l={$$typeof:nn,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function fp(n,e,t,a,l,r,i,s,c){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=si(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=si(0),this.hiddenUpdates=si(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=r,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function bm(n,e,t,a,l,r,i,s,c,p,v,S){return n=new fp(n,e,t,i,c,p,v,S,s),e=1,r===!0&&(e|=24),r=re(3,null,null,e),n.current=r,r.stateNode=n,e=Ki(),e.refCount++,n.pooledCache=e,e.refCount++,r.memoizedState={element:a,isDehydrated:t,cache:e},Fi(r),n}function xm(n){return n?(n=ra,n):ra}function _m(n,e,t,a,l,r){l=xm(l),a.context===null?a.context=l:a.pendingContext=l,a=it(e),a.payload={element:t},r=r===void 0?null:r,r!==null&&(a.callback=r),t=ut(n,a,e),t!==null&&(ne(t,n,e),Pa(t,n,e))}function Sm(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function hs(n,e){Sm(n,e),(n=n.alternate)&&Sm(n,e)}function jm(n){if(n.tag===13||n.tag===31){var e=wt(n,67108864);e!==null&&ne(e,n,67108864),hs(n,67108864)}}function Tm(n){if(n.tag===13||n.tag===31){var e=oe();e=ci(e);var t=wt(n,e);t!==null&&ne(t,n,e),hs(n,e)}}var Gr=!0;function mp(n,e,t,a){var l=_.T;_.T=null;var r=E.p;try{E.p=2,ps(n,e,t,a)}finally{E.p=r,_.T=l}}function dp(n,e,t,a){var l=_.T;_.T=null;var r=E.p;try{E.p=8,ps(n,e,t,a)}finally{E.p=r,_.T=l}}function ps(n,e,t,a){if(Gr){var l=ys(a);if(l===null)es(n,e,a,kr,t),Am(n,a);else if(pp(l,n,e,t,a))a.stopPropagation();else if(Am(n,a),e&4&&-1<hp.indexOf(n)){for(;l!==null;){var r=Jt(l);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var i=zt(r.pendingLanes);if(i!==0){var s=r;for(s.pendingLanes|=2,s.entangledLanes|=2;i;){var c=1<<31-ae(i);s.entanglements[1]|=c,i&=~c}we(r),(P&6)===0&&(jr=ee()+500,pl(0))}}break;case 31:case 13:s=wt(r,2),s!==null&&ne(s,r,2),zr(),hs(r,2)}if(r=ys(a),r===null&&es(n,e,a,kr,t),r===l)break;l=r}l!==null&&a.stopPropagation()}else es(n,e,a,null,t)}}function ys(n){return n=vi(n),gs(n)}var kr=null;function gs(n){if(kr=null,n=Zt(n),n!==null){var e=z(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=D(e),n!==null)return n;n=null}else if(t===31){if(n=q(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return kr=n,null}function zm(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pm()){case Os:return 2;case Ds:return 8;case wl:case nd:return 32;case Us:return 268435456;default:return 32}default:return 32}}var vs=!1,vt=null,bt=null,xt=null,Sl=new Map,jl=new Map,_t=[],hp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Am(n,e){switch(n){case"focusin":case"focusout":vt=null;break;case"dragenter":case"dragleave":bt=null;break;case"mouseover":case"mouseout":xt=null;break;case"pointerover":case"pointerout":Sl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":jl.delete(e.pointerId)}}function Tl(n,e,t,a,l,r){return n===null||n.nativeEvent!==r?(n={blockedOn:e,domEventName:t,eventSystemFlags:a,nativeEvent:r,targetContainers:[l]},e!==null&&(e=Jt(e),e!==null&&jm(e)),n):(n.eventSystemFlags|=a,e=n.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),n)}function pp(n,e,t,a,l){switch(e){case"focusin":return vt=Tl(vt,n,e,t,a,l),!0;case"dragenter":return bt=Tl(bt,n,e,t,a,l),!0;case"mouseover":return xt=Tl(xt,n,e,t,a,l),!0;case"pointerover":var r=l.pointerId;return Sl.set(r,Tl(Sl.get(r)||null,n,e,t,a,l)),!0;case"gotpointercapture":return r=l.pointerId,jl.set(r,Tl(jl.get(r)||null,n,e,t,a,l)),!0}return!1}function Nm(n){var e=Zt(n.target);if(e!==null){var t=z(e);if(t!==null){if(e=t.tag,e===13){if(e=D(t),e!==null){n.blockedOn=e,Ys(n.priority,function(){Tm(t)});return}}else if(e===31){if(e=q(t),e!==null){n.blockedOn=e,Ys(n.priority,function(){Tm(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Qr(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=ys(n.nativeEvent);if(t===null){t=n.nativeEvent;var a=new t.constructor(t.type,t);gi=a,t.target.dispatchEvent(a),gi=null}else return e=Jt(t),e!==null&&jm(e),n.blockedOn=t,!1;e.shift()}return!0}function Em(n,e,t){Qr(n)&&t.delete(e)}function yp(){vs=!1,vt!==null&&Qr(vt)&&(vt=null),bt!==null&&Qr(bt)&&(bt=null),xt!==null&&Qr(xt)&&(xt=null),Sl.forEach(Em),jl.forEach(Em)}function Lr(n,e){n.blockedOn===e&&(n.blockedOn=null,vs||(vs=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,yp)))}var Xr=null;function Mm(n){Xr!==n&&(Xr=n,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Xr===n&&(Xr=null);for(var e=0;e<n.length;e+=3){var t=n[e],a=n[e+1],l=n[e+2];if(typeof a!="function"){if(gs(a||t)===null)continue;break}var r=Jt(t);r!==null&&(n.splice(e,3),e-=3,yu(r,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function Ma(n){function e(c){return Lr(c,n)}vt!==null&&Lr(vt,n),bt!==null&&Lr(bt,n),xt!==null&&Lr(xt,n),Sl.forEach(e),jl.forEach(e);for(var t=0;t<_t.length;t++){var a=_t[t];a.blockedOn===n&&(a.blockedOn=null)}for(;0<_t.length&&(t=_t[0],t.blockedOn===null);)Nm(t),t.blockedOn===null&&_t.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],r=t[a+1],i=l[Jn]||null;if(typeof r=="function")i||Mm(t);else if(i){var s=null;if(r&&r.hasAttribute("formAction")){if(l=r,i=r[Jn]||null)s=i.formAction;else if(gs(l)!==null)continue}else s=i.action;typeof s=="function"?t[a+1]=s:(t.splice(a,3),a-=3),Mm(t)}}}function wm(){function n(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function bs(n){this._internalRoot=n}Vr.prototype.render=bs.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(m(409));var t=e.current,a=oe();_m(t,a,n,e,null,null)},Vr.prototype.unmount=bs.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;_m(n.current,2,null,n,null,null),zr(),e[Kt]=null}};function Vr(n){this._internalRoot=n}Vr.prototype.unstable_scheduleHydration=function(n){if(n){var e=qs();n={blockedOn:null,target:n,priority:e};for(var t=0;t<_t.length&&e!==0&&e<_t[t].priority;t++);_t.splice(t,0,n),t===0&&Nm(n)}};var Om=T.version;if(Om!=="19.2.4")throw Error(m(527,Om,"19.2.4"));E.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(m(188)):(n=Object.keys(n).join(","),Error(m(268,n)));return n=C(e),n=n!==null?K(n):null,n=n===null?null:n.stateNode,n};var gp={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:_,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kr.isDisabled&&Kr.supportsFiber)try{Ua=Kr.inject(gp),te=Kr}catch{}}return zl.createRoot=function(n,e){if(!j(n))throw Error(m(299));var t=!1,a="",l=Ro,r=qo,i=Yo;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(r=e.onCaughtError),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=bm(n,1,!1,null,null,t,a,null,l,r,i,wm),n[Kt]=e.current,ns(n),new bs(e)},zl.hydrateRoot=function(n,e,t){if(!j(n))throw Error(m(299));var a=!1,l="",r=Ro,i=qo,s=Yo,c=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError),t.formState!==void 0&&(c=t.formState)),e=bm(n,1,!0,e,t??null,a,l,c,r,i,s,wm),e.context=xm(null),t=e.current,a=oe(),a=ci(a),l=it(a),l.callback=null,ut(t,l,a),t=a,e.current.lanes=t,Ha(e,t),we(e),n[Kt]=e.current,ns(n),new Vr(e)},zl.version="19.2.4",zl}var qm;function Qp(){if(qm)return xs.exports;qm=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(T){console.error(T)}}return o(),xs.exports=kp(),xs.exports}var Lp=Qp();const Xp={siteTitle:"Aitenry · 写代码，也写生活",navigation:{home:"首页",diaries:"日记",articles:"文章",photos:"相册",reading:"书单",tools:"工具箱",search:"搜索",typeToSearch:"输入关键词，搜索文章与日记…",startTypingToSearch:"开始输入以搜索",noArticlesFound:"没有找到相关内容",tryADifferentSearchTerm:"换个关键词试试",toggleTheme:"切换主题",skip:"跳到主内容",kbdHint:"↑↓ 选择 · ⏎ 打开 · ESC 关闭"},notFound:{title:"页面不存在",desc:"你访问的页面不存在或已被移除。",back:"返回首页"},common:{back:"返回",copy:"复制",copied:"已复制",copyCode:"复制代码",publishedOn:"发布于",words:"字",minRead:"分钟",backToArticles:"返回文章",backToDiaries:"返回日记",readMore:"阅读全文",readDiary:"阅读日记",backToTop:"回到顶部",prev:"上一篇",next:"下一篇",tableOfContents:"目录",all:"全部",reading:"阅读进度"},articleNotFound:{title:"文章不存在",desc:"这篇文章可能已被移除，或链接有误。",back:"返回文章"},diaryNotFound:{title:"日记不存在",desc:"这篇日记可能已被移除，或链接有误。",back:"返回日记"},home:{headline1:"写代码，",headline2:"也写生活",roles:"全栈开发者 · 产品设计师 · 开源贡献者",nowPrefix:"现在：正在构建",nowTarget:"RytenBench",ctaArticles:"阅读文章",ctaProjects:"查看项目",statsArticles:"篇文章",statsDiaries:"篇日记",statsProjects:"开源项目",statsSkills:"项技术栈",scroll:"向下滚动",marquee:["全栈开发","AI 应用","开源","TypeScript","Java","Vue","写作","设计","阅读","折腾","咖啡","凌晨"]},about:{eyebrow:"关于",title:"关于我",meta:["坐标 · 中国","状态 · 持续构建中","现在 · RytenBench"],desc1:"我是一名专注于 AI 与 Web 技术融合的开发者，正在构建智能系统与 AI 驱动的应用。相信技术能创造更美好的未来，也相信代码之外还有生活。",desc2:"热衷探索技术前沿，关注 AI 在信息管理领域的落地。注重代码质量与用户体验，追求简单而高效的解决方案——这也是我写每一行代码的标准。",quote:"衡量生命的尺度是思想和行为，而不是时间。",tags:["AI 应用","Web 全栈","开源","设计"]},skills:{eyebrow:"技术栈",title:"技术栈"},projects:{eyebrow:"项目",title:"开源项目",iimsDescription:"AI 驱动的智能信息管理平台（已被收购）",rytenDescription:"轻量级个人 AI 工作台",viewProject:"查看项目",statusActive:"开发中",statusAcquired:"已收购 · 停止更新"},articles:{eyebrow:"文章",title:"文章",total:"篇"},diaries:{eyebrow:"日记",title:"日记",total:"篇"},photos:{eyebrow:"相册",title:"照片",total:"张",all:"全部",travel:"旅行",pet:"宠物",lightbox:"照片查看器",close:"关闭",prev:"上一张",next:"下一张",kbdHint:"← → 切换 · ESC 关闭",featured:"精选",autoplayHint:"悬停暂停 · 点击查看",viewHint:"查看大图",statPhotos:"张照片",statSeries:"个系列",statShotOn:"拍摄于"},reading:{eyebrow:"书单",title:"在读的书",total:"本",statusReading:"在读",statusRead:"已读",statusWant:"想读"},tools:{eyebrow:"工具箱",title:"常用工具",total:"件",visit:"访问"},footer:{eyebrow:"未完待续",closing:"保持好奇，继续折腾。",rights:"保留所有权利"}},Vp={siteTitle:"Aitenry · Write code, live a life",navigation:{home:"Home",diaries:"Diaries",articles:"Articles",photos:"Photos",reading:"Reading",tools:"Toolbox",search:"Search",typeToSearch:"Search articles & diaries…",startTypingToSearch:"Start typing to search",noArticlesFound:"Nothing found",tryADifferentSearchTerm:"Try another keyword",toggleTheme:"Toggle theme",skip:"Skip to content",kbdHint:"↑↓ navigate · ⏎ open · ESC close"},notFound:{title:"Page not found",desc:"The page you are looking for does not exist or has been removed.",back:"Back to Home"},common:{back:"Back",copy:"Copy",copied:"Copied",copyCode:"Copy code",publishedOn:"Published on",words:"words",minRead:"min",backToArticles:"Back to Articles",backToDiaries:"Back to Diaries",readMore:"Read more",readDiary:"Read diary",backToTop:"Back to top",prev:"Previous",next:"Next",tableOfContents:"Contents",all:"All",reading:"Reading"},articleNotFound:{title:"Article not found",desc:"This article may have been removed, or the link is broken.",back:"Back to Articles"},diaryNotFound:{title:"Diary not found",desc:"This diary may have been removed, or the link is broken.",back:"Back to Diaries"},home:{headline1:"Write code,",headline2:"live a life",roles:"Full-Stack Developer · Product Designer · Open-Source Contributor",nowPrefix:"NOW: Building",nowTarget:"RytenBench",ctaArticles:"Read Articles",ctaProjects:"View Projects",statsArticles:"Articles",statsDiaries:"Diaries",statsProjects:"Projects",statsSkills:"Skills",scroll:"Scroll",marquee:["FULL-STACK","AI APPS","OPEN SOURCE","TYPESCRIPT","JAVA","VUE","WRITING","DESIGN","READING","HACKING","COFFEE","MIDNIGHT"]},about:{eyebrow:"About",title:"About Me",meta:["Location · China","Status · Building","Now · RytenBench"],desc1:"A developer focused on blending AI with the web, building intelligent systems and AI-powered applications. I believe technology can create a better future — and that there is more to life than code.",desc2:"I explore the technical frontier, especially how AI lands in information management. I care about code quality and user experience, always chasing simple yet efficient solutions.",quote:"Life is measured by thought and action, not by time.",tags:["AI Apps","Web Full-Stack","Open Source","Design"]},skills:{eyebrow:"Stack",title:"Tech Stack"},projects:{eyebrow:"Projects",title:"Open Source",iimsDescription:"AI-powered intelligent information management platform (acquired)",rytenDescription:"Lightweight personal AI workbench",viewProject:"View project",statusActive:"Active",statusAcquired:"Acquired"},articles:{eyebrow:"Articles",title:"Articles",total:"TOTAL"},diaries:{eyebrow:"Diaries",title:"Diaries",total:"TOTAL"},photos:{eyebrow:"Gallery",title:"Photos",total:"PHOTOS",all:"All",travel:"Travel",pet:"Pets",lightbox:"Photo viewer",close:"Close",prev:"Previous",next:"Next",kbdHint:"← → navigate · ESC close",featured:"Featured",autoplayHint:"Hover to pause · Click to view",viewHint:"View Large",statPhotos:"PHOTOS",statSeries:"SERIES",statShotOn:"SHOT ON"},reading:{eyebrow:"Reading",title:"Reading List",total:"BOOKS",statusReading:"Reading",statusRead:"Read",statusWant:"To Read"},tools:{eyebrow:"Toolbox",title:"Toolbox",total:"TOOLS",visit:"Visit"},footer:{eyebrow:"TO BE CONTINUED",closing:"Stay curious, keep building.",rights:"All rights reserved"}},Kp=()=>(navigator.language||navigator.userLanguage||"zh").startsWith("zh")?"zh":"en";Sp.use(jp).init({resources:{zh:{translation:Xp},en:{translation:Vp}},lng:Kp(),fallbackLng:"zh",interpolation:{escapeValue:!1}});const Zp="modulepreload",Jp=function(o){return"/"+o},Ym={},Km=function(T,x,m){let j=Promise.resolve();if(x&&x.length>0){let Y=function(C){return Promise.all(C.map(K=>Promise.resolve(K).then(N=>({status:"fulfilled",value:N}),N=>({status:"rejected",reason:N}))))};document.getElementsByTagName("link");const D=document.querySelector("meta[property=csp-nonce]"),q=D?.nonce||D?.getAttribute("nonce");j=Y(x.map(C=>{if(C=Jp(C),C in Ym)return;Ym[C]=!0;const K=C.endsWith(".css"),N=K?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${C}"]${N}`))return;const A=document.createElement("link");if(A.rel=K?"stylesheet":Zp,K||(A.as="script"),A.crossOrigin="",A.href=C,q&&A.setAttribute("nonce",q),document.head.appendChild(A),K)return new Promise((I,cn)=>{A.addEventListener("load",I),A.addEventListener("error",()=>cn(new Error(`Unable to preload CSS for ${C}`)))})}))}function z(D){const q=new Event("vite:preloadError",{cancelable:!0});if(q.payload=D,window.dispatchEvent(q),!q.defaultPrevented)throw D}return j.then(D=>{for(const q of D||[])q.status==="rejected"&&z(q.reason);return T().catch(z)})},Wp='## 分支命名前缀及含义\r\n\r\n| 前缀          | 全称            | 用途             | 示例                                              |\r\n|-------------|---------------|----------------|-------------------------------------------------|\r\n| `feat/`     | feature       | 新功能开发          | `feat/user-auth`, `feat/payment-gateway`        |\r\n| `fix/`      | fix           | Bug 修复         | `fix/login-error`, `fix/null-pointer`           |\r\n| `release/`  | release       | 版本发布准备         | `release/v2.1.0`, `release/2024-q1`             |\r\n| `hotfix/`   | hotfix        | 紧急线上修复         | `hotfix/prod-crash`, `hotfix/security-patch`    |\r\n| `refactor/` | refactor      | 代码重构（不改功能）     | `refactor/api-client`, `refactor/db-layer`      |\r\n| `style/`    | style         | 代码格式调整（空格、分号等） | `style/lint-fix`, `style/format-code`           |\r\n| `docs/`     | documentation | 文档更新           | `docs/readme-update`, `docs/api-docs`           |\r\n| `test/`     | test          | 测试相关           | `test/unit-tests`, `test/e2e-coverage`          |\r\n| `chore/`    | chore         | 构建/工具/依赖更新     | `chore/upgrade-deps`, `chore/ci-config`         |\r\n| `perf/`     | performance   | 性能优化           | `perf/query-optimization`, `perf/image-loading` |\r\n| `ci/`       | ci/cd         | CI/CD 配置       | `ci/github-actions`, `ci/deployment-pipeline`   |\r\n| `build/`    | build         | 构建系统/编译相关      | `build/webpack-config`, `build/dockerfile`      |\r\n\r\n---\r\n\r\n## 实际工作流示例\r\n\r\n### 开发新功能（Jira 集成）\r\n\r\n```bash\r\n# 1. 同步主干\r\ngit checkout main && git pull\r\n\r\n# 2. 创建分支（含任务 ID）\r\ngit checkout -b feat/PROJ-456-add-search-bar\r\n\r\n# 3. 开发并提交（提交信息也用相同规范）\r\ngit commit -m "feat(search): add keyword search bar"\r\ngit commit -m "test(search): add unit tests for search"\r\n\r\n# 4. 推送并创建 PR\r\ngit push -u origin feat/PROJ-456-add-search-bar\r\n# → GitHub/GitLab 会自动识别类型并打标签\r\n```\r\n\r\n### 紧急线上修复\r\n\r\n```bash\r\ngit checkout main && git pull\r\ngit checkout -b fix/PROJ-789-payment-failure\r\n\r\n# 修复后提交\r\ngit commit -m "fix(payment): handle null response from gateway"\r\n\r\n# PR 到 main，快速审批合并\r\ngit push origin fix/PROJ-789-payment-failure\r\n```\r\n\r\n### 准备发布\r\n\r\n```bash\r\n# 从 main 创建发布分支\r\ngit checkout main && git pull\r\ngit checkout -b release/v2.1.0\r\n\r\n# 进行最后测试、更新版本号、CHANGELOG\r\ngit commit -m "chore(release): bump version to 2.1.0"\r\ngit commit -m "docs(changelog): update for v2.1.0"\r\n\r\n# 合并到 main 并打 Tag\r\ngit checkout main\r\ngit merge --no-ff release/v2.1.0\r\ngit tag -a v2.1.0 -m "Release v2.1.0"\r\ngit push origin main --tags\r\n\r\n# （可选）合并到 develop（如果使用 Git Flow）\r\n```\r\n\r\n---',Fp=`## #规范代码格式\r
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
`,Pp=`## 从 0.1 到 0.2.1

RytenBench 是我给自己写的 AI 工作台：一个 Electron 桌面应用，把文档、知识库、待办、知识图谱、Agent 会话和插件中心放进同一个窗口。0.1 的时候它更像一个功能样板间——每个模块都能点开，但彼此之间没有真正的骨架。0.2.1 是一次彻底的重排。

这一版最重要的不是新增了哪个页面，而是把边界重新划了一次：Notes、AI 助手、插件中心成为三个核心面，其余能力全部下沉成插件；插件中心接上 Lattice 平台之后，插件第一次可以发布、安装、跨设备同步，也可以把源码拉到本地，在对话里让模型直接改。

版本号 0.2.1，今天发布。

## 版本与定位

| 项目 | 内容 |
| --- | --- |
| 版本 | 0.2.1（2026-11-22） |
| 形态 | Electron 桌面应用，Windows / macOS / Linux |
| 定位 | 文档 + 知识库 + 待办 + 知识图谱 + Agent 工作台 + 插件中心 |
| 核心界面 | Notes（Library）、AI 助手、插件中心 |
| 仓库 | [Aitenry/RytenBench](https://github.com/Aitenry/RytenBench) |

README 里的定位写得很直接：**三个核心面是 core features，不是插件**。Notes 和 AI 助手的代码就在 \`src/main/**\` 与 \`src/renderer/src/**\` 里，注册普通的 \`harness:*\` / \`notes:*\` 命名空间，通过 \`window.api.system\` 访问；插件中心注册核心 \`lattice:*\` 命名空间，走 \`window.api.lattice\`。除此之外的一切——路由、菜单、设置页、模型 provider、IPC 通道、AI 工具——都由插件提供，可以随时启用、停用、卸载。

## 技术栈

| 层 | 技术 | 说明 |
| --- | --- | --- |
| 框架 | Electron 44 / electron-vite 6 | 跨平台桌面外壳 |
| 构建 | Vite 8 / TypeScript 5.9 | 主进程、preload、渲染进程三份构建 |
| UI | React 19 / Ant Design 6 / Tailwind CSS 4 | 组件库 + 原子样式 |
| 路由 | React Router 7（Hash 路由） | 桌面端无需服务端回退 |
| 文档编辑器 | TipTap 3 + tiptap-markdown | 所见即所得与 Markdown 双向转换 |
| 代码编辑器 | CodeMirror 6 | 工作区文件与 diff 审阅 |
| Agent 运行时 | LangChain 1.5 + LangGraph 1.4 | 流式对话、工具、子代理、工作流 |
| 数据库 | PGlite 0.5 + Drizzle ORM 0.45 | PostgreSQL in WebAssembly，本地单机 |
| 图谱与渲染 | ECharts 6 / Mermaid 11 / KaTeX | 知识图谱、图表与公式 |
| 国际化 | i18next 26 + react-i18next | 中英文运行时切换 |
| 打包 | electron-builder 26 | NSIS / DMG / AppImage & DEB |

版本取自 0.2.1 的 \`package.json\` 与 README 徽章，不是凭印象写的。

## Notes：文档空间

### Dashboard 与文档树

打开 Notes 先看到的是一个 Dashboard：按时间问候、最近文档、未完成待办、逾期计数，以及进入文档树的快捷入口。文档与目录是层级树结构，树内搜索同时覆盖文档、待办和知识库，支持创建、导入、删除与归档。

文档、知识库（连带图谱）、待办和模型 provider 属于全局数据，所有工作区共享；切换或删除工作区不会影响它们。

### 所见即所得编辑器

编辑器基于 TipTap v3，配合 tiptap-markdown 做双向转换：

- \`/\` 唤出块菜单，表格、任务列表、代码块（带语法高亮）、KaTeX 公式和 Mermaid 图都能直接插入，Mermaid 支持缩放与平移；
- MDX 的 \`import\` / \`export\` / JSX 在编辑和预览里都原样保留，不会被 Markdown 序列化吃掉；
- 粘贴或拖入图片会即时压缩：截图保持 PNG，其他格式转 JPEG q0.85，GIF 直通；
- 防抖自动保存 + \`Ctrl+S\`、保存状态提示、面包屑，以及随文档滚动高亮的 outline 面板。

每篇文档还带标题、摘要、标签和自定义属性。

### 导入、导出与知识库

- 导入支持 \`txt\` / \`md\` / \`docx\` / \`html\`：DOCX 走 mammoth，HTML 正文用 Readability 抽取，两者统一转成 Markdown；导出回 Markdown。
- 知识库是带嵌套目录树的 wiki，有摘要、标签和封面图。
- 文档通过多对多模型挂进目录，同一篇文档可以同时属于多个知识库；归档对话框可以把它直接移进指定目录。

### 待办与知识图谱

待办有优先级、状态、分类和 Markdown 正文，任务之间可以建立依赖图，Notes 视图右侧有独立的待办面板。

知识图谱是 Notes 里最重的一块：

1. 按标题感知分块（heading-aware chunking）；
2. 让配置好的模型抽取实体与关系，LLM 调用带缓存；
3. 跨块做实体合并，可选 gleaning 二次扫描补漏；
4. 新文档可以增量追加到已有图谱。

结果渲染在 ECharts 画布上，带实体详情面板和持久化的节点位置，构建进度以浮层实时显示。并发、块大小、gleaning 阈值以及图模型 / 嵌入模型都在 Settings → Graph 里配置。

## AI 助手

### 一次对话里有什么

每个工作区绑定一个真实目录，会话（topic）、消息、子代理配置和记忆都按工作区隔离。对话本身是流式的：

- token 按打字机节奏渲染，reasoning（思考）单独展示，工具调用以卡片呈现并可展开看详情；
- 每轮结束有 usage 面板：provider / model、缓存与未缓存输入、缓存读取与写入、输出、reasoning 占比、调用次数；
- 输入区支持文件引用 chip、拖拽或粘贴图片（会先校验所选模型有没有视觉能力），以及消息队列——运行中再发消息会停在 dock 里，可以编辑、删除或立即注入当前轮。

### 目标、子代理与工作流

长任务可以挂一个持久化的目标：goal bar 显示 active / paused / blocked / complete 与轮次进度，自动续跑会作为独立轮次出现在对话记录里。

子代理是命名的，有自己的 system prompt、工具选择和记忆目录，主代理通过 task 工具委派。后台代理并行执行，状态按钮汇总 running / completed / failed / stopped 的运行情况。

workflow 工具更激进一点：模型写一段 JavaScript 编排脚本，顶层 \`await\`，用 \`agent\` / \`pipeline\` / \`parallel\` / \`phase\` / \`log\` / \`args\` 这些钩子把工作分发给大量一次性子代理。脚本跑在 \`node:vm\` 沙箱里，没有文件系统、网络和定时器，并发数与总代理数都有上限。

### 三层记忆与上下文压缩

上下文压缩有两套机制配合：回放历史时先跑一次零成本的 tool-result pruner，再由 LLM 摘要把最旧的对话折成结构化 checkpoint，按 topic 持久化，直到压缩边界推进才重新生成。

记忆用的是移植进来的 Mnemon 三层模型：

| 层 | 内容 | 何时可见 |
| --- | --- | --- |
| Runtime Memory | 用户画像 + 项目工作记忆，投影为 \`USER.md\` / \`MEMORY.md\` | 每轮注入 prompt |
| Project Documents | Markdown 项目档案，分 active / archived | 检索命中时 |
| Memory Spaces | 图关系 + 深召回，每个空间一个 PGlite 数据库 | 召回时 |

模型侧有 13 个 \`mnemon_*\` 工具，配置在 More → Memory。

### 文件、变更审阅与沙箱

工作区文件有文件浏览器和 CodeMirror 6 编辑器：Markdown 可在富文本与源码间切换，支持语言模式、搜索、折叠、自动换行和光标/选区状态。磁盘变化实时反映，如果文件在未保存时被外部改动会警告。

Agent 的每次写入都会记录：磁盘上的 before-image 快照加单文件变更历史。diff 视图支持逐 hunk 的 Keep / Revert，也支持 Keep all / Revert all；还能只看历史版本，不会冲掉待审内容。

命令执行全部经过沙箱，三档权限模式：

| 模式 | 含义 |
| --- | --- |
| \`read-only\` | 只读 |
| \`workspace-write\` | 默认，只允许写工作区 |
| \`danger-full-access\` | 全权限 |

\`execute\` 工具会把命令包进 OS 级沙箱：Windows 用受限令牌 + capability SID，Linux 用自建的 Landlock 启动器（装了 \`bwrap\` 就用 \`bwrap\`），macOS 用系统 \`sandbox-exec\`。越界写入被内核拒绝，以 \`[sandbox: …]\` 标记回给模型；没有可用后端时命令直接不执行，不做无沙箱兜底。高风险命令先给审批；被拒的调用可以用窄一级的模式重试一次。

### 失败恢复

模型请求失败时会弹恢复对话框：换一个已配置的模型，从中断点继续。prompt 不重发，已完成的工具调用不重跑。

## 插件中心：接上 Lattice

### 账号与会话

登录是可选的，\`/login\` 是唯一一个全窗口路由。游客状态下 assistant、Library 和本地插件安装都能用；hub 目录、发布和跨设备同步才需要 Lattice 账号。

会话这块做得比较克制：

- 「记住我」只存用户名和服务器地址，不存密码；
- access token 只放在内存里；refresh token 持久化，\`safeStorage\` 可用时走 OS keystore 加密，不可用时明文落盘并打日志警告；
- refresh token 绑定签发节点，换服务器即丢弃旧会话；
- 启动时恢复并刷新会话：refresh 被拒就登出，网络失败则保留会话，离线启动不会把人踢下线；
- 登录会注册 per-install 的设备指纹和设备名。

登录页的高级选项里可以改服务器地址，默认指向本地开发节点 \`http://127.0.0.1:8080\`；\`RB_LATTICE_URL\` 环境变量可以覆盖并锁定这个地址。

### 目录、版本与发布

hub 目录里每个插件显示版本、作者、标签、下载量、安装状态和 source 标记。搜索匹配名称、ID、描述、分类、作者和标签，分类筛选可以再收窄。卡片上直接安装或更新，「Update all」逐个升级，单个失败不会中断其余。

版本历史列出每个版本的大小、源码大小、发布日期和 changelog：可以直接安装旧版本，把某台机器钉在指定版本；也能下载安装包或源码包，下载前校验 checksum。插件的 README 会渲染在详情页。

发布有三条路：

1. 发布插件包文件夹或 \`.zip\`；
2. 从本地源码目录直接发新版本，只填版本号和 changelog；
3. 导入一个文件夹批量发布里面的插件目录（单插件、插件仓库、\`dist/<id>\` 布局都认）。

打包 → 元数据 → 字节，三个阶段各有进度。谁能发布由平台决定，客户端没有单独的 admin 模式。

### 源码落盘与跨设备同步

安装带源码的版本时，插件源码会解压到插件工作间的存储路径（回退到 \`userData/plugin-sources\`），写一个 \`source.json\` 标记；替换前会备份用户改过的源码。

「Edit in chat」会把这个源码目录作为插件工作区和会话打开，模型可以直接改——改完再 \`republish\` 成新版本。建不了会话时它就只打开目录并说明原因。

同步的边界很清楚：

- 只同步安装记录（版本、启用状态）和每个插件的状态文件 \`userData/plugin-state/<id>.json\`（≤256 KiB）；
- 工作区文件、聊天记录、笔记和数据库永不上传；
- 启动和登录后各拉取一次，插件变化 5 秒后推送，另有手动「Sync now」；
- Auto-restore 默认开启，换机或重装后按安装记录把插件补齐，失败按插件粒度逐条报告；
- \`data_rev\` 两边都变时记 409 冲突，只记录不覆盖，对话框里选本地或云端；hub 里已下架的孤儿记录保留本地文件和数据。

渲染进程不直接发 HTTP：主进程持有会话，只暴露类型化的 \`lattice:*\` 调用，token 不进渲染进程。

### 插件宿主契约

插件包在磁盘上是这个形状：

\`\`\`text
<id>/
  plugin.json            id / name / version / description / icon / entry
  main.cjs               主进程入口（install(ctx)）
  renderer.mjs           渲染进程入口（default { manifest, install(ctx) }）
  chunk-*.mjs            懒加载分块
  plugin.css             可选样式
\`\`\`

打包前源码的布局则是 \`manifest.ts\` + \`main/{index,ipc,db,services}\` + \`renderer/{plugin,api,Index,components,hooks,utils}\` + \`shared\` + \`locales\`。\`pnpm build:plugins\` 把 \`scripts/build-plugins.mjs\` 里列出的插件打成可加载的磁盘包。

宿主注入共享实例，插件不重复打包数据库、React 或 i18n：主进程侧 \`globalThis.__RB_HOST_RESOLVE__\` 解析 21 个 host 模块入口，渲染进程侧 \`plugin://host/ui.js\` 暴露 15 个 host UI 模块和 8 个 vendored 库。

IPC 通道统一命名成 \`plugin:<id>:<channel>\`，宿主校验归属、拒绝重复，加载或卸载时把权威通道列表推给 preload 白名单。可用的渲染槽位有 \`route\`、\`menu\`、\`settingsSection\`、\`appProvider\`、\`globalComponent\`、\`api\`、\`i18n\`、\`events\`、\`storage\`。

生命周期是可逆的：install 返回 dispose 函数，effect 按 LIFO 回滚，停用即卸载路由、菜单、设置页、provider、IPC 通道、事件通道、i18n 资源和 AI 工具。contribution points 让插件之间可以互相扩展而不互相 import——Notes 就是把文档、wiki、待办、图谱工具通过 \`harness.tool\` 交给模型的。

应用本身不带任何插件，全新安装的插件注册表是空的；\`task-planner\` 和 \`music-player\` 都发布在 Lattice 上，从 hub 或本地包安装。

## 模型与协议

| 协议 | 备注 |
| --- | --- |
| OpenAI | 同时也是任何 OpenAI 兼容 API 的回退 |
| Anthropic | Claude |
| DeepSeek | 含 reasoning 支持 |
| Google Gemini / Vertex AI | Generative Language API / Google Cloud |
| Mistral、Ollama、OpenRouter、xAI | 官方或本地模型 |
| AWS Bedrock / Cloudflare Workers AI | 云平台托管模型 |
| 自定义 OpenAI / Anthropic 兼容端点 | 任意 \`/v1/chat/completions\` 形状 |

API Key 用 AES-256-GCM 加密，密钥与机器绑定。模型 ID 输入时会匹配内置的 \`models-profile.json\`，自动补全官方名称、上下文窗口、最大输出和能力标记；没收录的可以手填。也可以从任意 OpenAI 兼容端点 \`GET /v1/models\` 拉取模型批量添加。

默认聊天模型和默认嵌入模型分开配置，支持收藏、temperature / top-p / top-k、thinking 模式、图像输入、上下文窗口、最大输出，以及每轮对话的工具调用轮数。

## 外壳、启动与发布

- **原生窗口**：Windows 上是普通的系统窗口，原生标题栏带图标、应用名和最小化 / 最大化 / 关闭，浅色 / 深色会同步到系统标题栏和 DWM 边框；macOS 用 \`titleBarStyle: hiddenInset\` 加交通灯和一条自绘的 App / Edit 菜单条；Linux 用原生边框。
- **系统页面**：侧边栏 + 内容区。\`/harness\`（默认）、\`/notes\`、\`/plugins\`、\`/plugins/:pluginId\`、\`/more/:tab\`，\`/login\` 全窗口。
- **天气**：Open-Meteo + IP 定位，主进程缓存，通过 \`window.api.weather\` 暴露。
- **设置**：General（界面语言、主题、托盘、锁屏）、Models、Graph、System。插件管理在插件仓库的详情页。
- **本地化与主题**：中英文运行时切换；light / dark / auto，auto 按 6:00–18:00 切。
- **锁屏与托盘**：6 位数字密码锁屏；关窗可常驻托盘，单实例行为会聚焦已有窗口。
- **启动**：主窗口立刻创建并显示启动 splash（吉祥物、当前任务、进度），初始化完成后淡出；初始化失败在 splash 上报错，而不是留一个白窗。
- **故障处理**：renderer error boundary 提供 reload；渲染进程崩溃会重建主窗口；Crashpad 报告只落在本地 \`userData/Crashpad/reports\`，从不上传；PGlite 打不开时可以备份并从空库恢复。
- **发布**：版本从提交消息推导——\`fix(...)\` 是 patch、\`feat(...)\` 是 minor、\`BREAKING CHANGE:\` / \`feat!:\` 是 major，\`[release:*]\` 可覆盖；开发分支按版本命名，tag 带 \`v\` 前缀。三平台产物齐全、且打包后的沙箱通过 self-check，才真正发布；发布成功后自动提交 \`chore(release): <version> [skip ci]\` 回 main。
- **存储**：\`userData/RytenBenchDB\` 单 PGlite 集群；Drizzle schema 是 DDL 唯一来源，迁移生成到 \`drizzle/\` 启动时应用；工作区数据放 \`<memoryPath>/workspace-<id>/…\`，tool-result 详情和文件历史放 \`userData\`，不污染用户工作区。

## 现状

0.2.1 今天发布。从 0.1 走到这里，最大的收获不是功能列表变长，而是终于知道哪些能力该做进核、哪些该交出去做插件。边界划清之后，后面每加一个功能都轻松很多。

还有几件事没做完：应用本身不带内置插件，fresh install 的注册表是空的；hub 的发布和同步需要真实 Lattice 节点；沙箱在三个平台上的构建依赖各自的本地工具链，CI 里只跑打包后的 self-check。这些边界都写在 README 里，不藏着。

代码在 [github.com/Aitenry/RytenBench](https://github.com/Aitenry/RytenBench)。
`,ny='## 一个不绑定业务语义的消息平台\n\nLattice 是 RytenBench 插件中心背后的平台，也是我最近主要在写的东西。\n\n它想解决的问题很朴素：让任意格式的消息，通过任意协议，可靠地从一端到另一端；平台本身不理解业务，只负责把消息送到。业务语义交给客户端和插件，服务端统一处理"消息信封"。\n\n它由三部分组成：一个 Rust 单二进制平台节点、一个 React 管理控制台，以及一套能直接上生产的部署资产。仓库当前版本 0.5.0，设计文档走到 v0.18——八份文档，所有跨文档的取值约定集中在设计方案的 §17。\n\n## 组成与目录\n\n| 部分 | 技术 | 说明 |\n| --- | --- | --- |\n| 平台节点 | Rust / axum 0.7 / tokio / sqlx / redis | `crates/lattice-node`：接入 + 管道 + 路由 + 存储 + 媒体 + 管理 API |\n| 核心库 | Rust | `crates/lattice-core`：Envelope、frame、ID、key |\n| 插件库 | Rust + wasmtime | `crates/lattice-plugins`：格式适配插件与 WASM 宿主 |\n| 控制台 | React 18 + TypeScript + Ant Design 5 + Vite 5 | `web/`：中英文双语 |\n| 部署 | Docker Compose / Helm / 生产组件 | `deploy/`：dev、ha、Patroni + etcd、NATS、MinIO、TLS、备份 |\n| 契约 | OpenAPI 3.1 / proto | `openapi/`、`proto/` |\n| CI | rust / web / helm / observability | `.github/workflows/` |\n\n平台节点是单二进制的：起一个进程，里面同时是 REST / WS / gRPC / MQTT 的接入层、消息管道、在线路由、离线补投、媒体面和管理 API。中间件——PostgreSQL、Redis、NATS、MinIO——都在进程外。\n\n## 多协议接入\n\n| 协议 | 实现 | 状态 |\n| --- | --- | --- |\n| REST + SSE | axum 0.7，93 个 HTTP 操作 | 默认编译 |\n| WebSocket | 同端口升级，13 个命令帧 | 默认编译 |\n| gRPC | tonic 0.12，`NodeInternal` 四方法 | 默认编译 |\n| MQTT | 手写 3.1.1 / 5 子集，TLS / mTLS | 默认编译 |\n| QUIC | quinn + TLS 1.3 + 私有 TLV | `quic` feature，默认关闭 |\n| WebTransport | 浏览器 HTTP/3 入口，桥接到本地 QUIC | `webtransport` feature，依赖 `quic` |\n\nREST、WS、gRPC、MQTT 是默认编译的；QUIC 和 WebTransport 是可选 feature，不启用时对应的依赖根本不参与编译。这个取舍我很喜欢：不假装所有协议都同等成熟，边界写在 Cargo feature 里。\n\ngRPC 的四个方法分别是 `Route`、`FetchChunks`、`Heartbeat`、`WatermarkSync`，配置里可以给 `[grpc]` 填 mTLS 证书、私钥和客户端 CA；全空时就是明文开发模式，并在启动时打 WARN。\n\n## 消息管道\n\n所有消息统一封装成 Envelope——`id`、`conv_id`、`seq`、`sender`、`checksum`、payload 等字段——平台只按定位字段路由。\n\n- **幂等**：逻辑消息用 `id`，分片用 `<id>.c<i>` 各自作为幂等键。热层是 Redis `dedup:` SETNX + TTL，冷层是 PG `message_dedup` 唯一约束；默认去重窗口 24h，`ttl_seconds = 0`（永不过期）的消息，去重行随消息一起保留。\n- **分片**：REST 请求体内联上限 1MB，超过 1MB 要求改走 WS 或分片；分片阈值 32MB，大对象落 MinIO，消息只留 `payload_ref`。\n- **在线路由**：默认投递到该用户的所有在线设备；指定 `route.to_devices` 时按设备定向，不复制多份存储。\n- **离线补投**：分用户级、设备级、topic 级三种 pending 队列，score 是 `seq`，设备上线即按序补投。投递 10s 未 ACK 按 1 / 2 / 4 / 8 / 16s 退避重投，5 次后进死信队列，可人工重放。\n- **顺序**：同一会话内 Redis `INCR seq:{conv}` 保证单调递增；每 30s 把水位落 PG `conv_seq_watermark`，Redis 主从切换后按 `max(Redis, PG) + 1` 续发。跨会话的全局顺序不做承诺。\n- **本地 WAL**：PG 不可写时，只把"payload 内联、无 `payload_ref`、≤1MB、非分片"的小消息写进本地 WAL（`max_bytes = 64MiB`，逐行 JSON + fsync，2s 重放一次），恢复后只补持久化，幂等靠 dedup，不重发回执。大消息和大对象明确返回 500 并计 `lattice_wal_dropped_total`，不静默丢。\n\n消息表按月分区，主键是 `(id, created_at)`——这是修过的一个坑：分区表的主键必须包含分区键，所以全局唯一性实际上是靠非分区表 `message_dedup(id)` 兜的。\n\n## 格式适配与 WASM 插件\n\n平台内建了文本、JSON、XML、Protobuf、MsgPack、二进制等格式的转换，另外有一张 `plugins` 表承载服务端格式插件。WASM 宿主是最小版本：\n\n| 项 | 取值 |\n| --- | --- |\n| 运行时 | wasmtime 49.0.7，Cranelift JIT |\n| 内存上限 | 64MiB |\n| 执行配额 | fuel + 500ms 墙钟 |\n| 并发 | 8 |\n| 熔断 | 失败后 30s 内不再调度 |\n| 沙箱 | 无 WASI，无文件系统、网络 |\n\n插件包在磁盘上是 `<ns>/manifest.json` + `plugin.wasm` + `signature`。签名覆盖 `sha256(wasm || 规范化 manifest JSON)`，算法 Ed25519（ring 实现），`signing_key_id` 对应配置里的 `trusted_keys`。\n\n默认是 fail-closed 的：`require_verified_signature = true`，未签名、验签失败、未知 key 都不加载。即使把开关关掉，坏签名仍然按篡改拒绝。插件支持热重载；新包被拒时会回退到上一个可用版本，坏包只告警 + 记指标，不拖垮宿主。\n\n## 总线与广播\n\n跨节点投递的主路径是 NATS JetStream：每节点一个 durable consumer（`route` / `broadcast`），显式 ack，`max_deliver = 5`，四个 Stream 幂等创建。NATS 不可达时自动回落 Redis Pub/Sub，`/v1/ready` 的 `degrade.bus` 会如实报告当前运行时后端，不撒谎。\n\n广播 / Topic 的订阅关系存 PG，热缓存在 Redis；每个用户每个 topic 维护一个 offset，离线期间的消息按 offset 补投。\n\n## 媒体面\n\n- `stream-sig` 走 Envelope，服务端只校验定位字段，并强制 `sender` 为认证身份，其余字段透传。\n- `stream-data` 是 WS 隧道帧：`[ver][flags][stream_id_len][stream_id][payload]`，≤64KB；只允许 offer 建立的会话双方互发。\n- 会话映射在 Redis `lattice:stream:{id}`，TTL 120s，offer 时建立、bye 时删除。\n- 目标离线或队列满时直接丢弃，不进 pending——协商超时 10s，由客户端降级到下一条路径。\n- TURN 有 coturn 部署骨架和真实凭证分配；录制是 v0.18 的最小版本：只在 WS 回退路径上把 `stream-data` 分段 tee 到 MinIO，默认关闭，不封装 MP4 / OGG。\n\n节点下线也是显式的：发 `byef`、`/v1/ready` 返回 503、拒绝新 WS，Helm 里配 `preStop`，让滚动升级不硬切连接。\n\n## 安全\n\n| 项 | 做法 |\n| --- | --- |\n| 认证 | RS256 JWT，access token TTL 900s，双密钥重叠轮换 |\n| 设备 | 登录注册 per-install 指纹；WS `hello` 必须与库内一致 |\n| 密码 | argon2 |\n| 权限 | RBAC 三角色 `admin` / `ops` / `user`，控制台按角色裁剪菜单 |\n| 幂等 | `Idempotency-Key`（ULID），24h 内同 key 同 body 返回首次结果，同 key 不同 body 返回 409 |\n| 策略 | 零知识策略模式；要检查内容必须显式打开 inspectable，平台默认不可见明文 |\n| 审计 | `audit.log` 消费到 PG，幂等落库、重试、DLQ |\n| 错误 | 统一 `{code, message, envelope_id?, details?, trace_id}` |\n\n限流也算在契约里：消息 100 msg/s、25MB/s，topic 订阅 100/用户，存储 10GiB，登录 10/min/IP + 5/min/账号，MQTT 每设备 10 msg/s，离线补投 200 msg/s。\n\n## 可观测性\n\n- Prometheus 指标 + 无认证只读的 `GET /metrics`——Prometheus 并不持有管理 JWT，原来只有带 RBAC 的 `/v1/admin/metrics`，监控系统等于要拿一份能读全平台的凭据。\n- Grafana 19 个面板、18 条告警规则，按 P1 / P2 / P3 分级。\n- OTLP/gRPC tracing 放在 `otel` feature 后面，默认不编译；关闭时行为与接入前完全一致。\n- 控制台实时数据走 SSE：online（1s）/ node（2s）/ deps（5s）三份快照由一个后台任务算好，连接只读内存，不再每条连接各自 SCAN Redis。前端 `useSse` 带 1s→30s 退避重连。\n\n## 管理控制台\n\nReact 18 + TypeScript + Ant Design 5 + Vite 5，中英文双语，登录态走管理面 JWT。\n\n页面一共 17 个：总览、用户、设备、会话、消息、Topic、队列、死信、节点、插件、插件中心、格式、密钥、录制、配置、审计、登录。\n\n总览页不再轮询——原来的实现是 15s 定时器同时打三个接口，数字最多滞后 15 秒；现在完全由 SSE 推送。\n\n## 部署\n\n| 形态 | 内容 |\n| --- | --- |\n| 开发 | `deploy/compose/dev.yaml`：pg / redis / minio / nats / node / web，可选 turn |\n| 高可用演练 | `deploy/compose/ha-dev.yaml`：多节点 + 负载均衡 |\n| 生产 | Helm chart：HPA / PDB / NetworkPolicy / Ingress / backup / PITR / canary |\n| 组件级 | Patroni + etcd、NATS、Redis Sentinel/HA、MinIO、TLS、备份与恢复 |\n\n开发栈的入口：控制台 `127.0.0.1:8088`（nginx 代理 `/v1`），节点 REST / WS `127.0.0.1:8080`，MinIO 控制台 `9001`，Prometheus 指标 `9100/metrics`。健康检查是 `GET /v1/health` 和 `GET /v1/ready`。\n\n数据层的分区粒度按保留期来：`messages` 按月，`audit_log` 按周，`metric_snapshot` 按日（在线数据只留 30 天，按日分区才能 DROP 老分区）。建桶由节点自己在启动时做——对三个桶幂等 `HEAD` / `PUT`，3 次重试，失败只告警不阻断启动，因为消息面不依赖 S3。\n\n## 接口契约\n\n- `openapi/lattice.openapi.yaml`：OpenAPI 3.1，93 个 HTTP 操作，WS 的 13 个命令用 `x-ws` 扩展登记，MQTT 网关和内部 gRPC 用 `x-mqtt-gateway` / `x-grpc-services` 登记为协议边界，不伪装成 REST。\n- `proto/lattice.proto`：节点内部 gRPC。\n- 分页两套：游标 `before_seq` / `limit`，偏移 `page` / `page_size`，响应统一包成 `{items, next_cursor?, total?}`。\n- REST 路径版本是 `/v1`，破坏性变更要求 `/v2` 与 `/v1` 并行至少一个发布周期。\n- CI 里用 `scripts/openapi-diff.py` 对契约：路由改了但 OpenAPI 没改，会报 missing / extra。\n\n## RytenBench 插件中心\n\n这是 Lattice 目前最"产品化"的一块，也是它和 RytenBench 的连接点。\n\n- 用户面 `/v1/hub/*` 共 13 个操作：目录、插件详情、版本列表、包下载、源码、安装记录、统计。\n- 独立三张表，加第四个桶 `lattice-plugins`。\n- 上传是两步：先传元数据，再传原始字节；下载走预签名 302，access token 不转发给对象存储，客户端按 sha256 校验。\n- 每个版本可以带一份 ≤50MiB 的源码 zip，桶内路径 `{id}/{ver}/source/`；安装后客户端把它解压到本地插件存放路径，改完可以重新发布。\n- 插件数据用 `data_rev` 做显式冲突：两边都改返回 409，不静默覆盖。\n- 平台不执行插件代码。信任模型是"客户端安装校验 + owner 归属可审计"。\n- 会话按设备绑定：refresh token 绑定签发节点，换服务器旧会话立即失效。\n\n## 工程状态\n\n0.5.0 是能跑起来的版本。压测与故障演练的口径都写在设计文档里：\n\n- 真实双节点 NATS JetStream 95/95；\n- 200 msg/s 灌 2000 条，0 失败，P99 ≈ 70ms；\n- 离线补投 40/40，无重复、无缺口；\n- 断 PG / 恢复 / 崩溃重启 50/50；\n- WS 灌满发送队列的背压实测，确认丢弃有计数（这个指标原来只在两条支路上自增，主下行路径漏了）；\n- 阶段验收里还留着单节点 5k WS 的冒烟项，要求无内存增长。\n\n本地的 `scripts/check-all.ps1` 一键跑自检，`scripts/check-docs.py` 做文档一致性门禁——取值只能在一个地方定义，其他地方只能引用。代码在 [github.com/Aitenry/lattice](https://github.com/Aitenry/lattice)。\n\n边界也写清楚：PG + Redis 双宕不在承诺内；poison 消息永久失败后丢弃；QUIC / WebTransport 默认不编译；WASM 宿主是"最小版"；录制只落原始分段，不做封装与回放。\n\nLattice 和 RytenBench 现在是一条线的两端：一个负责把东西可靠地送到，一个负责把东西做出来。下一步是把 hub 的发布链路放到真实网络里多跑几轮——文档里的边界，只有跑起来才知道哪一条会先撞上。\n',Oa=[{id:"1",title:"RytenBench 0.2.1",date:"2026-11-22",weather:"晴",mood:"踏实",excerpt:"Notes、AI 助手、插件中心收成三个核心面，并接上 Lattice——插件终于能发布、安装、跨设备同步了。",content:Pp,tags:["项目","AI","Electron","工作台"]},{id:"5",title:"Lattice 0.5.0",date:"2026-11-22",weather:"晴",mood:"兴奋",excerpt:"一个不绑定业务语义的统一消息平台：多协议接入、离线补投、插件分发，也是 RytenBench 插件中心背后的那一层。",content:ny,tags:["项目","Rust","Lattice","消息平台"]},{id:"3",title:"题记-2020.12.28.夜",date:"2020-12-28",weather:"夜",mood:"别离",excerpt:"别离 - 亭院门前叶纷飞，落日西下人憔悴。",content:Ip,tags:["诗","别离","感悟"]},{id:"4",title:"题记-2020.6.12.夜",date:"2020-06-12",weather:"夜",mood:"感伤",excerpt:"忆思首 - 吾坐台前思旧事，月光透雾照台前。",content:$p,tags:["诗","感悟","生活"]}],Gm=["home","diaries","articles","photos","reading","tools"],ey=({activeSection:o,isDarkMode:T,onToggleTheme:x,handleNavClick:m})=>{const{t:j}=Tn(),z=Pr(),[D,q]=k.useState(!1),[Y,C]=k.useState(!1),[K,N]=k.useState(""),[A,I]=k.useState(!1),[cn,on]=k.useState(0),_n=k.useRef(null),Xn=k.useRef(null),{scrollY:fe}=Es();Vm(fe,"change",w=>q(w>24)),k.useEffect(()=>(document.body.style.overflow=Y||A?"hidden":"",()=>{document.body.style.overflow=""}),[Y,A]),k.useEffect(()=>{const w=Q=>{(Q.metaKey||Q.ctrlKey)&&Q.key.toLowerCase()==="k"&&(Q.preventDefault(),C(vn=>!vn))};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[]),k.useEffect(()=>{if(Y){const w=setTimeout(()=>_n.current?.focus(),60);return()=>clearTimeout(w)}},[Y]);const nn=K.trim().toLowerCase(),Hn=nn?wa.filter(w=>w.title.toLowerCase().includes(nn)||w.excerpt.toLowerCase().includes(nn)||w.tags.some(Q=>Q.toLowerCase().includes(nn))):[],L=nn?Oa.filter(w=>w.title.toLowerCase().includes(nn)||w.excerpt.toLowerCase().includes(nn)||w.tags.some(Q=>Q.toLowerCase().includes(nn))):[],Bn=[...L.map(w=>({to:`/diary/${w.id}`,title:w.title,excerpt:w.excerpt})),...Hn.map(w=>({to:`/article/${w.id}`,title:w.title,excerpt:w.excerpt}))],Qn=k.useRef(Bn),wn=k.useRef(cn);k.useEffect(()=>{Qn.current=Bn}),k.useEffect(()=>{wn.current=cn}),k.useEffect(()=>{if(!Y)return;const w=Q=>{if(Q.key==="Escape"){C(!1);return}const vn=Qn.current;if(vn.length!==0){if(Q.key==="ArrowDown")Q.preventDefault(),on(On=>Math.min(On+1,vn.length-1));else if(Q.key==="ArrowUp")Q.preventDefault(),on(On=>Math.max(On-1,0));else if(Q.key==="Enter"){Q.preventDefault();const On=vn[wn.current];On&&(C(!1),N(""),z(On.to))}}};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[Y,z]),k.useEffect(()=>{Xn.current?.scrollIntoView({block:"nearest"})},[cn]);const Ln="flex h-9 w-9 items-center justify-center border border-line text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)] cursor-pointer",Oe=()=>nn?L.length===0&&Hn.length===0?u.jsxs("div",{className:"py-14 text-center",children:[u.jsx("p",{className:"text-sm font-medium",children:j("navigation.noArticlesFound")}),u.jsx("p",{className:"mt-1 eyebrow text-mute",children:j("navigation.tryADifferentSearchTerm")})]}):u.jsxs("div",{className:"space-y-6",children:[L.length>0&&u.jsxs("div",{children:[u.jsx("h4",{className:"eyebrow mb-1 px-1 text-mute",children:j("navigation.diaries")}),u.jsx("div",{className:"h-rule"}),L.map((w,Q)=>{const vn=Q===cn;return u.jsxs(jt,{prefetch:"intent",to:`/diary/${w.id}`,ref:vn?On=>{Xn.current=On}:void 0,onClick:()=>{C(!1),N("")},className:`group flex items-start justify-between gap-3 border-b border-line px-1 py-3 transition-colors ${vn?"bg-soft":""}`,children:[u.jsxs("div",{className:"min-w-0",children:[u.jsx("p",{className:`truncate font-display text-base font-medium ${vn?"text-[var(--accent)]":""}`,children:w.title}),u.jsx("p",{className:"mt-0.5 line-clamp-1 text-xs text-mute",children:w.excerpt})]}),u.jsx(zs,{size:16,className:"mt-1 shrink-0 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"})]},`d-${w.id}`)})]}),Hn.length>0&&u.jsxs("div",{children:[u.jsx("h4",{className:"eyebrow mb-1 px-1 text-mute",children:j("navigation.articles")}),u.jsx("div",{className:"h-rule"}),Hn.map((w,Q)=>{const vn=L.length+Q===cn;return u.jsxs(jt,{prefetch:"intent",to:`/article/${w.id}`,ref:vn?On=>{Xn.current=On}:void 0,onClick:()=>{C(!1),N("")},className:`group flex items-start justify-between gap-3 border-b border-line px-1 py-3 transition-colors ${vn?"bg-soft":""}`,children:[u.jsxs("div",{className:"min-w-0",children:[u.jsx("p",{className:`truncate font-display text-base font-medium ${vn?"text-[var(--accent)]":""}`,children:w.title}),u.jsx("p",{className:"mt-0.5 line-clamp-1 text-xs text-mute",children:w.excerpt})]}),u.jsx(zs,{size:16,className:"mt-1 shrink-0 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"})]},`a-${w.id}`)})]})]}):u.jsx("div",{className:"py-14 text-center eyebrow text-mute",children:j("navigation.startTypingToSearch")});return u.jsxs(u.Fragment,{children:[u.jsx("header",{className:`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${D?"border-b border-line bg-[var(--paper)]/90 backdrop-blur-md":"border-b border-transparent"}`,children:u.jsxs("nav",{className:"mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:px-8",children:[u.jsxs(jt,{to:"/home",onClick:w=>m(w,"home"),className:"font-display text-xl font-semibold tracking-tight transition-colors duration-200 hover:text-[var(--accent)]",children:["Aitenry",u.jsx("span",{className:"text-accent",children:"."})]}),u.jsx("div",{className:"hidden items-center gap-5 md:flex lg:gap-7",children:Gm.map((w,Q)=>{const vn=o===w;return u.jsxs(jt,{to:`/${w}`,onClick:On=>m(On,w),className:`eyebrow link-underline transition-colors duration-200 ${vn?"text-accent":"text-mute hover:text-ink"}`,children:[u.jsxs("span",{className:"mr-1 opacity-60",children:["0",Q+1]}),j(`navigation.${w}`)]},w)})}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("button",{onClick:()=>C(!0),"aria-label":j("navigation.search"),className:Ln,children:u.jsx(Op,{size:16})}),u.jsx("button",{onClick:x,"aria-label":j("navigation.toggleTheme"),className:`${Ln} hidden sm:flex`,children:T?u.jsx(Um,{size:16}):u.jsx(Cm,{size:16})}),u.jsx("a",{href:"https://github.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",className:`${Ln} hidden lg:flex`,children:u.jsx($r,{size:16})}),u.jsx("a",{href:"https://gitee.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"Gitee",className:`${Ln} hidden lg:flex`,children:u.jsx(Ts,{size:16})}),u.jsx("button",{onClick:()=>I(w=>!w),"aria-label":"menu",className:`${Ln} md:hidden`,children:A?u.jsx(Wr,{size:17}):u.jsx(Dp,{size:17})})]})]})}),u.jsx(Fr,{children:A&&u.jsxs(Zn.div,{initial:{opacity:0,y:-12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{duration:.25,ease:"easeOut"},className:"fixed inset-0 z-50 bg-[var(--paper)] md:hidden",children:[u.jsx("button",{onClick:()=>I(!1),"aria-label":"close menu",className:"absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-line text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(Wr,{size:17})}),u.jsxs("div",{className:"flex h-full flex-col overflow-y-auto px-6 pb-10 pt-24",children:[Gm.map((w,Q)=>u.jsx(Zn.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},transition:{delay:.06*Q,duration:.35},className:"border-b border-line",children:u.jsxs(jt,{to:`/${w}`,onClick:vn=>{m(vn,w),I(!1)},className:"flex items-baseline gap-4 py-5",children:[u.jsxs("span",{className:"eyebrow text-accent",children:["0",Q+1]}),u.jsx("span",{className:"font-display text-4xl font-semibold",children:j(`navigation.${w}`)})]})},w)),u.jsxs(Zn.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.25},className:"mt-auto flex items-center justify-between",children:[u.jsxs("div",{className:"flex gap-3",children:[u.jsx("a",{href:"https://github.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",className:"flex h-11 w-11 items-center justify-center border border-line text-mute transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx($r,{size:19})}),u.jsx("a",{href:"https://gitee.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"Gitee",className:"flex h-11 w-11 items-center justify-center border border-line text-mute transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(Ts,{size:19})})]}),u.jsxs("button",{onClick:x,className:"eyebrow flex h-11 items-center gap-2 border border-line px-4 text-mute transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",children:[T?u.jsx(Um,{size:16}):u.jsx(Cm,{size:16}),j("navigation.toggleTheme")]})]})]})]})}),u.jsx(Fr,{children:Y&&u.jsx(Zn.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.18},className:"fixed inset-0 z-50 bg-[var(--paper)]/70 backdrop-blur-sm",onClick:()=>C(!1),children:u.jsxs(Zn.div,{initial:{opacity:0,y:-14},animate:{opacity:1,y:0},exit:{opacity:0,y:-14},transition:{duration:.25,ease:"easeOut"},className:"mx-auto mt-24 w-[calc(100%-2rem)] max-w-2xl border border-line bg-[var(--paper)] p-6 shadow-[8px_8px_0_0_var(--ink)] sm:p-8",onClick:w=>w.stopPropagation(),children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"eyebrow text-accent",children:j("navigation.search")}),u.jsx("button",{onClick:()=>C(!1),"aria-label":"close",className:"flex h-8 w-8 items-center justify-center border border-line text-mute transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(Wr,{size:16})})]}),u.jsxs("div",{className:"mt-5 flex items-center gap-3 border-b-2 border-[var(--ink)] pb-3",children:[u.jsx(Up,{size:18,className:"text-mute"}),u.jsx("input",{ref:_n,type:"text",value:K,onChange:w=>{N(w.target.value),on(0)},placeholder:j("navigation.typeToSearch"),className:"h-9 flex-1 bg-transparent font-mono text-base text-ink placeholder:text-mute focus:outline-none"}),u.jsx("kbd",{className:"hidden border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-mute sm:block",children:"esc"})]}),u.jsx("div",{className:"nice-scroll mt-4 max-h-[52vh] overflow-y-auto",children:Oe()}),u.jsx("p",{className:"eyebrow mt-4 border-t border-line pt-3 text-mute",children:j("navigation.kbdHint")})]})})})]})},ty=({scaleX:o})=>u.jsx(Zn.div,{className:"fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[var(--accent)]",style:{scaleX:o},"aria-hidden":!0}),ay=["home","diaries","articles","photos","reading","tools"],ly=()=>{const{t:o}=Tn(),T=new Date().getFullYear();return u.jsxs("footer",{className:"relative z-10 border-t border-line",children:[u.jsx("div",{className:"mx-auto max-w-6xl px-4 py-20 sm:px-6 md:px-8",children:u.jsxs("div",{className:"flex flex-col justify-between gap-10 md:flex-row md:items-end",children:[u.jsxs("div",{children:[u.jsxs("p",{className:"eyebrow text-accent",children:["/ ",o("footer.eyebrow")]}),u.jsx("h2",{className:"mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl",children:o("footer.closing")})]}),u.jsxs("div",{className:"flex flex-col gap-4 md:items-end",children:[u.jsxs("div",{className:"flex gap-3",children:[u.jsx("a",{href:"https://github.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",className:"flex h-11 w-11 items-center justify-center border border-line text-mute transition-all duration-200 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:u.jsx($r,{size:19})}),u.jsx("a",{href:"https://gitee.com/Aitenry",target:"_blank",rel:"noopener noreferrer","aria-label":"Gitee",className:"flex h-11 w-11 items-center justify-center border border-line text-mute transition-all duration-200 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:u.jsx(Ts,{size:19})})]}),u.jsx("nav",{className:"flex max-w-xs flex-wrap gap-x-6 gap-y-2 md:max-w-none md:justify-end",children:ay.map(x=>u.jsx(jt,{to:`/${x}`,className:"eyebrow link-underline text-mute transition-colors hover:text-ink",children:o(`navigation.${x}`)},x))})]})]})}),u.jsx("div",{className:"border-t border-line",children:u.jsx("div",{className:"mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 sm:flex-row sm:px-6 md:px-8",children:u.jsxs("p",{className:"eyebrow text-mute",children:["© ",T," Aitenry · ",o("footer.rights")]})})})]})},ry=()=>{const{t:o}=Tn(),[T,x]=k.useState(!1),{scrollY:m}=Es();return Vm(m,"change",j=>x(j>480)),u.jsx(Fr,{children:T&&u.jsx(Zn.button,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:12},transition:{duration:.2},onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),"aria-label":o("common.backToTop"),title:o("common.backToTop"),className:"fixed bottom-6 right-6 z-40 flex h-11 w-11 cursor-pointer items-center justify-center border border-line bg-[var(--paper)] text-ink transition-all duration-200 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:u.jsx(Cp,{size:17})})})},iy=()=>u.jsx("div",{"aria-hidden":!0,className:"noise"}),uy=({quantity:o=80,color:T=[.106,.098,.082],size:x=1.5,className:m=""})=>{const j=k.useRef(null);return k.useEffect(()=>{const z=j.current;if(!z)return;const D=z.getContext("2d");if(!D)return;const q=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Y=Math.min(window.devicePixelRatio||1,2),C={x:-9999,y:-9999};let K=0,N=0,A=0;const I=[],cn=()=>{K=window.innerWidth,N=window.innerHeight,z.width=K*Y,z.height=N*Y,z.style.width=`${K}px`,z.style.height=`${N}px`,D.setTransform(Y,0,0,Y,0,0)},on=()=>{I.length=0;for(let nn=0;nn<o;nn++)I.push({x:Math.random()*K,y:Math.random()*N,vx:(Math.random()-.5)*.22,vy:-(Math.random()*.18+.04),size:Math.random()*x+x*.4,alpha:Math.random()*.22+.1,pushX:0,pushY:0})},_n=()=>{D.clearRect(0,0,K,N);const nn=`${Math.round(T[0]*255)}, ${Math.round(T[1]*255)}, ${Math.round(T[2]*255)}`,Hn=130;for(const L of I){const Bn=L.x-C.x,Qn=L.y-C.y,wn=Bn*Bn+Qn*Qn;if(wn<Hn*Hn&&wn>.01){const Ln=Math.sqrt(wn),Oe=(1-Ln/Hn)*.6;L.pushX+=Bn/Ln*Oe,L.pushY+=Qn/Ln*Oe}L.pushX*=.88,L.pushY*=.88,q||(L.x+=L.vx+L.pushX*.35,L.y+=L.vy+L.pushY*.35),L.y<-10&&(L.y=N+10,L.x=Math.random()*K),L.x<-10&&(L.x=K+10),L.x>K+10&&(L.x=-10),D.beginPath(),D.arc(L.x,L.y,L.size,0,Math.PI*2),D.fillStyle=`rgba(${nn}, ${L.alpha})`,D.fill()}A=requestAnimationFrame(_n)},Xn=nn=>{C.x=nn.clientX,C.y=nn.clientY},fe=()=>{document.hidden?cancelAnimationFrame(A):A=requestAnimationFrame(_n)};return cn(),on(),q?(_n(),cancelAnimationFrame(A)):A=requestAnimationFrame(_n),window.addEventListener("resize",cn),window.addEventListener("mousemove",Xn),document.addEventListener("visibilitychange",fe),()=>{cancelAnimationFrame(A),window.removeEventListener("resize",cn),window.removeEventListener("mousemove",Xn),document.removeEventListener("visibilitychange",fe)}},[o,T,x]),u.jsx("canvas",{ref:j,"aria-hidden":!0,className:`pointer-events-none fixed inset-0 ${m}`})},As=({value:o,duration:T=1.4,suffix:x="",className:m=""})=>{const j=k.useRef(null),z=bp(j,{once:!0,margin:"-40px"}),[D,q]=k.useState(0);return k.useEffect(()=>{if(!z)return;const Y=xp(0,o,{duration:T,ease:"easeOut",onUpdate:C=>q(C)});return()=>Y.stop()},[z,o,T]),u.jsxs("span",{ref:j,className:`font-mono tabular-nums ${m}`,children:[String(Math.round(D)).padStart(2,"0"),x]})},Ir=[.16,1,.3,1],pn=({children:o,delay:T=0,y:x=18,className:m=""})=>u.jsx(Zn.div,{initial:{opacity:0,y:x},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-60px"},transition:{duration:.6,delay:T,ease:Ir},className:m,children:o}),Zm=[{id:1,title:"RytenBench",descriptionKey:"projects.rytenDescription",tech:["Electron","React","TypeScript","AI"],imageLight:"/ryten-light.svg",imageDark:"/ryten-dark.svg",github:"https://github.com/Aitenry/RytenBench",status:"active"},{id:2,title:"IIMS-By-AI",descriptionKey:"projects.iimsDescription",tech:["Java","Vue","SpringBoot","TypeScript","AI"],imageLight:"/iims-light.svg",imageDark:"/iims-dark.svg",github:"https://github.com/Aitenry/IIMS-By-AI",status:"acquired"}],Jm=[{name:"Java",level:90},{name:"Vue",level:79},{name:"JavaScript",level:79},{name:"TypeScript",level:73},{name:"React",level:72},{name:"Electron",level:70}],sy=()=>{const{t:o}=Tn(),T=Pr(),x=[{value:wa.length,label:o("home.statsArticles")},{value:Oa.length,label:o("home.statsDiaries")},{value:Zm.length,label:o("home.statsProjects")},{value:Jm.length,label:o("home.statsSkills")}];return u.jsx("section",{id:"home",className:"relative flex min-h-[calc(100svh-4rem)] flex-col justify-center px-4 py-10 sm:px-6 sm:py-12 md:px-8",children:u.jsxs("div",{className:"mx-auto w-full max-w-6xl",children:[u.jsxs("h1",{className:"font-display text-[13vw] font-semibold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl",children:[u.jsx("span",{className:"block overflow-hidden pb-1",children:u.jsx(Zn.span,{initial:{y:"110%"},animate:{y:0},transition:{duration:.8,ease:Ir},className:"block",children:o("home.headline1")})}),u.jsx("span",{className:"block overflow-hidden pb-2",children:u.jsxs(Zn.span,{initial:{y:"110%"},animate:{y:0},transition:{duration:.8,delay:.12,ease:Ir},className:"block italic",children:[o("home.headline2"),u.jsx("span",{className:"text-accent not-italic",children:"。"})]})})]}),u.jsx(pn,{delay:.3,children:u.jsx("p",{className:"mt-6 font-mono text-sm text-mute sm:text-base",children:o("home.roles")})}),u.jsx(pn,{delay:.38,children:u.jsxs("p",{className:"mt-3 flex items-center gap-2 font-mono text-sm sm:text-base",children:[u.jsx("span",{className:"blink inline-block h-3 w-2 shrink-0 bg-[var(--accent)]"}),u.jsx("span",{children:o("home.nowPrefix")}),u.jsx("a",{href:"https://github.com/Aitenry/RytenBench",target:"_blank",rel:"noopener noreferrer",className:"link-underline text-accent transition-opacity duration-200 hover:opacity-70",children:o("home.nowTarget")})]})}),u.jsx(pn,{delay:.46,children:u.jsxs("div",{className:"mt-8 flex flex-col gap-3 sm:flex-row",children:[u.jsxs("button",{onClick:()=>T("/articles"),className:"group inline-flex cursor-pointer items-center justify-center gap-2 border border-[var(--ink)] bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:[o("home.ctaArticles"),u.jsx(ni,{size:16,className:"transition-transform duration-300 group-hover:translate-x-1"})]}),u.jsxs("button",{onClick:()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"}),className:"group inline-flex cursor-pointer items-center justify-center gap-2 border border-line px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-[var(--ink)]",children:[o("home.ctaProjects"),u.jsx(Hp,{size:16,className:"transition-transform duration-300 group-hover:translate-y-0.5"})]})]})}),u.jsx(pn,{delay:.55,children:u.jsx("div",{className:"mt-12 grid grid-cols-2 border-t border-line sm:grid-cols-4",children:x.map((m,j)=>u.jsxs("div",{className:`px-4 py-6 ${j>0?"border-l border-line":""} ${j>=2?"border-t border-line sm:border-t-0":""}`,children:[u.jsx(As,{value:m.value,className:"text-3xl font-medium sm:text-4xl"}),u.jsx("p",{className:"eyebrow mt-2 text-mute",children:m.label})]},m.label))})})]})})},Wm=({children:o,className:T=""})=>u.jsx("span",{className:`eyebrow text-accent ${T}`,children:o}),cy=()=>{const{t:o}=Tn(),T=o("about.meta",{returnObjects:!0}),x=o("about.tags",{returnObjects:!0});return u.jsx("section",{id:"about",className:"h-rule px-4 py-28 sm:px-6 sm:py-36 md:px-8",children:u.jsxs("div",{className:"mx-auto grid max-w-6xl gap-14 lg:grid-cols-12",children:[u.jsxs("div",{className:"lg:col-span-4",children:[u.jsx(pn,{children:u.jsxs(Wm,{children:["01 — ",o("about.eyebrow")]})}),u.jsx(pn,{delay:.05,children:u.jsx("h2",{className:"mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl",children:o("about.title")})}),u.jsx(pn,{delay:.12,children:u.jsx("dl",{className:"mt-12 border-t border-line",children:T.map((m,j)=>{const[z,D]=m.split(" · ");return u.jsxs("div",{className:"flex items-baseline justify-between gap-4 border-b border-line py-3.5",children:[u.jsx("dt",{className:"eyebrow text-mute",children:z}),u.jsx("dd",{className:"font-mono text-sm",children:D})]},j)})})})]}),u.jsxs("div",{className:"lg:col-span-7 lg:col-start-6",children:[u.jsx(pn,{delay:.1,children:u.jsx("p",{className:"text-lg leading-relaxed sm:text-xl",children:o("about.desc1")})}),u.jsx(pn,{delay:.16,children:u.jsx("p",{className:"mt-6 leading-relaxed text-mute",children:o("about.desc2")})}),u.jsx(pn,{delay:.22,children:u.jsx("blockquote",{className:"mt-14 border-l-2 border-[var(--accent)] pl-6",children:u.jsxs("p",{className:"font-display text-2xl italic leading-snug sm:text-3xl",children:["“",o("about.quote"),"”"]})})}),u.jsx(pn,{delay:.28,children:u.jsx("div",{className:"mt-10 flex flex-wrap gap-2",children:x.map(m=>u.jsx("span",{className:"border border-line px-3 py-1.5 font-mono text-xs text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]",children:m},m))})})]})]})})},oy=({text:o,className:T="",stagger:x=.045,delay:m=0})=>{const j=o.split("");return u.jsx("span",{className:T,"aria-label":o,role:"text",children:j.map((z,D)=>u.jsx(Zn.span,{"aria-hidden":"true",initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-80px"},transition:{duration:.65,delay:m+D*x,ease:Ir},className:"inline-block whitespace-pre",children:z},`${z}-${D}`))})},Xt=({index:o,label:T,title:x,extra:m,className:j="",animateTitle:z=!1})=>u.jsxs("div",{className:`flex items-end justify-between gap-6 ${j}`,children:[u.jsxs("div",{children:[u.jsxs(Wm,{children:[String(o).padStart(2,"0")," — ",T]}),u.jsx("h2",{className:"mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl",children:z?u.jsx(oy,{text:x}):x})]}),m&&u.jsx("div",{className:"hidden pb-2 sm:block",children:m})]}),fy=()=>{const{t:o}=Tn();return u.jsx("section",{id:"skills",className:"px-4 py-28 sm:px-6 sm:py-36 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-6xl",children:[u.jsx(Xt,{index:2,label:o("skills.eyebrow"),title:o("skills.title")}),u.jsx("div",{className:"mt-14 border-b border-line",children:Jm.map((T,x)=>u.jsx(pn,{delay:x*.04,children:u.jsxs("div",{className:"group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-t border-line px-2 py-5 transition-colors duration-200 hover:bg-soft sm:py-6",children:[u.jsx("span",{className:"col-span-4 font-display text-lg font-medium transition-all duration-300 group-hover:italic group-hover:pl-1 sm:col-span-3 sm:text-xl",children:T.name}),u.jsx("div",{className:"col-span-5 h-[2px] overflow-hidden bg-[var(--line)] sm:col-span-7",children:u.jsx(Zn.div,{initial:{width:0},whileInView:{width:`${T.level}%`},viewport:{once:!0},transition:{duration:1.1,delay:.15+x*.06,ease:"easeOut"},className:"h-full bg-[var(--accent)]"})}),u.jsxs("span",{className:"col-span-3 text-right font-mono text-sm text-mute sm:col-span-2",children:[String(T.level).padStart(2,"0"),"%"]})]})},T.name))})]})})},my=({children:o,href:T,className:x="",external:m=!1})=>u.jsxs("a",{href:T,...m?{target:"_blank",rel:"noopener noreferrer"}:{},className:`group link-underline inline-flex items-center gap-1.5 text-sm font-medium ${x}`,children:[o,u.jsx(ni,{size:15,className:"transition-transform duration-300 group-hover:translate-x-1"})]}),dy=({isDarkMode:o})=>{const{t:T}=Tn();return u.jsx("section",{id:"projects",className:"h-rule bg-soft px-4 py-28 sm:px-6 sm:py-36 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-6xl",children:[u.jsx(Xt,{index:3,label:T("projects.eyebrow"),title:T("projects.title")}),u.jsx("div",{className:"mt-14 grid gap-px border border-line bg-[var(--line)] md:grid-cols-2",children:Zm.map((x,m)=>u.jsx(pn,{delay:m*.08,className:"h-full",children:u.jsxs("a",{href:x.github,target:"_blank",rel:"noopener noreferrer",className:"group flex h-full flex-col bg-[var(--paper)] p-6 transition-colors duration-300 hover:bg-soft sm:p-8",children:[u.jsx("div",{className:"aspect-[16/8] overflow-hidden border border-line",children:u.jsx("img",{src:o?x.imageDark:x.imageLight,alt:x.title,loading:"lazy",className:"h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"})}),u.jsxs("div",{className:"mt-6 flex items-baseline justify-between gap-4",children:[u.jsx("h3",{className:"font-display text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-3xl",children:x.title}),u.jsxs("div",{className:"flex shrink-0 items-center gap-2",children:[u.jsx("span",{className:`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${x.status==="active"?"border-[var(--accent)] text-[var(--accent)]":"border-line text-mute"}`,children:x.status==="active"?T("projects.statusActive"):T("projects.statusAcquired")}),u.jsxs("span",{className:"font-mono text-xs text-mute",children:["NO.",String(x.id).padStart(2,"0")]})]})]}),u.jsx("p",{className:"mt-3 leading-relaxed text-mute",children:T(x.descriptionKey)}),u.jsx("div",{className:"mt-5 flex flex-wrap gap-2",children:x.tech.map(j=>u.jsx("span",{className:"border border-line px-2.5 py-1 font-mono text-[11px] text-mute",children:j},j))}),u.jsxs("div",{className:"mt-auto flex items-center justify-between pt-8",children:[u.jsx(my,{href:x.github,external:!0,children:T("projects.viewProject")}),u.jsx($r,{size:19,className:"text-mute transition-colors duration-300 group-hover:text-[var(--accent)]"})]})]})},x.id))})]})})},hy=({items:o,className:T=""})=>{const x=u.jsx("div",{className:"marquee-track items-center",children:[...o,...o].map((m,j)=>u.jsxs("span",{className:"mx-6 inline-flex items-center gap-6 whitespace-nowrap",children:[m,u.jsx("span",{"aria-hidden":!0,className:"text-[0.6em]",children:"✦"})]},j))});return u.jsx("div",{"aria-hidden":!0,className:`marquee overflow-hidden border-y border-[var(--accent)] bg-accent py-3 text-[var(--accent-ink)] ${T}`,children:u.jsx("div",{className:"eyebrow font-semibold",children:x})})},py=({isDarkMode:o})=>{const{t:T}=Tn(),x=T("home.marquee",{returnObjects:!0});return u.jsxs(u.Fragment,{children:[u.jsx(sy,{}),u.jsx("div",{className:"relative z-10 -mx-2 -mt-8 rotate-[-1.2deg] sm:mx-0 sm:-mt-10",children:u.jsx(hy,{items:x})}),u.jsx(cy,{}),u.jsx(fy,{}),u.jsx(dy,{isDarkMode:o})]})},Ns=o=>typeof o=="string"?o:Array.isArray(o)?o.map(Ns).join(""):o&&typeof o=="object"&&k.isValidElement(o)?Ns(o.props.children):"",Vy=o=>{const T=o.replace(/[#*`[\]()_~]/g,"").replace(/\r?\n/g," ").trim(),x=(T.match(/[\u4e00-\u9fa5]/g)||[]).length,m=T.split(/\s+/).filter(j=>j.length>0).length;return x+m},yy=o=>{const T=o.replace(/[#*`[\]()_~]/g,"").replace(/\r?\n/g," ").trim(),x=(T.match(/[\u4e00-\u9fa5]/g)||[]).length,m=T.split(/\s+/).filter(z=>z.length>0).length,j=x/400+m/200;return Math.max(1,Math.round(j))},gy=o=>o.trim().toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g,"-").replace(/^-+|-+$/g,""),vy=o=>gy(o.replace(/[`*_]/g,"").trim()),Ky=o=>{const T=[];for(const x of o.split(/\r?\n/)){const m=x.match(/^(#{2,3})\s+(.+)$/);if(!m)continue;const j=Ns(m[2]).trim();j&&T.push({level:m[1].length,title:j,id:vy(j)})}return T},km=o=>`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors duration-200 ${o?"border-[var(--accent)] bg-accent text-[var(--accent-ink)]":"border-line text-mute hover:border-[var(--accent)] hover:text-[var(--accent)]"}`,by=()=>{const{t:o}=Tn(),T=Array.from(new Set(wa.flatMap(z=>z.tags))),[x,m]=k.useState(null),j=x?wa.filter(z=>z.tags.includes(x)):wa;return u.jsx("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-5xl",children:[u.jsx(Xt,{index:1,label:o("articles.eyebrow"),title:o("articles.title"),extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(j.length).padStart(2,"0")," / ",String(wa.length).padStart(2,"0")]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-8 flex flex-wrap gap-2 border-b border-line pb-5",children:[u.jsx("button",{onClick:()=>m(null),className:km(x===null),children:o("common.all")}),T.map(z=>u.jsx("button",{onClick:()=>m(z===x?null:z),className:km(z===x),children:z},z))]})}),u.jsx("div",{className:"border-b border-line",children:j.map((z,D)=>u.jsx(pn,{delay:D*.04,children:u.jsxs(jt,{prefetch:"intent",to:`/article/${z.id}`,className:"group grid grid-cols-12 items-baseline gap-x-4 gap-y-1.5 border-t border-line px-2 py-6 transition-colors duration-200 hover:bg-soft sm:py-8",children:[u.jsx("span",{className:"col-span-12 font-mono text-xs text-mute sm:col-span-2",children:z.date}),u.jsxs("div",{className:"col-span-12 sm:col-span-8",children:[u.jsx("h3",{className:"font-display text-xl font-semibold tracking-tight transition-all duration-300 group-hover:italic group-hover:text-[var(--accent)] sm:text-2xl",children:z.title}),u.jsx("p",{className:"mt-1 line-clamp-1 text-sm text-mute",children:z.excerpt})]}),u.jsxs("div",{className:"col-span-12 flex items-center justify-between sm:col-span-2 sm:justify-end",children:[u.jsxs("span",{className:"font-mono text-xs text-mute",children:[yy(z.content)," ",o("common.minRead")]}),u.jsx(ni,{size:17,className:"text-mute transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent)]"})]})]})},z.id))})]})})},Da=o=>{const{t:T}=Tn();k.useEffect(()=>(document.title=o?`${o} — Aitenry`:T("siteTitle"),()=>{document.title=T("siteTitle")}),[o,T])},xy=()=>{const{t:o}=Tn();return Da(o("articles.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(by,{})})},Qm=o=>`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors duration-200 ${o?"border-[var(--accent)] bg-accent text-[var(--accent-ink)]":"border-line text-mute hover:border-[var(--accent)] hover:text-[var(--accent)]"}`,_y=()=>{const{t:o}=Tn(),T=Array.from(new Set(Oa.flatMap(z=>z.tags))),[x,m]=k.useState(null),j=x?Oa.filter(z=>z.tags.includes(x)):Oa;return u.jsx("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-5xl",children:[u.jsx(Xt,{index:2,label:o("diaries.eyebrow"),title:o("diaries.title"),extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(j.length).padStart(2,"0")," / ",String(Oa.length).padStart(2,"0")]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-8 flex flex-wrap gap-2 border-b border-line pb-5",children:[u.jsx("button",{onClick:()=>m(null),className:Qm(x===null),children:o("common.all")}),T.map(z=>u.jsx("button",{onClick:()=>m(z===x?null:z),className:Qm(z===x),children:z},z))]})}),u.jsx("div",{className:"border-b border-line",children:j.map((z,D)=>u.jsx(pn,{delay:D*.04,children:u.jsxs(jt,{prefetch:"intent",to:`/diary/${z.id}`,className:"group grid grid-cols-12 items-baseline gap-x-4 gap-y-1.5 border-t border-line px-2 py-6 transition-colors duration-200 hover:bg-soft sm:py-8",children:[u.jsxs("div",{className:"col-span-12 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-mute sm:col-span-3",children:[u.jsx("span",{children:z.date}),z.weather&&u.jsx("span",{className:"border border-line px-1.5 py-0.5",children:z.weather}),z.mood&&u.jsx("span",{className:"border border-line px-1.5 py-0.5",children:z.mood})]}),u.jsxs("div",{className:"col-span-12 sm:col-span-7",children:[u.jsx("h3",{className:"font-display text-xl font-semibold tracking-tight transition-all duration-300 group-hover:italic group-hover:text-[var(--accent)] sm:text-2xl",children:z.title}),u.jsx("p",{className:"mt-1 line-clamp-1 text-sm text-mute",children:z.excerpt})]}),u.jsx("div",{className:"col-span-12 flex justify-end sm:col-span-2",children:u.jsx(ni,{size:17,className:"text-mute transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent)]"})})]})},z.id))})]})})},Sy=()=>{const{t:o}=Tn();return Da(o("diaries.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(_y,{})})},Lt=[{no:1,category:"pet",src:"/pet/thumbs/20260815082344_1_3.jpg",date:"2026.08.15"},{no:2,category:"pet",src:"/pet/thumbs/20260815082345_2_3.jpg",date:"2026.08.15"},{no:3,category:"pet",src:"/pet/thumbs/20260815082346_3_3.jpg",date:"2026.08.15"},{no:4,category:"travel",src:"/travel/thumbs/20260815082348_4_3.jpg",date:"2026.08.15"},{no:5,category:"pet",src:"/pet/thumbs/20260815082348_5_3.jpg",date:"2026.08.15"},{no:6,category:"pet",src:"/pet/thumbs/20260815082349_6_3.jpg",date:"2026.08.15"},{no:7,category:"travel",src:"/travel/thumbs/20260815082351_7_3.jpg",date:"2026.08.15"},{no:8,category:"travel",src:"/travel/thumbs/20260815082352_8_3.jpg",date:"2026.08.15"},{no:9,category:"travel",src:"/travel/thumbs/20260815082353_9_3.jpg",date:"2026.08.15"},{no:10,category:"travel",src:"/travel/thumbs/20260815082354_10_3.jpg",date:"2026.08.15"},{no:11,category:"travel",src:"/travel/thumbs/20260815082355_11_3.jpg",date:"2026.08.15"},{no:12,category:"travel",src:"/travel/thumbs/20260815082356_12_3.jpg",date:"2026.08.15"},{no:13,category:"pet",src:"/pet/thumbs/20260817174248_13_3.jpg",date:"2026.08.17"},{no:14,category:"pet",src:"/pet/thumbs/20260817174248_14_3.jpg",date:"2026.08.17"},{no:15,category:"pet",src:"/pet/thumbs/20260817195806_15_3.jpg",date:"2026.08.17"},{no:16,category:"pet",src:"/pet/thumbs/20260817195806_16_3.jpg",date:"2026.08.17"},{no:17,category:"pet",src:"/pet/thumbs/20260817195808_17_3.jpg",date:"2026.08.17"},{no:18,category:"pet",src:"/pet/thumbs/20260817195809_18_3.jpg",date:"2026.08.17"},{no:19,category:"pet",src:"/pet/thumbs/20260817195811_19_3.jpg",date:"2026.08.17"},{no:20,category:"pet",src:"/pet/thumbs/20260817195812_20_3.jpg",date:"2026.08.17"}],jy=({items:o,onSelect:T,cardClass:x="w-64 sm:w-80",duration:m=42})=>{if(o.length===0)return null;const j=z=>u.jsx("div",{className:"flex shrink-0","aria-hidden":z===1,children:o.map((D,q)=>u.jsxs("button",{onClick:()=>T?.(q),"aria-label":D.alt,className:`group block shrink-0 cursor-pointer border-r border-line bg-[var(--paper)] text-left transition-colors duration-300 hover:bg-soft ${x}`,children:[u.jsx("div",{className:"aspect-[16/7] overflow-hidden border-b border-line",children:u.jsx("img",{src:D.src,alt:D.alt,loading:"lazy",draggable:!1,className:"h-full w-full object-cover select-none transition-transform duration-700 group-hover:scale-[1.03]"})}),u.jsxs("div",{className:"flex items-baseline justify-between gap-3 px-3 py-2.5 font-mono text-[10px] uppercase tracking-widest",children:[u.jsx("span",{className:"text-[var(--accent)]",children:D.caption}),u.jsx("span",{className:"text-mute",children:D.sub})]})]},`${z}-${q}`))});return u.jsx("div",{className:"marquee overflow-hidden border-y border-line",children:u.jsxs("div",{className:"marquee-track",style:{animationDuration:`${m}s`},children:[j(0),j(1)]})})},Zr={damping:30,stiffness:100,mass:2},Ty=({imageSrc:o,altText:T,overlay:x,className:m="",rotateAmplitude:j=14,scaleOnHover:z=1.04,onClick:D})=>{const q=k.useRef(null),Y=Al(Dm(0),Zr),C=Al(Dm(0),Zr),K=Al(1,Zr),N=Al(0,Zr),A=on=>{if(!q.current)return;const _n=q.current.getBoundingClientRect(),Xn=on.clientX-_n.left-_n.width/2,fe=on.clientY-_n.top-_n.height/2;Y.set(fe/(_n.height/2)*-j),C.set(Xn/(_n.width/2)*j)},I=()=>{K.set(z),N.set(1)},cn=()=>{N.set(0),K.set(1),Y.set(0),C.set(0)};return u.jsx("div",{ref:q,className:m,style:{perspective:900},onMouseMove:A,onMouseEnter:I,onMouseLeave:cn,onClick:D,role:D?"button":void 0,tabIndex:D?0:void 0,onKeyDown:D?on=>{(on.key==="Enter"||on.key===" ")&&(on.preventDefault(),D())}:void 0,children:u.jsxs(Zn.div,{style:{rotateX:Y,rotateY:C,scale:K},className:"relative h-full w-full",children:[u.jsx("img",{src:o,alt:T,loading:"lazy",draggable:!1,className:"h-full w-full object-cover select-none"}),x&&u.jsx(Zn.div,{style:{opacity:N},className:"pointer-events-none absolute inset-0 flex items-end justify-start p-3",children:x})]})})},Lm=o=>`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors duration-200 ${o?"border-[var(--accent)] bg-accent text-[var(--accent-ink)]":"border-line text-mute hover:border-[var(--accent)] hover:text-[var(--accent)]"}`,zy=()=>{const{t:o}=Tn(),[T,x]=k.useState("all"),[m,j]=k.useState(null),z=T==="all"?Lt:Lt.filter(A=>A.category===T),D=A=>o(`photos.${A}`),q=k.useCallback(()=>j(null),[]),Y=k.useCallback(A=>{j(I=>I===null?I:(I+A+z.length)%z.length)},[z.length]);k.useEffect(()=>{if(m===null)return;document.body.style.overflow="hidden";const A=I=>{I.key==="Escape"?q():I.key==="ArrowLeft"?Y(-1):I.key==="ArrowRight"&&Y(1)};return window.addEventListener("keydown",A),()=>{document.body.style.overflow="",window.removeEventListener("keydown",A)}},[m,q,Y]);const C=m!==null?z[m]:null,K=Lt.map(A=>({src:A.src,alt:`${D(A.category)}照片 ${String(A.no).padStart(2,"0")}`,caption:`${D(A.category)} / ${String(A.no).padStart(2,"0")}`,sub:A.date})),N=new Set(Lt.map(A=>A.category)).size;return u.jsxs("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:[u.jsxs("div",{className:"mx-auto max-w-6xl",children:[u.jsx(Xt,{index:4,label:o("photos.eyebrow"),title:o("photos.title"),animateTitle:!0,extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(z.length).padStart(2,"0")," / ",String(Lt.length).padStart(2,"0")]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-10",children:[u.jsxs("div",{className:"flex items-baseline justify-between border-b border-line pb-3",children:[u.jsxs("h3",{className:"eyebrow text-accent",children:["// ",o("photos.featured")]}),u.jsx("span",{className:"font-mono text-[10px] uppercase tracking-widest text-mute",children:o("photos.autoplayHint")})]}),u.jsx(jy,{items:K,onSelect:A=>j(A)})]})}),u.jsx(pn,{children:u.jsxs("div",{className:"flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-line py-5 font-mono text-xs text-mute",children:[u.jsxs("span",{children:[u.jsx(As,{value:Lt.length,className:"text-lg text-[var(--accent)]"}),u.jsx("span",{className:"ml-1.5 uppercase tracking-widest",children:o("photos.statPhotos")})]}),u.jsxs("span",{children:[u.jsx(As,{value:N,className:"text-lg text-[var(--accent)]"}),u.jsx("span",{className:"ml-1.5 uppercase tracking-widest",children:o("photos.statSeries")})]}),u.jsxs("span",{className:"uppercase tracking-widest",children:[o("photos.statShotOn")," ",Lt[0]?.date??""]})]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-8 flex flex-wrap gap-2 border-b border-line pb-5",children:[u.jsx("button",{onClick:()=>x("all"),className:Lm(T==="all"),children:o("common.all")}),["travel","pet"].map(A=>u.jsx("button",{onClick:()=>x(A),className:Lm(T===A),children:o(`photos.${A}`)},A))]})}),u.jsx("div",{className:"mt-8 grid grid-cols-1 gap-px border border-line bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3",children:z.map((A,I)=>u.jsx(pn,{delay:I%3*.06,children:u.jsxs("div",{className:"group bg-[var(--paper)] transition-colors duration-300 hover:bg-soft",children:[u.jsx(Ty,{imageSrc:A.src,altText:`${D(A.category)}照片 ${String(A.no).padStart(2,"0")}`,className:"aspect-[16/7] cursor-pointer overflow-hidden border-b border-line",onClick:()=>j(I),overlay:u.jsxs("span",{className:"border border-[var(--accent)] bg-[var(--paper)]/90 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]",children:[o("photos.viewHint")," ↗"]})}),u.jsxs("div",{className:"flex items-baseline justify-between gap-3 px-3 py-2.5 font-mono text-[10px] uppercase tracking-widest",children:[u.jsxs("span",{className:"text-mute transition-colors duration-300 group-hover:text-[var(--accent)]",children:[D(A.category)," / ",String(A.no).padStart(2,"0")]}),u.jsx("span",{className:"text-mute",children:A.date})]})]})},A.no))})]}),zp.createPortal(u.jsx(Fr,{children:C&&m!==null&&u.jsxs(Zn.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},className:"fixed inset-0 z-[70] flex flex-col bg-[var(--paper)]/95 backdrop-blur-sm",onClick:q,role:"dialog","aria-modal":"true","aria-label":o("photos.lightbox"),children:[u.jsxs("div",{className:"flex items-center justify-between border-b border-line px-4 py-3 sm:px-6",children:[u.jsxs("span",{className:"eyebrow text-accent",children:[String(m+1).padStart(2,"0")," / ",String(z.length).padStart(2,"0")]}),u.jsx("button",{onClick:q,"aria-label":o("photos.close"),className:"flex h-9 w-9 items-center justify-center border border-line text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]",children:u.jsx(Wr,{size:17})})]}),u.jsxs("div",{className:"relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20",children:[u.jsx("button",{onClick:A=>{A.stopPropagation(),Y(-1)},"aria-label":o("photos.prev"),className:"absolute left-2 z-10 flex h-10 w-10 items-center justify-center border border-line bg-[var(--paper)] text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] sm:left-5",children:u.jsx(Bp,{size:22})}),u.jsx("img",{src:C.src,alt:`${D(C.category)}照片 ${String(C.no).padStart(2,"0")}`,className:"max-h-[70vh] max-w-full border border-line bg-[var(--paper-soft)] object-contain",onClick:A=>A.stopPropagation()}),u.jsx("button",{onClick:A=>{A.stopPropagation(),Y(1)},"aria-label":o("photos.next"),className:"absolute right-2 z-10 flex h-10 w-10 items-center justify-center border border-line bg-[var(--paper)] text-mute transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] sm:right-5",children:u.jsx(Rp,{size:22})})]}),u.jsx("div",{className:"border-t border-line px-4 py-3 sm:px-6",children:u.jsxs("p",{className:"font-mono text-[11px] uppercase tracking-widest text-mute",children:[D(C.category)," / ",String(C.no).padStart(2,"0"),u.jsx("span",{className:"mx-2 text-[var(--line)]",children:"/"}),C.date,u.jsx("span",{className:"mx-2 text-[var(--line)]",children:"/"}),o("photos.kbdHint")]})})]})}),document.body)]})},Ay=()=>{const{t:o}=Tn();return Da(o("photos.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(zy,{})})},js=[{id:"1",title:"代码大全（第 2 版）",author:"Steve McConnell",category:"编程",status:"read"},{id:"2",title:"重构：改善既有代码的设计（第 2 版）",author:"Martin Fowler",category:"编程",status:"read"},{id:"3",title:"人月神话",author:"Frederick P. Brooks Jr.",category:"编程",status:"read"},{id:"4",title:"黑客与画家",author:"Paul Graham",category:"编程",status:"read"},{id:"5",title:"计算机程序的构造和解释（SICP）",author:"Harold Abelson / Gerald Jay Sussman",category:"编程",status:"want"},{id:"6",title:"编程珠玑",author:"Jon Bentley",category:"编程",status:"want"},{id:"7",title:"代码整洁之道",author:"Robert C. Martin",category:"编程",status:"want"},{id:"8",title:"深入理解计算机系统",author:"Randal E. Bryant / David R. O’Hallaron",category:"编程",status:"want"},{id:"9",title:"设计中的设计",author:"原研哉",category:"设计",status:"reading",progress:60},{id:"10",title:"写给大家看的设计书",author:"Robin Williams",category:"设计",status:"read"},{id:"11",title:"秩序感：装饰艺术的心理学研究",author:"E. H. Gombrich",category:"设计",status:"want"},{id:"12",title:"活着",author:"余华",category:"文学",status:"read"},{id:"13",title:"百年孤独",author:"加西亚·马尔克斯",category:"文学",status:"reading",progress:35},{id:"14",title:"围城",author:"钱锺书",category:"文学",status:"read"},{id:"15",title:"平凡的世界",author:"路遥",category:"文学",status:"read"},{id:"16",title:"红楼梦",author:"曹雪芹",category:"文学",status:"want"}],Ny={reading:"border-[var(--accent)] text-[var(--accent)]",read:"border-line text-mute",want:"border-line text-mute"},Ey=(o,T)=>T(o==="reading"?"reading.statusReading":o==="read"?"reading.statusRead":"reading.statusWant"),My=()=>{const{t:o}=Tn(),T=x=>js.filter(m=>m.status===x).length;return u.jsx("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-5xl",children:[u.jsx(Xt,{index:5,label:o("reading.eyebrow"),title:o("reading.title"),extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(js.length).padStart(2,"0")," ",o("reading.total")]})}),u.jsx(pn,{children:u.jsxs("div",{className:"mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-line pb-5 font-mono text-xs text-mute",children:[u.jsxs("span",{children:[u.jsx("span",{className:"text-[var(--accent)]",children:String(T("reading")).padStart(2,"0")})," ",o("reading.statusReading")]}),u.jsxs("span",{children:[u.jsx("span",{className:"text-ink",children:String(T("read")).padStart(2,"0")})," ",o("reading.statusRead")]}),u.jsxs("span",{children:[u.jsx("span",{children:String(T("want")).padStart(2,"0")})," ",o("reading.statusWant")]})]})}),u.jsx("div",{className:"border-b border-line",children:js.map((x,m)=>u.jsx(pn,{delay:m*.03,children:u.jsxs("div",{className:"group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-t border-line px-2 py-5 transition-colors duration-200 hover:bg-soft sm:py-6",children:[u.jsx("div",{className:"col-span-3 sm:col-span-2",children:u.jsx("span",{className:`inline-block border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${Ny[x.status]}`,children:Ey(x.status,o)})}),u.jsxs("div",{className:"col-span-9 sm:col-span-7",children:[u.jsx("h3",{className:"font-display text-lg font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-xl",children:x.title}),u.jsx("p",{className:"mt-0.5 font-mono text-xs text-mute",children:x.author})]}),u.jsxs("div",{className:"col-span-12 flex items-center justify-between gap-4 pl-0 sm:col-span-3 sm:justify-end",children:[u.jsx("span",{className:"border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-mute",children:x.category}),x.status==="reading"&&x.progress!==void 0?u.jsxs("span",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"h-1 w-16 overflow-hidden bg-[var(--line)] sm:w-20",children:u.jsx("span",{className:"block h-full bg-[var(--accent)]",style:{width:`${x.progress}%`}})}),u.jsxs("span",{className:"font-mono text-[10px] text-[var(--accent)]",children:[x.progress,"%"]})]}):u.jsx("span",{className:"font-mono text-xs text-mute",children:"—"})]})]})},x.id))})]})})},wy=()=>{const{t:o}=Tn();return Da(o("reading.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(My,{})})},Jr=[{name:"GitHub",url:"https://github.com",category:"开发",desc:"代码托管与开源协作，世界的版本库。"},{name:"Vite",url:"https://vite.dev",category:"开发",desc:"下一代前端构建工具，秒级冷启动。"},{name:"TypeScript",url:"https://www.typescriptlang.org",category:"开发",desc:"带类型的 JavaScript，规模化的底气。"},{name:"pnpm",url:"https://pnpm.io",category:"开发",desc:"快速、省磁盘的包管理器。"},{name:"Docker",url:"https://www.docker.com",category:"开发",desc:"容器化交付，环境一致性的答案。"},{name:"Figma",url:"https://www.figma.com",category:"设计",desc:"界面设计与原型协作的一站式画布。"},{name:"Google Fonts",url:"https://fonts.google.com",category:"设计",desc:"开源字体库，本站字体也来自这里。"},{name:"Excalidraw",url:"https://excalidraw.com",category:"设计",desc:"手绘风白板，画架构图的手感利器。"},{name:"Coolors",url:"https://coolors.co",category:"设计",desc:"配色方案生成器，快速搭调色板。"},{name:"Obsidian",url:"https://obsidian.md",category:"效率",desc:"本地优先的双链笔记，知识沉淀的仓库。"},{name:"Raycast",url:"https://www.raycast.com",category:"效率",desc:"macOS 启动器，一切皆可快捷键。"},{name:"Notion",url:"https://www.notion.so",category:"效率",desc:"一体化工作区，文档、数据库与看板。"},{name:"Todoist",url:"https://todoist.com",category:"效率",desc:"跨平台任务清单，GTD 的轻量落地。"},{name:"语雀",url:"https://www.yuque.com",category:"效率",desc:"结构化文档与团队知识库。"}],Oy=()=>{const{t:o}=Tn(),T=Array.from(new Set(Jr.map(x=>x.category)));return u.jsx("section",{className:"relative px-4 py-16 sm:px-6 sm:py-24 md:px-8",children:u.jsxs("div",{className:"mx-auto max-w-6xl",children:[u.jsx(Xt,{index:6,label:o("tools.eyebrow"),title:o("tools.title"),extra:u.jsxs("span",{className:"font-mono text-sm text-mute",children:[String(Jr.length).padStart(2,"0")," ",o("tools.total")]})}),u.jsx("div",{className:"mt-10 space-y-14",children:T.map((x,m)=>u.jsxs("div",{children:[u.jsx(pn,{children:u.jsxs("div",{className:"flex items-baseline justify-between border-b border-line pb-3",children:[u.jsxs("h3",{className:"eyebrow text-accent",children:[String(m+1).padStart(2,"0")," — ",x]}),u.jsxs("span",{className:"font-mono text-[10px] uppercase tracking-widest text-mute",children:[String(Jr.filter(j=>j.category===x).length).padStart(2,"0")," ITEMS"]})]})}),u.jsx("div",{className:"mt-6 grid gap-px border border-line bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3",children:Jr.filter(j=>j.category===x).map((j,z)=>u.jsx(pn,{delay:z%3*.06,className:"h-full",children:u.jsxs("a",{href:j.url,target:"_blank",rel:"noopener noreferrer",className:"group flex h-full flex-col bg-[var(--paper)] p-5 transition-colors duration-300 hover:bg-soft sm:p-6",children:[u.jsxs("div",{className:"flex items-start justify-between gap-3",children:[u.jsx("h4",{className:"font-display text-lg font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)]",children:j.name}),u.jsx(zs,{size:17,className:"mt-1 shrink-0 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"})]}),u.jsx("p",{className:"mt-2 text-sm leading-relaxed text-mute",children:j.desc}),u.jsxs("div",{className:"mt-auto flex items-center justify-between pt-5",children:[u.jsx("span",{className:"font-mono text-[10px] uppercase tracking-widest text-mute",children:j.url.replace(/^https?:\/\/(www\.)?/,"")}),u.jsx("span",{className:"font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]",children:o("tools.visit")})]})]})},j.name))})]},x))})]})})},Dy=()=>{const{t:o}=Tn();return Da(o("tools.title")),u.jsx("div",{className:"relative min-h-screen",children:u.jsx(Oy,{})})},Uy=({code:o,title:T,desc:x,backLabel:m,onBack:j,fullScreen:z=!1})=>u.jsx("div",{className:`relative flex items-center justify-center px-4 ${z?"min-h-[100svh]":"min-h-[70vh]"}`,children:u.jsxs("div",{className:"w-full max-w-md border border-line bg-[var(--paper)] p-10 shadow-[8px_8px_0_0_var(--ink)]",children:[u.jsx("p",{className:"eyebrow text-accent",children:o}),u.jsx("h1",{className:"mt-4 font-display text-4xl font-semibold",children:T}),u.jsx("p",{className:"mt-3 text-sm text-mute",children:x}),u.jsxs("button",{onClick:j,className:"mt-8 inline-flex cursor-pointer items-center gap-2 border border-[var(--ink)] bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]",children:[u.jsx(qp,{size:15}),m]})]})}),Cy=()=>{const{t:o}=Tn(),T=Pr();return Da("404"),u.jsx(Uy,{fullScreen:!0,code:"404 — PAGE NOT FOUND",title:o("notFound.title"),desc:o("notFound.desc"),backLabel:o("notFound.back"),onBack:()=>T("/home")})},Hy=k.lazy(()=>Km(()=>import("./ArticlePage-BNJvfvT6.js"),__vite__mapDeps([0,1,2,3,4,5,6]))),By=k.lazy(()=>Km(()=>import("./DiaryPage-DA9S2Orl.js"),__vite__mapDeps([7,1,2,3,4,5,6]))),Ry=()=>u.jsx("div",{className:"flex min-h-[60vh] items-center justify-center",children:u.jsxs("p",{className:"eyebrow text-mute",children:["LOADING",u.jsx("span",{className:"blink ml-1 inline-block h-3 w-2 translate-y-0.5 bg-[var(--accent)]"})]})}),qy=()=>{try{const o=localStorage.getItem("blog-theme");if(o==="light")return!1;if(o==="dark")return!0}catch{}return window.matchMedia("(prefers-color-scheme: dark)").matches},Yy=()=>{const[o,T]=k.useState(qy),{t:x}=Tn(),m=Np(),j=Pr(),{scrollYProgress:z}=Es(),D=Al(z,{stiffness:100,damping:30,restDelta:.001});let q="";m.pathname==="/home"?q="home":m.pathname==="/diaries"||m.pathname.startsWith("/diary/")?q="diaries":m.pathname==="/articles"||m.pathname.startsWith("/article/")?q="articles":m.pathname==="/photos"?q="photos":m.pathname==="/reading"?q="reading":m.pathname==="/tools"&&(q="tools"),k.useEffect(()=>{window.scrollTo(0,0)},[m.pathname]),k.useEffect(()=>{document.documentElement.setAttribute("data-theme",o?"dark":"light"),document.querySelector('meta[name="theme-color"]')?.setAttribute("content",o?"#14120E":"#F3F0E9")},[o]);const Y=k.useCallback(()=>{T(K=>{const N=!K;try{localStorage.setItem("blog-theme",N?"dark":"light")}catch{}return N})},[]),C=(K,N)=>{K.preventDefault(),N==="home"?j("/home"):N==="diaries"?j("/diaries"):N==="articles"?j("/articles"):N==="photos"?j("/photos"):N==="reading"?j("/reading"):N==="tools"&&j("/tools")};return u.jsxs("div",{className:"font-sans relative min-h-screen overflow-x-clip bg-[var(--paper)] text-ink transition-colors duration-300",children:[u.jsx(iy,{}),u.jsx(uy,{quantity:80,size:1.5,color:o?[.929,.914,.875]:[.106,.098,.082]}),u.jsxs(Ep,{children:[u.jsx(ze,{path:"/",element:u.jsx(Mp,{to:"/home",replace:!0})}),u.jsxs(ze,{element:u.jsxs(u.Fragment,{children:[u.jsx("a",{href:"#main",onClick:K=>{K.preventDefault();const N=document.getElementById("main");N?.focus(),N?.scrollIntoView()},className:"sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper",children:x("navigation.skip")}),u.jsx(ty,{scaleX:D}),u.jsx(ey,{activeSection:q,isDarkMode:o,onToggleTheme:Y,handleNavClick:C}),u.jsx("main",{id:"main",tabIndex:-1,className:"relative z-10 pt-16 focus:outline-none",children:u.jsx(k.Suspense,{fallback:u.jsx(Ry,{}),children:u.jsx(wp,{})})}),u.jsx(ly,{}),u.jsx(ry,{})]}),children:[u.jsx(ze,{path:"/home",element:u.jsx(py,{isDarkMode:o})}),u.jsx(ze,{path:"/articles",element:u.jsx(xy,{})}),u.jsx(ze,{path:"/article/:id",element:u.jsx(Hy,{})}),u.jsx(ze,{path:"/diaries",element:u.jsx(Sy,{})}),u.jsx(ze,{path:"/diary/:id",element:u.jsx(By,{})}),u.jsx(ze,{path:"/photos",element:u.jsx(Ay,{})}),u.jsx(ze,{path:"/reading",element:u.jsx(wy,{})}),u.jsx(ze,{path:"/tools",element:u.jsx(Dy,{})})]}),u.jsx(ze,{path:"*",element:u.jsx(Cy,{})})]})]})},Gy=()=>u.jsx(Ap,{children:u.jsx(Yy,{})}),Xm=sessionStorage.getItem("redirect");Xm&&(sessionStorage.removeItem("redirect"),window.history.replaceState(null,"",Xm));window.location.hash.startsWith("#/")&&window.history.replaceState(null,"",window.location.hash.slice(1));Lp.createRoot(document.getElementById("root")).render(u.jsx(k.StrictMode,{children:u.jsx(Gy,{})}));export{Ir as E,Uy as N,wa as a,Ns as b,Vy as c,Oa as d,Ky as e,vy as h,yy as r,Da as u};
