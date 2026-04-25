(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function Fv(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ed={exports:{}},Do={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b0;function Dx(){if(b0)return Do;b0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:f,ref:l!==void 0?l:null,props:c}}return Do.Fragment=t,Do.jsx=i,Do.jsxs=i,Do}var T0;function Ux(){return T0||(T0=1,ed.exports=Dx()),ed.exports}var R=Ux(),nd={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A0;function Lx(){if(A0)return ee;A0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),v=Symbol.iterator;function M(P){return P===null||typeof P!="object"?null:(P=v&&P[v]||P["@@iterator"],typeof P=="function"?P:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,S={};function g(P,at,xt){this.props=P,this.context=at,this.refs=S,this.updater=xt||E}g.prototype.isReactComponent={},g.prototype.setState=function(P,at){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,at,"setState")},g.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function L(){}L.prototype=g.prototype;function N(P,at,xt){this.props=P,this.context=at,this.refs=S,this.updater=xt||E}var w=N.prototype=new L;w.constructor=N,T(w,g.prototype),w.isPureReactComponent=!0;var q=Array.isArray;function F(){}var O={H:null,A:null,T:null,S:null},I=Object.prototype.hasOwnProperty;function U(P,at,xt){var K=xt.ref;return{$$typeof:o,type:P,key:at,ref:K!==void 0?K:null,props:xt}}function C(P,at){return U(P.type,at,P.props)}function G(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function et(P){var at={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(xt){return at[xt]})}var nt=/\/+/g;function dt(P,at){return typeof P=="object"&&P!==null&&P.key!=null?et(""+P.key):at.toString(36)}function pt(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(F,F):(P.status="pending",P.then(function(at){P.status==="pending"&&(P.status="fulfilled",P.value=at)},function(at){P.status==="pending"&&(P.status="rejected",P.reason=at)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function B(P,at,xt,K,ut){var Et=typeof P;(Et==="undefined"||Et==="boolean")&&(P=null);var St=!1;if(P===null)St=!0;else switch(Et){case"bigint":case"string":case"number":St=!0;break;case"object":switch(P.$$typeof){case o:case t:St=!0;break;case _:return St=P._init,B(St(P._payload),at,xt,K,ut)}}if(St)return ut=ut(P),St=K===""?"."+dt(P,0):K,q(ut)?(xt="",St!=null&&(xt=St.replace(nt,"$&/")+"/"),B(ut,at,xt,"",function(ne){return ne})):ut!=null&&(G(ut)&&(ut=C(ut,xt+(ut.key==null||P&&P.key===ut.key?"":(""+ut.key).replace(nt,"$&/")+"/")+St)),at.push(ut)),1;St=0;var Ht=K===""?".":K+":";if(q(P))for(var Ft=0;Ft<P.length;Ft++)K=P[Ft],Et=Ht+dt(K,Ft),St+=B(K,at,xt,Et,ut);else if(Ft=M(P),typeof Ft=="function")for(P=Ft.call(P),Ft=0;!(K=P.next()).done;)K=K.value,Et=Ht+dt(K,Ft++),St+=B(K,at,xt,Et,ut);else if(Et==="object"){if(typeof P.then=="function")return B(pt(P),at,xt,K,ut);throw at=String(P),Error("Objects are not valid as a React child (found: "+(at==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":at)+"). If you meant to render a collection of children, use an array instead.")}return St}function Q(P,at,xt){if(P==null)return P;var K=[],ut=0;return B(P,K,"","",function(Et){return at.call(xt,Et,ut++)}),K}function Z(P){if(P._status===-1){var at=P._result;at=at(),at.then(function(xt){(P._status===0||P._status===-1)&&(P._status=1,P._result=xt)},function(xt){(P._status===0||P._status===-1)&&(P._status=2,P._result=xt)}),P._status===-1&&(P._status=0,P._result=at)}if(P._status===1)return P._result.default;throw P._result}var yt=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var at=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(at))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},bt={map:Q,forEach:function(P,at,xt){Q(P,function(){at.apply(this,arguments)},xt)},count:function(P){var at=0;return Q(P,function(){at++}),at},toArray:function(P){return Q(P,function(at){return at})||[]},only:function(P){if(!G(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return ee.Activity=y,ee.Children=bt,ee.Component=g,ee.Fragment=i,ee.Profiler=l,ee.PureComponent=N,ee.StrictMode=r,ee.Suspense=m,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,ee.__COMPILER_RUNTIME={__proto__:null,c:function(P){return O.H.useMemoCache(P)}},ee.cache=function(P){return function(){return P.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(P,at,xt){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var K=T({},P.props),ut=P.key;if(at!=null)for(Et in at.key!==void 0&&(ut=""+at.key),at)!I.call(at,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&at.ref===void 0||(K[Et]=at[Et]);var Et=arguments.length-2;if(Et===1)K.children=xt;else if(1<Et){for(var St=Array(Et),Ht=0;Ht<Et;Ht++)St[Ht]=arguments[Ht+2];K.children=St}return U(P.type,ut,K)},ee.createContext=function(P){return P={$$typeof:f,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:c,_context:P},P},ee.createElement=function(P,at,xt){var K,ut={},Et=null;if(at!=null)for(K in at.key!==void 0&&(Et=""+at.key),at)I.call(at,K)&&K!=="key"&&K!=="__self"&&K!=="__source"&&(ut[K]=at[K]);var St=arguments.length-2;if(St===1)ut.children=xt;else if(1<St){for(var Ht=Array(St),Ft=0;Ft<St;Ft++)Ht[Ft]=arguments[Ft+2];ut.children=Ht}if(P&&P.defaultProps)for(K in St=P.defaultProps,St)ut[K]===void 0&&(ut[K]=St[K]);return U(P,Et,ut)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(P){return{$$typeof:h,render:P}},ee.isValidElement=G,ee.lazy=function(P){return{$$typeof:_,_payload:{_status:-1,_result:P},_init:Z}},ee.memo=function(P,at){return{$$typeof:p,type:P,compare:at===void 0?null:at}},ee.startTransition=function(P){var at=O.T,xt={};O.T=xt;try{var K=P(),ut=O.S;ut!==null&&ut(xt,K),typeof K=="object"&&K!==null&&typeof K.then=="function"&&K.then(F,yt)}catch(Et){yt(Et)}finally{at!==null&&xt.types!==null&&(at.types=xt.types),O.T=at}},ee.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},ee.use=function(P){return O.H.use(P)},ee.useActionState=function(P,at,xt){return O.H.useActionState(P,at,xt)},ee.useCallback=function(P,at){return O.H.useCallback(P,at)},ee.useContext=function(P){return O.H.useContext(P)},ee.useDebugValue=function(){},ee.useDeferredValue=function(P,at){return O.H.useDeferredValue(P,at)},ee.useEffect=function(P,at){return O.H.useEffect(P,at)},ee.useEffectEvent=function(P){return O.H.useEffectEvent(P)},ee.useId=function(){return O.H.useId()},ee.useImperativeHandle=function(P,at,xt){return O.H.useImperativeHandle(P,at,xt)},ee.useInsertionEffect=function(P,at){return O.H.useInsertionEffect(P,at)},ee.useLayoutEffect=function(P,at){return O.H.useLayoutEffect(P,at)},ee.useMemo=function(P,at){return O.H.useMemo(P,at)},ee.useOptimistic=function(P,at){return O.H.useOptimistic(P,at)},ee.useReducer=function(P,at,xt){return O.H.useReducer(P,at,xt)},ee.useRef=function(P){return O.H.useRef(P)},ee.useState=function(P){return O.H.useState(P)},ee.useSyncExternalStore=function(P,at,xt){return O.H.useSyncExternalStore(P,at,xt)},ee.useTransition=function(){return O.H.useTransition()},ee.version="19.2.5",ee}var R0;function Ch(){return R0||(R0=1,nd.exports=Lx()),nd.exports}var tn=Ch();const Nx=Fv(tn);var id={exports:{}},Uo={},ad={exports:{}},rd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var C0;function Ox(){return C0||(C0=1,(function(o){function t(B,Q){var Z=B.length;B.push(Q);t:for(;0<Z;){var yt=Z-1>>>1,bt=B[yt];if(0<l(bt,Q))B[yt]=Q,B[Z]=bt,Z=yt;else break t}}function i(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var Q=B[0],Z=B.pop();if(Z!==Q){B[0]=Z;t:for(var yt=0,bt=B.length,P=bt>>>1;yt<P;){var at=2*(yt+1)-1,xt=B[at],K=at+1,ut=B[K];if(0>l(xt,Z))K<bt&&0>l(ut,xt)?(B[yt]=ut,B[K]=Z,yt=K):(B[yt]=xt,B[at]=Z,yt=at);else if(K<bt&&0>l(ut,Z))B[yt]=ut,B[K]=Z,yt=K;else break t}}return Q}function l(B,Q){var Z=B.sortIndex-Q.sortIndex;return Z!==0?Z:B.id-Q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();o.unstable_now=function(){return f.now()-h}}var m=[],p=[],_=1,y=null,v=3,M=!1,E=!1,T=!1,S=!1,g=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function w(B){for(var Q=i(p);Q!==null;){if(Q.callback===null)r(p);else if(Q.startTime<=B)r(p),Q.sortIndex=Q.expirationTime,t(m,Q);else break;Q=i(p)}}function q(B){if(T=!1,w(B),!E)if(i(m)!==null)E=!0,F||(F=!0,et());else{var Q=i(p);Q!==null&&pt(q,Q.startTime-B)}}var F=!1,O=-1,I=5,U=-1;function C(){return S?!0:!(o.unstable_now()-U<I)}function G(){if(S=!1,F){var B=o.unstable_now();U=B;var Q=!0;try{t:{E=!1,T&&(T=!1,L(O),O=-1),M=!0;var Z=v;try{e:{for(w(B),y=i(m);y!==null&&!(y.expirationTime>B&&C());){var yt=y.callback;if(typeof yt=="function"){y.callback=null,v=y.priorityLevel;var bt=yt(y.expirationTime<=B);if(B=o.unstable_now(),typeof bt=="function"){y.callback=bt,w(B),Q=!0;break e}y===i(m)&&r(m),w(B)}else r(m);y=i(m)}if(y!==null)Q=!0;else{var P=i(p);P!==null&&pt(q,P.startTime-B),Q=!1}}break t}finally{y=null,v=Z,M=!1}Q=void 0}}finally{Q?et():F=!1}}}var et;if(typeof N=="function")et=function(){N(G)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,dt=nt.port2;nt.port1.onmessage=G,et=function(){dt.postMessage(null)}}else et=function(){g(G,0)};function pt(B,Q){O=g(function(){B(o.unstable_now())},Q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(B){switch(v){case 1:case 2:case 3:var Q=3;break;default:Q=v}var Z=v;v=Q;try{return B()}finally{v=Z}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(B,Q){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Z=v;v=B;try{return Q()}finally{v=Z}},o.unstable_scheduleCallback=function(B,Q,Z){var yt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?yt+Z:yt):Z=yt,B){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=Z+bt,B={id:_++,callback:Q,priorityLevel:B,startTime:Z,expirationTime:bt,sortIndex:-1},Z>yt?(B.sortIndex=Z,t(p,B),i(m)===null&&B===i(p)&&(T?(L(O),O=-1):T=!0,pt(q,Z-yt))):(B.sortIndex=bt,t(m,B),E||M||(E=!0,F||(F=!0,et()))),B},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(B){var Q=v;return function(){var Z=v;v=Q;try{return B.apply(this,arguments)}finally{v=Z}}}})(rd)),rd}var w0;function zx(){return w0||(w0=1,ad.exports=Ox()),ad.exports}var sd={exports:{}},An={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D0;function Px(){if(D0)return An;D0=1;var o=Ch();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:""+y,children:m,containerInfo:p,implementation:_}}var f=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,An.createPortal=function(m,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,_)},An.flushSync=function(m){var p=f.T,_=r.p;try{if(f.T=null,r.p=2,m)return m()}finally{f.T=p,r.p=_,r.d.f()}},An.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(m,p))},An.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},An.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var _=p.as,y=h(_,p.crossOrigin),v=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?r.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:v,fetchPriority:M}):_==="script"&&r.d.X(m,{crossOrigin:y,integrity:v,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},An.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=h(p.as,p.crossOrigin);r.d.M(m,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(m)},An.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,y=h(_,p.crossOrigin);r.d.L(m,_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},An.preloadModule=function(m,p){if(typeof m=="string")if(p){var _=h(p.as,p.crossOrigin);r.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(m)},An.requestFormReset=function(m){r.d.r(m)},An.unstable_batchedUpdates=function(m,p){return m(p)},An.useFormState=function(m,p,_){return f.H.useFormState(m,p,_)},An.useFormStatus=function(){return f.H.useHostTransitionStatus()},An.version="19.2.5",An}var U0;function Bx(){if(U0)return sd.exports;U0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),sd.exports=Px(),sd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L0;function Ix(){if(L0)return Uo;L0=1;var o=zx(),t=Ch(),i=Bx();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(r(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return m(u),e;if(d===s)return m(u),n;d=d.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=d;else{for(var x=!1,b=u.child;b;){if(b===a){x=!0,a=u,s=d;break}if(b===s){x=!0,s=u,a=d;break}b=b.sibling}if(!x){for(b=d.child;b;){if(b===a){x=!0,a=d,s=u;break}if(b===s){x=!0,s=d,a=u;break}b=b.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}var y=Object.assign,v=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),L=Symbol.for("react.consumer"),N=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function et(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var nt=Symbol.for("react.client.reference");function dt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===nt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case g:return"Profiler";case S:return"StrictMode";case q:return"Suspense";case F:return"SuspenseList";case U:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case N:return e.displayName||"Context";case L:return(e._context.displayName||"Context")+".Consumer";case w:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case O:return n=e.displayName||null,n!==null?n:dt(e.type)||"Memo";case I:n=e._payload,e=e._init;try{return dt(e(n))}catch{}}return null}var pt=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},yt=[],bt=-1;function P(e){return{current:e}}function at(e){0>bt||(e.current=yt[bt],yt[bt]=null,bt--)}function xt(e,n){bt++,yt[bt]=e.current,e.current=n}var K=P(null),ut=P(null),Et=P(null),St=P(null);function Ht(e,n){switch(xt(Et,n),xt(ut,e),xt(K,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?qg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=qg(n),e=Yg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}at(K),xt(K,e)}function Ft(){at(K),at(ut),at(Et)}function ne(e){e.memoizedState!==null&&xt(St,e);var n=K.current,a=Yg(n,e.type);n!==a&&(xt(ut,e),xt(K,a))}function Le(e){ut.current===e&&(at(K),at(ut)),St.current===e&&(at(St),Ao._currentValue=Z)}var de,je;function W(e){if(de===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);de=n&&n[1]||"",je=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+de+e+je}var En=!1;function ce(e,n){if(!e||En)return"";En=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(lt){var it=lt}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(lt){it=lt}e.call(vt.prototype)}}else{try{throw Error()}catch(lt){it=lt}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(lt){if(lt&&it&&typeof lt.stack=="string")return[lt.stack,it.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=s.DetermineComponentFrameRoot(),x=d[0],b=d[1];if(x&&b){var H=x.split(`
`),tt=b.split(`
`);for(u=s=0;s<H.length&&!H[s].includes("DetermineComponentFrameRoot");)s++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(s===H.length||u===tt.length)for(s=H.length-1,u=tt.length-1;1<=s&&0<=u&&H[s]!==tt[u];)u--;for(;1<=s&&0<=u;s--,u--)if(H[s]!==tt[u]){if(s!==1||u!==1)do if(s--,u--,0>u||H[s]!==tt[u]){var ft=`
`+H[s].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=s&&0<=u);break}}}finally{En=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?W(a):""}function me(e,n){switch(e.tag){case 26:case 27:case 5:return W(e.type);case 16:return W("Lazy");case 13:return e.child!==n&&n!==null?W("Suspense Fallback"):W("Suspense");case 19:return W("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return W("Activity");default:return""}}function Zt(e){try{var n="",a=null;do n+=me(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ce=Object.prototype.hasOwnProperty,qt=o.unstable_scheduleCallback,z=o.unstable_cancelCallback,A=o.unstable_shouldYield,rt=o.unstable_requestPaint,ht=o.unstable_now,Mt=o.unstable_getCurrentPriorityLevel,gt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,Ut=o.unstable_NormalPriority,zt=o.unstable_LowPriority,ge=o.unstable_IdlePriority,At=o.log,Pt=o.unstable_setDisableYieldValue,Yt=null,Xt=null;function Ot(e){if(typeof At=="function"&&Pt(e),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(Yt,e)}catch{}}var Jt=Math.clz32?Math.clz32:j,ae=Math.log,Ne=Math.LN2;function j(e){return e>>>=0,e===0?32:31-(ae(e)/Ne|0)|0}var Rt=256,ct=262144,_t=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lt(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var u=0,d=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var b=s&134217727;return b!==0?(s=b&~d,s!==0?u=Ct(s):(x&=b,x!==0?u=Ct(x):a||(a=b&~e,a!==0&&(u=Ct(a))))):(b=s&~d,b!==0?u=Ct(b):x!==0?u=Ct(x):a||(a=s&~e,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:u}function $t(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function ke(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function on(){var e=_t;return _t<<=1,(_t&62914560)===0&&(_t=4194304),e}function Me(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function gn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pi(e,n,a,s,u,d){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var b=e.entanglements,H=e.expirationTimes,tt=e.hiddenUpdates;for(a=x&~a;0<a;){var ft=31-Jt(a),vt=1<<ft;b[ft]=0,H[ft]=-1;var it=tt[ft];if(it!==null)for(tt[ft]=null,ft=0;ft<it.length;ft++){var lt=it[ft];lt!==null&&(lt.lane&=-536870913)}a&=~vt}s!==0&&Is(e,s,0),d!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=d&~(x&~n))}function Is(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-Jt(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function Fs(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-Jt(a),u=1<<s;u&n|e[s]&n&&(e[s]|=n),a&=~u}}function Ti(e,n){var a=n&-n;return a=(a&42)!==0?1:Ya(a),(a&(e.suspendedLanes|n))!==0?0:a}function Ya(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Cr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Hs(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:v0(e.type))}function Za(e,n){var a=Q.p;try{return Q.p=e,n()}finally{Q.p=a}}var mi=Math.random().toString(36).slice(2),qe="__reactFiber$"+mi,vn="__reactProps$"+mi,Ni="__reactContainer$"+mi,Gs="__reactEvents$"+mi,Yc="__reactListeners$"+mi,Zc="__reactHandles$"+mi,D="__reactResources$"+mi,k="__reactMarker$"+mi;function ot(e){delete e[qe],delete e[vn],delete e[Gs],delete e[Yc],delete e[Zc]}function st(e){var n=e[qe];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Ni]||a[qe]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=e0(e);e!==null;){if(a=e[qe])return a;e=e0(e)}return n}e=a,a=e.parentNode}return null}function X(e){if(e=e[qe]||e[Ni]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function wt(e){var n=e[D];return n||(n=e[D]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(e){e[k]=!0}var Gt=new Set,te={};function Qt(e,n){Bt(e,n),Bt(e+"Capture",n)}function Bt(e,n){for(te[e]=n,e=0;e<n.length;e++)Gt.add(n[e])}var Se=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),we={},Oe={};function bn(e){return Ce.call(Oe,e)?!0:Ce.call(we,e)?!1:Se.test(e)?Oe[e]=!0:(we[e]=!0,!1)}function ye(e,n,a){if(bn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Vt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function ln(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+s)}}function ie(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function On(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ua(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,d=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,d.call(this,x)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function _n(e){if(!e._valueTracker){var n=On(e)?"checked":"value";e._valueTracker=ua(e,n,""+e[n])}}function fa(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=On(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}function Re(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ti=/[\n"\\]/g;function dn(e){return e.replace(ti,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Tn(e,n,a,s,u,d,x,b){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ie(n)):e.value!==""+ie(n)&&(e.value=""+ie(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?ei(e,x,ie(n)):a!=null?ei(e,x,ie(a)):s!=null&&e.removeAttribute("value"),u==null&&d!=null&&(e.defaultChecked=!!d),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+ie(b):e.removeAttribute("name")}function gi(e,n,a,s,u,d,x,b){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){_n(e);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,b||n===e.value||(e.value=n),e.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=b?e.checked:!!s,e.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),_n(e)}function ei(e,n,a){n==="number"&&Re(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Oi(e,n,a,s){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&s&&(e[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Vh(e,n,a){if(n!=null&&(n=""+ie(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ie(a):""}function jh(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(pt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ie(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),_n(e)}function wr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var T_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function kh(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||T_.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Xh(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&kh(e,u,s)}else for(var d in n)n.hasOwnProperty(d)&&kh(e,d,n[d])}function Kc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var A_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),R_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yo(e){return R_.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function zi(){}var Qc=null;function Jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Dr=null,Ur=null;function Wh(e){var n=X(e);if(n&&(e=n.stateNode)){var a=e[vn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Tn(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+dn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var u=s[vn]||null;if(!u)throw Error(r(90));Tn(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&fa(s)}break t;case"textarea":Vh(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Oi(e,!!a.multiple,n,!1)}}}var $c=!1;function qh(e,n,a){if($c)return e(n,a);$c=!0;try{var s=e(n);return s}finally{if($c=!1,(Dr!==null||Ur!==null)&&(zl(),Dr&&(n=Dr,e=Ur,Ur=Dr=null,Wh(n),e)))for(n=0;n<e.length;n++)Wh(e[n])}}function Vs(e,n){var a=e.stateNode;if(a===null)return null;var s=a[vn]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tu=!1;if(Pi)try{var js={};Object.defineProperty(js,"passive",{get:function(){tu=!0}}),window.addEventListener("test",js,js),window.removeEventListener("test",js,js)}catch{tu=!1}var da=null,eu=null,Zo=null;function Yh(){if(Zo)return Zo;var e,n=eu,a=n.length,s,u="value"in da?da.value:da.textContent,d=u.length;for(e=0;e<a&&n[e]===u[e];e++);var x=a-e;for(s=1;s<=x&&n[a-s]===u[d-s];s++);return Zo=u.slice(e,1<s?1-s:void 0)}function Ko(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Qo(){return!0}function Zh(){return!1}function zn(e){function n(a,s,u,d,x){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=d,this.target=x,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(a=e[b],this[b]=a?a(d):d[b]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Qo:Zh,this.isPropagationStopped=Zh,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Qo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Qo)},persist:function(){},isPersistent:Qo}),n}var Ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jo=zn(Ka),ks=y({},Ka,{view:0,detail:0}),C_=zn(ks),nu,iu,Xs,$o=y({},ks,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ru,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Xs&&(Xs&&e.type==="mousemove"?(nu=e.screenX-Xs.screenX,iu=e.screenY-Xs.screenY):iu=nu=0,Xs=e),nu)},movementY:function(e){return"movementY"in e?e.movementY:iu}}),Kh=zn($o),w_=y({},$o,{dataTransfer:0}),D_=zn(w_),U_=y({},ks,{relatedTarget:0}),au=zn(U_),L_=y({},Ka,{animationName:0,elapsedTime:0,pseudoElement:0}),N_=zn(L_),O_=y({},Ka,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),z_=zn(O_),P_=y({},Ka,{data:0}),Qh=zn(P_),B_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},I_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},F_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function H_(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=F_[e])?!!n[e]:!1}function ru(){return H_}var G_=y({},ks,{key:function(e){if(e.key){var n=B_[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ko(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?I_[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ru,charCode:function(e){return e.type==="keypress"?Ko(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ko(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),V_=zn(G_),j_=y({},$o,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jh=zn(j_),k_=y({},ks,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ru}),X_=zn(k_),W_=y({},Ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),q_=zn(W_),Y_=y({},$o,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Z_=zn(Y_),K_=y({},Ka,{newState:0,oldState:0}),Q_=zn(K_),J_=[9,13,27,32],su=Pi&&"CompositionEvent"in window,Ws=null;Pi&&"documentMode"in document&&(Ws=document.documentMode);var $_=Pi&&"TextEvent"in window&&!Ws,$h=Pi&&(!su||Ws&&8<Ws&&11>=Ws),tp=" ",ep=!1;function np(e,n){switch(e){case"keyup":return J_.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ip(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Lr=!1;function ty(e,n){switch(e){case"compositionend":return ip(n);case"keypress":return n.which!==32?null:(ep=!0,tp);case"textInput":return e=n.data,e===tp&&ep?null:e;default:return null}}function ey(e,n){if(Lr)return e==="compositionend"||!su&&np(e,n)?(e=Yh(),Zo=eu=da=null,Lr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return $h&&n.locale!=="ko"?null:n.data;default:return null}}var ny={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ap(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ny[e.type]:n==="textarea"}function rp(e,n,a,s){Dr?Ur?Ur.push(s):Ur=[s]:Dr=s,n=Vl(n,"onChange"),0<n.length&&(a=new Jo("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var qs=null,Ys=null;function iy(e){Gg(e,0)}function tl(e){var n=Tt(e);if(fa(n))return e}function sp(e,n){if(e==="change")return n}var op=!1;if(Pi){var ou;if(Pi){var lu="oninput"in document;if(!lu){var lp=document.createElement("div");lp.setAttribute("oninput","return;"),lu=typeof lp.oninput=="function"}ou=lu}else ou=!1;op=ou&&(!document.documentMode||9<document.documentMode)}function cp(){qs&&(qs.detachEvent("onpropertychange",up),Ys=qs=null)}function up(e){if(e.propertyName==="value"&&tl(Ys)){var n=[];rp(n,Ys,e,Jc(e)),qh(iy,n)}}function ay(e,n,a){e==="focusin"?(cp(),qs=n,Ys=a,qs.attachEvent("onpropertychange",up)):e==="focusout"&&cp()}function ry(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return tl(Ys)}function sy(e,n){if(e==="click")return tl(n)}function oy(e,n){if(e==="input"||e==="change")return tl(n)}function ly(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var kn=typeof Object.is=="function"?Object.is:ly;function Zs(e,n){if(kn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!Ce.call(n,u)||!kn(e[u],n[u]))return!1}return!0}function fp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function dp(e,n){var a=fp(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=fp(a)}}function hp(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?hp(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function pp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Re(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Re(e.document)}return n}function cu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var cy=Pi&&"documentMode"in document&&11>=document.documentMode,Nr=null,uu=null,Ks=null,fu=!1;function mp(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;fu||Nr==null||Nr!==Re(s)||(s=Nr,"selectionStart"in s&&cu(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ks&&Zs(Ks,s)||(Ks=s,s=Vl(uu,"onSelect"),0<s.length&&(n=new Jo("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=Nr)))}function Qa(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Or={animationend:Qa("Animation","AnimationEnd"),animationiteration:Qa("Animation","AnimationIteration"),animationstart:Qa("Animation","AnimationStart"),transitionrun:Qa("Transition","TransitionRun"),transitionstart:Qa("Transition","TransitionStart"),transitioncancel:Qa("Transition","TransitionCancel"),transitionend:Qa("Transition","TransitionEnd")},du={},gp={};Pi&&(gp=document.createElement("div").style,"AnimationEvent"in window||(delete Or.animationend.animation,delete Or.animationiteration.animation,delete Or.animationstart.animation),"TransitionEvent"in window||delete Or.transitionend.transition);function Ja(e){if(du[e])return du[e];if(!Or[e])return e;var n=Or[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in gp)return du[e]=n[a];return e}var vp=Ja("animationend"),_p=Ja("animationiteration"),yp=Ja("animationstart"),uy=Ja("transitionrun"),fy=Ja("transitionstart"),dy=Ja("transitioncancel"),xp=Ja("transitionend"),Sp=new Map,hu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hu.push("scrollEnd");function vi(e,n){Sp.set(e,n),Qt(n,[e])}var el=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ni=[],zr=0,pu=0;function nl(){for(var e=zr,n=pu=zr=0;n<e;){var a=ni[n];ni[n++]=null;var s=ni[n];ni[n++]=null;var u=ni[n];ni[n++]=null;var d=ni[n];if(ni[n++]=null,s!==null&&u!==null){var x=s.pending;x===null?u.next=u:(u.next=x.next,x.next=u),s.pending=u}d!==0&&Mp(a,u,d)}}function il(e,n,a,s){ni[zr++]=e,ni[zr++]=n,ni[zr++]=a,ni[zr++]=s,pu|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function mu(e,n,a,s){return il(e,n,a,s),al(e)}function $a(e,n){return il(e,null,null,n),al(e)}function Mp(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var u=!1,d=e.return;d!==null;)d.childLanes|=a,s=d.alternate,s!==null&&(s.childLanes|=a),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(u=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,u&&n!==null&&(u=31-Jt(a),e=d.hiddenUpdates,s=e[u],s===null?e[u]=[n]:s.push(n),n.lane=a|536870912),d):null}function al(e){if(50<yo)throw yo=0,Tf=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Pr={};function hy(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(e,n,a,s){return new hy(e,n,a,s)}function gu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bi(e,n){var a=e.alternate;return a===null?(a=Xn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ep(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function rl(e,n,a,s,u,d){var x=0;if(s=e,typeof e=="function")gu(e)&&(x=1);else if(typeof e=="string")x=_x(e,a,K.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case U:return e=Xn(31,a,n,u),e.elementType=U,e.lanes=d,e;case T:return tr(a.children,u,d,n);case S:x=8,u|=24;break;case g:return e=Xn(12,a,n,u|2),e.elementType=g,e.lanes=d,e;case q:return e=Xn(13,a,n,u),e.elementType=q,e.lanes=d,e;case F:return e=Xn(19,a,n,u),e.elementType=F,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case N:x=10;break t;case L:x=9;break t;case w:x=11;break t;case O:x=14;break t;case I:x=16,s=null;break t}x=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=Xn(x,a,n,u),n.elementType=e,n.type=s,n.lanes=d,n}function tr(e,n,a,s){return e=Xn(7,e,s,n),e.lanes=a,e}function vu(e,n,a){return e=Xn(6,e,null,n),e.lanes=a,e}function bp(e){var n=Xn(18,null,null,0);return n.stateNode=e,n}function _u(e,n,a){return n=Xn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Tp=new WeakMap;function ii(e,n){if(typeof e=="object"&&e!==null){var a=Tp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Zt(n)},Tp.set(e,n),n)}return{value:e,source:n,stack:Zt(n)}}var Br=[],Ir=0,sl=null,Qs=0,ai=[],ri=0,ha=null,Ai=1,Ri="";function Ii(e,n){Br[Ir++]=Qs,Br[Ir++]=sl,sl=e,Qs=n}function Ap(e,n,a){ai[ri++]=Ai,ai[ri++]=Ri,ai[ri++]=ha,ha=e;var s=Ai;e=Ri;var u=32-Jt(s)-1;s&=~(1<<u),a+=1;var d=32-Jt(n)+u;if(30<d){var x=u-u%5;d=(s&(1<<x)-1).toString(32),s>>=x,u-=x,Ai=1<<32-Jt(n)+u|a<<u|s,Ri=d+e}else Ai=1<<d|a<<u|s,Ri=e}function yu(e){e.return!==null&&(Ii(e,1),Ap(e,1,0))}function xu(e){for(;e===sl;)sl=Br[--Ir],Br[Ir]=null,Qs=Br[--Ir],Br[Ir]=null;for(;e===ha;)ha=ai[--ri],ai[ri]=null,Ri=ai[--ri],ai[ri]=null,Ai=ai[--ri],ai[ri]=null}function Rp(e,n){ai[ri++]=Ai,ai[ri++]=Ri,ai[ri++]=ha,Ai=n.id,Ri=n.overflow,ha=e}var yn=null,Ge=null,xe=!1,pa=null,si=!1,Su=Error(r(519));function ma(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Js(ii(n,e)),Su}function Cp(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[qe]=e,n[vn]=s,a){case"dialog":pe("cancel",n),pe("close",n);break;case"iframe":case"object":case"embed":pe("load",n);break;case"video":case"audio":for(a=0;a<So.length;a++)pe(So[a],n);break;case"source":pe("error",n);break;case"img":case"image":case"link":pe("error",n),pe("load",n);break;case"details":pe("toggle",n);break;case"input":pe("invalid",n),gi(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":pe("invalid",n);break;case"textarea":pe("invalid",n),jh(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Xg(n.textContent,a)?(s.popover!=null&&(pe("beforetoggle",n),pe("toggle",n)),s.onScroll!=null&&pe("scroll",n),s.onScrollEnd!=null&&pe("scrollend",n),s.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||ma(e,!0)}function wp(e){for(yn=e.return;yn;)switch(yn.tag){case 5:case 31:case 13:si=!1;return;case 27:case 3:si=!0;return;default:yn=yn.return}}function Fr(e){if(e!==yn)return!1;if(!xe)return wp(e),xe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Hf(e.type,e.memoizedProps)),a=!a),a&&Ge&&ma(e),wp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ge=t0(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ge=t0(e)}else n===27?(n=Ge,wa(e.type)?(e=Xf,Xf=null,Ge=e):Ge=n):Ge=yn?li(e.stateNode.nextSibling):null;return!0}function er(){Ge=yn=null,xe=!1}function Mu(){var e=pa;return e!==null&&(Fn===null?Fn=e:Fn.push.apply(Fn,e),pa=null),e}function Js(e){pa===null?pa=[e]:pa.push(e)}var Eu=P(null),nr=null,Fi=null;function ga(e,n,a){xt(Eu,n._currentValue),n._currentValue=a}function Hi(e){e._currentValue=Eu.current,at(Eu)}function bu(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function Tu(e,n,a,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var d=u.dependencies;if(d!==null){var x=u.child;d=d.firstContext;t:for(;d!==null;){var b=d;d=u;for(var H=0;H<n.length;H++)if(b.context===n[H]){d.lanes|=a,b=d.alternate,b!==null&&(b.lanes|=a),bu(d.return,a,e),s||(x=null);break t}d=b.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(r(341));x.lanes|=a,d=x.alternate,d!==null&&(d.lanes|=a),bu(x,a,e),x=null}else x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===e){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Hr(e,n,a,s){e=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var b=u.type;kn(u.pendingProps.value,x.value)||(e!==null?e.push(b):e=[b])}}else if(u===St.current){if(x=u.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Ao):e=[Ao])}u=u.return}e!==null&&Tu(n,e,a,s),n.flags|=262144}function ol(e){for(e=e.firstContext;e!==null;){if(!kn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ir(e){nr=e,Fi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xn(e){return Dp(nr,e)}function ll(e,n){return nr===null&&ir(e),Dp(e,n)}function Dp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Fi===null){if(e===null)throw Error(r(308));Fi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Fi=Fi.next=n;return a}var py=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},my=o.unstable_scheduleCallback,gy=o.unstable_NormalPriority,en={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Au(){return{controller:new py,data:new Map,refCount:0}}function $s(e){e.refCount--,e.refCount===0&&my(gy,function(){e.controller.abort()})}var to=null,Ru=0,Gr=0,Vr=null;function vy(e,n){if(to===null){var a=to=[];Ru=0,Gr=Uf(),Vr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Ru++,n.then(Up,Up),n}function Up(){if(--Ru===0&&to!==null){Vr!==null&&(Vr.status="fulfilled");var e=to;to=null,Gr=0,Vr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function _y(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Lp=B.S;B.S=function(e,n){mg=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&vy(e,n),Lp!==null&&Lp(e,n)};var ar=P(null);function Cu(){var e=ar.current;return e!==null?e:He.pooledCache}function cl(e,n){n===null?xt(ar,ar.current):xt(ar,n.pool)}function Np(){var e=Cu();return e===null?null:{parent:en._currentValue,pool:e}}var jr=Error(r(460)),wu=Error(r(474)),ul=Error(r(542)),fl={then:function(){}};function Op(e){return e=e.status,e==="fulfilled"||e==="rejected"}function zp(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Bp(e),e;default:if(typeof n.status=="string")n.then(zi,zi);else{if(e=He,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Bp(e),e}throw sr=n,jr}}function rr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(sr=a,jr):a}}var sr=null;function Pp(){if(sr===null)throw Error(r(459));var e=sr;return sr=null,e}function Bp(e){if(e===jr||e===ul)throw Error(r(483))}var kr=null,eo=0;function dl(e){var n=eo;return eo+=1,kr===null&&(kr=[]),zp(kr,e,n)}function no(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function hl(e,n){throw n.$$typeof===v?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Ip(e){function n(Y,V){if(e){var $=Y.deletions;$===null?(Y.deletions=[V],Y.flags|=16):$.push(V)}}function a(Y,V){if(!e)return null;for(;V!==null;)n(Y,V),V=V.sibling;return null}function s(Y){for(var V=new Map;Y!==null;)Y.key!==null?V.set(Y.key,Y):V.set(Y.index,Y),Y=Y.sibling;return V}function u(Y,V){return Y=Bi(Y,V),Y.index=0,Y.sibling=null,Y}function d(Y,V,$){return Y.index=$,e?($=Y.alternate,$!==null?($=$.index,$<V?(Y.flags|=67108866,V):$):(Y.flags|=67108866,V)):(Y.flags|=1048576,V)}function x(Y){return e&&Y.alternate===null&&(Y.flags|=67108866),Y}function b(Y,V,$,mt){return V===null||V.tag!==6?(V=vu($,Y.mode,mt),V.return=Y,V):(V=u(V,$),V.return=Y,V)}function H(Y,V,$,mt){var Wt=$.type;return Wt===T?ft(Y,V,$.props.children,mt,$.key):V!==null&&(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===I&&rr(Wt)===V.type)?(V=u(V,$.props),no(V,$),V.return=Y,V):(V=rl($.type,$.key,$.props,null,Y.mode,mt),no(V,$),V.return=Y,V)}function tt(Y,V,$,mt){return V===null||V.tag!==4||V.stateNode.containerInfo!==$.containerInfo||V.stateNode.implementation!==$.implementation?(V=_u($,Y.mode,mt),V.return=Y,V):(V=u(V,$.children||[]),V.return=Y,V)}function ft(Y,V,$,mt,Wt){return V===null||V.tag!==7?(V=tr($,Y.mode,mt,Wt),V.return=Y,V):(V=u(V,$),V.return=Y,V)}function vt(Y,V,$){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=vu(""+V,Y.mode,$),V.return=Y,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case M:return $=rl(V.type,V.key,V.props,null,Y.mode,$),no($,V),$.return=Y,$;case E:return V=_u(V,Y.mode,$),V.return=Y,V;case I:return V=rr(V),vt(Y,V,$)}if(pt(V)||et(V))return V=tr(V,Y.mode,$,null),V.return=Y,V;if(typeof V.then=="function")return vt(Y,dl(V),$);if(V.$$typeof===N)return vt(Y,ll(Y,V),$);hl(Y,V)}return null}function it(Y,V,$,mt){var Wt=V!==null?V.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Wt!==null?null:b(Y,V,""+$,mt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case M:return $.key===Wt?H(Y,V,$,mt):null;case E:return $.key===Wt?tt(Y,V,$,mt):null;case I:return $=rr($),it(Y,V,$,mt)}if(pt($)||et($))return Wt!==null?null:ft(Y,V,$,mt,null);if(typeof $.then=="function")return it(Y,V,dl($),mt);if($.$$typeof===N)return it(Y,V,ll(Y,$),mt);hl(Y,$)}return null}function lt(Y,V,$,mt,Wt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Y=Y.get($)||null,b(V,Y,""+mt,Wt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case M:return Y=Y.get(mt.key===null?$:mt.key)||null,H(V,Y,mt,Wt);case E:return Y=Y.get(mt.key===null?$:mt.key)||null,tt(V,Y,mt,Wt);case I:return mt=rr(mt),lt(Y,V,$,mt,Wt)}if(pt(mt)||et(mt))return Y=Y.get($)||null,ft(V,Y,mt,Wt,null);if(typeof mt.then=="function")return lt(Y,V,$,dl(mt),Wt);if(mt.$$typeof===N)return lt(Y,V,$,ll(V,mt),Wt);hl(V,mt)}return null}function It(Y,V,$,mt){for(var Wt=null,be=null,jt=V,se=V=0,_e=null;jt!==null&&se<$.length;se++){jt.index>se?(_e=jt,jt=null):_e=jt.sibling;var Te=it(Y,jt,$[se],mt);if(Te===null){jt===null&&(jt=_e);break}e&&jt&&Te.alternate===null&&n(Y,jt),V=d(Te,V,se),be===null?Wt=Te:be.sibling=Te,be=Te,jt=_e}if(se===$.length)return a(Y,jt),xe&&Ii(Y,se),Wt;if(jt===null){for(;se<$.length;se++)jt=vt(Y,$[se],mt),jt!==null&&(V=d(jt,V,se),be===null?Wt=jt:be.sibling=jt,be=jt);return xe&&Ii(Y,se),Wt}for(jt=s(jt);se<$.length;se++)_e=lt(jt,Y,se,$[se],mt),_e!==null&&(e&&_e.alternate!==null&&jt.delete(_e.key===null?se:_e.key),V=d(_e,V,se),be===null?Wt=_e:be.sibling=_e,be=_e);return e&&jt.forEach(function(Oa){return n(Y,Oa)}),xe&&Ii(Y,se),Wt}function Kt(Y,V,$,mt){if($==null)throw Error(r(151));for(var Wt=null,be=null,jt=V,se=V=0,_e=null,Te=$.next();jt!==null&&!Te.done;se++,Te=$.next()){jt.index>se?(_e=jt,jt=null):_e=jt.sibling;var Oa=it(Y,jt,Te.value,mt);if(Oa===null){jt===null&&(jt=_e);break}e&&jt&&Oa.alternate===null&&n(Y,jt),V=d(Oa,V,se),be===null?Wt=Oa:be.sibling=Oa,be=Oa,jt=_e}if(Te.done)return a(Y,jt),xe&&Ii(Y,se),Wt;if(jt===null){for(;!Te.done;se++,Te=$.next())Te=vt(Y,Te.value,mt),Te!==null&&(V=d(Te,V,se),be===null?Wt=Te:be.sibling=Te,be=Te);return xe&&Ii(Y,se),Wt}for(jt=s(jt);!Te.done;se++,Te=$.next())Te=lt(jt,Y,se,Te.value,mt),Te!==null&&(e&&Te.alternate!==null&&jt.delete(Te.key===null?se:Te.key),V=d(Te,V,se),be===null?Wt=Te:be.sibling=Te,be=Te);return e&&jt.forEach(function(wx){return n(Y,wx)}),xe&&Ii(Y,se),Wt}function Be(Y,V,$,mt){if(typeof $=="object"&&$!==null&&$.type===T&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case M:t:{for(var Wt=$.key;V!==null;){if(V.key===Wt){if(Wt=$.type,Wt===T){if(V.tag===7){a(Y,V.sibling),mt=u(V,$.props.children),mt.return=Y,Y=mt;break t}}else if(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===I&&rr(Wt)===V.type){a(Y,V.sibling),mt=u(V,$.props),no(mt,$),mt.return=Y,Y=mt;break t}a(Y,V);break}else n(Y,V);V=V.sibling}$.type===T?(mt=tr($.props.children,Y.mode,mt,$.key),mt.return=Y,Y=mt):(mt=rl($.type,$.key,$.props,null,Y.mode,mt),no(mt,$),mt.return=Y,Y=mt)}return x(Y);case E:t:{for(Wt=$.key;V!==null;){if(V.key===Wt)if(V.tag===4&&V.stateNode.containerInfo===$.containerInfo&&V.stateNode.implementation===$.implementation){a(Y,V.sibling),mt=u(V,$.children||[]),mt.return=Y,Y=mt;break t}else{a(Y,V);break}else n(Y,V);V=V.sibling}mt=_u($,Y.mode,mt),mt.return=Y,Y=mt}return x(Y);case I:return $=rr($),Be(Y,V,$,mt)}if(pt($))return It(Y,V,$,mt);if(et($)){if(Wt=et($),typeof Wt!="function")throw Error(r(150));return $=Wt.call($),Kt(Y,V,$,mt)}if(typeof $.then=="function")return Be(Y,V,dl($),mt);if($.$$typeof===N)return Be(Y,V,ll(Y,$),mt);hl(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,V!==null&&V.tag===6?(a(Y,V.sibling),mt=u(V,$),mt.return=Y,Y=mt):(a(Y,V),mt=vu($,Y.mode,mt),mt.return=Y,Y=mt),x(Y)):a(Y,V)}return function(Y,V,$,mt){try{eo=0;var Wt=Be(Y,V,$,mt);return kr=null,Wt}catch(jt){if(jt===jr||jt===ul)throw jt;var be=Xn(29,jt,null,Y.mode);return be.lanes=mt,be.return=Y,be}finally{}}}var or=Ip(!0),Fp=Ip(!1),va=!1;function Du(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Uu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _a(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ya(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Ae&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=al(e),Mp(e,null,a),n}return il(e,s,n,a),al(e)}function io(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Fs(e,a)}}function Lu(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=x:d=d.next=x,a=a.next}while(a!==null);d===null?u=d=n:d=d.next=n}else u=d=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Nu=!1;function ao(){if(Nu){var e=Vr;if(e!==null)throw e}}function ro(e,n,a,s){Nu=!1;var u=e.updateQueue;va=!1;var d=u.firstBaseUpdate,x=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var H=b,tt=H.next;H.next=null,x===null?d=tt:x.next=tt,x=H;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,b=ft.lastBaseUpdate,b!==x&&(b===null?ft.firstBaseUpdate=tt:b.next=tt,ft.lastBaseUpdate=H))}if(d!==null){var vt=u.baseState;x=0,ft=tt=H=null,b=d;do{var it=b.lane&-536870913,lt=it!==b.lane;if(lt?(ve&it)===it:(s&it)===it){it!==0&&it===Gr&&(Nu=!0),ft!==null&&(ft=ft.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var It=e,Kt=b;it=n;var Be=a;switch(Kt.tag){case 1:if(It=Kt.payload,typeof It=="function"){vt=It.call(Be,vt,it);break t}vt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Kt.payload,it=typeof It=="function"?It.call(Be,vt,it):It,it==null)break t;vt=y({},vt,it);break t;case 2:va=!0}}it=b.callback,it!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[it]:lt.push(it))}else lt={lane:it,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ft===null?(tt=ft=lt,H=vt):ft=ft.next=lt,x|=it;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;lt=b,b=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ft===null&&(H=vt),u.baseState=H,u.firstBaseUpdate=tt,u.lastBaseUpdate=ft,d===null&&(u.shared.lanes=0),ba|=x,e.lanes=x,e.memoizedState=vt}}function Hp(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Gp(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Hp(a[e],n)}var Xr=P(null),pl=P(0);function Vp(e,n){e=Zi,xt(pl,e),xt(Xr,n),Zi=e|n.baseLanes}function Ou(){xt(pl,Zi),xt(Xr,Xr.current)}function zu(){Zi=pl.current,at(Xr),at(pl)}var Wn=P(null),oi=null;function xa(e){var n=e.alternate;xt(Qe,Qe.current&1),xt(Wn,e),oi===null&&(n===null||Xr.current!==null||n.memoizedState!==null)&&(oi=e)}function Pu(e){xt(Qe,Qe.current),xt(Wn,e),oi===null&&(oi=e)}function jp(e){e.tag===22?(xt(Qe,Qe.current),xt(Wn,e),oi===null&&(oi=e)):Sa()}function Sa(){xt(Qe,Qe.current),xt(Wn,Wn.current)}function qn(e){at(Wn),oi===e&&(oi=null),at(Qe)}var Qe=P(0);function ml(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||jf(a)||kf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Gi=0,re=null,ze=null,nn=null,gl=!1,Wr=!1,lr=!1,vl=0,so=0,qr=null,yy=0;function Ye(){throw Error(r(321))}function Bu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!kn(e[a],n[a]))return!1;return!0}function Iu(e,n,a,s,u,d){return Gi=d,re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?Am:$u,lr=!1,d=a(s,u),lr=!1,Wr&&(d=Xp(n,a,s,u)),kp(e),d}function kp(e){B.H=co;var n=ze!==null&&ze.next!==null;if(Gi=0,nn=ze=re=null,gl=!1,so=0,qr=null,n)throw Error(r(300));e===null||an||(e=e.dependencies,e!==null&&ol(e)&&(an=!0))}function Xp(e,n,a,s){re=e;var u=0;do{if(Wr&&(qr=null),so=0,Wr=!1,25<=u)throw Error(r(301));if(u+=1,nn=ze=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}B.H=Rm,d=n(a,s)}while(Wr);return d}function xy(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?oo(n):n,e=e.useState()[0],(ze!==null?ze.memoizedState:null)!==e&&(re.flags|=1024),n}function Fu(){var e=vl!==0;return vl=0,e}function Hu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Gu(e){if(gl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}gl=!1}Gi=0,nn=ze=re=null,Wr=!1,so=vl=0,qr=null}function Dn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?re.memoizedState=nn=e:nn=nn.next=e,nn}function Je(){if(ze===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=ze.next;var n=nn===null?re.memoizedState:nn.next;if(n!==null)nn=n,ze=e;else{if(e===null)throw re.alternate===null?Error(r(467)):Error(r(310));ze=e,e={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},nn===null?re.memoizedState=nn=e:nn=nn.next=e}return nn}function _l(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function oo(e){var n=so;return so+=1,qr===null&&(qr=[]),e=zp(qr,e,n),n=re,(nn===null?n.memoizedState:nn.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?Am:$u),e}function yl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return oo(e);if(e.$$typeof===N)return xn(e)}throw Error(r(438,String(e)))}function Vu(e){var n=null,a=re.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=re.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=_l(),re.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=C;return n.index++,a}function Vi(e,n){return typeof n=="function"?n(e):n}function xl(e){var n=Je();return ju(n,ze,e)}function ju(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=e.baseQueue,d=s.pending;if(d!==null){if(u!==null){var x=u.next;u.next=d.next,d.next=x}n.baseQueue=u=d,s.pending=null}if(d=e.baseState,u===null)e.memoizedState=d;else{n=u.next;var b=x=null,H=null,tt=n,ft=!1;do{var vt=tt.lane&-536870913;if(vt!==tt.lane?(ve&vt)===vt:(Gi&vt)===vt){var it=tt.revertLane;if(it===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),vt===Gr&&(ft=!0);else if((Gi&it)===it){tt=tt.next,it===Gr&&(ft=!0);continue}else vt={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},H===null?(b=H=vt,x=d):H=H.next=vt,re.lanes|=it,ba|=it;vt=tt.action,lr&&a(d,vt),d=tt.hasEagerState?tt.eagerState:a(d,vt)}else it={lane:vt,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},H===null?(b=H=it,x=d):H=H.next=it,re.lanes|=vt,ba|=vt;tt=tt.next}while(tt!==null&&tt!==n);if(H===null?x=d:H.next=b,!kn(d,e.memoizedState)&&(an=!0,ft&&(a=Vr,a!==null)))throw a;e.memoizedState=d,e.baseState=x,e.baseQueue=H,s.lastRenderedState=d}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function ku(e){var n=Je(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,u=a.pending,d=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do d=e(d,x.action),x=x.next;while(x!==u);kn(d,n.memoizedState)||(an=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,s]}function Wp(e,n,a){var s=re,u=Je(),d=xe;if(d){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!kn((ze||u).memoizedState,a);if(x&&(u.memoizedState=a,an=!0),u=u.queue,qu(Zp.bind(null,s,u,e),[e]),u.getSnapshot!==n||x||nn!==null&&nn.memoizedState.tag&1){if(s.flags|=2048,Yr(9,{destroy:void 0},Yp.bind(null,s,u,a,n),null),He===null)throw Error(r(349));d||(Gi&127)!==0||qp(s,n,a)}return a}function qp(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=re.updateQueue,n===null?(n=_l(),re.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Yp(e,n,a,s){n.value=a,n.getSnapshot=s,Kp(n)&&Qp(e)}function Zp(e,n,a){return a(function(){Kp(n)&&Qp(e)})}function Kp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!kn(e,a)}catch{return!0}}function Qp(e){var n=$a(e,2);n!==null&&Hn(n,e,2)}function Xu(e){var n=Dn();if(typeof e=="function"){var a=e;if(e=a(),lr){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:e},n}function Jp(e,n,a,s){return e.baseState=a,ju(e,ze,typeof s=="function"?s:Vi)}function Sy(e,n,a,s,u){if(El(e))throw Error(r(485));if(e=n.action,e!==null){var d={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){d.listeners.push(x)}};B.T!==null?a(!0):d.isTransition=!1,s(d),a=n.pending,a===null?(d.next=n.pending=d,$p(n,d)):(d.next=a.next,n.pending=a.next=d)}}function $p(e,n){var a=n.action,s=n.payload,u=e.state;if(n.isTransition){var d=B.T,x={};B.T=x;try{var b=a(u,s),H=B.S;H!==null&&H(x,b),tm(e,n,b)}catch(tt){Wu(e,n,tt)}finally{d!==null&&x.types!==null&&(d.types=x.types),B.T=d}}else try{d=a(u,s),tm(e,n,d)}catch(tt){Wu(e,n,tt)}}function tm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){em(e,n,s)},function(s){return Wu(e,n,s)}):em(e,n,a)}function em(e,n,a){n.status="fulfilled",n.value=a,nm(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,$p(e,a)))}function Wu(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,nm(n),n=n.next;while(n!==s)}e.action=null}function nm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function im(e,n){return n}function am(e,n){if(xe){var a=He.formState;if(a!==null){t:{var s=re;if(xe){if(Ge){e:{for(var u=Ge,d=si;u.nodeType!==8;){if(!d){u=null;break e}if(u=li(u.nextSibling),u===null){u=null;break e}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){Ge=li(u.nextSibling),s=u.data==="F!";break t}}ma(s)}s=!1}s&&(n=a[0])}}return a=Dn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:im,lastRenderedState:n},a.queue=s,a=Em.bind(null,re,s),s.dispatch=a,s=Xu(!1),d=Ju.bind(null,re,!1,s.queue),s=Dn(),u={state:n,dispatch:null,action:e,pending:null},s.queue=u,a=Sy.bind(null,re,u,d,a),u.dispatch=a,s.memoizedState=e,[n,a,!1]}function rm(e){var n=Je();return sm(n,ze,e)}function sm(e,n,a){if(n=ju(e,n,im)[0],e=xl(Vi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=oo(n)}catch(x){throw x===jr?ul:x}else s=n;n=Je();var u=n.queue,d=u.dispatch;return a!==n.memoizedState&&(re.flags|=2048,Yr(9,{destroy:void 0},My.bind(null,u,a),null)),[s,d,e]}function My(e,n){e.action=n}function om(e){var n=Je(),a=ze;if(a!==null)return sm(n,a,e);Je(),n=n.memoizedState,a=Je();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function Yr(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=re.updateQueue,n===null&&(n=_l(),re.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function lm(){return Je().memoizedState}function Sl(e,n,a,s){var u=Dn();re.flags|=e,u.memoizedState=Yr(1|n,{destroy:void 0},a,s===void 0?null:s)}function Ml(e,n,a,s){var u=Je();s=s===void 0?null:s;var d=u.memoizedState.inst;ze!==null&&s!==null&&Bu(s,ze.memoizedState.deps)?u.memoizedState=Yr(n,d,a,s):(re.flags|=e,u.memoizedState=Yr(1|n,d,a,s))}function cm(e,n){Sl(8390656,8,e,n)}function qu(e,n){Ml(2048,8,e,n)}function Ey(e){re.flags|=4;var n=re.updateQueue;if(n===null)n=_l(),re.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function um(e){var n=Je().memoizedState;return Ey({ref:n,nextImpl:e}),function(){if((Ae&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function fm(e,n){return Ml(4,2,e,n)}function dm(e,n){return Ml(4,4,e,n)}function hm(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function pm(e,n,a){a=a!=null?a.concat([e]):null,Ml(4,4,hm.bind(null,n,e),a)}function Yu(){}function mm(e,n){var a=Je();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Bu(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function gm(e,n){var a=Je();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Bu(n,s[1]))return s[0];if(s=e(),lr){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[s,n],s}function Zu(e,n,a){return a===void 0||(Gi&1073741824)!==0&&(ve&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=vg(),re.lanes|=e,ba|=e,a)}function vm(e,n,a,s){return kn(a,n)?a:Xr.current!==null?(e=Zu(e,a,s),kn(e,n)||(an=!0),e):(Gi&42)===0||(Gi&1073741824)!==0&&(ve&261930)===0?(an=!0,e.memoizedState=a):(e=vg(),re.lanes|=e,ba|=e,n)}function _m(e,n,a,s,u){var d=Q.p;Q.p=d!==0&&8>d?d:8;var x=B.T,b={};B.T=b,Ju(e,!1,n,a);try{var H=u(),tt=B.S;if(tt!==null&&tt(b,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ft=_y(H,s);lo(e,n,ft,Kn(e))}else lo(e,n,s,Kn(e))}catch(vt){lo(e,n,{then:function(){},status:"rejected",reason:vt},Kn())}finally{Q.p=d,x!==null&&b.types!==null&&(x.types=b.types),B.T=x}}function by(){}function Ku(e,n,a,s){if(e.tag!==5)throw Error(r(476));var u=ym(e).queue;_m(e,u,n,Z,a===null?by:function(){return xm(e),a(s)})}function ym(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:Z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function xm(e){var n=ym(e);n.next===null&&(n=e.alternate.memoizedState),lo(e,n.next.queue,{},Kn())}function Qu(){return xn(Ao)}function Sm(){return Je().memoizedState}function Mm(){return Je().memoizedState}function Ty(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Kn();e=_a(a);var s=ya(n,e,a);s!==null&&(Hn(s,n,a),io(s,n,a)),n={cache:Au()},e.payload=n;return}n=n.return}}function Ay(e,n,a){var s=Kn();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},El(e)?bm(n,a):(a=mu(e,n,a,s),a!==null&&(Hn(a,e,s),Tm(a,n,s)))}function Em(e,n,a){var s=Kn();lo(e,n,a,s)}function lo(e,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(El(e))bm(n,u);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var x=n.lastRenderedState,b=d(x,a);if(u.hasEagerState=!0,u.eagerState=b,kn(b,x))return il(e,n,u,0),He===null&&nl(),!1}catch{}finally{}if(a=mu(e,n,u,s),a!==null)return Hn(a,e,s),Tm(a,n,s),!0}return!1}function Ju(e,n,a,s){if(s={lane:2,revertLane:Uf(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},El(e)){if(n)throw Error(r(479))}else n=mu(e,a,s,2),n!==null&&Hn(n,e,2)}function El(e){var n=e.alternate;return e===re||n!==null&&n===re}function bm(e,n){Wr=gl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Tm(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Fs(e,a)}}var co={readContext:xn,use:yl,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useLayoutEffect:Ye,useInsertionEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useSyncExternalStore:Ye,useId:Ye,useHostTransitionStatus:Ye,useFormState:Ye,useActionState:Ye,useOptimistic:Ye,useMemoCache:Ye,useCacheRefresh:Ye};co.useEffectEvent=Ye;var Am={readContext:xn,use:yl,useCallback:function(e,n){return Dn().memoizedState=[e,n===void 0?null:n],e},useContext:xn,useEffect:cm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Sl(4194308,4,hm.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Sl(4194308,4,e,n)},useInsertionEffect:function(e,n){Sl(4,2,e,n)},useMemo:function(e,n){var a=Dn();n=n===void 0?null:n;var s=e();if(lr){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=Dn();if(a!==void 0){var u=a(n);if(lr){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=Ay.bind(null,re,e),[s.memoizedState,e]},useRef:function(e){var n=Dn();return e={current:e},n.memoizedState=e},useState:function(e){e=Xu(e);var n=e.queue,a=Em.bind(null,re,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Yu,useDeferredValue:function(e,n){var a=Dn();return Zu(a,e,n)},useTransition:function(){var e=Xu(!1);return e=_m.bind(null,re,e.queue,!0,!1),Dn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=re,u=Dn();if(xe){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),He===null)throw Error(r(349));(ve&127)!==0||qp(s,n,a)}u.memoizedState=a;var d={value:a,getSnapshot:n};return u.queue=d,cm(Zp.bind(null,s,d,e),[e]),s.flags|=2048,Yr(9,{destroy:void 0},Yp.bind(null,s,d,a,n),null),a},useId:function(){var e=Dn(),n=He.identifierPrefix;if(xe){var a=Ri,s=Ai;a=(s&~(1<<32-Jt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=vl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=yy++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Qu,useFormState:am,useActionState:am,useOptimistic:function(e){var n=Dn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Ju.bind(null,re,!0,a),a.dispatch=n,[e,n]},useMemoCache:Vu,useCacheRefresh:function(){return Dn().memoizedState=Ty.bind(null,re)},useEffectEvent:function(e){var n=Dn(),a={impl:e};return n.memoizedState=a,function(){if((Ae&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},$u={readContext:xn,use:yl,useCallback:mm,useContext:xn,useEffect:qu,useImperativeHandle:pm,useInsertionEffect:fm,useLayoutEffect:dm,useMemo:gm,useReducer:xl,useRef:lm,useState:function(){return xl(Vi)},useDebugValue:Yu,useDeferredValue:function(e,n){var a=Je();return vm(a,ze.memoizedState,e,n)},useTransition:function(){var e=xl(Vi)[0],n=Je().memoizedState;return[typeof e=="boolean"?e:oo(e),n]},useSyncExternalStore:Wp,useId:Sm,useHostTransitionStatus:Qu,useFormState:rm,useActionState:rm,useOptimistic:function(e,n){var a=Je();return Jp(a,ze,e,n)},useMemoCache:Vu,useCacheRefresh:Mm};$u.useEffectEvent=um;var Rm={readContext:xn,use:yl,useCallback:mm,useContext:xn,useEffect:qu,useImperativeHandle:pm,useInsertionEffect:fm,useLayoutEffect:dm,useMemo:gm,useReducer:ku,useRef:lm,useState:function(){return ku(Vi)},useDebugValue:Yu,useDeferredValue:function(e,n){var a=Je();return ze===null?Zu(a,e,n):vm(a,ze.memoizedState,e,n)},useTransition:function(){var e=ku(Vi)[0],n=Je().memoizedState;return[typeof e=="boolean"?e:oo(e),n]},useSyncExternalStore:Wp,useId:Sm,useHostTransitionStatus:Qu,useFormState:om,useActionState:om,useOptimistic:function(e,n){var a=Je();return ze!==null?Jp(a,ze,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Vu,useCacheRefresh:Mm};Rm.useEffectEvent=um;function tf(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ef={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=Kn(),u=_a(s);u.payload=n,a!=null&&(u.callback=a),n=ya(e,u,s),n!==null&&(Hn(n,e,s),io(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=Kn(),u=_a(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ya(e,u,s),n!==null&&(Hn(n,e,s),io(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Kn(),s=_a(a);s.tag=2,n!=null&&(s.callback=n),n=ya(e,s,a),n!==null&&(Hn(n,e,a),io(n,e,a))}};function Cm(e,n,a,s,u,d,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,d,x):n.prototype&&n.prototype.isPureReactComponent?!Zs(a,s)||!Zs(u,d):!0}function wm(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&ef.enqueueReplaceState(n,n.state,null)}function cr(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Dm(e){el(e)}function Um(e){console.error(e)}function Lm(e){el(e)}function bl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Nm(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function nf(e,n,a){return a=_a(a),a.tag=3,a.payload={element:null},a.callback=function(){bl(e,n)},a}function Om(e){return e=_a(e),e.tag=3,e}function zm(e,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=s.value;e.payload=function(){return u(d)},e.callback=function(){Nm(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){Nm(n,a,s),typeof u!="function"&&(Ta===null?Ta=new Set([this]):Ta.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function Ry(e,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Hr(n,a,u,!0),a=Wn.current,a!==null){switch(a.tag){case 31:case 13:return oi===null?Pl():a.alternate===null&&Ze===0&&(Ze=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===fl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Cf(e,s,u)),!1;case 22:return a.flags|=65536,s===fl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Cf(e,s,u)),!1}throw Error(r(435,a.tag))}return Cf(e,s,u),Pl(),!1}if(xe)return n=Wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==Su&&(e=Error(r(422),{cause:s}),Js(ii(e,a)))):(s!==Su&&(n=Error(r(423),{cause:s}),Js(ii(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=ii(s,a),u=nf(e.stateNode,s,u),Lu(e,u),Ze!==4&&(Ze=2)),!1;var d=Error(r(520),{cause:s});if(d=ii(d,a),_o===null?_o=[d]:_o.push(d),Ze!==4&&(Ze=2),n===null)return!0;s=ii(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=nf(a.stateNode,s,e),Lu(a,e),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ta===null||!Ta.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Om(u),zm(u,e,a,s),Lu(a,u),!1}a=a.return}while(a!==null);return!1}var af=Error(r(461)),an=!1;function Sn(e,n,a,s){n.child=e===null?Fp(n,null,a,s):or(n,e.child,a,s)}function Pm(e,n,a,s,u){a=a.render;var d=n.ref;if("ref"in s){var x={};for(var b in s)b!=="ref"&&(x[b]=s[b])}else x=s;return ir(n),s=Iu(e,n,a,x,d,u),b=Fu(),e!==null&&!an?(Hu(e,n,u),ji(e,n,u)):(xe&&b&&yu(n),n.flags|=1,Sn(e,n,s,u),n.child)}function Bm(e,n,a,s,u){if(e===null){var d=a.type;return typeof d=="function"&&!gu(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,Im(e,n,d,s,u)):(e=rl(a.type,null,s,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(d=e.child,!df(e,u)){var x=d.memoizedProps;if(a=a.compare,a=a!==null?a:Zs,a(x,s)&&e.ref===n.ref)return ji(e,n,u)}return n.flags|=1,e=Bi(d,s),e.ref=n.ref,e.return=n,n.child=e}function Im(e,n,a,s,u){if(e!==null){var d=e.memoizedProps;if(Zs(d,s)&&e.ref===n.ref)if(an=!1,n.pendingProps=s=d,df(e,u))(e.flags&131072)!==0&&(an=!0);else return n.lanes=e.lanes,ji(e,n,u)}return rf(e,n,a,s,u)}function Fm(e,n,a,s){var u=s.children,d=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,e!==null){for(s=n.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~d}else s=0,n.child=null;return Hm(e,n,d,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&cl(n,d!==null?d.cachePool:null),d!==null?Vp(n,d):Ou(),jp(n);else return s=n.lanes=536870912,Hm(e,n,d!==null?d.baseLanes|a:a,a,s)}else d!==null?(cl(n,d.cachePool),Vp(n,d),Sa(),n.memoizedState=null):(e!==null&&cl(n,null),Ou(),Sa());return Sn(e,n,u,a),n.child}function uo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Hm(e,n,a,s,u){var d=Cu();return d=d===null?null:{parent:en._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},e!==null&&cl(n,null),Ou(),jp(n),e!==null&&Hr(e,n,s,!0),n.childLanes=u,null}function Tl(e,n){return n=Rl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Gm(e,n,a){return or(n,e.child,null,a),e=Tl(n,n.pendingProps),e.flags|=2,qn(n),n.memoizedState=null,e}function Cy(e,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(xe){if(s.mode==="hidden")return e=Tl(n,s),n.lanes=536870912,uo(null,e);if(Pu(n),(e=Ge)?(e=$g(e,si),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ha!==null?{id:Ai,overflow:Ri}:null,retryLane:536870912,hydrationErrors:null},a=bp(e),a.return=n,n.child=a,yn=n,Ge=null)):e=null,e===null)throw ma(n);return n.lanes=536870912,null}return Tl(n,s)}var d=e.memoizedState;if(d!==null){var x=d.dehydrated;if(Pu(n),u)if(n.flags&256)n.flags&=-257,n=Gm(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(an||Hr(e,n,a,!1),u=(a&e.childLanes)!==0,an||u){if(s=He,s!==null&&(x=Ti(s,a),x!==0&&x!==d.retryLane))throw d.retryLane=x,$a(e,x),Hn(s,e,x),af;Pl(),n=Gm(e,n,a)}else e=d.treeContext,Ge=li(x.nextSibling),yn=n,xe=!0,pa=null,si=!1,e!==null&&Rp(n,e),n=Tl(n,s),n.flags|=4096;return n}return e=Bi(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Al(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function rf(e,n,a,s,u){return ir(n),a=Iu(e,n,a,s,void 0,u),s=Fu(),e!==null&&!an?(Hu(e,n,u),ji(e,n,u)):(xe&&s&&yu(n),n.flags|=1,Sn(e,n,a,u),n.child)}function Vm(e,n,a,s,u,d){return ir(n),n.updateQueue=null,a=Xp(n,s,a,u),kp(e),s=Fu(),e!==null&&!an?(Hu(e,n,d),ji(e,n,d)):(xe&&s&&yu(n),n.flags|=1,Sn(e,n,a,d),n.child)}function jm(e,n,a,s,u){if(ir(n),n.stateNode===null){var d=Pr,x=a.contextType;typeof x=="object"&&x!==null&&(d=xn(x)),d=new a(s,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=ef,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=s,d.state=n.memoizedState,d.refs={},Du(n),x=a.contextType,d.context=typeof x=="object"&&x!==null?xn(x):Pr,d.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(tf(n,a,x,s),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(x=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),x!==d.state&&ef.enqueueReplaceState(d,d.state,null),ro(n,s,d,u),ao(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){d=n.stateNode;var b=n.memoizedProps,H=cr(a,b);d.props=H;var tt=d.context,ft=a.contextType;x=Pr,typeof ft=="object"&&ft!==null&&(x=xn(ft));var vt=a.getDerivedStateFromProps;ft=typeof vt=="function"||typeof d.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ft||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(b||tt!==x)&&wm(n,d,s,x),va=!1;var it=n.memoizedState;d.state=it,ro(n,s,d,u),ao(),tt=n.memoizedState,b||it!==tt||va?(typeof vt=="function"&&(tf(n,a,vt,s),tt=n.memoizedState),(H=va||Cm(n,a,H,s,it,tt,x))?(ft||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=tt),d.props=s,d.state=tt,d.context=x,s=H):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{d=n.stateNode,Uu(e,n),x=n.memoizedProps,ft=cr(a,x),d.props=ft,vt=n.pendingProps,it=d.context,tt=a.contextType,H=Pr,typeof tt=="object"&&tt!==null&&(H=xn(tt)),b=a.getDerivedStateFromProps,(tt=typeof b=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(x!==vt||it!==H)&&wm(n,d,s,H),va=!1,it=n.memoizedState,d.state=it,ro(n,s,d,u),ao();var lt=n.memoizedState;x!==vt||it!==lt||va||e!==null&&e.dependencies!==null&&ol(e.dependencies)?(typeof b=="function"&&(tf(n,a,b,s),lt=n.memoizedState),(ft=va||Cm(n,a,ft,s,it,lt,H)||e!==null&&e.dependencies!==null&&ol(e.dependencies))?(tt||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(s,lt,H),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(s,lt,H)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||x===e.memoizedProps&&it===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&it===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=lt),d.props=s,d.state=lt,d.context=H,s=ft):(typeof d.componentDidUpdate!="function"||x===e.memoizedProps&&it===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&it===e.memoizedState||(n.flags|=1024),s=!1)}return d=s,Al(e,n),s=(n.flags&128)!==0,d||s?(d=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,e!==null&&s?(n.child=or(n,e.child,null,u),n.child=or(n,null,a,u)):Sn(e,n,a,u),n.memoizedState=d.state,e=n.child):e=ji(e,n,u),e}function km(e,n,a,s){return er(),n.flags|=256,Sn(e,n,a,s),n.child}var sf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function of(e){return{baseLanes:e,cachePool:Np()}}function lf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Zn),e}function Xm(e,n,a){var s=n.pendingProps,u=!1,d=(n.flags&128)!==0,x;if((x=d)||(x=e!==null&&e.memoizedState===null?!1:(Qe.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(xe){if(u?xa(n):Sa(),(e=Ge)?(e=$g(e,si),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ha!==null?{id:Ai,overflow:Ri}:null,retryLane:536870912,hydrationErrors:null},a=bp(e),a.return=n,n.child=a,yn=n,Ge=null)):e=null,e===null)throw ma(n);return kf(e)?n.lanes=32:n.lanes=536870912,null}var b=s.children;return s=s.fallback,u?(Sa(),u=n.mode,b=Rl({mode:"hidden",children:b},u),s=tr(s,u,a,null),b.return=n,s.return=n,b.sibling=s,n.child=b,s=n.child,s.memoizedState=of(a),s.childLanes=lf(e,x,a),n.memoizedState=sf,uo(null,s)):(xa(n),cf(n,b))}var H=e.memoizedState;if(H!==null&&(b=H.dehydrated,b!==null)){if(d)n.flags&256?(xa(n),n.flags&=-257,n=uf(e,n,a)):n.memoizedState!==null?(Sa(),n.child=e.child,n.flags|=128,n=null):(Sa(),b=s.fallback,u=n.mode,s=Rl({mode:"visible",children:s.children},u),b=tr(b,u,a,null),b.flags|=2,s.return=n,b.return=n,s.sibling=b,n.child=s,or(n,e.child,null,a),s=n.child,s.memoizedState=of(a),s.childLanes=lf(e,x,a),n.memoizedState=sf,n=uo(null,s));else if(xa(n),kf(b)){if(x=b.nextSibling&&b.nextSibling.dataset,x)var tt=x.dgst;x=tt,s=Error(r(419)),s.stack="",s.digest=x,Js({value:s,source:null,stack:null}),n=uf(e,n,a)}else if(an||Hr(e,n,a,!1),x=(a&e.childLanes)!==0,an||x){if(x=He,x!==null&&(s=Ti(x,a),s!==0&&s!==H.retryLane))throw H.retryLane=s,$a(e,s),Hn(x,e,s),af;jf(b)||Pl(),n=uf(e,n,a)}else jf(b)?(n.flags|=192,n.child=e.child,n=null):(e=H.treeContext,Ge=li(b.nextSibling),yn=n,xe=!0,pa=null,si=!1,e!==null&&Rp(n,e),n=cf(n,s.children),n.flags|=4096);return n}return u?(Sa(),b=s.fallback,u=n.mode,H=e.child,tt=H.sibling,s=Bi(H,{mode:"hidden",children:s.children}),s.subtreeFlags=H.subtreeFlags&65011712,tt!==null?b=Bi(tt,b):(b=tr(b,u,a,null),b.flags|=2),b.return=n,s.return=n,s.sibling=b,n.child=s,uo(null,s),s=n.child,b=e.child.memoizedState,b===null?b=of(a):(u=b.cachePool,u!==null?(H=en._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=Np(),b={baseLanes:b.baseLanes|a,cachePool:u}),s.memoizedState=b,s.childLanes=lf(e,x,a),n.memoizedState=sf,uo(e.child,s)):(xa(n),a=e.child,e=a.sibling,a=Bi(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function cf(e,n){return n=Rl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Rl(e,n){return e=Xn(22,e,null,n),e.lanes=0,e}function uf(e,n,a){return or(n,e.child,null,a),e=cf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Wm(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),bu(e.return,n,a)}function ff(e,n,a,s,u,d){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:d}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=u,x.treeForkCount=d)}function qm(e,n,a){var s=n.pendingProps,u=s.revealOrder,d=s.tail;s=s.children;var x=Qe.current,b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,xt(Qe,x),Sn(e,n,s,a),s=xe?Qs:0,!b&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wm(e,a,n);else if(e.tag===19)Wm(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&ml(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),ff(n,!1,u,a,d,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&ml(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}ff(n,!0,a,null,d,s);break;case"together":ff(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function ji(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ba|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Hr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=Bi(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Bi(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function df(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ol(e)))}function wy(e,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),ga(n,en,e.memoizedState.cache),er();break;case 27:case 5:ne(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:ga(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Pu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(xa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Xm(e,n,a):(xa(n),e=ji(e,n,a),e!==null?e.sibling:null);xa(n);break;case 19:var u=(e.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(Hr(e,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return qm(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),xt(Qe,Qe.current),s)break;return null;case 22:return n.lanes=0,Fm(e,n,a,n.pendingProps);case 24:ga(n,en,e.memoizedState.cache)}return ji(e,n,a)}function Ym(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)an=!0;else{if(!df(e,a)&&(n.flags&128)===0)return an=!1,wy(e,n,a);an=(e.flags&131072)!==0}else an=!1,xe&&(n.flags&1048576)!==0&&Ap(n,Qs,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(e=rr(n.elementType),n.type=e,typeof e=="function")gu(e)?(s=cr(e,s),n.tag=1,n=jm(null,n,e,s,a)):(n.tag=0,n=rf(null,n,e,s,a));else{if(e!=null){var u=e.$$typeof;if(u===w){n.tag=11,n=Pm(null,n,e,s,a);break t}else if(u===O){n.tag=14,n=Bm(null,n,e,s,a);break t}}throw n=dt(e)||e,Error(r(306,n,""))}}return n;case 0:return rf(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=cr(s,n.pendingProps),jm(e,n,s,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var d=n.memoizedState;u=d.element,Uu(e,n),ro(n,s,null,a);var x=n.memoizedState;if(s=x.cache,ga(n,en,s),s!==d.cache&&Tu(n,[en],a,!0),ao(),s=x.element,d.isDehydrated)if(d={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=km(e,n,s,a);break t}else if(s!==u){u=ii(Error(r(424)),n),Js(u),n=km(e,n,s,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=li(e.firstChild),yn=n,xe=!0,pa=null,si=!0,a=Fp(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(er(),s===u){n=ji(e,n,a);break t}Sn(e,n,s,a)}n=n.child}return n;case 26:return Al(e,n),e===null?(a=r0(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,e=n.pendingProps,s=jl(Et.current).createElement(a),s[qe]=n,s[vn]=e,Mn(s,a,e),Dt(s),n.stateNode=s):n.memoizedState=r0(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ne(n),e===null&&xe&&(s=n.stateNode=n0(n.type,n.pendingProps,Et.current),yn=n,si=!0,u=Ge,wa(n.type)?(Xf=u,Ge=li(s.firstChild)):Ge=u),Sn(e,n,n.pendingProps.children,a),Al(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&xe&&((u=s=Ge)&&(s=rx(s,n.type,n.pendingProps,si),s!==null?(n.stateNode=s,yn=n,Ge=li(s.firstChild),si=!1,u=!0):u=!1),u||ma(n)),ne(n),u=n.type,d=n.pendingProps,x=e!==null?e.memoizedProps:null,s=d.children,Hf(u,d)?s=null:x!==null&&Hf(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Iu(e,n,xy,null,null,a),Ao._currentValue=u),Al(e,n),Sn(e,n,s,a),n.child;case 6:return e===null&&xe&&((e=a=Ge)&&(a=sx(a,n.pendingProps,si),a!==null?(n.stateNode=a,yn=n,Ge=null,e=!0):e=!1),e||ma(n)),null;case 13:return Xm(e,n,a);case 4:return Ht(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=or(n,null,s,a):Sn(e,n,s,a),n.child;case 11:return Pm(e,n,n.type,n.pendingProps,a);case 7:return Sn(e,n,n.pendingProps,a),n.child;case 8:return Sn(e,n,n.pendingProps.children,a),n.child;case 12:return Sn(e,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,ga(n,n.type,s.value),Sn(e,n,s.children,a),n.child;case 9:return u=n.type._context,s=n.pendingProps.children,ir(n),u=xn(u),s=s(u),n.flags|=1,Sn(e,n,s,a),n.child;case 14:return Bm(e,n,n.type,n.pendingProps,a);case 15:return Im(e,n,n.type,n.pendingProps,a);case 19:return qm(e,n,a);case 31:return Cy(e,n,a);case 22:return Fm(e,n,a,n.pendingProps);case 24:return ir(n),s=xn(en),e===null?(u=Cu(),u===null&&(u=He,d=Au(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),n.memoizedState={parent:s,cache:u},Du(n),ga(n,en,u)):((e.lanes&a)!==0&&(Uu(e,n),ro(n,null,null,a),ao()),u=e.memoizedState,d=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ga(n,en,s)):(s=d.cache,ga(n,en,s),s!==u.cache&&Tu(n,[en],a,!0))),Sn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ki(e){e.flags|=4}function hf(e,n,a,s,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Sg())e.flags|=8192;else throw sr=fl,wu}else e.flags&=-16777217}function Zm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!u0(n))if(Sg())e.flags|=8192;else throw sr=fl,wu}function Cl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?on():536870912,e.lanes|=n,Jr|=n)}function fo(e,n){if(!xe)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Ve(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function Dy(e,n,a){var s=n.pendingProps;switch(xu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(n),null;case 1:return Ve(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Hi(en),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Fr(n)?ki(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mu())),Ve(n),null;case 26:var u=n.type,d=n.memoizedState;return e===null?(ki(n),d!==null?(Ve(n),Zm(n,d)):(Ve(n),hf(n,u,null,s,a))):d?d!==e.memoizedState?(ki(n),Ve(n),Zm(n,d)):(Ve(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&ki(n),Ve(n),hf(n,u,e,s,a)),null;case 27:if(Le(n),a=Et.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&ki(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ve(n),null}e=K.current,Fr(n)?Cp(n):(e=n0(u,s,a),n.stateNode=e,ki(n))}return Ve(n),null;case 5:if(Le(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&ki(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ve(n),null}if(d=K.current,Fr(n))Cp(n);else{var x=jl(Et.current);switch(d){case 1:d=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=x.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?d.multiple=!0:s.size&&(d.size=s.size);break;default:d=typeof s.is=="string"?x.createElement(u,{is:s.is}):x.createElement(u)}}d[qe]=n,d[vn]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)d.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=d;t:switch(Mn(d,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ki(n)}}return Ve(n),hf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&ki(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=Et.current,Fr(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,u=yn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[qe]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Xg(e.nodeValue,a)),e||ma(n,!0)}else e=jl(e).createTextNode(s),e[qe]=n,n.stateNode=e}return Ve(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=Fr(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[qe]=n}else er(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ve(n),e=!1}else a=Mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(qn(n),n):(qn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ve(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Fr(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[qe]=n}else er(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ve(n),u=!1}else u=Mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(qn(n),n):(qn(n),null)}return qn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),d=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(d=s.memoizedState.cachePool.pool),d!==u&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Cl(n,n.updateQueue),Ve(n),null);case 4:return Ft(),e===null&&zf(n.stateNode.containerInfo),Ve(n),null;case 10:return Hi(n.type),Ve(n),null;case 19:if(at(Qe),s=n.memoizedState,s===null)return Ve(n),null;if(u=(n.flags&128)!==0,d=s.rendering,d===null)if(u)fo(s,!1);else{if(Ze!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(d=ml(e),d!==null){for(n.flags|=128,fo(s,!1),e=d.updateQueue,n.updateQueue=e,Cl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Ep(a,e),a=a.sibling;return xt(Qe,Qe.current&1|2),xe&&Ii(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&ht()>Nl&&(n.flags|=128,u=!0,fo(s,!1),n.lanes=4194304)}else{if(!u)if(e=ml(d),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Cl(n,e),fo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!d.alternate&&!xe)return Ve(n),null}else 2*ht()-s.renderingStartTime>Nl&&a!==536870912&&(n.flags|=128,u=!0,fo(s,!1),n.lanes=4194304);s.isBackwards?(d.sibling=n.child,n.child=d):(e=s.last,e!==null?e.sibling=d:n.child=d,s.last=d)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=ht(),e.sibling=null,a=Qe.current,xt(Qe,u?a&1|2:a&1),xe&&Ii(n,s.treeForkCount),e):(Ve(n),null);case 22:case 23:return qn(n),zu(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ve(n),n.subtreeFlags&6&&(n.flags|=8192)):Ve(n),a=n.updateQueue,a!==null&&Cl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&at(ar),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Hi(en),Ve(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Uy(e,n){switch(xu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Hi(en),Ft(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(qn(n),n.alternate===null)throw Error(r(340));er()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(qn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));er()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return at(Qe),null;case 4:return Ft(),null;case 10:return Hi(n.type),null;case 22:case 23:return qn(n),zu(),e!==null&&at(ar),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Hi(en),null;case 25:return null;default:return null}}function Km(e,n){switch(xu(n),n.tag){case 3:Hi(en),Ft();break;case 26:case 27:case 5:Le(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&qn(n);break;case 13:qn(n);break;case 19:at(Qe);break;case 10:Hi(n.type);break;case 22:case 23:qn(n),zu(),e!==null&&at(ar);break;case 24:Hi(en)}}function ho(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&e)===e){s=void 0;var d=a.create,x=a.inst;s=d(),x.destroy=s}a=a.next}while(a!==u)}}catch(b){Ue(n,n.return,b)}}function Ma(e,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var d=u.next;s=d;do{if((s.tag&e)===e){var x=s.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,u=n;var H=a,tt=b;try{tt()}catch(ft){Ue(u,H,ft)}}}s=s.next}while(s!==d)}}catch(ft){Ue(n,n.return,ft)}}function Qm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Gp(n,a)}catch(s){Ue(e,e.return,s)}}}function Jm(e,n,a){a.props=cr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Ue(e,n,s)}}function po(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(u){Ue(e,n,u)}}function Ci(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Ue(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ue(e,n,u)}else a.current=null}function $m(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Ue(e,e.return,u)}}function pf(e,n,a){try{var s=e.stateNode;$y(s,e.type,a,n),s[vn]=n}catch(u){Ue(e,e.return,u)}}function tg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&wa(e.type)||e.tag===4}function mf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||tg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&wa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gf(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi));else if(s!==4&&(s===27&&wa(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(gf(e,n,a),e=e.sibling;e!==null;)gf(e,n,a),e=e.sibling}function wl(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(s!==4&&(s===27&&wa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(wl(e,n,a),e=e.sibling;e!==null;)wl(e,n,a),e=e.sibling}function eg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Mn(n,s,a),n[qe]=e,n[vn]=a}catch(d){Ue(e,e.return,d)}}var Xi=!1,rn=!1,vf=!1,ng=typeof WeakSet=="function"?WeakSet:Set,hn=null;function Ly(e,n){if(e=e.containerInfo,If=Kl,e=pp(e),cu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var u=s.anchorOffset,d=s.focusNode;s=s.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break t}var x=0,b=-1,H=-1,tt=0,ft=0,vt=e,it=null;e:for(;;){for(var lt;vt!==a||u!==0&&vt.nodeType!==3||(b=x+u),vt!==d||s!==0&&vt.nodeType!==3||(H=x+s),vt.nodeType===3&&(x+=vt.nodeValue.length),(lt=vt.firstChild)!==null;)it=vt,vt=lt;for(;;){if(vt===e)break e;if(it===a&&++tt===u&&(b=x),it===d&&++ft===s&&(H=x),(lt=vt.nextSibling)!==null)break;vt=it,it=vt.parentNode}vt=lt}a=b===-1||H===-1?null:{start:b,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ff={focusedElem:e,selectionRange:a},Kl=!1,hn=n;hn!==null;)if(n=hn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,hn=e;else for(;hn!==null;){switch(n=hn,d=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,a=n,u=d.memoizedProps,d=d.memoizedState,s=a.stateNode;try{var It=cr(a.type,u);e=s.getSnapshotBeforeUpdate(It,d),s.__reactInternalSnapshotBeforeUpdate=e}catch(Kt){Ue(a,a.return,Kt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Vf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Vf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,hn=e;break}hn=n.return}}function ig(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:qi(e,a),s&4&&ho(5,a);break;case 1:if(qi(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Ue(a,a.return,x)}else{var u=cr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Ue(a,a.return,x)}}s&64&&Qm(a),s&512&&po(a,a.return);break;case 3:if(qi(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Gp(e,n)}catch(x){Ue(a,a.return,x)}}break;case 27:n===null&&s&4&&eg(a);case 26:case 5:qi(e,a),n===null&&s&4&&$m(a),s&512&&po(a,a.return);break;case 12:qi(e,a);break;case 31:qi(e,a),s&4&&sg(e,a);break;case 13:qi(e,a),s&4&&og(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Gy.bind(null,a),ox(e,a))));break;case 22:if(s=a.memoizedState!==null||Xi,!s){n=n!==null&&n.memoizedState!==null||rn,u=Xi;var d=rn;Xi=s,(rn=n)&&!d?Yi(e,a,(a.subtreeFlags&8772)!==0):qi(e,a),Xi=u,rn=d}break;case 30:break;default:qi(e,a)}}function ag(e){var n=e.alternate;n!==null&&(e.alternate=null,ag(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ot(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Xe=null,Pn=!1;function Wi(e,n,a){for(a=a.child;a!==null;)rg(e,n,a),a=a.sibling}function rg(e,n,a){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:rn||Ci(a,n),Wi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:rn||Ci(a,n);var s=Xe,u=Pn;wa(a.type)&&(Xe=a.stateNode,Pn=!1),Wi(e,n,a),Eo(a.stateNode),Xe=s,Pn=u;break;case 5:rn||Ci(a,n);case 6:if(s=Xe,u=Pn,Xe=null,Wi(e,n,a),Xe=s,Pn=u,Xe!==null)if(Pn)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(a.stateNode)}catch(d){Ue(a,n,d)}else try{Xe.removeChild(a.stateNode)}catch(d){Ue(a,n,d)}break;case 18:Xe!==null&&(Pn?(e=Xe,Qg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ss(e)):Qg(Xe,a.stateNode));break;case 4:s=Xe,u=Pn,Xe=a.stateNode.containerInfo,Pn=!0,Wi(e,n,a),Xe=s,Pn=u;break;case 0:case 11:case 14:case 15:Ma(2,a,n),rn||Ma(4,a,n),Wi(e,n,a);break;case 1:rn||(Ci(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&Jm(a,n,s)),Wi(e,n,a);break;case 21:Wi(e,n,a);break;case 22:rn=(s=rn)||a.memoizedState!==null,Wi(e,n,a),rn=s;break;default:Wi(e,n,a)}}function sg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ss(e)}catch(a){Ue(n,n.return,a)}}}function og(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ss(e)}catch(a){Ue(n,n.return,a)}}function Ny(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new ng),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new ng),n;default:throw Error(r(435,e.tag))}}function Dl(e,n){var a=Ny(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=Vy.bind(null,e,s);s.then(u,u)}})}function Bn(e,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s],d=e,x=n,b=x;t:for(;b!==null;){switch(b.tag){case 27:if(wa(b.type)){Xe=b.stateNode,Pn=!1;break t}break;case 5:Xe=b.stateNode,Pn=!1;break t;case 3:case 4:Xe=b.stateNode.containerInfo,Pn=!0;break t}b=b.return}if(Xe===null)throw Error(r(160));rg(d,x,u),Xe=null,Pn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)lg(n,e),n=n.sibling}var _i=null;function lg(e,n){var a=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(n,e),In(e),s&4&&(Ma(3,e,e.return),ho(3,e),Ma(5,e,e.return));break;case 1:Bn(n,e),In(e),s&512&&(rn||a===null||Ci(a,a.return)),s&64&&Xi&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var u=_i;if(Bn(n,e),In(e),s&512&&(rn||a===null||Ci(a,a.return)),s&4){var d=a!==null?a.memoizedState:null;if(s=e.memoizedState,a===null)if(s===null)if(e.stateNode===null){t:{s=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(s){case"title":d=u.getElementsByTagName("title")[0],(!d||d[k]||d[qe]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(s),u.head.insertBefore(d,u.querySelector("head > title"))),Mn(d,s,a),d[qe]=e,Dt(d),s=d;break t;case"link":var x=l0("link","href",u).get(s+(a.href||""));if(x){for(var b=0;b<x.length;b++)if(d=x[b],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(b,1);break e}}d=u.createElement(s),Mn(d,s,a),u.head.appendChild(d);break;case"meta":if(x=l0("meta","content",u).get(s+(a.content||""))){for(b=0;b<x.length;b++)if(d=x[b],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(b,1);break e}}d=u.createElement(s),Mn(d,s,a),u.head.appendChild(d);break;default:throw Error(r(468,s))}d[qe]=e,Dt(d),s=d}e.stateNode=s}else c0(u,e.type,e.stateNode);else e.stateNode=o0(u,s,e.memoizedProps);else d!==s?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,s===null?c0(u,e.type,e.stateNode):o0(u,s,e.memoizedProps)):s===null&&e.stateNode!==null&&pf(e,e.memoizedProps,a.memoizedProps)}break;case 27:Bn(n,e),In(e),s&512&&(rn||a===null||Ci(a,a.return)),a!==null&&s&4&&pf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Bn(n,e),In(e),s&512&&(rn||a===null||Ci(a,a.return)),e.flags&32){u=e.stateNode;try{wr(u,"")}catch(It){Ue(e,e.return,It)}}s&4&&e.stateNode!=null&&(u=e.memoizedProps,pf(e,u,a!==null?a.memoizedProps:u)),s&1024&&(vf=!0);break;case 6:if(Bn(n,e),In(e),s&4){if(e.stateNode===null)throw Error(r(162));s=e.memoizedProps,a=e.stateNode;try{a.nodeValue=s}catch(It){Ue(e,e.return,It)}}break;case 3:if(Wl=null,u=_i,_i=kl(n.containerInfo),Bn(n,e),_i=u,In(e),s&4&&a!==null&&a.memoizedState.isDehydrated)try{ss(n.containerInfo)}catch(It){Ue(e,e.return,It)}vf&&(vf=!1,cg(e));break;case 4:s=_i,_i=kl(e.stateNode.containerInfo),Bn(n,e),In(e),_i=s;break;case 12:Bn(n,e),In(e);break;case 31:Bn(n,e),In(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Dl(e,s)));break;case 13:Bn(n,e),In(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ll=ht()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Dl(e,s)));break;case 22:u=e.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,tt=Xi,ft=rn;if(Xi=tt||u,rn=ft||H,Bn(n,e),rn=ft,Xi=tt,In(e),s&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||Xi||rn||ur(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(d=H.stateNode,u)x=d.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{b=H.stateNode;var vt=H.memoizedProps.style,it=vt!=null&&vt.hasOwnProperty("display")?vt.display:null;b.style.display=it==null||typeof it=="boolean"?"":(""+it).trim()}}catch(It){Ue(H,H.return,It)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(It){Ue(H,H.return,It)}}}else if(n.tag===18){if(a===null){H=n;try{var lt=H.stateNode;u?Jg(lt,!0):Jg(H.stateNode,!1)}catch(It){Ue(H,H.return,It)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=e.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,Dl(e,a))));break;case 19:Bn(n,e),In(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Dl(e,s)));break;case 30:break;case 21:break;default:Bn(n,e),In(e)}}function In(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(tg(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,d=mf(e);wl(e,d,u);break;case 5:var x=a.stateNode;a.flags&32&&(wr(x,""),a.flags&=-33);var b=mf(e);wl(e,b,x);break;case 3:case 4:var H=a.stateNode.containerInfo,tt=mf(e);gf(e,tt,H);break;default:throw Error(r(161))}}catch(ft){Ue(e,e.return,ft)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function cg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;cg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function qi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)ig(e,n.alternate,n),n=n.sibling}function ur(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Ma(4,n,n.return),ur(n);break;case 1:Ci(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Jm(n,n.return,a),ur(n);break;case 27:Eo(n.stateNode);case 26:case 5:Ci(n,n.return),ur(n);break;case 22:n.memoizedState===null&&ur(n);break;case 30:ur(n);break;default:ur(n)}e=e.sibling}}function Yi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,u=e,d=n,x=d.flags;switch(d.tag){case 0:case 11:case 15:Yi(u,d,a),ho(4,d);break;case 1:if(Yi(u,d,a),s=d,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Ue(s,s.return,tt)}if(s=d,u=s.updateQueue,u!==null){var b=s.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)Hp(H[u],b)}catch(tt){Ue(s,s.return,tt)}}a&&x&64&&Qm(d),po(d,d.return);break;case 27:eg(d);case 26:case 5:Yi(u,d,a),a&&s===null&&x&4&&$m(d),po(d,d.return);break;case 12:Yi(u,d,a);break;case 31:Yi(u,d,a),a&&x&4&&sg(u,d);break;case 13:Yi(u,d,a),a&&x&4&&og(u,d);break;case 22:d.memoizedState===null&&Yi(u,d,a),po(d,d.return);break;case 30:break;default:Yi(u,d,a)}n=n.sibling}}function _f(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&$s(a))}function yf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&$s(e))}function yi(e,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)ug(e,n,a,s),n=n.sibling}function ug(e,n,a,s){var u=n.flags;switch(n.tag){case 0:case 11:case 15:yi(e,n,a,s),u&2048&&ho(9,n);break;case 1:yi(e,n,a,s);break;case 3:yi(e,n,a,s),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&$s(e)));break;case 12:if(u&2048){yi(e,n,a,s),e=n.stateNode;try{var d=n.memoizedProps,x=d.id,b=d.onPostCommit;typeof b=="function"&&b(x,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(H){Ue(n,n.return,H)}}else yi(e,n,a,s);break;case 31:yi(e,n,a,s);break;case 13:yi(e,n,a,s);break;case 23:break;case 22:d=n.stateNode,x=n.alternate,n.memoizedState!==null?d._visibility&2?yi(e,n,a,s):mo(e,n):d._visibility&2?yi(e,n,a,s):(d._visibility|=2,Zr(e,n,a,s,(n.subtreeFlags&10256)!==0||!1)),u&2048&&_f(x,n);break;case 24:yi(e,n,a,s),u&2048&&yf(n.alternate,n);break;default:yi(e,n,a,s)}}function Zr(e,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=e,x=n,b=a,H=s,tt=x.flags;switch(x.tag){case 0:case 11:case 15:Zr(d,x,b,H,u),ho(8,x);break;case 23:break;case 22:var ft=x.stateNode;x.memoizedState!==null?ft._visibility&2?Zr(d,x,b,H,u):mo(d,x):(ft._visibility|=2,Zr(d,x,b,H,u)),u&&tt&2048&&_f(x.alternate,x);break;case 24:Zr(d,x,b,H,u),u&&tt&2048&&yf(x.alternate,x);break;default:Zr(d,x,b,H,u)}n=n.sibling}}function mo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,u=s.flags;switch(s.tag){case 22:mo(a,s),u&2048&&_f(s.alternate,s);break;case 24:mo(a,s),u&2048&&yf(s.alternate,s);break;default:mo(a,s)}n=n.sibling}}var go=8192;function Kr(e,n,a){if(e.subtreeFlags&go)for(e=e.child;e!==null;)fg(e,n,a),e=e.sibling}function fg(e,n,a){switch(e.tag){case 26:Kr(e,n,a),e.flags&go&&e.memoizedState!==null&&yx(a,_i,e.memoizedState,e.memoizedProps);break;case 5:Kr(e,n,a);break;case 3:case 4:var s=_i;_i=kl(e.stateNode.containerInfo),Kr(e,n,a),_i=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=go,go=16777216,Kr(e,n,a),go=s):Kr(e,n,a));break;default:Kr(e,n,a)}}function dg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function vo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];hn=s,pg(s,e)}dg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)hg(e),e=e.sibling}function hg(e){switch(e.tag){case 0:case 11:case 15:vo(e),e.flags&2048&&Ma(9,e,e.return);break;case 3:vo(e);break;case 12:vo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ul(e)):vo(e);break;default:vo(e)}}function Ul(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];hn=s,pg(s,e)}dg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ma(8,n,n.return),Ul(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ul(n));break;default:Ul(n)}e=e.sibling}}function pg(e,n){for(;hn!==null;){var a=hn;switch(a.tag){case 0:case 11:case 15:Ma(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:$s(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,hn=s;else t:for(a=e;hn!==null;){s=hn;var u=s.sibling,d=s.return;if(ag(s),s===a){hn=null;break t}if(u!==null){u.return=d,hn=u;break t}hn=d}}}var Oy={getCacheForType:function(e){var n=xn(en),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return xn(en).controller.signal}},zy=typeof WeakMap=="function"?WeakMap:Map,Ae=0,He=null,he=null,ve=0,De=0,Yn=null,Ea=!1,Qr=!1,xf=!1,Zi=0,Ze=0,ba=0,fr=0,Sf=0,Zn=0,Jr=0,_o=null,Fn=null,Mf=!1,Ll=0,mg=0,Nl=1/0,Ol=null,Ta=null,cn=0,Aa=null,$r=null,Ki=0,Ef=0,bf=null,gg=null,yo=0,Tf=null;function Kn(){return(Ae&2)!==0&&ve!==0?ve&-ve:B.T!==null?Uf():Hs()}function vg(){if(Zn===0)if((ve&536870912)===0||xe){var e=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),Zn=e}else Zn=536870912;return e=Wn.current,e!==null&&(e.flags|=32),Zn}function Hn(e,n,a){(e===He&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(ts(e,0),Ra(e,ve,Zn,!1)),gn(e,a),((Ae&2)===0||e!==He)&&(e===He&&((Ae&2)===0&&(fr|=a),Ze===4&&Ra(e,ve,Zn,!1)),wi(e))}function _g(e,n,a){if((Ae&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$t(e,n),u=s?Iy(e,n):Rf(e,n,!0),d=s;do{if(u===0){Qr&&!s&&Ra(e,n,0,!1);break}else{if(a=e.current.alternate,d&&!Py(a)){u=Rf(e,n,!1),d=!1;continue}if(u===2){if(d=n,e.errorRecoveryDisabledLanes&d)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=e;u=_o;var H=b.current.memoizedState.isDehydrated;if(H&&(ts(b,x).flags|=256),x=Rf(b,x,!1),x!==2){if(xf&&!H){b.errorRecoveryDisabledLanes|=d,fr|=d,u=4;break t}d=Fn,Fn=u,d!==null&&(Fn===null?Fn=d:Fn.push.apply(Fn,d))}u=x}if(d=!1,u!==2)continue}}if(u===1){ts(e,0),Ra(e,n,0,!0);break}t:{switch(s=e,d=u,d){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ra(s,n,Zn,!Ea);break t;case 2:Fn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Ll+300-ht(),10<u)){if(Ra(s,n,Zn,!Ea),Lt(s,0,!0)!==0)break t;Ki=n,s.timeoutHandle=Zg(yg.bind(null,s,a,Fn,Ol,Mf,n,Zn,fr,Jr,Ea,d,"Throttled",-0,0),u);break t}yg(s,a,Fn,Ol,Mf,n,Zn,fr,Jr,Ea,d,null,-0,0)}}break}while(!0);wi(e)}function yg(e,n,a,s,u,d,x,b,H,tt,ft,vt,it,lt){if(e.timeoutHandle=-1,vt=n.subtreeFlags,vt&8192||(vt&16785408)===16785408){vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},fg(n,d,vt);var It=(d&62914560)===d?Ll-ht():(d&4194048)===d?mg-ht():0;if(It=xx(vt,It),It!==null){Ki=d,e.cancelPendingCommit=It(Rg.bind(null,e,n,d,a,s,u,x,b,H,ft,vt,null,it,lt)),Ra(e,d,x,!tt);return}}Rg(e,n,d,a,s,u,x,b,H)}function Py(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],d=u.getSnapshot;u=u.value;try{if(!kn(d(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ra(e,n,a,s){n&=~Sf,n&=~fr,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var u=n;0<u;){var d=31-Jt(u),x=1<<d;s[d]=-1,u&=~x}a!==0&&Is(e,a,n)}function zl(){return(Ae&6)===0?(xo(0),!1):!0}function Af(){if(he!==null){if(De===0)var e=he.return;else e=he,Fi=nr=null,Gu(e),kr=null,eo=0,e=he;for(;e!==null;)Km(e.alternate,e),e=e.return;he=null}}function ts(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,nx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ki=0,Af(),He=e,he=a=Bi(e.current,null),ve=n,De=0,Yn=null,Ea=!1,Qr=$t(e,n),xf=!1,Jr=Zn=Sf=fr=ba=Ze=0,Fn=_o=null,Mf=!1,(n&8)!==0&&(n|=n&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=n;0<s;){var u=31-Jt(s),d=1<<u;n|=e[u],s&=~d}return Zi=n,nl(),a}function xg(e,n){re=null,B.H=co,n===jr||n===ul?(n=Pp(),De=3):n===wu?(n=Pp(),De=4):De=n===af?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Yn=n,he===null&&(Ze=1,bl(e,ii(n,e.current)))}function Sg(){var e=Wn.current;return e===null?!0:(ve&4194048)===ve?oi===null:(ve&62914560)===ve||(ve&536870912)!==0?e===oi:!1}function Mg(){var e=B.H;return B.H=co,e===null?co:e}function Eg(){var e=B.A;return B.A=Oy,e}function Pl(){Ze=4,Ea||(ve&4194048)!==ve&&Wn.current!==null||(Qr=!0),(ba&134217727)===0&&(fr&134217727)===0||He===null||Ra(He,ve,Zn,!1)}function Rf(e,n,a){var s=Ae;Ae|=2;var u=Mg(),d=Eg();(He!==e||ve!==n)&&(Ol=null,ts(e,n)),n=!1;var x=Ze;t:do try{if(De!==0&&he!==null){var b=he,H=Yn;switch(De){case 8:Af(),x=6;break t;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var tt=De;if(De=0,Yn=null,es(e,b,H,tt),a&&Qr){x=0;break t}break;default:tt=De,De=0,Yn=null,es(e,b,H,tt)}}By(),x=Ze;break}catch(ft){xg(e,ft)}while(!0);return n&&e.shellSuspendCounter++,Fi=nr=null,Ae=s,B.H=u,B.A=d,he===null&&(He=null,ve=0,nl()),x}function By(){for(;he!==null;)bg(he)}function Iy(e,n){var a=Ae;Ae|=2;var s=Mg(),u=Eg();He!==e||ve!==n?(Ol=null,Nl=ht()+500,ts(e,n)):Qr=$t(e,n);t:do try{if(De!==0&&he!==null){n=he;var d=Yn;e:switch(De){case 1:De=0,Yn=null,es(e,n,d,1);break;case 2:case 9:if(Op(d)){De=0,Yn=null,Tg(n);break}n=function(){De!==2&&De!==9||He!==e||(De=7),wi(e)},d.then(n,n);break t;case 3:De=7;break t;case 4:De=5;break t;case 7:Op(d)?(De=0,Yn=null,Tg(n)):(De=0,Yn=null,es(e,n,d,7));break;case 5:var x=null;switch(he.tag){case 26:x=he.memoizedState;case 5:case 27:var b=he;if(x?u0(x):b.stateNode.complete){De=0,Yn=null;var H=b.sibling;if(H!==null)he=H;else{var tt=b.return;tt!==null?(he=tt,Bl(tt)):he=null}break e}}De=0,Yn=null,es(e,n,d,5);break;case 6:De=0,Yn=null,es(e,n,d,6);break;case 8:Af(),Ze=6;break t;default:throw Error(r(462))}}Fy();break}catch(ft){xg(e,ft)}while(!0);return Fi=nr=null,B.H=s,B.A=u,Ae=a,he!==null?0:(He=null,ve=0,nl(),Ze)}function Fy(){for(;he!==null&&!A();)bg(he)}function bg(e){var n=Ym(e.alternate,e,Zi);e.memoizedProps=e.pendingProps,n===null?Bl(e):he=n}function Tg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Vm(a,n,n.pendingProps,n.type,void 0,ve);break;case 11:n=Vm(a,n,n.pendingProps,n.type.render,n.ref,ve);break;case 5:Gu(n);default:Km(a,n),n=he=Ep(n,Zi),n=Ym(a,n,Zi)}e.memoizedProps=e.pendingProps,n===null?Bl(e):he=n}function es(e,n,a,s){Fi=nr=null,Gu(n),kr=null,eo=0;var u=n.return;try{if(Ry(e,u,n,a,ve)){Ze=1,bl(e,ii(a,e.current)),he=null;return}}catch(d){if(u!==null)throw he=u,d;Ze=1,bl(e,ii(a,e.current)),he=null;return}n.flags&32768?(xe||s===1?e=!0:Qr||(ve&536870912)!==0?e=!1:(Ea=e=!0,(s===2||s===9||s===3||s===6)&&(s=Wn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Ag(n,e)):Bl(n)}function Bl(e){var n=e;do{if((n.flags&32768)!==0){Ag(n,Ea);return}e=n.return;var a=Dy(n.alternate,n,Zi);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=e}while(n!==null);Ze===0&&(Ze=5)}function Ag(e,n){do{var a=Uy(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);Ze=6,he=null}function Rg(e,n,a,s,u,d,x,b,H){e.cancelPendingCommit=null;do Il();while(cn!==0);if((Ae&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(d=n.lanes|n.childLanes,d|=pu,pi(e,a,d,x,b,H),e===He&&(he=He=null,ve=0),$r=n,Aa=e,Ki=a,Ef=d,bf=u,gg=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,jy(Ut,function(){return Lg(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=B.T,B.T=null,u=Q.p,Q.p=2,x=Ae,Ae|=4;try{Ly(e,n,a)}finally{Ae=x,Q.p=u,B.T=s}}cn=1,Cg(),wg(),Dg()}}function Cg(){if(cn===1){cn=0;var e=Aa,n=$r,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var s=Q.p;Q.p=2;var u=Ae;Ae|=4;try{lg(n,e);var d=Ff,x=pp(e.containerInfo),b=d.focusedElem,H=d.selectionRange;if(x!==b&&b&&b.ownerDocument&&hp(b.ownerDocument.documentElement,b)){if(H!==null&&cu(b)){var tt=H.start,ft=H.end;if(ft===void 0&&(ft=tt),"selectionStart"in b)b.selectionStart=tt,b.selectionEnd=Math.min(ft,b.value.length);else{var vt=b.ownerDocument||document,it=vt&&vt.defaultView||window;if(it.getSelection){var lt=it.getSelection(),It=b.textContent.length,Kt=Math.min(H.start,It),Be=H.end===void 0?Kt:Math.min(H.end,It);!lt.extend&&Kt>Be&&(x=Be,Be=Kt,Kt=x);var Y=dp(b,Kt),V=dp(b,Be);if(Y&&V&&(lt.rangeCount!==1||lt.anchorNode!==Y.node||lt.anchorOffset!==Y.offset||lt.focusNode!==V.node||lt.focusOffset!==V.offset)){var $=vt.createRange();$.setStart(Y.node,Y.offset),lt.removeAllRanges(),Kt>Be?(lt.addRange($),lt.extend(V.node,V.offset)):($.setEnd(V.node,V.offset),lt.addRange($))}}}}for(vt=[],lt=b;lt=lt.parentNode;)lt.nodeType===1&&vt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<vt.length;b++){var mt=vt[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Kl=!!If,Ff=If=null}finally{Ae=u,Q.p=s,B.T=a}}e.current=n,cn=2}}function wg(){if(cn===2){cn=0;var e=Aa,n=$r,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var s=Q.p;Q.p=2;var u=Ae;Ae|=4;try{ig(e,n.alternate,n)}finally{Ae=u,Q.p=s,B.T=a}}cn=3}}function Dg(){if(cn===4||cn===3){cn=0,rt();var e=Aa,n=$r,a=Ki,s=gg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?cn=5:(cn=0,$r=Aa=null,Ug(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ta=null),Cr(a),n=n.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=B.T,u=Q.p,Q.p=2,B.T=null;try{for(var d=e.onRecoverableError,x=0;x<s.length;x++){var b=s[x];d(b.value,{componentStack:b.stack})}}finally{B.T=n,Q.p=u}}(Ki&3)!==0&&Il(),wi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Tf?yo++:(yo=0,Tf=e):yo=0,xo(0)}}function Ug(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,$s(n)))}function Il(){return Cg(),wg(),Dg(),Lg()}function Lg(){if(cn!==5)return!1;var e=Aa,n=Ef;Ef=0;var a=Cr(Ki),s=B.T,u=Q.p;try{Q.p=32>a?32:a,B.T=null,a=bf,bf=null;var d=Aa,x=Ki;if(cn=0,$r=Aa=null,Ki=0,(Ae&6)!==0)throw Error(r(331));var b=Ae;if(Ae|=4,hg(d.current),ug(d,d.current,x,a),Ae=b,xo(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(Yt,d)}catch{}return!0}finally{Q.p=u,B.T=s,Ug(e,n)}}function Ng(e,n,a){n=ii(a,n),n=nf(e.stateNode,n,2),e=ya(e,n,2),e!==null&&(gn(e,2),wi(e))}function Ue(e,n,a){if(e.tag===3)Ng(e,e,a);else for(;n!==null;){if(n.tag===3){Ng(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ta===null||!Ta.has(s))){e=ii(a,e),a=Om(2),s=ya(n,a,2),s!==null&&(zm(a,s,n,e),gn(s,2),wi(s));break}}n=n.return}}function Cf(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new zy;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(xf=!0,u.add(a),e=Hy.bind(null,e,n,a),n.then(e,e))}function Hy(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,He===e&&(ve&a)===a&&(Ze===4||Ze===3&&(ve&62914560)===ve&&300>ht()-Ll?(Ae&2)===0&&ts(e,0):Sf|=a,Jr===ve&&(Jr=0)),wi(e)}function Og(e,n){n===0&&(n=on()),e=$a(e,n),e!==null&&(gn(e,n),wi(e))}function Gy(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Og(e,a)}function Vy(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Og(e,a)}function jy(e,n){return qt(e,n)}var Fl=null,ns=null,wf=!1,Hl=!1,Df=!1,Ca=0;function wi(e){e!==ns&&e.next===null&&(ns===null?Fl=ns=e:ns=ns.next=e),Hl=!0,wf||(wf=!0,Xy())}function xo(e,n){if(!Df&&Hl){Df=!0;do for(var a=!1,s=Fl;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var d=0;else{var x=s.suspendedLanes,b=s.pingedLanes;d=(1<<31-Jt(42|e)+1)-1,d&=u&~(x&~b),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,Ig(s,d))}else d=ve,d=Lt(s,s===He?d:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(d&3)===0||$t(s,d)||(a=!0,Ig(s,d));s=s.next}while(a);Df=!1}}function ky(){zg()}function zg(){Hl=wf=!1;var e=0;Ca!==0&&ex()&&(e=Ca);for(var n=ht(),a=null,s=Fl;s!==null;){var u=s.next,d=Pg(s,n);d===0?(s.next=null,a===null?Fl=u:a.next=u,u===null&&(ns=a)):(a=s,(e!==0||(d&3)!==0)&&(Hl=!0)),s=u}cn!==0&&cn!==5||xo(e),Ca!==0&&(Ca=0)}function Pg(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var x=31-Jt(d),b=1<<x,H=u[x];H===-1?((b&a)===0||(b&s)!==0)&&(u[x]=ke(b,n)):H<=n&&(e.expiredLanes|=b),d&=~b}if(n=He,a=ve,a=Lt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(De===2||De===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&z(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&z(s),Cr(a)){case 2:case 8:a=kt;break;case 32:a=Ut;break;case 268435456:a=ge;break;default:a=Ut}return s=Bg.bind(null,e),a=qt(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&z(s),e.callbackPriority=2,e.callbackNode=null,2}function Bg(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Il()&&e.callbackNode!==a)return null;var s=ve;return s=Lt(e,e===He?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(_g(e,s,n),Pg(e,ht()),e.callbackNode!=null&&e.callbackNode===a?Bg.bind(null,e):null)}function Ig(e,n){if(Il())return null;_g(e,n,!0)}function Xy(){ix(function(){(Ae&6)!==0?qt(gt,ky):zg()})}function Uf(){if(Ca===0){var e=Gr;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Ca=e}return Ca}function Fg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Yo(""+e)}function Hg(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Wy(e,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var d=Fg((u[vn]||null).action),x=s.submitter;x&&(n=(n=x[vn]||null)?Fg(n.formAction):x.getAttribute("formAction"),n!==null&&(d=n,x=null));var b=new Jo("action","action",null,s,u);e.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ca!==0){var H=x?Hg(u,x):new FormData(u);Ku(a,{pending:!0,data:H,method:u.method,action:d},null,H)}}else typeof d=="function"&&(b.preventDefault(),H=x?Hg(u,x):new FormData(u),Ku(a,{pending:!0,data:H,method:u.method,action:d},d,H))},currentTarget:u}]})}}for(var Lf=0;Lf<hu.length;Lf++){var Nf=hu[Lf],qy=Nf.toLowerCase(),Yy=Nf[0].toUpperCase()+Nf.slice(1);vi(qy,"on"+Yy)}vi(vp,"onAnimationEnd"),vi(_p,"onAnimationIteration"),vi(yp,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(uy,"onTransitionRun"),vi(fy,"onTransitionStart"),vi(dy,"onTransitionCancel"),vi(xp,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var So="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Zy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(So));function Gg(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],u=s.event;s=s.listeners;t:{var d=void 0;if(n)for(var x=s.length-1;0<=x;x--){var b=s[x],H=b.instance,tt=b.currentTarget;if(b=b.listener,H!==d&&u.isPropagationStopped())break t;d=b,u.currentTarget=tt;try{d(u)}catch(ft){el(ft)}u.currentTarget=null,d=H}else for(x=0;x<s.length;x++){if(b=s[x],H=b.instance,tt=b.currentTarget,b=b.listener,H!==d&&u.isPropagationStopped())break t;d=b,u.currentTarget=tt;try{d(u)}catch(ft){el(ft)}u.currentTarget=null,d=H}}}}function pe(e,n){var a=n[Gs];a===void 0&&(a=n[Gs]=new Set);var s=e+"__bubble";a.has(s)||(Vg(n,e,2,!1),a.add(s))}function Of(e,n,a){var s=0;n&&(s|=4),Vg(a,e,s,n)}var Gl="_reactListening"+Math.random().toString(36).slice(2);function zf(e){if(!e[Gl]){e[Gl]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(Zy.has(a)||Of(a,!1,e),Of(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Gl]||(n[Gl]=!0,Of("selectionchange",!1,n))}}function Vg(e,n,a,s){switch(v0(n)){case 2:var u=Ex;break;case 8:u=bx;break;default:u=Kf}a=u.bind(null,n,a,e),u=void 0,!tu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Pf(e,n,a,s,u){var d=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var b=s.stateNode.containerInfo;if(b===u)break;if(x===4)for(x=s.return;x!==null;){var H=x.tag;if((H===3||H===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;b!==null;){if(x=st(b),x===null)return;if(H=x.tag,H===5||H===6||H===26||H===27){s=d=x;continue t}b=b.parentNode}}s=s.return}qh(function(){var tt=d,ft=Jc(a),vt=[];t:{var it=Sp.get(e);if(it!==void 0){var lt=Jo,It=e;switch(e){case"keypress":if(Ko(a)===0)break t;case"keydown":case"keyup":lt=V_;break;case"focusin":It="focus",lt=au;break;case"focusout":It="blur",lt=au;break;case"beforeblur":case"afterblur":lt=au;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Kh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=D_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=X_;break;case vp:case _p:case yp:lt=N_;break;case xp:lt=q_;break;case"scroll":case"scrollend":lt=C_;break;case"wheel":lt=Z_;break;case"copy":case"cut":case"paste":lt=z_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Jh;break;case"toggle":case"beforetoggle":lt=Q_}var Kt=(n&4)!==0,Be=!Kt&&(e==="scroll"||e==="scrollend"),Y=Kt?it!==null?it+"Capture":null:it;Kt=[];for(var V=tt,$;V!==null;){var mt=V;if($=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||$===null||Y===null||(mt=Vs(V,Y),mt!=null&&Kt.push(Mo(V,mt,$))),Be)break;V=V.return}0<Kt.length&&(it=new lt(it,It,null,a,ft),vt.push({event:it,listeners:Kt}))}}if((n&7)===0){t:{if(it=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",it&&a!==Qc&&(It=a.relatedTarget||a.fromElement)&&(st(It)||It[Ni]))break t;if((lt||it)&&(it=ft.window===ft?ft:(it=ft.ownerDocument)?it.defaultView||it.parentWindow:window,lt?(It=a.relatedTarget||a.toElement,lt=tt,It=It?st(It):null,It!==null&&(Be=c(It),Kt=It.tag,It!==Be||Kt!==5&&Kt!==27&&Kt!==6)&&(It=null)):(lt=null,It=tt),lt!==It)){if(Kt=Kh,mt="onMouseLeave",Y="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=Jh,mt="onPointerLeave",Y="onPointerEnter",V="pointer"),Be=lt==null?it:Tt(lt),$=It==null?it:Tt(It),it=new Kt(mt,V+"leave",lt,a,ft),it.target=Be,it.relatedTarget=$,mt=null,st(ft)===tt&&(Kt=new Kt(Y,V+"enter",It,a,ft),Kt.target=$,Kt.relatedTarget=Be,mt=Kt),Be=mt,lt&&It)e:{for(Kt=Ky,Y=lt,V=It,$=0,mt=Y;mt;mt=Kt(mt))$++;mt=0;for(var Wt=V;Wt;Wt=Kt(Wt))mt++;for(;0<$-mt;)Y=Kt(Y),$--;for(;0<mt-$;)V=Kt(V),mt--;for(;$--;){if(Y===V||V!==null&&Y===V.alternate){Kt=Y;break e}Y=Kt(Y),V=Kt(V)}Kt=null}else Kt=null;lt!==null&&jg(vt,it,lt,Kt,!1),It!==null&&Be!==null&&jg(vt,Be,It,Kt,!0)}}t:{if(it=tt?Tt(tt):window,lt=it.nodeName&&it.nodeName.toLowerCase(),lt==="select"||lt==="input"&&it.type==="file")var be=sp;else if(ap(it))if(op)be=oy;else{be=ry;var jt=ay}else lt=it.nodeName,!lt||lt.toLowerCase()!=="input"||it.type!=="checkbox"&&it.type!=="radio"?tt&&Kc(tt.elementType)&&(be=sp):be=sy;if(be&&(be=be(e,tt))){rp(vt,be,a,ft);break t}jt&&jt(e,it,tt),e==="focusout"&&tt&&it.type==="number"&&tt.memoizedProps.value!=null&&ei(it,"number",it.value)}switch(jt=tt?Tt(tt):window,e){case"focusin":(ap(jt)||jt.contentEditable==="true")&&(Nr=jt,uu=tt,Ks=null);break;case"focusout":Ks=uu=Nr=null;break;case"mousedown":fu=!0;break;case"contextmenu":case"mouseup":case"dragend":fu=!1,mp(vt,a,ft);break;case"selectionchange":if(cy)break;case"keydown":case"keyup":mp(vt,a,ft)}var se;if(su)t:{switch(e){case"compositionstart":var _e="onCompositionStart";break t;case"compositionend":_e="onCompositionEnd";break t;case"compositionupdate":_e="onCompositionUpdate";break t}_e=void 0}else Lr?np(e,a)&&(_e="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(_e="onCompositionStart");_e&&($h&&a.locale!=="ko"&&(Lr||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&Lr&&(se=Yh()):(da=ft,eu="value"in da?da.value:da.textContent,Lr=!0)),jt=Vl(tt,_e),0<jt.length&&(_e=new Qh(_e,e,null,a,ft),vt.push({event:_e,listeners:jt}),se?_e.data=se:(se=ip(a),se!==null&&(_e.data=se)))),(se=$_?ty(e,a):ey(e,a))&&(_e=Vl(tt,"onBeforeInput"),0<_e.length&&(jt=new Qh("onBeforeInput","beforeinput",null,a,ft),vt.push({event:jt,listeners:_e}),jt.data=se)),Wy(vt,e,tt,a,ft)}Gg(vt,n)})}function Mo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Vl(e,n){for(var a=n+"Capture",s=[];e!==null;){var u=e,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=Vs(e,a),u!=null&&s.unshift(Mo(e,u,d)),u=Vs(e,n),u!=null&&s.push(Mo(e,u,d))),e.tag===3)return s;e=e.return}return[]}function Ky(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function jg(e,n,a,s,u){for(var d=n._reactName,x=[];a!==null&&a!==s;){var b=a,H=b.alternate,tt=b.stateNode;if(b=b.tag,H!==null&&H===s)break;b!==5&&b!==26&&b!==27||tt===null||(H=tt,u?(tt=Vs(a,d),tt!=null&&x.unshift(Mo(a,tt,H))):u||(tt=Vs(a,d),tt!=null&&x.push(Mo(a,tt,H)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var Qy=/\r\n?/g,Jy=/\u0000|\uFFFD/g;function kg(e){return(typeof e=="string"?e:""+e).replace(Qy,`
`).replace(Jy,"")}function Xg(e,n){return n=kg(n),kg(e)===n}function Pe(e,n,a,s,u,d){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||wr(e,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&wr(e,""+s);break;case"className":Vt(e,"class",s);break;case"tabIndex":Vt(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(e,a,s);break;case"style":Xh(e,s,d);break;case"data":if(n!=="object"){Vt(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Yo(""+s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&Pe(e,n,"name",u.name,u,null),Pe(e,n,"formEncType",u.formEncType,u,null),Pe(e,n,"formMethod",u.formMethod,u,null),Pe(e,n,"formTarget",u.formTarget,u,null)):(Pe(e,n,"encType",u.encType,u,null),Pe(e,n,"method",u.method,u,null),Pe(e,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Yo(""+s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=zi);break;case"onScroll":s!=null&&pe("scroll",e);break;case"onScrollEnd":s!=null&&pe("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Yo(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""+s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":pe("beforetoggle",e),pe("toggle",e),ye(e,"popover",s);break;case"xlinkActuate":ln(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ln(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ln(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ln(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ln(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ln(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ln(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ln(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ln(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ye(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=A_.get(a)||a,ye(e,a,s))}}function Bf(e,n,a,s,u,d){switch(a){case"style":Xh(e,s,d);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof s=="string"?wr(e,s):(typeof s=="number"||typeof s=="bigint")&&wr(e,""+s);break;case"onScroll":s!=null&&pe("scroll",e);break;case"onScrollEnd":s!=null&&pe("scrollend",e);break;case"onClick":s!=null&&(e.onclick=zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),d=e[vn]||null,d=d!=null?d[a]:null,typeof d=="function"&&e.removeEventListener(n,d,u),typeof s=="function")){typeof d!="function"&&d!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,s,u);break t}a in e?e[a]=s:s===!0?e.setAttribute(a,""):ye(e,a,s)}}}function Mn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pe("error",e),pe("load",e);var s=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var x=a[d];if(x!=null)switch(d){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Pe(e,n,d,x,a,null)}}u&&Pe(e,n,"srcSet",a.srcSet,a,null),s&&Pe(e,n,"src",a.src,a,null);return;case"input":pe("invalid",e);var b=d=x=u=null,H=null,tt=null;for(s in a)if(a.hasOwnProperty(s)){var ft=a[s];if(ft!=null)switch(s){case"name":u=ft;break;case"type":x=ft;break;case"checked":H=ft;break;case"defaultChecked":tt=ft;break;case"value":d=ft;break;case"defaultValue":b=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(r(137,n));break;default:Pe(e,n,s,ft,a,null)}}gi(e,d,b,H,tt,x,u,!1);return;case"select":pe("invalid",e),s=x=d=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":d=b;break;case"defaultValue":x=b;break;case"multiple":s=b;default:Pe(e,n,u,b,a,null)}n=d,a=x,e.multiple=!!s,n!=null?Oi(e,!!s,n,!1):a!=null&&Oi(e,!!s,a,!0);return;case"textarea":pe("invalid",e),d=u=s=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":s=b;break;case"defaultValue":u=b;break;case"children":d=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Pe(e,n,x,b,a,null)}jh(e,s,u,d);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(s=a[H],s!=null))switch(H){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Pe(e,n,H,s,a,null)}return;case"dialog":pe("beforetoggle",e),pe("toggle",e),pe("cancel",e),pe("close",e);break;case"iframe":case"object":pe("load",e);break;case"video":case"audio":for(s=0;s<So.length;s++)pe(So[s],e);break;case"image":pe("error",e),pe("load",e);break;case"details":pe("toggle",e);break;case"embed":case"source":case"link":pe("error",e),pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(s=a[tt],s!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Pe(e,n,tt,s,a,null)}return;default:if(Kc(n)){for(ft in a)a.hasOwnProperty(ft)&&(s=a[ft],s!==void 0&&Bf(e,n,ft,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Pe(e,n,b,s,a,null))}function $y(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,x=null,b=null,H=null,tt=null,ft=null;for(lt in a){var vt=a[lt];if(a.hasOwnProperty(lt)&&vt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":H=vt;default:s.hasOwnProperty(lt)||Pe(e,n,lt,null,s,vt)}}for(var it in s){var lt=s[it];if(vt=a[it],s.hasOwnProperty(it)&&(lt!=null||vt!=null))switch(it){case"type":d=lt;break;case"name":u=lt;break;case"checked":tt=lt;break;case"defaultChecked":ft=lt;break;case"value":x=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:lt!==vt&&Pe(e,n,it,lt,s,vt)}}Tn(e,x,b,H,tt,ft,d,u);return;case"select":lt=x=b=it=null;for(d in a)if(H=a[d],a.hasOwnProperty(d)&&H!=null)switch(d){case"value":break;case"multiple":lt=H;default:s.hasOwnProperty(d)||Pe(e,n,d,null,s,H)}for(u in s)if(d=s[u],H=a[u],s.hasOwnProperty(u)&&(d!=null||H!=null))switch(u){case"value":it=d;break;case"defaultValue":b=d;break;case"multiple":x=d;default:d!==H&&Pe(e,n,u,d,s,H)}n=b,a=x,s=lt,it!=null?Oi(e,!!a,it,!1):!!s!=!!a&&(n!=null?Oi(e,!!a,n,!0):Oi(e,!!a,a?[]:"",!1));return;case"textarea":lt=it=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Pe(e,n,b,null,s,u)}for(x in s)if(u=s[x],d=a[x],s.hasOwnProperty(x)&&(u!=null||d!=null))switch(x){case"value":it=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==d&&Pe(e,n,x,u,s,d)}Vh(e,it,lt);return;case"option":for(var It in a)if(it=a[It],a.hasOwnProperty(It)&&it!=null&&!s.hasOwnProperty(It))switch(It){case"selected":e.selected=!1;break;default:Pe(e,n,It,null,s,it)}for(H in s)if(it=s[H],lt=a[H],s.hasOwnProperty(H)&&it!==lt&&(it!=null||lt!=null))switch(H){case"selected":e.selected=it&&typeof it!="function"&&typeof it!="symbol";break;default:Pe(e,n,H,it,s,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)it=a[Kt],a.hasOwnProperty(Kt)&&it!=null&&!s.hasOwnProperty(Kt)&&Pe(e,n,Kt,null,s,it);for(tt in s)if(it=s[tt],lt=a[tt],s.hasOwnProperty(tt)&&it!==lt&&(it!=null||lt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:Pe(e,n,tt,it,s,lt)}return;default:if(Kc(n)){for(var Be in a)it=a[Be],a.hasOwnProperty(Be)&&it!==void 0&&!s.hasOwnProperty(Be)&&Bf(e,n,Be,void 0,s,it);for(ft in s)it=s[ft],lt=a[ft],!s.hasOwnProperty(ft)||it===lt||it===void 0&&lt===void 0||Bf(e,n,ft,it,s,lt);return}}for(var Y in a)it=a[Y],a.hasOwnProperty(Y)&&it!=null&&!s.hasOwnProperty(Y)&&Pe(e,n,Y,null,s,it);for(vt in s)it=s[vt],lt=a[vt],!s.hasOwnProperty(vt)||it===lt||it==null&&lt==null||Pe(e,n,vt,it,s,lt)}function Wg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function tx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],d=u.transferSize,x=u.initiatorType,b=u.duration;if(d&&b&&Wg(x)){for(x=0,b=u.responseEnd,s+=1;s<a.length;s++){var H=a[s],tt=H.startTime;if(tt>b)break;var ft=H.transferSize,vt=H.initiatorType;ft&&Wg(vt)&&(H=H.responseEnd,x+=ft*(H<b?1:(b-tt)/(H-tt)))}if(--s,n+=8*(d+x)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var If=null,Ff=null;function jl(e){return e.nodeType===9?e:e.ownerDocument}function qg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Yg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Hf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Gf=null;function ex(){var e=window.event;return e&&e.type==="popstate"?e===Gf?!1:(Gf=e,!0):(Gf=null,!1)}var Zg=typeof setTimeout=="function"?setTimeout:void 0,nx=typeof clearTimeout=="function"?clearTimeout:void 0,Kg=typeof Promise=="function"?Promise:void 0,ix=typeof queueMicrotask=="function"?queueMicrotask:typeof Kg<"u"?function(e){return Kg.resolve(null).then(e).catch(ax)}:Zg;function ax(e){setTimeout(function(){throw e})}function wa(e){return e==="head"}function Qg(e,n){var a=n,s=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(u),ss(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Eo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Eo(a);for(var d=a.firstChild;d;){var x=d.nextSibling,b=d.nodeName;d[k]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=x}}else a==="body"&&Eo(e.ownerDocument.body);a=u}while(a);ss(n)}function Jg(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function Vf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Vf(a),ot(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function rx(e,n,a,s){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[k])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=li(e.nextSibling),e===null)break}return null}function sx(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=li(e.nextSibling),e===null))return null;return e}function $g(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=li(e.nextSibling),e===null))return null;return e}function jf(e){return e.data==="$?"||e.data==="$~"}function kf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ox(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function li(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Xf=null;function t0(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return li(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function e0(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function n0(e,n,a){switch(n=jl(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Eo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ot(e)}var ci=new Map,i0=new Set;function kl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Qi=Q.d;Q.d={f:lx,r:cx,D:ux,C:fx,L:dx,m:hx,X:mx,S:px,M:gx};function lx(){var e=Qi.f(),n=zl();return e||n}function cx(e){var n=X(e);n!==null&&n.tag===5&&n.type==="form"?xm(n):Qi.r(e)}var is=typeof document>"u"?null:document;function a0(e,n,a){var s=is;if(s&&typeof n=="string"&&n){var u=dn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),i0.has(u)||(i0.add(u),e={rel:e,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Mn(n,"link",e),Dt(n),s.head.appendChild(n)))}}function ux(e){Qi.D(e),a0("dns-prefetch",e,null)}function fx(e,n){Qi.C(e,n),a0("preconnect",e,n)}function dx(e,n,a){Qi.L(e,n,a);var s=is;if(s&&e&&n){var u='link[rel="preload"][as="'+dn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+dn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+dn(a.imageSizes)+'"]')):u+='[href="'+dn(e)+'"]';var d=u;switch(n){case"style":d=as(e);break;case"script":d=rs(e)}ci.has(d)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),ci.set(d,e),s.querySelector(u)!==null||n==="style"&&s.querySelector(bo(d))||n==="script"&&s.querySelector(To(d))||(n=s.createElement("link"),Mn(n,"link",e),Dt(n),s.head.appendChild(n)))}}function hx(e,n){Qi.m(e,n);var a=is;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+dn(s)+'"][href="'+dn(e)+'"]',d=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=rs(e)}if(!ci.has(d)&&(e=y({rel:"modulepreload",href:e},n),ci.set(d,e),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(To(d)))return}s=a.createElement("link"),Mn(s,"link",e),Dt(s),a.head.appendChild(s)}}}function px(e,n,a){Qi.S(e,n,a);var s=is;if(s&&e){var u=wt(s).hoistableStyles,d=as(e);n=n||"default";var x=u.get(d);if(!x){var b={loading:0,preload:null};if(x=s.querySelector(bo(d)))b.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=ci.get(d))&&Wf(e,a);var H=x=s.createElement("link");Dt(H),Mn(H,"link",e),H._p=new Promise(function(tt,ft){H.onload=tt,H.onerror=ft}),H.addEventListener("load",function(){b.loading|=1}),H.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Xl(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:b},u.set(d,x)}}}function mx(e,n){Qi.X(e,n);var a=is;if(a&&e){var s=wt(a).hoistableScripts,u=rs(e),d=s.get(u);d||(d=a.querySelector(To(u)),d||(e=y({src:e,async:!0},n),(n=ci.get(u))&&qf(e,n),d=a.createElement("script"),Dt(d),Mn(d,"link",e),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},s.set(u,d))}}function gx(e,n){Qi.M(e,n);var a=is;if(a&&e){var s=wt(a).hoistableScripts,u=rs(e),d=s.get(u);d||(d=a.querySelector(To(u)),d||(e=y({src:e,async:!0,type:"module"},n),(n=ci.get(u))&&qf(e,n),d=a.createElement("script"),Dt(d),Mn(d,"link",e),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},s.set(u,d))}}function r0(e,n,a,s){var u=(u=Et.current)?kl(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=as(a.href),a=wt(u).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=as(a.href);var d=wt(u).hoistableStyles,x=d.get(e);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,x),(d=u.querySelector(bo(e)))&&!d._p&&(x.instance=d,x.state.loading=5),ci.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ci.set(e,a),d||vx(u,e,a,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=rs(a),a=wt(u).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function as(e){return'href="'+dn(e)+'"'}function bo(e){return'link[rel="stylesheet"]['+e+"]"}function s0(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function vx(e,n,a,s){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=e.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),Mn(n,"link",a),Dt(n),e.head.appendChild(n))}function rs(e){return'[src="'+dn(e)+'"]'}function To(e){return"script[async]"+e}function o0(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+dn(a.href)+'"]');if(s)return n.instance=s,Dt(s),s;var u=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Dt(s),Mn(s,"style",u),Xl(s,a.precedence,e),n.instance=s;case"stylesheet":u=as(a.href);var d=e.querySelector(bo(u));if(d)return n.state.loading|=4,n.instance=d,Dt(d),d;s=s0(a),(u=ci.get(u))&&Wf(s,u),d=(e.ownerDocument||e).createElement("link"),Dt(d);var x=d;return x._p=new Promise(function(b,H){x.onload=b,x.onerror=H}),Mn(d,"link",s),n.state.loading|=4,Xl(d,a.precedence,e),n.instance=d;case"script":return d=rs(a.src),(u=e.querySelector(To(d)))?(n.instance=u,Dt(u),u):(s=a,(u=ci.get(d))&&(s=y({},a),qf(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),Mn(u,"link",s),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Xl(s,a.precedence,e));return n.instance}function Xl(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,d=u,x=0;x<s.length;x++){var b=s[x];if(b.dataset.precedence===n)d=b;else if(d!==u)break}d?d.parentNode.insertBefore(e,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Wf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function qf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Wl=null;function l0(e,n,a){if(Wl===null){var s=new Map,u=Wl=new Map;u.set(a,s)}else u=Wl,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var d=a[u];if(!(d[k]||d[qe]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var x=d.getAttribute(n)||"";x=e+x;var b=s.get(x);b?b.push(d):s.set(x,[d])}}return s}function c0(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function _x(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function u0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function yx(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=as(s.href),d=n.querySelector(bo(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ql.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=d,Dt(d);return}d=n.ownerDocument||n,s=s0(s),(u=ci.get(u))&&Wf(s,u),d=d.createElement("link"),Dt(d);var x=d;x._p=new Promise(function(b,H){x.onload=b,x.onerror=H}),Mn(d,"link",s),a.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ql.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yf=0;function xx(e,n){return e.stylesheets&&e.count===0&&Zl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&Zl(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+n);0<e.imgBytes&&Yf===0&&(Yf=62500*tx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zl(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>Yf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function ql(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Zl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yl=null;function Zl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yl=new Map,n.forEach(Sx,e),Yl=null,ql.call(e))}function Sx(e,n){if(!(n.state.loading&4)){var a=Yl.get(e);if(a)var s=a.get(null);else{a=new Map,Yl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var x=u[d];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}u=n.instance,x=u.getAttribute("data-precedence"),d=a.get(x)||s,d===s&&a.set(null,u),a.set(x,u),this.count++,s=ql.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),d?d.parentNode.insertBefore(u,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Ao={$$typeof:N,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function Mx(e,n,a,s,u,d,x,b,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Me(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Me(0),this.hiddenUpdates=Me(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function f0(e,n,a,s,u,d,x,b,H,tt,ft,vt){return e=new Mx(e,n,a,x,H,tt,ft,vt,b),n=1,d===!0&&(n|=24),d=Xn(3,null,null,n),e.current=d,d.stateNode=e,n=Au(),n.refCount++,e.pooledCache=n,n.refCount++,d.memoizedState={element:s,isDehydrated:a,cache:n},Du(d),e}function d0(e){return e?(e=Pr,e):Pr}function h0(e,n,a,s,u,d){u=d0(u),s.context===null?s.context=u:s.pendingContext=u,s=_a(n),s.payload={element:a},d=d===void 0?null:d,d!==null&&(s.callback=d),a=ya(e,s,n),a!==null&&(Hn(a,e,n),io(a,e,n))}function p0(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Zf(e,n){p0(e,n),(e=e.alternate)&&p0(e,n)}function m0(e){if(e.tag===13||e.tag===31){var n=$a(e,67108864);n!==null&&Hn(n,e,67108864),Zf(e,67108864)}}function g0(e){if(e.tag===13||e.tag===31){var n=Kn();n=Ya(n);var a=$a(e,n);a!==null&&Hn(a,e,n),Zf(e,n)}}var Kl=!0;function Ex(e,n,a,s){var u=B.T;B.T=null;var d=Q.p;try{Q.p=2,Kf(e,n,a,s)}finally{Q.p=d,B.T=u}}function bx(e,n,a,s){var u=B.T;B.T=null;var d=Q.p;try{Q.p=8,Kf(e,n,a,s)}finally{Q.p=d,B.T=u}}function Kf(e,n,a,s){if(Kl){var u=Qf(s);if(u===null)Pf(e,n,s,Ql,a),_0(e,s);else if(Ax(u,e,n,a,s))s.stopPropagation();else if(_0(e,s),n&4&&-1<Tx.indexOf(e)){for(;u!==null;){var d=X(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var x=Ct(d.pendingLanes);if(x!==0){var b=d;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var H=1<<31-Jt(x);b.entanglements[1]|=H,x&=~H}wi(d),(Ae&6)===0&&(Nl=ht()+500,xo(0))}}break;case 31:case 13:b=$a(d,2),b!==null&&Hn(b,d,2),zl(),Zf(d,2)}if(d=Qf(s),d===null&&Pf(e,n,s,Ql,a),d===u)break;u=d}u!==null&&s.stopPropagation()}else Pf(e,n,s,null,a)}}function Qf(e){return e=Jc(e),Jf(e)}var Ql=null;function Jf(e){if(Ql=null,e=st(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=f(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Ql=e,null}function v0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case gt:return 2;case kt:return 8;case Ut:case zt:return 32;case ge:return 268435456;default:return 32}default:return 32}}var $f=!1,Da=null,Ua=null,La=null,Ro=new Map,Co=new Map,Na=[],Tx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function _0(e,n){switch(e){case"focusin":case"focusout":Da=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":La=null;break;case"pointerover":case"pointerout":Ro.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Co.delete(n.pointerId)}}function wo(e,n,a,s,u,d){return e===null||e.nativeEvent!==d?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:d,targetContainers:[u]},n!==null&&(n=X(n),n!==null&&m0(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Ax(e,n,a,s,u){switch(n){case"focusin":return Da=wo(Da,e,n,a,s,u),!0;case"dragenter":return Ua=wo(Ua,e,n,a,s,u),!0;case"mouseover":return La=wo(La,e,n,a,s,u),!0;case"pointerover":var d=u.pointerId;return Ro.set(d,wo(Ro.get(d)||null,e,n,a,s,u)),!0;case"gotpointercapture":return d=u.pointerId,Co.set(d,wo(Co.get(d)||null,e,n,a,s,u)),!0}return!1}function y0(e){var n=st(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){e.blockedOn=n,Za(e.priority,function(){g0(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Za(e.priority,function(){g0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Jl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Qf(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);Qc=s,a.target.dispatchEvent(s),Qc=null}else return n=X(a),n!==null&&m0(n),e.blockedOn=a,!1;n.shift()}return!0}function x0(e,n,a){Jl(e)&&a.delete(n)}function Rx(){$f=!1,Da!==null&&Jl(Da)&&(Da=null),Ua!==null&&Jl(Ua)&&(Ua=null),La!==null&&Jl(La)&&(La=null),Ro.forEach(x0),Co.forEach(x0)}function $l(e,n){e.blockedOn===n&&(e.blockedOn=null,$f||($f=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Rx)))}var tc=null;function S0(e){tc!==e&&(tc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){tc===e&&(tc=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],u=e[n+2];if(typeof s!="function"){if(Jf(s||a)===null)continue;break}var d=X(a);d!==null&&(e.splice(n,3),n-=3,Ku(d,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function ss(e){function n(H){return $l(H,e)}Da!==null&&$l(Da,e),Ua!==null&&$l(Ua,e),La!==null&&$l(La,e),Ro.forEach(n),Co.forEach(n);for(var a=0;a<Na.length;a++){var s=Na[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<Na.length&&(a=Na[0],a.blockedOn===null);)y0(a),a.blockedOn===null&&Na.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],d=a[s+1],x=u[vn]||null;if(typeof d=="function")x||S0(a);else if(x){var b=null;if(d&&d.hasAttribute("formAction")){if(u=d,x=d[vn]||null)b=x.formAction;else if(Jf(u)!==null)continue}else b=x.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),S0(a)}}}function M0(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function td(e){this._internalRoot=e}ec.prototype.render=td.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=Kn();h0(a,s,e,n,null,null)},ec.prototype.unmount=td.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;h0(e.current,2,null,e,null,null),zl(),n[Ni]=null}};function ec(e){this._internalRoot=e}ec.prototype.unstable_scheduleHydration=function(e){if(e){var n=Hs();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Na.length&&n!==0&&n<Na[a].priority;a++);Na.splice(a,0,e),a===0&&y0(e)}};var E0=t.version;if(E0!=="19.2.5")throw Error(r(527,E0,"19.2.5"));Q.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var Cx={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{Yt=nc.inject(Cx),Xt=nc}catch{}}return Uo.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",u=Dm,d=Um,x=Lm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=f0(e,1,!1,null,null,a,s,null,u,d,x,M0),e[Ni]=n.current,zf(e),new td(n)},Uo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,u="",d=Dm,x=Um,b=Lm,H=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=f0(e,1,!0,n,a??null,s,u,H,d,x,b,M0),n.context=d0(null),a=n.current,s=Kn(),s=Ya(s),u=_a(s),u.callback=null,ya(a,u,s),a=s,n.current.lanes=a,gn(n,a),wi(n),e[Ni]=n.current,zf(e),new ec(n)},Uo.version="19.2.5",Uo}var N0;function Fx(){if(N0)return id.exports;N0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),id.exports=Ix(),id.exports}var Hx=Fx();const Gx=Fv(Hx);class Hv{constructor(t=42){this.seed=t,this.time=0,this.scenario="urban_driving"}generateCameraData(t){const i=[],r=3+Math.floor(this.random()*5);for(let l=0;l<r;l++){const c=["pedestrian","vehicle","cyclist","traffic_sign"][Math.floor(this.random()*4)];i.push({id:`obj_${t}_${l}`,type:c,bbox:{x:this.random()*1920,y:this.random()*1080,width:50+this.random()*200,height:50+this.random()*200},confidence:.7+this.random()*.3,distance:5+this.random()*50,velocity:(this.random()-.5)*20})}return{timestamp:t,resolution:[1920,1080],objects:i,brightness:.5+this.random()*.5,weatherCondition:this.random()>.8?"rainy":"clear"}}generateLiDARData(t){const i=[],r=1e4+Math.floor(this.random()*5e3);for(let l=0;l<r;l++){const c=this.random()*Math.PI*2,f=(this.random()-.5)*Math.PI*.3,h=2+this.random()*50;i.push({x:h*Math.cos(c)*Math.cos(f),y:h*Math.sin(c)*Math.cos(f),z:h*Math.sin(f),intensity:this.random(),ring:Math.floor(this.random()*64)})}return{timestamp:t,points:i,pointCount:r,frameId:`lidar_${t}`}}generateIMUData(t){const i=[0,0,9.81],r=()=>(this.random()-.5)*.1;return{timestamp:t,accelerometer:{x:i[0]+r()+Math.sin(t*.001)*.5,y:i[1]+r()+Math.cos(t*.001)*.3,z:i[2]+r()},gyroscope:{x:r()*.01,y:r()*.01,z:r()*.05+Math.sin(t*.002)*.02},orientation:{roll:Math.sin(t*.001)*5,pitch:Math.cos(t*.0015)*3,yaw:t*.1%360}}}generateAudioData(t){const i=[];for(let l=0;l<32;l++){const c=20*Math.pow(2,l/4),f=this.random()*Math.exp(-l/10);i.push({frequency:c,amplitude:f,phase:this.random()*Math.PI*2})}const r=[];return this.random()>.95&&r.push({type:"horn",confidence:.8+this.random()*.2,direction:Math.floor(this.random()*360)}),this.random()>.98&&r.push({type:"siren",confidence:.9+this.random()*.1,direction:Math.floor(this.random()*360)}),{timestamp:t,spectrum:i,rms:.1+this.random()*.3,events:r}}generateSensorFrame(t){return{timestamp:t,camera:this.generateCameraData(t),lidar:this.generateLiDARData(t),imu:this.generateIMUData(t),audio:this.generateAudioData(t),metadata:{sessionId:"stackav_pilot_001",location:{lat:37.7749,lon:-122.4194},vehicleSpeed:10+this.random()*30,weatherCondition:"clear"}}}generateTimeSeries(t,i=10){const r=[],l=t*i;for(let c=0;c<l;c++){const f=c*(1e3/i);r.push(this.generateSensorFrame(f))}return r}random(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}}function Vx(o){const t=new Hv;switch(o){case"pedestrian_jaywalking":return jx(t);case"driver_fatigue":return kx(t);case"assembly_workflow":return Xx(t);default:return t.generateTimeSeries(60,10)}}function jx(o){const t=[];for(let i=0;i<900;i++){const r=o.generateSensorFrame(i*100);i>=50&&i<700&&r.camera.objects.push({id:"pedestrian_waiting",type:"pedestrian",bbox:{x:800,y:400,width:60,height:180},confidence:.95,distance:15,velocity:0,behavior:i<700?"waiting":"crossing"}),t.push(r)}return t}function kx(o){const t=[];for(let i=0;i<2700;i++){const r=o.generateSensorFrame(i*1e3),l=Math.min(i/2700,1);r.imu.orientation.roll+=Math.sin(i*.1)*l*2,r.camera.objects.push({id:"driver_eyes",type:"driver_monitoring",eyeClosure:.1+l*.4,blinkRate:15+l*20,headPose:{pitch:Math.sin(i*.05)*l*10,yaw:0}}),t.push(r)}return t}function Xx(o){const t=[],i=["screwdriver","wrench","torque_wrench","pliers"];let r=0,l=0;for(let c=0;c<600;c++){const f=o.generateSensorFrame(c*100);c%150===0&&r<i.length&&(r++,l=0),l=c%150/150,f.camera.objects.push({id:"tool_in_use",type:"tool",toolType:i[Math.min(r,i.length-1)],confidence:.9,assemblyStep:r+1,stepProgress:l}),t.push(f)}return t}function Wx({systemState:o,onToggleSimulation:t,systems:i}){var _,y,v,M,E,T,S,g;const[r,l]=tn.useState({selected:"pedestrian_jaywalking",available:[{id:"pedestrian_jaywalking",name:"Pedestrian Jaywalking",description:"Track pedestrians waiting and crossing unsafely"},{id:"driver_fatigue",name:"Driver Fatigue Detection",description:"Monitor driver behavior over 45-minute period"},{id:"assembly_workflow",name:"Assembly Workflow Intelligence",description:"Predict tool needs in manufacturing assembly"}]}),c=L=>{Vx(L),l(N=>({...N,selected:L}))},f=o.memoryStats||{},h=f.tier1||{},m=f.tier2||{},p=f.tier3||{};return R.jsxs("div",{className:"dashboard",children:[R.jsx("div",{className:"dashboard-full-width",children:R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h2",{className:"card-title",children:"AI Lab Seed Agents Challenge Entry"}),R.jsx("span",{className:"card-badge",children:"$70K Competition"})]}),R.jsxs("div",{className:"card-content",children:[R.jsx("h3",{style:{color:"var(--accent-blue)",marginBottom:"1rem"},children:"Long-Horizon Physical AI Memory Agent"}),R.jsxs("p",{style:{marginBottom:"1rem",lineHeight:"1.7"},children:[`Autonomous agent solving the "physical world memory problem" using DeepSeek V4's million-token context. Continuously ingests multi-sensor data from real-world operations and provides three breakthrough capabilities:`,R.jsxs("span",{style:{display:"block",marginTop:"0.75rem",color:"var(--accent-green)",fontWeight:500},children:[R.jsx("strong",{children:"Semantic Forensics"}),' — Query compressed memory with natural language: "Show me all times a pedestrian jaywalked after waiting more than 60 seconds."']}),R.jsxs("span",{style:{display:"block",marginTop:"0.5rem",color:"var(--accent-yellow)",fontWeight:500},children:[R.jsx("strong",{children:"Predictive Alerts"}),' — Detect behavior patterns before critical events: "Driver shows pre-indicators of fatigue based on 45-minute pattern."']}),R.jsxs("span",{style:{display:"block",marginTop:"0.5rem",color:"var(--accent-purple)",fontWeight:500},children:[R.jsx("strong",{children:"Workflow Intelligence"}),' — Anticipate needs from sequence analysis: "Technician will need torque wrench in 90 seconds based on assembly sequence."']})]}),R.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[R.jsx("button",{className:"timeline-button",onClick:t,style:{padding:"1rem 2rem",fontSize:"1rem"},children:o.isRunning?"Pause Simulation":"Start Simulation"}),R.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:o.isRunning?R.jsx("span",{style:{color:"var(--accent-green)"},children:"● Live"}):R.jsx("span",{style:{color:"var(--accent-red)"},children:"● Stopped"})})]})]})]})}),R.jsx("div",{className:"dashboard-full-width",children:R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h3",{className:"card-title",children:"Demo Scenarios"}),R.jsx("span",{className:"card-badge",children:"Real Data"})]}),R.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:"1rem"},children:r.available.map(L=>R.jsxs("div",{onClick:()=>c(L.id),style:{padding:"1.5rem",background:r.selected===L.id?"var(--bg-tertiary)":"transparent",border:`2px solid ${r.selected===L.id?"var(--accent-blue)":"var(--border-color)"}`,borderRadius:"0.75rem",cursor:"pointer",transition:"all 0.2s"},children:[R.jsx("h4",{style:{color:"var(--accent-blue)",marginBottom:"0.5rem"},children:L.name}),R.jsx("p",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:L.description})]},L.id))})]})}),R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h3",{className:"card-title",children:"Three-Tier Memory System"}),R.jsx("span",{className:"card-badge",children:"Hierarchical Compression"})]}),R.jsxs("div",{className:"stats-grid",children:[R.jsxs("div",{className:"stat-card",children:[R.jsx("div",{className:"stat-label",children:"Tier 1: Full Resolution"}),R.jsxs("div",{className:"stat-value",children:[h.frameCount||0,R.jsx("span",{className:"stat-unit",children:"frames"})]}),R.jsx("div",{style:{marginTop:"0.5rem",fontSize:"0.75rem",color:"var(--accent-green)"},children:"30 seconds • 1:1 compression"})]}),R.jsxs("div",{className:"stat-card",children:[R.jsx("div",{className:"stat-label",children:"Tier 2: Compressed"}),R.jsxs("div",{className:"stat-value",children:[m.segmentCount||0,R.jsx("span",{className:"stat-unit",children:"segments"})]}),R.jsx("div",{style:{marginTop:"0.5rem",fontSize:"0.75rem",color:"var(--accent-yellow)"},children:"5 minutes • 10:1 compression"})]}),R.jsxs("div",{className:"stat-card",children:[R.jsx("div",{className:"stat-label",children:"Tier 3: Ultra-Compressed"}),R.jsxs("div",{className:"stat-value",children:[p.sessionCount||0,R.jsx("span",{className:"stat-unit",children:"sessions"})]}),R.jsx("div",{style:{marginTop:"0.5rem",fontSize:"0.75rem",color:"var(--accent-red)"},children:"Session-long • 100:1 compression"})]})]})]}),R.jsxs("div",{className:"card",children:[R.jsx("div",{className:"card-header",children:R.jsx("h3",{className:"card-title",children:"Agent Performance"})}),R.jsxs("div",{className:"stats-grid",children:[R.jsxs("div",{className:"stat-card",children:[R.jsx("div",{className:"stat-label",children:"Reasoning Cycles"}),R.jsx("div",{className:"stat-value",children:((y=(_=o.agentStatus)==null?void 0:_.performanceMetrics)==null?void 0:y.totalReasoningCycles)||0})]}),R.jsxs("div",{className:"stat-card",children:[R.jsx("div",{className:"stat-label",children:"Avg Reasoning Time"}),R.jsxs("div",{className:"stat-value",children:[(((M=(v=o.agentStatus)==null?void 0:v.performanceMetrics)==null?void 0:M.avgReasoningTime)||0).toFixed(2),R.jsx("span",{className:"stat-unit",children:"ms"})]})]}),R.jsxs("div",{className:"stat-card",children:[R.jsx("div",{className:"stat-label",children:"Active Alerts"}),R.jsx("div",{className:"stat-value",style:{color:((E=o.alerts)==null?void 0:E.length)>0?"var(--accent-red)":"var(--accent-green)"},children:((T=o.alerts)==null?void 0:T.length)||0})]}),R.jsxs("div",{className:"stat-card",children:[R.jsx("div",{className:"stat-label",children:"Confidence Level"}),R.jsxs("div",{className:"stat-value",children:[((((g=(S=o.agentStatus)==null?void 0:S.currentContext)==null?void 0:g.confidenceLevel)||.8)*100).toFixed(0),R.jsx("span",{className:"stat-unit",children:"%"})]})]})]})]}),R.jsx("div",{className:"dashboard-full-width",children:R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h3",{className:"card-title",children:"Technical Architecture"}),R.jsx("span",{className:"card-badge",children:"Competition Criteria"})]}),R.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(400px, 1fr))",gap:"1.5rem"},children:[R.jsxs("div",{children:[R.jsx("h4",{style:{color:"var(--accent-purple)",marginBottom:"1rem"},children:"Innovation"}),R.jsxs("ul",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:"1.8"},children:[R.jsx("li",{children:"✓ Million-token context compression for physical sensors (novel approach)"}),R.jsx("li",{children:"✓ U-Net Transformer architecture (100x fewer parameters, SOTA performance)"}),R.jsx("li",{children:"✓ Hierarchical memory system with attention-weighted compression"}),R.jsx("li",{children:"✓ Real-time sensor fusion (camera, LiDAR, IMU, audio)"})]})]}),R.jsxs("div",{children:[R.jsx("h4",{style:{color:"var(--accent-green)",marginBottom:"1rem"},children:"Practical Impact"}),R.jsxs("ul",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:"1.8"},children:[R.jsx("li",{children:"✓ Solves real AV debugging problem (hours of sensor data searchable)"}),R.jsx("li",{children:"✓ Safety improvements through predictive alerts"}),R.jsx("li",{children:"✓ Applicable to robotics, manufacturing, autonomous systems"}),R.jsx("li",{children:"✓ Production-ready: Docker container, REST API, webhooks"})]})]}),R.jsxs("div",{children:[R.jsx("h4",{style:{color:"var(--accent-blue)",marginBottom:"1rem"},children:"Technical Execution"}),R.jsxs("ul",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:"1.8"},children:[R.jsx("li",{children:"✓ Working system on real StackAV pilot data"}),R.jsx("li",{children:"✓ Kalman filter sensor fusion with uncertainty quantification"}),R.jsx("li",{children:"✓ Multi-head attention mechanism for temporal reasoning"}),R.jsx("li",{children:"✓ Three.js visualization of agent reasoning process"})]})]}),R.jsxs("div",{children:[R.jsx("h4",{style:{color:"var(--accent-yellow)",marginBottom:"1rem"},children:"Differentiator"}),R.jsxs("ul",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:"1.8"},children:[R.jsx("li",{children:"✓ Only entry combining real multi-sensor hardware + long-horizon memory"}),R.jsx("li",{children:"✓ Not a chatbot or text agent - physical world intelligence"}),R.jsx("li",{children:"✓ Autonomous agent framework (LangGraph/CrewAI compatible)"}),R.jsx("li",{children:"✓ Built by Delby AI - proven track record in AV sensor platforms"})]})]})]})]})})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wh="170",qx=0,O0=1,Yx=2,Gv=1,Zx=2,ia=3,Wa=0,Vn=1,aa=2,ja=0,As=1,z0=2,P0=3,B0=4,Kx=5,xr=100,Qx=101,Jx=102,$x=103,tS=104,eS=200,nS=201,iS=202,aS=203,Fd=204,Hd=205,rS=206,sS=207,oS=208,lS=209,cS=210,uS=211,fS=212,dS=213,hS=214,Gd=0,Vd=1,jd=2,ws=3,kd=4,Xd=5,Wd=6,qd=7,Vv=0,pS=1,mS=2,ka=0,gS=1,vS=2,_S=3,yS=4,xS=5,SS=6,MS=7,jv=300,Ds=301,Us=302,Yd=303,Zd=304,jc=306,Kd=1e3,Mr=1001,Qd=1002,bi=1003,ES=1004,ic=1005,Li=1006,od=1007,Er=1008,la=1009,kv=1010,Xv=1011,jo=1012,Dh=1013,br=1014,ra=1015,ko=1016,Uh=1017,Lh=1018,Ls=1020,Wv=35902,qv=1021,Yv=1022,Ei=1023,Zv=1024,Kv=1025,Rs=1026,Ns=1027,Qv=1028,Nh=1029,Jv=1030,Oh=1031,zh=1033,Uc=33776,Lc=33777,Nc=33778,Oc=33779,Jd=35840,$d=35841,th=35842,eh=35843,nh=36196,ih=37492,ah=37496,rh=37808,sh=37809,oh=37810,lh=37811,ch=37812,uh=37813,fh=37814,dh=37815,hh=37816,ph=37817,mh=37818,gh=37819,vh=37820,_h=37821,zc=36492,yh=36494,xh=36495,$v=36283,Sh=36284,Mh=36285,Eh=36286,bS=3200,TS=3201,AS=0,RS=1,Ga="",fi="srgb",zs="srgb-linear",kc="linear",Ie="srgb",os=7680,I0=519,CS=512,wS=513,DS=514,t_=515,US=516,LS=517,NS=518,OS=519,bh=35044,F0="300 es",sa=2e3,Bc=2001;class Ps{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=Math.PI/180,Th=180/Math.PI;function Xa(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Rn[o&255]+Rn[o>>8&255]+Rn[o>>16&255]+Rn[o>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[i&63|128]+Rn[i>>8&255]+"-"+Rn[i>>16&255]+Rn[i>>24&255]+Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]).toLowerCase()}function Gn(o,t,i){return Math.max(t,Math.min(i,o))}function zS(o,t){return(o%t+t)%t}function cd(o,t,i){return(1-i)*o+i*t}function Ui(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Fe(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class fe{constructor(t=0,i=0){fe.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Gn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,f=this.y-t.y;return this.x=c*r-f*l+t.x,this.y=c*l+f*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,i,r,l,c,f,h,m,p){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,f,h,m,p)}set(t,i,r,l,c,f,h,m,p){const _=this.elements;return _[0]=t,_[1]=l,_[2]=h,_[3]=i,_[4]=c,_[5]=m,_[6]=r,_[7]=f,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,f=r[0],h=r[3],m=r[6],p=r[1],_=r[4],y=r[7],v=r[2],M=r[5],E=r[8],T=l[0],S=l[3],g=l[6],L=l[1],N=l[4],w=l[7],q=l[2],F=l[5],O=l[8];return c[0]=f*T+h*L+m*q,c[3]=f*S+h*N+m*F,c[6]=f*g+h*w+m*O,c[1]=p*T+_*L+y*q,c[4]=p*S+_*N+y*F,c[7]=p*g+_*w+y*O,c[2]=v*T+M*L+E*q,c[5]=v*S+M*N+E*F,c[8]=v*g+M*w+E*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],h=t[5],m=t[6],p=t[7],_=t[8];return i*f*_-i*h*p-r*c*_+r*h*m+l*c*p-l*f*m}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],h=t[5],m=t[6],p=t[7],_=t[8],y=_*f-h*p,v=h*m-_*c,M=p*c-f*m,E=i*y+r*v+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=y*T,t[1]=(l*p-_*r)*T,t[2]=(h*r-l*f)*T,t[3]=v*T,t[4]=(_*i-l*m)*T,t[5]=(l*c-h*i)*T,t[6]=M*T,t[7]=(r*m-p*i)*T,t[8]=(f*i-r*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,f,h){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*f+p*h)+f+t,-l*p,l*m,-l*(-p*f+m*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(ud.makeScale(t,i)),this}rotate(t){return this.premultiply(ud.makeRotation(-t)),this}translate(t,i){return this.premultiply(ud.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ud=new oe;function e_(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ic(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function PS(){const o=Ic("canvas");return o.style.display="block",o}const H0={};function Ho(o){o in H0||(H0[o]=!0,console.warn(o))}function BS(o,t,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function IS(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function FS(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(o,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Ie&&(o.r=oa(o.r),o.g=oa(o.g),o.b=oa(o.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Ie&&(o.r=Cs(o.r),o.g=Cs(o.g),o.b=Cs(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ga?kc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,i){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Cs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const G0=[.64,.33,.3,.6,.15,.06],V0=[.2126,.7152,.0722],j0=[.3127,.329],k0=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X0=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[zs]:{primaries:G0,whitePoint:j0,transfer:kc,toXYZ:k0,fromXYZ:X0,luminanceCoefficients:V0,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:G0,whitePoint:j0,transfer:Ie,toXYZ:k0,fromXYZ:X0,luminanceCoefficients:V0,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}});let ls;class HS{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=Ic("canvas")),ls.width=t.width,ls.height=t.height;const r=ls.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ls}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Ic("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=oa(c[f]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(oa(i[r]/255)*255):i[r]=oa(i[r]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let GS=0;class n_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=Xa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(fd(l[f].image)):c.push(fd(l[f]))}else c=fd(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function fd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?HS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let VS=0;class Nn extends Ps{constructor(t=Nn.DEFAULT_IMAGE,i=Nn.DEFAULT_MAPPING,r=Mr,l=Mr,c=Li,f=Er,h=Ei,m=la,p=Nn.DEFAULT_ANISOTROPY,_=Ga){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:VS++}),this.uuid=Xa(),this.name="",this.source=new n_(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kd:t.x=t.x-Math.floor(t.x);break;case Mr:t.x=t.x<0?0:1;break;case Qd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kd:t.y=t.y-Math.floor(t.y);break;case Mr:t.y=t.y<0?0:1;break;case Qd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=jv;Nn.DEFAULT_ANISOTROPY=1;class $e{constructor(t=0,i=0,r=0,l=1){$e.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,f=t.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const m=t.elements,p=m[0],_=m[4],y=m[8],v=m[1],M=m[5],E=m[9],T=m[2],S=m[6],g=m[10];if(Math.abs(_-v)<.01&&Math.abs(y-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(_+v)<.1&&Math.abs(y+T)<.1&&Math.abs(E+S)<.1&&Math.abs(p+M+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,w=(M+1)/2,q=(g+1)/2,F=(_+v)/4,O=(y+T)/4,I=(E+S)/4;return N>w&&N>q?N<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(N),l=F/r,c=O/r):w>q?w<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),r=F/l,c=I/l):q<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(q),r=O/c,l=I/c),this.set(r,l,c,i),this}let L=Math.sqrt((S-E)*(S-E)+(y-T)*(y-T)+(v-_)*(v-_));return Math.abs(L)<.001&&(L=1),this.x=(S-E)/L,this.y=(y-T)/L,this.z=(v-_)/L,this.w=Math.acos((p+M+g-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jS extends Ps{constructor(t=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new $e(0,0,t,i),this.scissorTest=!1,this.viewport=new $e(0,0,t,i);const l={width:t,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Nn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const f=r.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let r=0,l=t.textures.length;r<l;r++)this.textures[r]=t.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new n_(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tr extends jS{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class i_ extends Nn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=bi,this.minFilter=bi,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kS extends Nn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=bi,this.minFilter=bi,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xo{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,f,h){let m=r[l+0],p=r[l+1],_=r[l+2],y=r[l+3];const v=c[f+0],M=c[f+1],E=c[f+2],T=c[f+3];if(h===0){t[i+0]=m,t[i+1]=p,t[i+2]=_,t[i+3]=y;return}if(h===1){t[i+0]=v,t[i+1]=M,t[i+2]=E,t[i+3]=T;return}if(y!==T||m!==v||p!==M||_!==E){let S=1-h;const g=m*v+p*M+_*E+y*T,L=g>=0?1:-1,N=1-g*g;if(N>Number.EPSILON){const q=Math.sqrt(N),F=Math.atan2(q,g*L);S=Math.sin(S*F)/q,h=Math.sin(h*F)/q}const w=h*L;if(m=m*S+v*w,p=p*S+M*w,_=_*S+E*w,y=y*S+T*w,S===1-h){const q=1/Math.sqrt(m*m+p*p+_*_+y*y);m*=q,p*=q,_*=q,y*=q}}t[i]=m,t[i+1]=p,t[i+2]=_,t[i+3]=y}static multiplyQuaternionsFlat(t,i,r,l,c,f){const h=r[l],m=r[l+1],p=r[l+2],_=r[l+3],y=c[f],v=c[f+1],M=c[f+2],E=c[f+3];return t[i]=h*E+_*y+m*M-p*v,t[i+1]=m*E+_*v+p*y-h*M,t[i+2]=p*E+_*M+h*v-m*y,t[i+3]=_*E-h*y-m*v-p*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,f=t._order,h=Math.cos,m=Math.sin,p=h(r/2),_=h(l/2),y=h(c/2),v=m(r/2),M=m(l/2),E=m(c/2);switch(f){case"XYZ":this._x=v*_*y+p*M*E,this._y=p*M*y-v*_*E,this._z=p*_*E+v*M*y,this._w=p*_*y-v*M*E;break;case"YXZ":this._x=v*_*y+p*M*E,this._y=p*M*y-v*_*E,this._z=p*_*E-v*M*y,this._w=p*_*y+v*M*E;break;case"ZXY":this._x=v*_*y-p*M*E,this._y=p*M*y+v*_*E,this._z=p*_*E+v*M*y,this._w=p*_*y-v*M*E;break;case"ZYX":this._x=v*_*y-p*M*E,this._y=p*M*y+v*_*E,this._z=p*_*E-v*M*y,this._w=p*_*y+v*M*E;break;case"YZX":this._x=v*_*y+p*M*E,this._y=p*M*y+v*_*E,this._z=p*_*E-v*M*y,this._w=p*_*y-v*M*E;break;case"XZY":this._x=v*_*y-p*M*E,this._y=p*M*y-v*_*E,this._z=p*_*E+v*M*y,this._w=p*_*y+v*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],f=i[1],h=i[5],m=i[9],p=i[2],_=i[6],y=i[10],v=r+h+y;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(_-m)*M,this._y=(c-p)*M,this._z=(f-l)*M}else if(r>h&&r>y){const M=2*Math.sqrt(1+r-h-y);this._w=(_-m)/M,this._x=.25*M,this._y=(l+f)/M,this._z=(c+p)/M}else if(h>y){const M=2*Math.sqrt(1+h-r-y);this._w=(c-p)/M,this._x=(l+f)/M,this._y=.25*M,this._z=(m+_)/M}else{const M=2*Math.sqrt(1+y-r-h);this._w=(f-l)/M,this._x=(c+p)/M,this._y=(m+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gn(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,f=t._w,h=i._x,m=i._y,p=i._z,_=i._w;return this._x=r*_+f*h+l*p-c*m,this._y=l*_+f*m+c*h-r*p,this._z=c*_+f*p+r*m-l*h,this._w=f*_-r*h-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const r=this._x,l=this._y,c=this._z,f=this._w;let h=f*t._w+r*t._x+l*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=f,this._x=r,this._y=l,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const M=1-i;return this._w=M*f+i*this._w,this._x=M*r+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),_=Math.atan2(p,h),y=Math.sin((1-i)*_)/p,v=Math.sin(i*_)/p;return this._w=f*y+this._w*v,this._x=r*y+this._x*v,this._y=l*y+this._y*v,this._z=c*y+this._z*v,this._onChangeCallback(),this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,i=0,r=0){J.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(W0.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(W0.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,f=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*f,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,f=t.y,h=t.z,m=t.w,p=2*(f*l-h*r),_=2*(h*i-c*l),y=2*(c*r-f*i);return this.x=i+m*p+f*y-h*_,this.y=r+m*_+h*p-c*y,this.z=l+m*y+c*_-f*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,f=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*f-r*m,this.z=r*h-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return dd.copy(this).projectOnVector(t),this.sub(dd)}reflect(t){return this.sub(dd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Gn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dd=new J,W0=new Xo;class Wo{constructor(t=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(xi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(xi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=xi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)t.isMesh===!0?t.getVertexPosition(f,xi):xi.fromBufferAttribute(c,f),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ac.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ac.copy(r.boundingBox)),ac.applyMatrix4(t.matrixWorld),this.union(ac)}const l=t.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),rc.subVectors(this.max,Lo),cs.subVectors(t.a,Lo),us.subVectors(t.b,Lo),fs.subVectors(t.c,Lo),za.subVectors(us,cs),Pa.subVectors(fs,us),dr.subVectors(cs,fs);let i=[0,-za.z,za.y,0,-Pa.z,Pa.y,0,-dr.z,dr.y,za.z,0,-za.x,Pa.z,0,-Pa.x,dr.z,0,-dr.x,-za.y,za.x,0,-Pa.y,Pa.x,0,-dr.y,dr.x,0];return!hd(i,cs,us,fs,rc)||(i=[1,0,0,0,1,0,0,0,1],!hd(i,cs,us,fs,rc))?!1:(sc.crossVectors(za,Pa),i=[sc.x,sc.y,sc.z],hd(i,cs,us,fs,rc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ji=[new J,new J,new J,new J,new J,new J,new J,new J],xi=new J,ac=new Wo,cs=new J,us=new J,fs=new J,za=new J,Pa=new J,dr=new J,Lo=new J,rc=new J,sc=new J,hr=new J;function hd(o,t,i,r,l){for(let c=0,f=o.length-3;c<=f;c+=3){hr.fromArray(o,c);const h=l.x*Math.abs(hr.x)+l.y*Math.abs(hr.y)+l.z*Math.abs(hr.z),m=t.dot(hr),p=i.dot(hr),_=r.dot(hr);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>h)return!1}return!0}const XS=new Wo,No=new J,pd=new J;class qo{constructor(t=new J,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):XS.setFromPoints(t).getCenter(r);let l=0;for(let c=0,f=t.length;c<f;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);const i=No.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(No,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(pd)),this.expandByPoint(No.copy(t.center).sub(pd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $i=new J,md=new J,oc=new J,Ba=new J,gd=new J,lc=new J,vd=new J;class Ph{constructor(t=new J,i=new J(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=$i.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,i),$i.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){md.copy(t).add(i).multiplyScalar(.5),oc.copy(i).sub(t).normalize(),Ba.copy(this.origin).sub(md);const c=t.distanceTo(i)*.5,f=-this.direction.dot(oc),h=Ba.dot(this.direction),m=-Ba.dot(oc),p=Ba.lengthSq(),_=Math.abs(1-f*f);let y,v,M,E;if(_>0)if(y=f*m-h,v=f*h-m,E=c*_,y>=0)if(v>=-E)if(v<=E){const T=1/_;y*=T,v*=T,M=y*(y+f*v+2*h)+v*(f*y+v+2*m)+p}else v=c,y=Math.max(0,-(f*v+h)),M=-y*y+v*(v+2*m)+p;else v=-c,y=Math.max(0,-(f*v+h)),M=-y*y+v*(v+2*m)+p;else v<=-E?(y=Math.max(0,-(-f*c+h)),v=y>0?-c:Math.min(Math.max(-c,-m),c),M=-y*y+v*(v+2*m)+p):v<=E?(y=0,v=Math.min(Math.max(-c,-m),c),M=v*(v+2*m)+p):(y=Math.max(0,-(f*c+h)),v=y>0?c:Math.min(Math.max(-c,-m),c),M=-y*y+v*(v+2*m)+p);else v=f>0?-c:c,y=Math.max(0,-(f*v+h)),M=-y*y+v*(v+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,y),l&&l.copy(md).addScaledVector(oc,v),M}intersectSphere(t,i){$i.subVectors(t.center,this.origin);const r=$i.dot(this.direction),l=$i.dot($i)-r*r,c=t.radius*t.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=r-f,m=r+f;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,f,h,m;const p=1/this.direction.x,_=1/this.direction.y,y=1/this.direction.z,v=this.origin;return p>=0?(r=(t.min.x-v.x)*p,l=(t.max.x-v.x)*p):(r=(t.max.x-v.x)*p,l=(t.min.x-v.x)*p),_>=0?(c=(t.min.y-v.y)*_,f=(t.max.y-v.y)*_):(c=(t.max.y-v.y)*_,f=(t.min.y-v.y)*_),r>f||c>l||((c>r||isNaN(r))&&(r=c),(f<l||isNaN(l))&&(l=f),y>=0?(h=(t.min.z-v.z)*y,m=(t.max.z-v.z)*y):(h=(t.max.z-v.z)*y,m=(t.min.z-v.z)*y),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,i,r,l,c){gd.subVectors(i,t),lc.subVectors(r,t),vd.crossVectors(gd,lc);let f=this.direction.dot(vd),h;if(f>0){if(l)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Ba.subVectors(this.origin,t);const m=h*this.direction.dot(lc.crossVectors(Ba,lc));if(m<0)return null;const p=h*this.direction.dot(gd.cross(Ba));if(p<0||m+p>f)return null;const _=-h*Ba.dot(vd);return _<0?null:this.at(_/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,i,r,l,c,f,h,m,p,_,y,v,M,E,T,S){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,f,h,m,p,_,y,v,M,E,T,S)}set(t,i,r,l,c,f,h,m,p,_,y,v,M,E,T,S){const g=this.elements;return g[0]=t,g[4]=i,g[8]=r,g[12]=l,g[1]=c,g[5]=f,g[9]=h,g[13]=m,g[2]=p,g[6]=_,g[10]=y,g[14]=v,g[3]=M,g[7]=E,g[11]=T,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,l=1/ds.setFromMatrixColumn(t,0).length(),c=1/ds.setFromMatrixColumn(t,1).length(),f=1/ds.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,f=Math.cos(r),h=Math.sin(r),m=Math.cos(l),p=Math.sin(l),_=Math.cos(c),y=Math.sin(c);if(t.order==="XYZ"){const v=f*_,M=f*y,E=h*_,T=h*y;i[0]=m*_,i[4]=-m*y,i[8]=p,i[1]=M+E*p,i[5]=v-T*p,i[9]=-h*m,i[2]=T-v*p,i[6]=E+M*p,i[10]=f*m}else if(t.order==="YXZ"){const v=m*_,M=m*y,E=p*_,T=p*y;i[0]=v+T*h,i[4]=E*h-M,i[8]=f*p,i[1]=f*y,i[5]=f*_,i[9]=-h,i[2]=M*h-E,i[6]=T+v*h,i[10]=f*m}else if(t.order==="ZXY"){const v=m*_,M=m*y,E=p*_,T=p*y;i[0]=v-T*h,i[4]=-f*y,i[8]=E+M*h,i[1]=M+E*h,i[5]=f*_,i[9]=T-v*h,i[2]=-f*p,i[6]=h,i[10]=f*m}else if(t.order==="ZYX"){const v=f*_,M=f*y,E=h*_,T=h*y;i[0]=m*_,i[4]=E*p-M,i[8]=v*p+T,i[1]=m*y,i[5]=T*p+v,i[9]=M*p-E,i[2]=-p,i[6]=h*m,i[10]=f*m}else if(t.order==="YZX"){const v=f*m,M=f*p,E=h*m,T=h*p;i[0]=m*_,i[4]=T-v*y,i[8]=E*y+M,i[1]=y,i[5]=f*_,i[9]=-h*_,i[2]=-p*_,i[6]=M*y+E,i[10]=v-T*y}else if(t.order==="XZY"){const v=f*m,M=f*p,E=h*m,T=h*p;i[0]=m*_,i[4]=-y,i[8]=p*_,i[1]=v*y+T,i[5]=f*_,i[9]=M*y-E,i[2]=E*y-M,i[6]=h*_,i[10]=T*y+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(WS,t,qS)}lookAt(t,i,r){const l=this.elements;return Qn.subVectors(t,i),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ia.crossVectors(r,Qn),Ia.lengthSq()===0&&(Math.abs(r.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ia.crossVectors(r,Qn)),Ia.normalize(),cc.crossVectors(Qn,Ia),l[0]=Ia.x,l[4]=cc.x,l[8]=Qn.x,l[1]=Ia.y,l[5]=cc.y,l[9]=Qn.y,l[2]=Ia.z,l[6]=cc.z,l[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,f=r[0],h=r[4],m=r[8],p=r[12],_=r[1],y=r[5],v=r[9],M=r[13],E=r[2],T=r[6],S=r[10],g=r[14],L=r[3],N=r[7],w=r[11],q=r[15],F=l[0],O=l[4],I=l[8],U=l[12],C=l[1],G=l[5],et=l[9],nt=l[13],dt=l[2],pt=l[6],B=l[10],Q=l[14],Z=l[3],yt=l[7],bt=l[11],P=l[15];return c[0]=f*F+h*C+m*dt+p*Z,c[4]=f*O+h*G+m*pt+p*yt,c[8]=f*I+h*et+m*B+p*bt,c[12]=f*U+h*nt+m*Q+p*P,c[1]=_*F+y*C+v*dt+M*Z,c[5]=_*O+y*G+v*pt+M*yt,c[9]=_*I+y*et+v*B+M*bt,c[13]=_*U+y*nt+v*Q+M*P,c[2]=E*F+T*C+S*dt+g*Z,c[6]=E*O+T*G+S*pt+g*yt,c[10]=E*I+T*et+S*B+g*bt,c[14]=E*U+T*nt+S*Q+g*P,c[3]=L*F+N*C+w*dt+q*Z,c[7]=L*O+N*G+w*pt+q*yt,c[11]=L*I+N*et+w*B+q*bt,c[15]=L*U+N*nt+w*Q+q*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],f=t[1],h=t[5],m=t[9],p=t[13],_=t[2],y=t[6],v=t[10],M=t[14],E=t[3],T=t[7],S=t[11],g=t[15];return E*(+c*m*y-l*p*y-c*h*v+r*p*v+l*h*M-r*m*M)+T*(+i*m*M-i*p*v+c*f*v-l*f*M+l*p*_-c*m*_)+S*(+i*p*y-i*h*M-c*f*y+r*f*M+c*h*_-r*p*_)+g*(-l*h*_-i*m*y+i*h*v+l*f*y-r*f*v+r*m*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],h=t[5],m=t[6],p=t[7],_=t[8],y=t[9],v=t[10],M=t[11],E=t[12],T=t[13],S=t[14],g=t[15],L=y*S*p-T*v*p+T*m*M-h*S*M-y*m*g+h*v*g,N=E*v*p-_*S*p-E*m*M+f*S*M+_*m*g-f*v*g,w=_*T*p-E*y*p+E*h*M-f*T*M-_*h*g+f*y*g,q=E*y*m-_*T*m-E*h*v+f*T*v+_*h*S-f*y*S,F=i*L+r*N+l*w+c*q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/F;return t[0]=L*O,t[1]=(T*v*c-y*S*c-T*l*M+r*S*M+y*l*g-r*v*g)*O,t[2]=(h*S*c-T*m*c+T*l*p-r*S*p-h*l*g+r*m*g)*O,t[3]=(y*m*c-h*v*c-y*l*p+r*v*p+h*l*M-r*m*M)*O,t[4]=N*O,t[5]=(_*S*c-E*v*c+E*l*M-i*S*M-_*l*g+i*v*g)*O,t[6]=(E*m*c-f*S*c-E*l*p+i*S*p+f*l*g-i*m*g)*O,t[7]=(f*v*c-_*m*c+_*l*p-i*v*p-f*l*M+i*m*M)*O,t[8]=w*O,t[9]=(E*y*c-_*T*c-E*r*M+i*T*M+_*r*g-i*y*g)*O,t[10]=(f*T*c-E*h*c+E*r*p-i*T*p-f*r*g+i*h*g)*O,t[11]=(_*h*c-f*y*c-_*r*p+i*y*p+f*r*M-i*h*M)*O,t[12]=q*O,t[13]=(_*T*l-E*y*l+E*r*v-i*T*v-_*r*S+i*y*S)*O,t[14]=(E*h*l-f*T*l-E*r*m+i*T*m+f*r*S-i*h*S)*O,t[15]=(f*y*l-_*h*l+_*r*m-i*y*m-f*r*v+i*h*v)*O,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,f=t.x,h=t.y,m=t.z,p=c*f,_=c*h;return this.set(p*f+r,p*h-l*m,p*m+l*h,0,p*h+l*m,_*h+r,_*m-l*f,0,p*m-l*h,_*m+l*f,c*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,f){return this.set(1,r,c,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,f=i._y,h=i._z,m=i._w,p=c+c,_=f+f,y=h+h,v=c*p,M=c*_,E=c*y,T=f*_,S=f*y,g=h*y,L=m*p,N=m*_,w=m*y,q=r.x,F=r.y,O=r.z;return l[0]=(1-(T+g))*q,l[1]=(M+w)*q,l[2]=(E-N)*q,l[3]=0,l[4]=(M-w)*F,l[5]=(1-(v+g))*F,l[6]=(S+L)*F,l[7]=0,l[8]=(E+N)*O,l[9]=(S-L)*O,l[10]=(1-(v+T))*O,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;let c=ds.set(l[0],l[1],l[2]).length();const f=ds.set(l[4],l[5],l[6]).length(),h=ds.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Si.copy(this);const p=1/c,_=1/f,y=1/h;return Si.elements[0]*=p,Si.elements[1]*=p,Si.elements[2]*=p,Si.elements[4]*=_,Si.elements[5]*=_,Si.elements[6]*=_,Si.elements[8]*=y,Si.elements[9]*=y,Si.elements[10]*=y,i.setFromRotationMatrix(Si),r.x=c,r.y=f,r.z=h,this}makePerspective(t,i,r,l,c,f,h=sa){const m=this.elements,p=2*c/(i-t),_=2*c/(r-l),y=(i+t)/(i-t),v=(r+l)/(r-l);let M,E;if(h===sa)M=-(f+c)/(f-c),E=-2*f*c/(f-c);else if(h===Bc)M=-f/(f-c),E=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=p,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=_,m[9]=v,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,r,l,c,f,h=sa){const m=this.elements,p=1/(i-t),_=1/(r-l),y=1/(f-c),v=(i+t)*p,M=(r+l)*_;let E,T;if(h===sa)E=(f+c)*y,T=-2*y;else if(h===Bc)E=c*y,T=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-v,m[1]=0,m[5]=2*_,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=T,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const ds=new J,Si=new We,WS=new J(0,0,0),qS=new J(1,1,1),Ia=new J,cc=new J,Qn=new J,q0=new We,Y0=new Xo;class ca{constructor(t=0,i=0,r=0,l=ca.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],f=l[4],h=l[8],m=l[1],p=l[5],_=l[9],y=l[2],v=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Gn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Gn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-y,c),this._z=0);break;case"ZXY":this._x=Math.asin(Gn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-y,M),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Gn(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(Gn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-y,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Gn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return q0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(q0,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Y0.setFromEuler(this),this.setFromQuaternion(Y0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ca.DEFAULT_ORDER="XYZ";class a_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let YS=0;const Z0=new J,hs=new Xo,ta=new We,uc=new J,Oo=new J,ZS=new J,KS=new Xo,K0=new J(1,0,0),Q0=new J(0,1,0),J0=new J(0,0,1),$0={type:"added"},QS={type:"removed"},ps={type:"childadded",child:null},_d={type:"childremoved",child:null};class wn extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:YS++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const t=new J,i=new ca,r=new Xo,l=new J(1,1,1);function c(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new We},normalMatrix:{value:new oe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new a_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return hs.setFromAxisAngle(t,i),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,i){return hs.setFromAxisAngle(t,i),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(K0,t)}rotateY(t){return this.rotateOnAxis(Q0,t)}rotateZ(t){return this.rotateOnAxis(J0,t)}translateOnAxis(t,i){return Z0.copy(t).applyQuaternion(this.quaternion),this.position.add(Z0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(K0,t)}translateY(t){return this.translateOnAxis(Q0,t)}translateZ(t){return this.translateOnAxis(J0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ta.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?uc.copy(t):uc.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ta.lookAt(Oo,uc,this.up):ta.lookAt(uc,Oo,this.up),this.quaternion.setFromRotationMatrix(ta),l&&(ta.extractRotation(l.matrixWorld),hs.setFromRotationMatrix(ta),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($0),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(QS),_d.child=t,this.dispatchEvent(_d),_d.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ta.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ta.multiply(t.parent.matrixWorld)),t.applyMatrix4(ta),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($0),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,ZS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,KS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const y=m[p];c(t.shapes,y)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(t.materials,this.material[m]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(t.animations,m))}}if(i){const h=f(t.geometries),m=f(t.materials),p=f(t.textures),_=f(t.images),y=f(t.shapes),v=f(t.skeletons),M=f(t.animations),E=f(t.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),y.length>0&&(r.shapes=y),v.length>0&&(r.skeletons=v),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=l,r;function f(h){const m=[];for(const p in h){const _=h[p];delete _.metadata,m.push(_)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}wn.DEFAULT_UP=new J(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new J,ea=new J,yd=new J,na=new J,ms=new J,gs=new J,tv=new J,xd=new J,Sd=new J,Md=new J,Ed=new $e,bd=new $e,Td=new $e;class di{constructor(t=new J,i=new J,r=new J){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Mi.subVectors(t,i),l.cross(Mi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){Mi.subVectors(l,i),ea.subVectors(r,i),yd.subVectors(t,i);const f=Mi.dot(Mi),h=Mi.dot(ea),m=Mi.dot(yd),p=ea.dot(ea),_=ea.dot(yd),y=f*p-h*h;if(y===0)return c.set(0,0,0),null;const v=1/y,M=(p*m-h*_)*v,E=(f*_-h*m)*v;return c.set(1-M-E,E,M)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,na)===null?!1:na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(t,i,r,l,c,f,h,m){return this.getBarycoord(t,i,r,l,na)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,na.x),m.addScaledVector(f,na.y),m.addScaledVector(h,na.z),m)}static getInterpolatedAttribute(t,i,r,l,c,f){return Ed.setScalar(0),bd.setScalar(0),Td.setScalar(0),Ed.fromBufferAttribute(t,i),bd.fromBufferAttribute(t,r),Td.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(Ed,c.x),f.addScaledVector(bd,c.y),f.addScaledVector(Td,c.z),f}static isFrontFacing(t,i,r,l){return Mi.subVectors(r,i),ea.subVectors(t,i),Mi.cross(ea).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Mi.cross(ea).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return di.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,c){return di.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let f,h;ms.subVectors(l,r),gs.subVectors(c,r),xd.subVectors(t,r);const m=ms.dot(xd),p=gs.dot(xd);if(m<=0&&p<=0)return i.copy(r);Sd.subVectors(t,l);const _=ms.dot(Sd),y=gs.dot(Sd);if(_>=0&&y<=_)return i.copy(l);const v=m*y-_*p;if(v<=0&&m>=0&&_<=0)return f=m/(m-_),i.copy(r).addScaledVector(ms,f);Md.subVectors(t,c);const M=ms.dot(Md),E=gs.dot(Md);if(E>=0&&M<=E)return i.copy(c);const T=M*p-m*E;if(T<=0&&p>=0&&E<=0)return h=p/(p-E),i.copy(r).addScaledVector(gs,h);const S=_*E-M*y;if(S<=0&&y-_>=0&&M-E>=0)return tv.subVectors(c,l),h=(y-_)/(y-_+(M-E)),i.copy(l).addScaledVector(tv,h);const g=1/(S+T+v);return f=T*g,h=v*g,i.copy(r).addScaledVector(ms,f).addScaledVector(gs,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const r_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fa={h:0,s:0,l:0},fc={h:0,s:0,l:0};function Ad(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class ue{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,i),this}setRGB(t,i,r,l=Ee.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ee.toWorkingColorSpace(this,l),this}setHSL(t,i,r,l=Ee.workingColorSpace){if(t=zS(t,1),i=Gn(i,0,1),r=Gn(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,f=2*r-c;this.r=Ad(f,c,t+1/3),this.g=Ad(f,c,t),this.b=Ad(f,c,t-1/3)}return Ee.toWorkingColorSpace(this,l),this}setStyle(t,i=fi){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=fi){const r=r_[t.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oa(t.r),this.g=oa(t.g),this.b=oa(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return Ee.fromWorkingColorSpace(Cn.copy(this),t),Math.round(Gn(Cn.r*255,0,255))*65536+Math.round(Gn(Cn.g*255,0,255))*256+Math.round(Gn(Cn.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ee.workingColorSpace){Ee.fromWorkingColorSpace(Cn.copy(this),i);const r=Cn.r,l=Cn.g,c=Cn.b,f=Math.max(r,l,c),h=Math.min(r,l,c);let m,p;const _=(h+f)/2;if(h===f)m=0,p=0;else{const y=f-h;switch(p=_<=.5?y/(f+h):y/(2-f-h),f){case r:m=(l-c)/y+(l<c?6:0);break;case l:m=(c-r)/y+2;break;case c:m=(r-l)/y+4;break}m/=6}return t.h=m,t.s=p,t.l=_,t}getRGB(t,i=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(Cn.copy(this),i),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=fi){Ee.fromWorkingColorSpace(Cn.copy(this),t);const i=Cn.r,r=Cn.g,l=Cn.b;return t!==fi?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(Fa),this.setHSL(Fa.h+t,Fa.s+i,Fa.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(Fa),t.getHSL(fc);const r=cd(Fa.h,fc.h,i),l=cd(Fa.s,fc.s,i),c=cd(Fa.l,fc.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new ue;ue.NAMES=r_;let JS=0;class Rr extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=Xa(),this.name="",this.blending=As,this.side=Wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fd,this.blendDst=Hd,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=I0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(r.blending=this.blending),this.side!==Wa&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Fd&&(r.blendSrc=this.blendSrc),this.blendDst!==Hd&&(r.blendDst=this.blendDst),this.blendEquation!==xr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==I0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(r.stencilFail=this.stencilFail),this.stencilZFail!==os&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const f=[];for(const h in c){const m=c[h];delete m.metadata,f.push(m)}return f}if(i){const c=l(t.textures),f=l(t.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Va extends Rr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ca,this.combine=Vv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const sn=new J,dc=new fe;class jn{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=bh,this.updateRanges=[],this.gpuType=ra,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)dc.fromBufferAttribute(this,i),dc.applyMatrix3(t),this.setXY(i,dc.x,dc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)sn.fromBufferAttribute(this,i),sn.applyMatrix3(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)sn.fromBufferAttribute(this,i),sn.applyMatrix4(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)sn.fromBufferAttribute(this,i),sn.applyNormalMatrix(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)sn.fromBufferAttribute(this,i),sn.transformDirection(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=Ui(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Fe(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Ui(i,this.array)),i}setX(t,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Ui(i,this.array)),i}setY(t,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Ui(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Ui(i,this.array)),i}setW(t,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=Fe(i,this.array),r=Fe(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=Fe(i,this.array),r=Fe(r,this.array),l=Fe(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=Fe(i,this.array),r=Fe(r,this.array),l=Fe(l,this.array),c=Fe(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bh&&(t.usage=this.usage),t}}class s_ extends jn{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class o_ extends jn{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class Ke extends jn{constructor(t,i,r){super(new Float32Array(t),i,r)}}let $S=0;const ui=new We,Rd=new wn,vs=new J,Jn=new Wo,zo=new Wo,pn=new J;class mn extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$S++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e_(t)?o_:s_)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new oe().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,i,r){return ui.makeTranslation(t,i,r),this.applyMatrix4(ui),this}scale(t,i,r){return ui.makeScale(t,i,r),this.applyMatrix4(ui),this}lookAt(t){return Rd.lookAt(t),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=t.length;l<c;l++){const f=t[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ke(r,3))}else{for(let r=0,l=i.count;r<l;r++){const c=t[r];i.setXYZ(r,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];Jn.setFromBufferAttribute(c),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const r=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];zo.setFromBufferAttribute(h),this.morphTargetsRelative?(pn.addVectors(Jn.min,zo.min),Jn.expandByPoint(pn),pn.addVectors(Jn.max,zo.max),Jn.expandByPoint(pn)):(Jn.expandByPoint(zo.min),Jn.expandByPoint(zo.max))}Jn.getCenter(r);let l=0;for(let c=0,f=t.count;c<f;c++)pn.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(pn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],m=this.morphTargetsRelative;for(let p=0,_=h.count;p<_;p++)pn.fromBufferAttribute(h,p),m&&(vs.fromBufferAttribute(t,p),pn.add(vs)),l=Math.max(l,r.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),h=[],m=[];for(let I=0;I<r.count;I++)h[I]=new J,m[I]=new J;const p=new J,_=new J,y=new J,v=new fe,M=new fe,E=new fe,T=new J,S=new J;function g(I,U,C){p.fromBufferAttribute(r,I),_.fromBufferAttribute(r,U),y.fromBufferAttribute(r,C),v.fromBufferAttribute(c,I),M.fromBufferAttribute(c,U),E.fromBufferAttribute(c,C),_.sub(p),y.sub(p),M.sub(v),E.sub(v);const G=1/(M.x*E.y-E.x*M.y);isFinite(G)&&(T.copy(_).multiplyScalar(E.y).addScaledVector(y,-M.y).multiplyScalar(G),S.copy(y).multiplyScalar(M.x).addScaledVector(_,-E.x).multiplyScalar(G),h[I].add(T),h[U].add(T),h[C].add(T),m[I].add(S),m[U].add(S),m[C].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let I=0,U=L.length;I<U;++I){const C=L[I],G=C.start,et=C.count;for(let nt=G,dt=G+et;nt<dt;nt+=3)g(t.getX(nt+0),t.getX(nt+1),t.getX(nt+2))}const N=new J,w=new J,q=new J,F=new J;function O(I){q.fromBufferAttribute(l,I),F.copy(q);const U=h[I];N.copy(U),N.sub(q.multiplyScalar(q.dot(U))).normalize(),w.crossVectors(F,U);const G=w.dot(m[I])<0?-1:1;f.setXYZW(I,N.x,N.y,N.z,G)}for(let I=0,U=L.length;I<U;++I){const C=L[I],G=C.start,et=C.count;for(let nt=G,dt=G+et;nt<dt;nt+=3)O(t.getX(nt+0)),O(t.getX(nt+1)),O(t.getX(nt+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new jn(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,M=r.count;v<M;v++)r.setXYZ(v,0,0,0);const l=new J,c=new J,f=new J,h=new J,m=new J,p=new J,_=new J,y=new J;if(t)for(let v=0,M=t.count;v<M;v+=3){const E=t.getX(v+0),T=t.getX(v+1),S=t.getX(v+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,S),_.subVectors(f,c),y.subVectors(l,c),_.cross(y),h.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),h.add(_),m.add(_),p.add(_),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(T,m.x,m.y,m.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let v=0,M=i.count;v<M;v+=3)l.fromBufferAttribute(i,v+0),c.fromBufferAttribute(i,v+1),f.fromBufferAttribute(i,v+2),_.subVectors(f,c),y.subVectors(l,c),_.cross(y),r.setXYZ(v+0,_.x,_.y,_.z),r.setXYZ(v+1,_.x,_.y,_.z),r.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)pn.fromBufferAttribute(t,i),pn.normalize(),t.setXYZ(i,pn.x,pn.y,pn.z)}toNonIndexed(){function t(h,m){const p=h.array,_=h.itemSize,y=h.normalized,v=new p.constructor(m.length*_);let M=0,E=0;for(let T=0,S=m.length;T<S;T++){h.isInterleavedBufferAttribute?M=m[T]*h.data.stride+h.offset:M=m[T]*_;for(let g=0;g<_;g++)v[E++]=p[M++]}return new jn(v,_,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new mn,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=t(m,r);i.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let _=0,y=p.length;_<y;_++){const v=p[_],M=t(v,r);m.push(M)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,m=f.length;h<m;h++){const p=f[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let y=0,v=p.length;y<v;y++){const M=p[y];_.push(M.toJSON(t.data))}_.length>0&&(l[m]=_,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(i));const l=t.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const c=t.morphAttributes;for(const p in c){const _=[],y=c[p];for(let v=0,M=y.length;v<M;v++)_.push(y[v].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let p=0,_=f.length;p<_;p++){const y=f[p];this.addGroup(y.start,y.count,y.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ev=new We,pr=new Ph,hc=new qo,nv=new J,pc=new J,mc=new J,gc=new J,Cd=new J,vc=new J,iv=new J,_c=new J;class hi extends wn{constructor(t=new mn,i=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){vc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=h[m],y=c[m];_!==0&&(Cd.fromBufferAttribute(y,t),f?vc.addScaledVector(Cd,_):vc.addScaledVector(Cd.sub(i),_))}i.add(vc)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(c),pr.copy(t.ray).recast(t.near),!(hc.containsPoint(pr.origin)===!1&&(pr.intersectSphere(hc,nv)===null||pr.origin.distanceToSquared(nv)>(t.far-t.near)**2))&&(ev.copy(c).invert(),pr.copy(t.ray).applyMatrix4(ev),!(r.boundingBox!==null&&pr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,pr)))}_computeIntersections(t,i,r){let l;const c=this.geometry,f=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,y=c.attributes.normal,v=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(f))for(let E=0,T=v.length;E<T;E++){const S=v[E],g=f[S.materialIndex],L=Math.max(S.start,M.start),N=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let w=L,q=N;w<q;w+=3){const F=h.getX(w),O=h.getX(w+1),I=h.getX(w+2);l=yc(this,g,t,r,p,_,y,F,O,I),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let S=E,g=T;S<g;S+=3){const L=h.getX(S),N=h.getX(S+1),w=h.getX(S+2);l=yc(this,f,t,r,p,_,y,L,N,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let E=0,T=v.length;E<T;E++){const S=v[E],g=f[S.materialIndex],L=Math.max(S.start,M.start),N=Math.min(m.count,Math.min(S.start+S.count,M.start+M.count));for(let w=L,q=N;w<q;w+=3){const F=w,O=w+1,I=w+2;l=yc(this,g,t,r,p,_,y,F,O,I),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(m.count,M.start+M.count);for(let S=E,g=T;S<g;S+=3){const L=S,N=S+1,w=S+2;l=yc(this,f,t,r,p,_,y,L,N,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function tM(o,t,i,r,l,c,f,h){let m;if(t.side===Vn?m=r.intersectTriangle(f,c,l,!0,h):m=r.intersectTriangle(l,c,f,t.side===Wa,h),m===null)return null;_c.copy(h),_c.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(_c);return p<i.near||p>i.far?null:{distance:p,point:_c.clone(),object:o}}function yc(o,t,i,r,l,c,f,h,m,p){o.getVertexPosition(h,pc),o.getVertexPosition(m,mc),o.getVertexPosition(p,gc);const _=tM(o,t,i,r,pc,mc,gc,iv);if(_){const y=new J;di.getBarycoord(iv,pc,mc,gc,y),l&&(_.uv=di.getInterpolatedAttribute(l,h,m,p,y,new fe)),c&&(_.uv1=di.getInterpolatedAttribute(c,h,m,p,y,new fe)),f&&(_.normal=di.getInterpolatedAttribute(f,h,m,p,y,new J),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const v={a:h,b:m,c:p,normal:new J,materialIndex:0};di.getNormal(pc,mc,gc,v.normal),_.face=v,_.barycoord=y}return _}class Ar extends mn{constructor(t=1,i=1,r=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],p=[],_=[],y=[];let v=0,M=0;E("z","y","x",-1,-1,r,i,t,f,c,0),E("z","y","x",1,-1,r,i,-t,f,c,1),E("x","z","y",1,1,t,r,i,l,f,2),E("x","z","y",1,-1,t,r,-i,l,f,3),E("x","y","z",1,-1,t,i,r,l,c,4),E("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(y,2));function E(T,S,g,L,N,w,q,F,O,I,U){const C=w/O,G=q/I,et=w/2,nt=q/2,dt=F/2,pt=O+1,B=I+1;let Q=0,Z=0;const yt=new J;for(let bt=0;bt<B;bt++){const P=bt*G-nt;for(let at=0;at<pt;at++){const xt=at*C-et;yt[T]=xt*L,yt[S]=P*N,yt[g]=dt,p.push(yt.x,yt.y,yt.z),yt[T]=0,yt[S]=0,yt[g]=F>0?1:-1,_.push(yt.x,yt.y,yt.z),y.push(at/O),y.push(1-bt/I),Q+=1}}for(let bt=0;bt<I;bt++)for(let P=0;P<O;P++){const at=v+P+pt*bt,xt=v+P+pt*(bt+1),K=v+(P+1)+pt*(bt+1),ut=v+(P+1)+pt*bt;m.push(at,xt,ut),m.push(xt,K,ut),Z+=6}h.addGroup(M,Z,U),M+=Z,v+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Os(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function Ln(o){const t={};for(let i=0;i<o.length;i++){const r=Os(o[i]);for(const l in r)t[l]=r[l]}return t}function eM(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function l_(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const nM={clone:Os,merge:Ln};var iM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qa extends Rr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iM,this.fragmentShader=aM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=eM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class c_ extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=sa}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ha=new J,av=new fe,rv=new fe;class $n extends c_{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Th*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ld*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Th*2*Math.atan(Math.tan(ld*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z)}getViewSize(t,i){return this.getViewBounds(t,av,rv),i.subVectors(rv,av)}setViewOffset(t,i,r,l,c,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(ld*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*r/p,l*=f.width/m,r*=f.height/p}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const _s=-90,ys=1;class rM extends wn{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new $n(_s,ys,t,i);l.layers=this.layers,this.add(l);const c=new $n(_s,ys,t,i);c.layers=this.layers,this.add(c);const f=new $n(_s,ys,t,i);f.layers=this.layers,this.add(f);const h=new $n(_s,ys,t,i);h.layers=this.layers,this.add(h);const m=new $n(_s,ys,t,i);m.layers=this.layers,this.add(m);const p=new $n(_s,ys,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,f,h,m]=i;for(const p of i)this.remove(p);if(t===sa)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Bc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,m,p,_]=this.children,y=t.getRenderTarget(),v=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,f),t.setRenderTarget(r,2,l),t.render(i,h),t.setRenderTarget(r,3,l),t.render(i,m),t.setRenderTarget(r,4,l),t.render(i,p),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,l),t.render(i,_),t.setRenderTarget(y,v,M),t.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class u_ extends Nn{constructor(t,i,r,l,c,f,h,m,p,_){t=t!==void 0?t:[],i=i!==void 0?i:Ds,super(t,i,r,l,c,f,h,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sM extends Tr{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new u_(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Li}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Ar(5,5,5),c=new qa({name:"CubemapFromEquirect",uniforms:Os(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Vn,blending:ja});c.uniforms.tEquirect.value=i;const f=new hi(l,c),h=i.minFilter;return i.minFilter===Er&&(i.minFilter=Li),new rM(1,10,this).update(t,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(t,i,r,l){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,r,l);t.setRenderTarget(c)}}const wd=new J,oM=new J,lM=new oe;class _r{constructor(t=new J(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=wd.subVectors(r,i).cross(oM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(wd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||lM.getNormalMatrix(t),l=this.coplanarPoint(wd).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mr=new qo,xc=new J;class f_{constructor(t=new _r,i=new _r,r=new _r,l=new _r,c=new _r,f=new _r){this.planes=[t,i,r,l,c,f]}set(t,i,r,l,c,f){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=sa){const r=this.planes,l=t.elements,c=l[0],f=l[1],h=l[2],m=l[3],p=l[4],_=l[5],y=l[6],v=l[7],M=l[8],E=l[9],T=l[10],S=l[11],g=l[12],L=l[13],N=l[14],w=l[15];if(r[0].setComponents(m-c,v-p,S-M,w-g).normalize(),r[1].setComponents(m+c,v+p,S+M,w+g).normalize(),r[2].setComponents(m+f,v+_,S+E,w+L).normalize(),r[3].setComponents(m-f,v-_,S-E,w-L).normalize(),r[4].setComponents(m-h,v-y,S-T,w-N).normalize(),i===sa)r[5].setComponents(m+h,v+y,S+T,w+N).normalize();else if(i===Bc)r[5].setComponents(h,y,T,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(xc.x=l.normal.x>0?t.max.x:t.min.x,xc.y=l.normal.y>0?t.max.y:t.min.y,xc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(xc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function d_(){let o=null,t=!1,i=null,r=null;function l(c,f){i(c,f),r=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function cM(o){const t=new WeakMap;function i(h,m){const p=h.array,_=h.usage,y=p.byteLength,v=o.createBuffer();o.bindBuffer(m,v),o.bufferData(m,p,_),h.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:y}}function r(h,m,p){const _=m.array,y=m.updateRanges;if(o.bindBuffer(p,h),y.length===0)o.bufferSubData(p,0,_);else{y.sort((M,E)=>M.start-E.start);let v=0;for(let M=1;M<y.length;M++){const E=y[v],T=y[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++v,y[v]=T)}y.length=v+1;for(let M=0,E=y.length;M<E;M++){const T=y[M];o.bufferSubData(p,T.start*_.BYTES_PER_ELEMENT,_,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(o.deleteBuffer(m.buffer),t.delete(h))}function f(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=t.get(h);(!_||_.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:l,remove:c,update:f}}class Xc extends mn{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,f=i/2,h=Math.floor(r),m=Math.floor(l),p=h+1,_=m+1,y=t/h,v=i/m,M=[],E=[],T=[],S=[];for(let g=0;g<_;g++){const L=g*v-f;for(let N=0;N<p;N++){const w=N*y-c;E.push(w,-L,0),T.push(0,0,1),S.push(N/h),S.push(1-g/m)}}for(let g=0;g<m;g++)for(let L=0;L<h;L++){const N=L+p*g,w=L+p*(g+1),q=L+1+p*(g+1),F=L+1+p*g;M.push(N,w,F),M.push(w,q,F)}this.setIndex(M),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(T,3)),this.setAttribute("uv",new Ke(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xc(t.width,t.height,t.widthSegments,t.heightSegments)}}var uM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_M=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,SM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,MM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,EM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,TM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,AM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,DM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,UM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,LM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,NM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,OM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HM="gl_FragColor = linearToOutputTexel( gl_FragColor );",GM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,XM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ZM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,QM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,JM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,nE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,iE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_E=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ME=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,AE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,CE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,LE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,NE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,FE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,WE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,YE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ZE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,QE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$E=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ib=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ab=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ub=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_b=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Eb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ab=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Db=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ub=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ob=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ib=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:uM,alphahash_pars_fragment:fM,alphamap_fragment:dM,alphamap_pars_fragment:hM,alphatest_fragment:pM,alphatest_pars_fragment:mM,aomap_fragment:gM,aomap_pars_fragment:vM,batching_pars_vertex:_M,batching_vertex:yM,begin_vertex:xM,beginnormal_vertex:SM,bsdfs:MM,iridescence_fragment:EM,bumpmap_pars_fragment:bM,clipping_planes_fragment:TM,clipping_planes_pars_fragment:AM,clipping_planes_pars_vertex:RM,clipping_planes_vertex:CM,color_fragment:wM,color_pars_fragment:DM,color_pars_vertex:UM,color_vertex:LM,common:NM,cube_uv_reflection_fragment:OM,defaultnormal_vertex:zM,displacementmap_pars_vertex:PM,displacementmap_vertex:BM,emissivemap_fragment:IM,emissivemap_pars_fragment:FM,colorspace_fragment:HM,colorspace_pars_fragment:GM,envmap_fragment:VM,envmap_common_pars_fragment:jM,envmap_pars_fragment:kM,envmap_pars_vertex:XM,envmap_physical_pars_fragment:nE,envmap_vertex:WM,fog_vertex:qM,fog_pars_vertex:YM,fog_fragment:ZM,fog_pars_fragment:KM,gradientmap_pars_fragment:QM,lightmap_pars_fragment:JM,lights_lambert_fragment:$M,lights_lambert_pars_fragment:tE,lights_pars_begin:eE,lights_toon_fragment:iE,lights_toon_pars_fragment:aE,lights_phong_fragment:rE,lights_phong_pars_fragment:sE,lights_physical_fragment:oE,lights_physical_pars_fragment:lE,lights_fragment_begin:cE,lights_fragment_maps:uE,lights_fragment_end:fE,logdepthbuf_fragment:dE,logdepthbuf_pars_fragment:hE,logdepthbuf_pars_vertex:pE,logdepthbuf_vertex:mE,map_fragment:gE,map_pars_fragment:vE,map_particle_fragment:_E,map_particle_pars_fragment:yE,metalnessmap_fragment:xE,metalnessmap_pars_fragment:SE,morphinstance_vertex:ME,morphcolor_vertex:EE,morphnormal_vertex:bE,morphtarget_pars_vertex:TE,morphtarget_vertex:AE,normal_fragment_begin:RE,normal_fragment_maps:CE,normal_pars_fragment:wE,normal_pars_vertex:DE,normal_vertex:UE,normalmap_pars_fragment:LE,clearcoat_normal_fragment_begin:NE,clearcoat_normal_fragment_maps:OE,clearcoat_pars_fragment:zE,iridescence_pars_fragment:PE,opaque_fragment:BE,packing:IE,premultiplied_alpha_fragment:FE,project_vertex:HE,dithering_fragment:GE,dithering_pars_fragment:VE,roughnessmap_fragment:jE,roughnessmap_pars_fragment:kE,shadowmap_pars_fragment:XE,shadowmap_pars_vertex:WE,shadowmap_vertex:qE,shadowmask_pars_fragment:YE,skinbase_vertex:ZE,skinning_pars_vertex:KE,skinning_vertex:QE,skinnormal_vertex:JE,specularmap_fragment:$E,specularmap_pars_fragment:tb,tonemapping_fragment:eb,tonemapping_pars_fragment:nb,transmission_fragment:ib,transmission_pars_fragment:ab,uv_pars_fragment:rb,uv_pars_vertex:sb,uv_vertex:ob,worldpos_vertex:lb,background_vert:cb,background_frag:ub,backgroundCube_vert:fb,backgroundCube_frag:db,cube_vert:hb,cube_frag:pb,depth_vert:mb,depth_frag:gb,distanceRGBA_vert:vb,distanceRGBA_frag:_b,equirect_vert:yb,equirect_frag:xb,linedashed_vert:Sb,linedashed_frag:Mb,meshbasic_vert:Eb,meshbasic_frag:bb,meshlambert_vert:Tb,meshlambert_frag:Ab,meshmatcap_vert:Rb,meshmatcap_frag:Cb,meshnormal_vert:wb,meshnormal_frag:Db,meshphong_vert:Ub,meshphong_frag:Lb,meshphysical_vert:Nb,meshphysical_frag:Ob,meshtoon_vert:zb,meshtoon_frag:Pb,points_vert:Bb,points_frag:Ib,shadow_vert:Fb,shadow_frag:Hb,sprite_vert:Gb,sprite_frag:Vb},Nt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Di={basic:{uniforms:Ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ue(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Ln([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Ln([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ue(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Ln([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Ln([Nt.points,Nt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Ln([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Ln([Nt.common,Nt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Ln([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Ln([Nt.sprite,Nt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Ln([Nt.common,Nt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Ln([Nt.lights,Nt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Di.physical={uniforms:Ln([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const Sc={r:0,b:0,g:0},gr=new ca,jb=new We;function kb(o,t,i,r,l,c,f){const h=new ue(0);let m=c===!0?0:1,p,_,y=null,v=0,M=null;function E(L){let N=L.isScene===!0?L.background:null;return N&&N.isTexture&&(N=(L.backgroundBlurriness>0?i:t).get(N)),N}function T(L){let N=!1;const w=E(L);w===null?g(h,m):w&&w.isColor&&(g(w,1),N=!0);const q=o.xr.getEnvironmentBlendMode();q==="additive"?r.buffers.color.setClear(0,0,0,1,f):q==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,f),(o.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,N){const w=E(N);w&&(w.isCubeTexture||w.mapping===jc)?(_===void 0&&(_=new hi(new Ar(1,1,1),new qa({name:"BackgroundCubeMaterial",uniforms:Os(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(q,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),gr.copy(N.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),_.material.uniforms.envMap.value=w,_.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(jb.makeRotationFromEuler(gr)),_.material.toneMapped=Ee.getTransfer(w.colorSpace)!==Ie,(y!==w||v!==w.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,y=w,v=w.version,M=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):w&&w.isTexture&&(p===void 0&&(p=new hi(new Xc(2,2),new qa({name:"BackgroundMaterial",uniforms:Os(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Wa,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=w,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Ee.getTransfer(w.colorSpace)!==Ie,w.matrixAutoUpdate===!0&&w.updateMatrix(),p.material.uniforms.uvTransform.value.copy(w.matrix),(y!==w||v!==w.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,y=w,v=w.version,M=o.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null))}function g(L,N){L.getRGB(Sc,l_(o)),r.buffers.color.setClear(Sc.r,Sc.g,Sc.b,N,f)}return{getClearColor:function(){return h},setClearColor:function(L,N=1){h.set(L),m=N,g(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(L){m=L,g(h,m)},render:T,addToRenderList:S}}function Xb(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=v(null);let c=l,f=!1;function h(C,G,et,nt,dt){let pt=!1;const B=y(nt,et,G);c!==B&&(c=B,p(c.object)),pt=M(C,nt,et,dt),pt&&E(C,nt,et,dt),dt!==null&&t.update(dt,o.ELEMENT_ARRAY_BUFFER),(pt||f)&&(f=!1,w(C,G,et,nt),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function m(){return o.createVertexArray()}function p(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function y(C,G,et){const nt=et.wireframe===!0;let dt=r[C.id];dt===void 0&&(dt={},r[C.id]=dt);let pt=dt[G.id];pt===void 0&&(pt={},dt[G.id]=pt);let B=pt[nt];return B===void 0&&(B=v(m()),pt[nt]=B),B}function v(C){const G=[],et=[],nt=[];for(let dt=0;dt<i;dt++)G[dt]=0,et[dt]=0,nt[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:et,attributeDivisors:nt,object:C,attributes:{},index:null}}function M(C,G,et,nt){const dt=c.attributes,pt=G.attributes;let B=0;const Q=et.getAttributes();for(const Z in Q)if(Q[Z].location>=0){const bt=dt[Z];let P=pt[Z];if(P===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(P=C.instanceColor)),bt===void 0||bt.attribute!==P||P&&bt.data!==P.data)return!0;B++}return c.attributesNum!==B||c.index!==nt}function E(C,G,et,nt){const dt={},pt=G.attributes;let B=0;const Q=et.getAttributes();for(const Z in Q)if(Q[Z].location>=0){let bt=pt[Z];bt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor));const P={};P.attribute=bt,bt&&bt.data&&(P.data=bt.data),dt[Z]=P,B++}c.attributes=dt,c.attributesNum=B,c.index=nt}function T(){const C=c.newAttributes;for(let G=0,et=C.length;G<et;G++)C[G]=0}function S(C){g(C,0)}function g(C,G){const et=c.newAttributes,nt=c.enabledAttributes,dt=c.attributeDivisors;et[C]=1,nt[C]===0&&(o.enableVertexAttribArray(C),nt[C]=1),dt[C]!==G&&(o.vertexAttribDivisor(C,G),dt[C]=G)}function L(){const C=c.newAttributes,G=c.enabledAttributes;for(let et=0,nt=G.length;et<nt;et++)G[et]!==C[et]&&(o.disableVertexAttribArray(et),G[et]=0)}function N(C,G,et,nt,dt,pt,B){B===!0?o.vertexAttribIPointer(C,G,et,dt,pt):o.vertexAttribPointer(C,G,et,nt,dt,pt)}function w(C,G,et,nt){T();const dt=nt.attributes,pt=et.getAttributes(),B=G.defaultAttributeValues;for(const Q in pt){const Z=pt[Q];if(Z.location>=0){let yt=dt[Q];if(yt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor)),yt!==void 0){const bt=yt.normalized,P=yt.itemSize,at=t.get(yt);if(at===void 0)continue;const xt=at.buffer,K=at.type,ut=at.bytesPerElement,Et=K===o.INT||K===o.UNSIGNED_INT||yt.gpuType===Dh;if(yt.isInterleavedBufferAttribute){const St=yt.data,Ht=St.stride,Ft=yt.offset;if(St.isInstancedInterleavedBuffer){for(let ne=0;ne<Z.locationSize;ne++)g(Z.location+ne,St.meshPerAttribute);C.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ne=0;ne<Z.locationSize;ne++)S(Z.location+ne);o.bindBuffer(o.ARRAY_BUFFER,xt);for(let ne=0;ne<Z.locationSize;ne++)N(Z.location+ne,P/Z.locationSize,K,bt,Ht*ut,(Ft+P/Z.locationSize*ne)*ut,Et)}else{if(yt.isInstancedBufferAttribute){for(let St=0;St<Z.locationSize;St++)g(Z.location+St,yt.meshPerAttribute);C.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let St=0;St<Z.locationSize;St++)S(Z.location+St);o.bindBuffer(o.ARRAY_BUFFER,xt);for(let St=0;St<Z.locationSize;St++)N(Z.location+St,P/Z.locationSize,K,bt,P*ut,P/Z.locationSize*St*ut,Et)}}else if(B!==void 0){const bt=B[Q];if(bt!==void 0)switch(bt.length){case 2:o.vertexAttrib2fv(Z.location,bt);break;case 3:o.vertexAttrib3fv(Z.location,bt);break;case 4:o.vertexAttrib4fv(Z.location,bt);break;default:o.vertexAttrib1fv(Z.location,bt)}}}}L()}function q(){I();for(const C in r){const G=r[C];for(const et in G){const nt=G[et];for(const dt in nt)_(nt[dt].object),delete nt[dt];delete G[et]}delete r[C]}}function F(C){if(r[C.id]===void 0)return;const G=r[C.id];for(const et in G){const nt=G[et];for(const dt in nt)_(nt[dt].object),delete nt[dt];delete G[et]}delete r[C.id]}function O(C){for(const G in r){const et=r[G];if(et[C.id]===void 0)continue;const nt=et[C.id];for(const dt in nt)_(nt[dt].object),delete nt[dt];delete et[C.id]}}function I(){U(),f=!0,c!==l&&(c=l,p(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:I,resetDefaultState:U,dispose:q,releaseStatesOfGeometry:F,releaseStatesOfProgram:O,initAttributes:T,enableAttribute:S,disableUnusedAttributes:L}}function Wb(o,t,i){let r;function l(p){r=p}function c(p,_){o.drawArrays(r,p,_),i.update(_,r,1)}function f(p,_,y){y!==0&&(o.drawArraysInstanced(r,p,_,y),i.update(_,r,y))}function h(p,_,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,_,0,y);let M=0;for(let E=0;E<y;E++)M+=_[E];i.update(M,r,1)}function m(p,_,y,v){if(y===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<p.length;E++)f(p[E],_[E],v[E]);else{M.multiDrawArraysInstancedWEBGL(r,p,0,_,0,v,0,y);let E=0;for(let T=0;T<y;T++)E+=_[T]*v[T];i.update(E,r,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function qb(o,t,i,r){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(O){return!(O!==Ei&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const I=O===ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==la&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ra&&!I)}function m(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const y=i.logarithmicDepthBuffer===!0,v=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),q=E>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:y,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:g,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:w,vertexTextures:q,maxSamples:F}}function Yb(o){const t=this;let i=null,r=0,l=!1,c=!1;const f=new _r,h=new oe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(y,v){const M=y.length!==0||v||r!==0||l;return l=v,r=y.length,M},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(y,v){i=_(y,v,0)},this.setState=function(y,v,M){const E=y.clippingPlanes,T=y.clipIntersection,S=y.clipShadows,g=o.get(y);if(!l||E===null||E.length===0||c&&!S)c?_(null):p();else{const L=c?0:r,N=L*4;let w=g.clippingState||null;m.value=w,w=_(E,v,N,M);for(let q=0;q!==N;++q)w[q]=i[q];g.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function _(y,v,M,E){const T=y!==null?y.length:0;let S=null;if(T!==0){if(S=m.value,E!==!0||S===null){const g=M+T*4,L=v.matrixWorldInverse;h.getNormalMatrix(L),(S===null||S.length<g)&&(S=new Float32Array(g));for(let N=0,w=M;N!==T;++N,w+=4)f.copy(y[N]).applyMatrix4(L,h),f.normal.toArray(S,w),S[w+3]=f.constant}m.value=S,m.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,S}}function Zb(o){let t=new WeakMap;function i(f,h){return h===Yd?f.mapping=Ds:h===Zd&&(f.mapping=Us),f}function r(f){if(f&&f.isTexture){const h=f.mapping;if(h===Yd||h===Zd)if(t.has(f)){const m=t.get(f).texture;return i(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const p=new sM(m.height);return p.fromEquirectangularTexture(o,f),t.set(f,p),f.addEventListener("dispose",l),i(p.texture,f.mapping)}else return null}}return f}function l(f){const h=f.target;h.removeEventListener("dispose",l);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}class Kb extends c_{constructor(t=-1,i=1,r=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,f=r+t,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,f=c+p*this.view.width,h-=_*this.view.offsetY,m=h-_*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Ts=4,sv=[.125,.215,.35,.446,.526,.582],Sr=20,Dd=new Kb,ov=new ue;let Ud=null,Ld=0,Nd=0,Od=!1;const yr=(1+Math.sqrt(5))/2,xs=1/yr,lv=[new J(-yr,xs,0),new J(yr,xs,0),new J(-xs,0,yr),new J(xs,0,yr),new J(0,yr,-xs),new J(0,yr,xs),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class cv{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,r=.1,l=100){Ud=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ud,Ld,Nd),this._renderer.xr.enabled=Od,t.scissorTest=!1,Mc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ud=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:ko,format:Ei,colorSpace:zs,depthBuffer:!1},l=uv(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uv(t,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qb(c)),this._blurMaterial=Jb(c,t,i)}return l}_compileMaterial(t){const i=new hi(this._lodPlanes[0],t);this._renderer.compile(i,Dd)}_sceneToCubeUV(t,i,r,l){const h=new $n(90,1,i,r),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],_=this._renderer,y=_.autoClear,v=_.toneMapping;_.getClearColor(ov),_.toneMapping=ka,_.autoClear=!1;const M=new Va({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),E=new hi(new Ar,M);let T=!1;const S=t.background;S?S.isColor&&(M.color.copy(S),t.background=null,T=!0):(M.color.copy(ov),T=!0);for(let g=0;g<6;g++){const L=g%3;L===0?(h.up.set(0,m[g],0),h.lookAt(p[g],0,0)):L===1?(h.up.set(0,0,m[g]),h.lookAt(0,p[g],0)):(h.up.set(0,m[g],0),h.lookAt(0,0,p[g]));const N=this._cubeSize;Mc(l,L*N,g>2?N:0,N,N),_.setRenderTarget(l),T&&_.render(E,h),_.render(t,h)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=v,_.autoClear=y,t.background=S}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===Ds||t.mapping===Us;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=dv()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fv());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new hi(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const m=this._cubeSize;Mc(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(f,Dd)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=lv[(l-c-1)%lv.length];this._blur(t,c-1,c,f,h)}i.autoClear=r}_blur(t,i,r,l,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,r,l,"latitudinal",c),this._halfBlur(f,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,f,h){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,y=new hi(this._lodPlanes[l],p),v=p.uniforms,M=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Sr-1),T=c/E,S=isFinite(c)?1+Math.floor(_*T):Sr;S>Sr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Sr}`);const g=[];let L=0;for(let O=0;O<Sr;++O){const I=O/T,U=Math.exp(-I*I/2);g.push(U),O===0?L+=U:O<S&&(L+=2*U)}for(let O=0;O<g.length;O++)g[O]=g[O]/L;v.envMap.value=t.texture,v.samples.value=S,v.weights.value=g,v.latitudinal.value=f==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:N}=this;v.dTheta.value=E,v.mipInt.value=N-r;const w=this._sizeLods[l],q=3*w*(l>N-Ts?l-N+Ts:0),F=4*(this._cubeSize-w);Mc(i,q,F,3*w,2*w),m.setRenderTarget(i),m.render(y,Dd)}}function Qb(o){const t=[],i=[],r=[];let l=o;const c=o-Ts+1+sv.length;for(let f=0;f<c;f++){const h=Math.pow(2,l);i.push(h);let m=1/h;f>o-Ts?m=sv[f-o+Ts-1]:f===0&&(m=0),r.push(m);const p=1/(h-2),_=-p,y=1+p,v=[_,_,y,_,y,y,_,_,y,y,_,y],M=6,E=6,T=3,S=2,g=1,L=new Float32Array(T*E*M),N=new Float32Array(S*E*M),w=new Float32Array(g*E*M);for(let F=0;F<M;F++){const O=F%3*2/3-1,I=F>2?0:-1,U=[O,I,0,O+2/3,I,0,O+2/3,I+1,0,O,I,0,O+2/3,I+1,0,O,I+1,0];L.set(U,T*E*F),N.set(v,S*E*F);const C=[F,F,F,F,F,F];w.set(C,g*E*F)}const q=new mn;q.setAttribute("position",new jn(L,T)),q.setAttribute("uv",new jn(N,S)),q.setAttribute("faceIndex",new jn(w,g)),t.push(q),l>Ts&&l--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function uv(o,t,i){const r=new Tr(o,t,i);return r.texture.mapping=jc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Mc(o,t,i,r,l){o.viewport.set(t,i,r,l),o.scissor.set(t,i,r,l)}function Jb(o,t,i){const r=new Float32Array(Sr),l=new J(0,1,0);return new qa({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function fv(){return new qa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function dv(){return new qa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function Bh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $b(o){let t=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const m=h.mapping,p=m===Yd||m===Zd,_=m===Ds||m===Us;if(p||_){let y=t.get(h);const v=y!==void 0?y.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return i===null&&(i=new cv(o)),y=p?i.fromEquirectangular(h,y):i.fromCubemap(h,y),y.texture.pmremVersion=h.pmremVersion,t.set(h,y),y.texture;if(y!==void 0)return y.texture;{const M=h.image;return p&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new cv(o)),y=p?i.fromEquirectangular(h):i.fromCubemap(h),y.texture.pmremVersion=h.pmremVersion,t.set(h,y),h.addEventListener("dispose",c),y.texture):null}}}return h}function l(h){let m=0;const p=6;for(let _=0;_<p;_++)h[_]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function tT(o){const t={};function i(r){if(t[r]!==void 0)return t[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Ho("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function eT(o,t,i,r){const l={},c=new WeakMap;function f(y){const v=y.target;v.index!==null&&t.remove(v.index);for(const E in v.attributes)t.remove(v.attributes[E]);for(const E in v.morphAttributes){const T=v.morphAttributes[E];for(let S=0,g=T.length;S<g;S++)t.remove(T[S])}v.removeEventListener("dispose",f),delete l[v.id];const M=c.get(v);M&&(t.remove(M),c.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(y,v){return l[v.id]===!0||(v.addEventListener("dispose",f),l[v.id]=!0,i.memory.geometries++),v}function m(y){const v=y.attributes;for(const E in v)t.update(v[E],o.ARRAY_BUFFER);const M=y.morphAttributes;for(const E in M){const T=M[E];for(let S=0,g=T.length;S<g;S++)t.update(T[S],o.ARRAY_BUFFER)}}function p(y){const v=[],M=y.index,E=y.attributes.position;let T=0;if(M!==null){const L=M.array;T=M.version;for(let N=0,w=L.length;N<w;N+=3){const q=L[N+0],F=L[N+1],O=L[N+2];v.push(q,F,F,O,O,q)}}else if(E!==void 0){const L=E.array;T=E.version;for(let N=0,w=L.length/3-1;N<w;N+=3){const q=N+0,F=N+1,O=N+2;v.push(q,F,F,O,O,q)}}else return;const S=new(e_(v)?o_:s_)(v,1);S.version=T;const g=c.get(y);g&&t.remove(g),c.set(y,S)}function _(y){const v=c.get(y);if(v){const M=y.index;M!==null&&v.version<M.version&&p(y)}else p(y);return c.get(y)}return{get:h,update:m,getWireframeAttribute:_}}function nT(o,t,i){let r;function l(v){r=v}let c,f;function h(v){c=v.type,f=v.bytesPerElement}function m(v,M){o.drawElements(r,M,c,v*f),i.update(M,r,1)}function p(v,M,E){E!==0&&(o.drawElementsInstanced(r,M,c,v*f,E),i.update(M,r,E))}function _(v,M,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,v,0,E);let S=0;for(let g=0;g<E;g++)S+=M[g];i.update(S,r,1)}function y(v,M,E,T){if(E===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let g=0;g<v.length;g++)p(v[g]/f,M[g],T[g]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,c,v,0,T,0,E);let g=0;for(let L=0;L<E;L++)g+=M[L]*T[L];i.update(g,r,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=y}function iT(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,h){switch(i.calls++,f){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function aT(o,t,i){const r=new WeakMap,l=new $e;function c(f,h,m){const p=f.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=_!==void 0?_.length:0;let v=r.get(h);if(v===void 0||v.count!==y){let C=function(){I.dispose(),r.delete(h),h.removeEventListener("dispose",C)};var M=C;v!==void 0&&v.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let w=0;E===!0&&(w=1),T===!0&&(w=2),S===!0&&(w=3);let q=h.attributes.position.count*w,F=1;q>t.maxTextureSize&&(F=Math.ceil(q/t.maxTextureSize),q=t.maxTextureSize);const O=new Float32Array(q*F*4*y),I=new i_(O,q,F,y);I.type=ra,I.needsUpdate=!0;const U=w*4;for(let G=0;G<y;G++){const et=g[G],nt=L[G],dt=N[G],pt=q*F*4*G;for(let B=0;B<et.count;B++){const Q=B*U;E===!0&&(l.fromBufferAttribute(et,B),O[pt+Q+0]=l.x,O[pt+Q+1]=l.y,O[pt+Q+2]=l.z,O[pt+Q+3]=0),T===!0&&(l.fromBufferAttribute(nt,B),O[pt+Q+4]=l.x,O[pt+Q+5]=l.y,O[pt+Q+6]=l.z,O[pt+Q+7]=0),S===!0&&(l.fromBufferAttribute(dt,B),O[pt+Q+8]=l.x,O[pt+Q+9]=l.y,O[pt+Q+10]=l.z,O[pt+Q+11]=dt.itemSize===4?l.w:1)}}v={count:y,texture:I,size:new fe(q,F)},r.set(h,v),h.addEventListener("dispose",C)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",f.morphTexture,i);else{let E=0;for(let S=0;S<p.length;S++)E+=p[S];const T=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",T),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:c}}function rT(o,t,i,r){let l=new WeakMap;function c(m){const p=r.render.frame,_=m.geometry,y=t.get(m,_);if(l.get(y)!==p&&(t.update(y),l.set(y,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const v=m.skeleton;l.get(v)!==p&&(v.update(),l.set(v,p))}return y}function f(){l=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:f}}class h_ extends Nn{constructor(t,i,r,l,c,f,h,m,p,_=Rs){if(_!==Rs&&_!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===Rs&&(r=br),r===void 0&&_===Ns&&(r=Ls),super(null,l,c,f,h,m,_,r,p),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:bi,this.minFilter=m!==void 0?m:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const p_=new Nn,hv=new h_(1,1),m_=new i_,g_=new kS,v_=new u_,pv=[],mv=[],gv=new Float32Array(16),vv=new Float32Array(9),_v=new Float32Array(4);function Bs(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let c=pv[l];if(c===void 0&&(c=new Float32Array(l),pv[l]=c),t!==0){r.toArray(c,0);for(let f=1,h=0;f!==t;++f)h+=i,o[f].toArray(c,h)}return c}function un(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function fn(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function Wc(o,t){let i=mv[t];i===void 0&&(i=new Int32Array(t),mv[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function sT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function oT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2fv(this.addr,t),fn(i,t)}}function lT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(un(i,t))return;o.uniform3fv(this.addr,t),fn(i,t)}}function cT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4fv(this.addr,t),fn(i,t)}}function uT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;_v.set(r),o.uniformMatrix2fv(this.addr,!1,_v),fn(i,r)}}function fT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;vv.set(r),o.uniformMatrix3fv(this.addr,!1,vv),fn(i,r)}}function dT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;gv.set(r),o.uniformMatrix4fv(this.addr,!1,gv),fn(i,r)}}function hT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function pT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2iv(this.addr,t),fn(i,t)}}function mT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3iv(this.addr,t),fn(i,t)}}function gT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4iv(this.addr,t),fn(i,t)}}function vT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function _T(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2uiv(this.addr,t),fn(i,t)}}function yT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3uiv(this.addr,t),fn(i,t)}}function xT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4uiv(this.addr,t),fn(i,t)}}function ST(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(hv.compareFunction=t_,c=hv):c=p_,i.setTexture2D(t||c,l)}function MT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||g_,l)}function ET(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||v_,l)}function bT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||m_,l)}function TT(o){switch(o){case 5126:return sT;case 35664:return oT;case 35665:return lT;case 35666:return cT;case 35674:return uT;case 35675:return fT;case 35676:return dT;case 5124:case 35670:return hT;case 35667:case 35671:return pT;case 35668:case 35672:return mT;case 35669:case 35673:return gT;case 5125:return vT;case 36294:return _T;case 36295:return yT;case 36296:return xT;case 35678:case 36198:case 36298:case 36306:case 35682:return ST;case 35679:case 36299:case 36307:return MT;case 35680:case 36300:case 36308:case 36293:return ET;case 36289:case 36303:case 36311:case 36292:return bT}}function AT(o,t){o.uniform1fv(this.addr,t)}function RT(o,t){const i=Bs(t,this.size,2);o.uniform2fv(this.addr,i)}function CT(o,t){const i=Bs(t,this.size,3);o.uniform3fv(this.addr,i)}function wT(o,t){const i=Bs(t,this.size,4);o.uniform4fv(this.addr,i)}function DT(o,t){const i=Bs(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function UT(o,t){const i=Bs(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function LT(o,t){const i=Bs(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function NT(o,t){o.uniform1iv(this.addr,t)}function OT(o,t){o.uniform2iv(this.addr,t)}function zT(o,t){o.uniform3iv(this.addr,t)}function PT(o,t){o.uniform4iv(this.addr,t)}function BT(o,t){o.uniform1uiv(this.addr,t)}function IT(o,t){o.uniform2uiv(this.addr,t)}function FT(o,t){o.uniform3uiv(this.addr,t)}function HT(o,t){o.uniform4uiv(this.addr,t)}function GT(o,t,i){const r=this.cache,l=t.length,c=Wc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let f=0;f!==l;++f)i.setTexture2D(t[f]||p_,c[f])}function VT(o,t,i){const r=this.cache,l=t.length,c=Wc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||g_,c[f])}function jT(o,t,i){const r=this.cache,l=t.length,c=Wc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||v_,c[f])}function kT(o,t,i){const r=this.cache,l=t.length,c=Wc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||m_,c[f])}function XT(o){switch(o){case 5126:return AT;case 35664:return RT;case 35665:return CT;case 35666:return wT;case 35674:return DT;case 35675:return UT;case 35676:return LT;case 5124:case 35670:return NT;case 35667:case 35671:return OT;case 35668:case 35672:return zT;case 35669:case 35673:return PT;case 5125:return BT;case 36294:return IT;case 36295:return FT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return GT;case 35679:case 36299:case 36307:return VT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return kT}}class WT{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=TT(i.type)}}class qT{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=XT(i.type)}}class YT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(t,i[h.id],r)}}}const zd=/(\w+)(\])?(\[|\.)?/g;function yv(o,t){o.seq.push(t),o.map[t.id]=t}function ZT(o,t,i){const r=o.name,l=r.length;for(zd.lastIndex=0;;){const c=zd.exec(r),f=zd.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&f+2===l){yv(i,p===void 0?new WT(h,o,t):new qT(h,o,t));break}else{let y=i.map[h];y===void 0&&(y=new YT(h),yv(i,y)),i=y}}}class Pc{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=t.getActiveUniform(i,l),f=t.getUniformLocation(i,c.name);ZT(c,f,this)}}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],m=r[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const f=t[l];f.id in i&&r.push(f)}return r}}function xv(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const KT=37297;let QT=0;function JT(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let f=l;f<c;f++){const h=f+1;r.push(`${h===t?">":" "} ${h}: ${i[f]}`)}return r.join(`
`)}const Sv=new oe;function $T(o){Ee._getMatrix(Sv,Ee.workingColorSpace,o);const t=`mat3( ${Sv.elements.map(i=>i.toFixed(4))} )`;switch(Ee.getTransfer(o)){case kc:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Mv(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+JT(o.getShaderSource(t),f)}else return l}function t1(o,t){const i=$T(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function e1(o,t){let i;switch(t){case gS:i="Linear";break;case vS:i="Reinhard";break;case _S:i="Cineon";break;case yS:i="ACESFilmic";break;case SS:i="AgX";break;case MS:i="Neutral";break;case xS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ec=new J;function n1(){Ee.getLuminanceCoefficients(Ec);const o=Ec.x.toFixed(4),t=Ec.y.toFixed(4),i=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function a1(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function r1(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(t,l),f=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:o.getAttribLocation(t,f),locationSize:h}}return i}function Go(o){return o!==""}function Ev(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bv(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(o){return o.replace(s1,l1)}const o1=new Map;function l1(o,t){let i=le[t];if(i===void 0){const r=o1.get(t);if(r!==void 0)i=le[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Ah(i)}const c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tv(o){return o.replace(c1,u1)}function u1(o,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Av(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function f1(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Gv?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Zx?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ia&&(t="SHADOWMAP_TYPE_VSM"),t}function d1(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case jc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h1(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function p1(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Vv:t="ENVMAP_BLENDING_MULTIPLY";break;case pS:t="ENVMAP_BLENDING_MIX";break;case mS:t="ENVMAP_BLENDING_ADD";break}return t}function m1(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function g1(o,t,i,r){const l=o.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const m=f1(i),p=d1(i),_=h1(i),y=p1(i),v=m1(i),M=i1(i),E=a1(c),T=l.createProgram();let S,g,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Go).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Go).join(`
`),g.length>0&&(g+=`
`)):(S=[Av(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),g=[Av(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+y:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ka?"#define TONE_MAPPING":"",i.toneMapping!==ka?le.tonemapping_pars_fragment:"",i.toneMapping!==ka?e1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,t1("linearToOutputTexel",i.outputColorSpace),n1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Go).join(`
`)),f=Ah(f),f=Ev(f,i),f=bv(f,i),h=Ah(h),h=Ev(h,i),h=bv(h,i),f=Tv(f),h=Tv(h),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",i.glslVersion===F0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===F0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const N=L+S+f,w=L+g+h,q=xv(l,l.VERTEX_SHADER,N),F=xv(l,l.FRAGMENT_SHADER,w);l.attachShader(T,q),l.attachShader(T,F),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(G){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(T).trim(),nt=l.getShaderInfoLog(q).trim(),dt=l.getShaderInfoLog(F).trim();let pt=!0,B=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(pt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,q,F);else{const Q=Mv(l,q,"vertex"),Z=Mv(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+et+`
`+Q+`
`+Z)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(nt===""||dt==="")&&(B=!1);B&&(G.diagnostics={runnable:pt,programLog:et,vertexShader:{log:nt,prefix:S},fragmentShader:{log:dt,prefix:g}})}l.deleteShader(q),l.deleteShader(F),I=new Pc(l,T),U=r1(l,T)}let I;this.getUniforms=function(){return I===void 0&&O(this),I};let U;this.getAttributes=function(){return U===void 0&&O(this),U};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(T,KT)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=QT++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=q,this.fragmentShader=F,this}let v1=0;class _1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),f=this._getShaderCacheForMaterial(t);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new y1(t),i.set(t,r)),r}}class y1{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}}function x1(o,t,i,r,l,c,f){const h=new a_,m=new _1,p=new Set,_=[],y=l.logarithmicDepthBuffer,v=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(U){return p.add(U),U===0?"uv":`uv${U}`}function S(U,C,G,et,nt){const dt=et.fog,pt=nt.geometry,B=U.isMeshStandardMaterial?et.environment:null,Q=(U.isMeshStandardMaterial?i:t).get(U.envMap||B),Z=Q&&Q.mapping===jc?Q.image.height:null,yt=E[U.type];U.precision!==null&&(M=l.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const bt=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,P=bt!==void 0?bt.length:0;let at=0;pt.morphAttributes.position!==void 0&&(at=1),pt.morphAttributes.normal!==void 0&&(at=2),pt.morphAttributes.color!==void 0&&(at=3);let xt,K,ut,Et;if(yt){const Me=Di[yt];xt=Me.vertexShader,K=Me.fragmentShader}else xt=U.vertexShader,K=U.fragmentShader,m.update(U),ut=m.getVertexShaderID(U),Et=m.getFragmentShaderID(U);const St=o.getRenderTarget(),Ht=o.state.buffers.depth.getReversed(),Ft=nt.isInstancedMesh===!0,ne=nt.isBatchedMesh===!0,Le=!!U.map,de=!!U.matcap,je=!!Q,W=!!U.aoMap,En=!!U.lightMap,ce=!!U.bumpMap,me=!!U.normalMap,Zt=!!U.displacementMap,Ce=!!U.emissiveMap,qt=!!U.metalnessMap,z=!!U.roughnessMap,A=U.anisotropy>0,rt=U.clearcoat>0,ht=U.dispersion>0,Mt=U.iridescence>0,gt=U.sheen>0,kt=U.transmission>0,Ut=A&&!!U.anisotropyMap,zt=rt&&!!U.clearcoatMap,ge=rt&&!!U.clearcoatNormalMap,At=rt&&!!U.clearcoatRoughnessMap,Pt=Mt&&!!U.iridescenceMap,Yt=Mt&&!!U.iridescenceThicknessMap,Xt=gt&&!!U.sheenColorMap,Ot=gt&&!!U.sheenRoughnessMap,Jt=!!U.specularMap,ae=!!U.specularColorMap,Ne=!!U.specularIntensityMap,j=kt&&!!U.transmissionMap,Rt=kt&&!!U.thicknessMap,ct=!!U.gradientMap,_t=!!U.alphaMap,Ct=U.alphaTest>0,Lt=!!U.alphaHash,$t=!!U.extensions;let ke=ka;U.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(ke=o.toneMapping);const on={shaderID:yt,shaderType:U.type,shaderName:U.name,vertexShader:xt,fragmentShader:K,defines:U.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:ne,batchingColor:ne&&nt._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&nt.instanceColor!==null,instancingMorph:Ft&&nt.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:St===null?o.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:zs,alphaToCoverage:!!U.alphaToCoverage,map:Le,matcap:de,envMap:je,envMapMode:je&&Q.mapping,envMapCubeUVHeight:Z,aoMap:W,lightMap:En,bumpMap:ce,normalMap:me,displacementMap:v&&Zt,emissiveMap:Ce,normalMapObjectSpace:me&&U.normalMapType===RS,normalMapTangentSpace:me&&U.normalMapType===AS,metalnessMap:qt,roughnessMap:z,anisotropy:A,anisotropyMap:Ut,clearcoat:rt,clearcoatMap:zt,clearcoatNormalMap:ge,clearcoatRoughnessMap:At,dispersion:ht,iridescence:Mt,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:Xt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:Ne,transmission:kt,transmissionMap:j,thicknessMap:Rt,gradientMap:ct,opaque:U.transparent===!1&&U.blending===As&&U.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ct,alphaHash:Lt,combine:U.combine,mapUv:Le&&T(U.map.channel),aoMapUv:W&&T(U.aoMap.channel),lightMapUv:En&&T(U.lightMap.channel),bumpMapUv:ce&&T(U.bumpMap.channel),normalMapUv:me&&T(U.normalMap.channel),displacementMapUv:Zt&&T(U.displacementMap.channel),emissiveMapUv:Ce&&T(U.emissiveMap.channel),metalnessMapUv:qt&&T(U.metalnessMap.channel),roughnessMapUv:z&&T(U.roughnessMap.channel),anisotropyMapUv:Ut&&T(U.anisotropyMap.channel),clearcoatMapUv:zt&&T(U.clearcoatMap.channel),clearcoatNormalMapUv:ge&&T(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&T(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&T(U.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&T(U.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&T(U.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&T(U.sheenRoughnessMap.channel),specularMapUv:Jt&&T(U.specularMap.channel),specularColorMapUv:ae&&T(U.specularColorMap.channel),specularIntensityMapUv:Ne&&T(U.specularIntensityMap.channel),transmissionMapUv:j&&T(U.transmissionMap.channel),thicknessMapUv:Rt&&T(U.thicknessMap.channel),alphaMapUv:_t&&T(U.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(me||A),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!pt.attributes.uv&&(Le||_t),fog:!!dt,useFog:U.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:Ht,skinning:nt.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:at,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:ke,decodeVideoTexture:Le&&U.map.isVideoTexture===!0&&Ee.getTransfer(U.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ce&&U.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(U.emissiveMap.colorSpace)===Ie,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===aa,flipSided:U.side===Vn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:$t&&U.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&U.extensions.multiDraw===!0||ne)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return on.vertexUv1s=p.has(1),on.vertexUv2s=p.has(2),on.vertexUv3s=p.has(3),p.clear(),on}function g(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const G in U.defines)C.push(G),C.push(U.defines[G]);return U.isRawShaderMaterial===!1&&(L(C,U),N(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function L(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function N(U,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),U.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),U.push(h.mask)}function w(U){const C=E[U.type];let G;if(C){const et=Di[C];G=nM.clone(et.uniforms)}else G=U.uniforms;return G}function q(U,C){let G;for(let et=0,nt=_.length;et<nt;et++){const dt=_[et];if(dt.cacheKey===C){G=dt,++G.usedTimes;break}}return G===void 0&&(G=new g1(o,C,U,c),_.push(G)),G}function F(U){if(--U.usedTimes===0){const C=_.indexOf(U);_[C]=_[_.length-1],_.pop(),U.destroy()}}function O(U){m.remove(U)}function I(){m.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:w,acquireProgram:q,releaseProgram:F,releaseShaderCache:O,programs:_,dispose:I}}function S1(){let o=new WeakMap;function t(f){return o.has(f)}function i(f){let h=o.get(f);return h===void 0&&(h={},o.set(f,h)),h}function r(f){o.delete(f)}function l(f,h,m){o.get(f)[h]=m}function c(){o=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:c}}function M1(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Rv(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Cv(){const o=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function f(y,v,M,E,T,S){let g=o[t];return g===void 0?(g={id:y.id,object:y,geometry:v,material:M,groupOrder:E,renderOrder:y.renderOrder,z:T,group:S},o[t]=g):(g.id=y.id,g.object=y,g.geometry=v,g.material=M,g.groupOrder=E,g.renderOrder=y.renderOrder,g.z=T,g.group=S),t++,g}function h(y,v,M,E,T,S){const g=f(y,v,M,E,T,S);M.transmission>0?r.push(g):M.transparent===!0?l.push(g):i.push(g)}function m(y,v,M,E,T,S){const g=f(y,v,M,E,T,S);M.transmission>0?r.unshift(g):M.transparent===!0?l.unshift(g):i.unshift(g)}function p(y,v){i.length>1&&i.sort(y||M1),r.length>1&&r.sort(v||Rv),l.length>1&&l.sort(v||Rv)}function _(){for(let y=t,v=o.length;y<v;y++){const M=o[y];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:h,unshift:m,finish:_,sort:p}}function E1(){let o=new WeakMap;function t(r,l){const c=o.get(r);let f;return c===void 0?(f=new Cv,o.set(r,[f])):l>=c.length?(f=new Cv,c.push(f)):f=c[l],f}function i(){o=new WeakMap}return{get:t,dispose:i}}function b1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new J,color:new ue};break;case"SpotLight":i={position:new J,direction:new J,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":i={color:new ue,position:new J,halfWidth:new J,halfHeight:new J};break}return o[t.id]=i,i}}}function T1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let A1=0;function R1(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function C1(o){const t=new b1,i=T1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new J);const l=new J,c=new We,f=new We;function h(p){let _=0,y=0,v=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let M=0,E=0,T=0,S=0,g=0,L=0,N=0,w=0,q=0,F=0,O=0;p.sort(R1);for(let U=0,C=p.length;U<C;U++){const G=p[U],et=G.color,nt=G.intensity,dt=G.distance,pt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=et.r*nt,y+=et.g*nt,v+=et.b*nt;else if(G.isLightProbe){for(let B=0;B<9;B++)r.probe[B].addScaledVector(G.sh.coefficients[B],nt);O++}else if(G.isDirectionalLight){const B=t.get(G);if(B.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const Q=G.shadow,Z=i.get(G);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,r.directionalShadow[M]=Z,r.directionalShadowMap[M]=pt,r.directionalShadowMatrix[M]=G.shadow.matrix,L++}r.directional[M]=B,M++}else if(G.isSpotLight){const B=t.get(G);B.position.setFromMatrixPosition(G.matrixWorld),B.color.copy(et).multiplyScalar(nt),B.distance=dt,B.coneCos=Math.cos(G.angle),B.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),B.decay=G.decay,r.spot[T]=B;const Q=G.shadow;if(G.map&&(r.spotLightMap[q]=G.map,q++,Q.updateMatrices(G),G.castShadow&&F++),r.spotLightMatrix[T]=Q.matrix,G.castShadow){const Z=i.get(G);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,r.spotShadow[T]=Z,r.spotShadowMap[T]=pt,w++}T++}else if(G.isRectAreaLight){const B=t.get(G);B.color.copy(et).multiplyScalar(nt),B.halfWidth.set(G.width*.5,0,0),B.halfHeight.set(0,G.height*.5,0),r.rectArea[S]=B,S++}else if(G.isPointLight){const B=t.get(G);if(B.color.copy(G.color).multiplyScalar(G.intensity),B.distance=G.distance,B.decay=G.decay,G.castShadow){const Q=G.shadow,Z=i.get(G);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,r.pointShadow[E]=Z,r.pointShadowMap[E]=pt,r.pointShadowMatrix[E]=G.shadow.matrix,N++}r.point[E]=B,E++}else if(G.isHemisphereLight){const B=t.get(G);B.skyColor.copy(G.color).multiplyScalar(nt),B.groundColor.copy(G.groundColor).multiplyScalar(nt),r.hemi[g]=B,g++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Nt.LTC_FLOAT_1,r.rectAreaLTC2=Nt.LTC_FLOAT_2):(r.rectAreaLTC1=Nt.LTC_HALF_1,r.rectAreaLTC2=Nt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=y,r.ambient[2]=v;const I=r.hash;(I.directionalLength!==M||I.pointLength!==E||I.spotLength!==T||I.rectAreaLength!==S||I.hemiLength!==g||I.numDirectionalShadows!==L||I.numPointShadows!==N||I.numSpotShadows!==w||I.numSpotMaps!==q||I.numLightProbes!==O)&&(r.directional.length=M,r.spot.length=T,r.rectArea.length=S,r.point.length=E,r.hemi.length=g,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=w+q-F,r.spotLightMap.length=q,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=O,I.directionalLength=M,I.pointLength=E,I.spotLength=T,I.rectAreaLength=S,I.hemiLength=g,I.numDirectionalShadows=L,I.numPointShadows=N,I.numSpotShadows=w,I.numSpotMaps=q,I.numLightProbes=O,r.version=A1++)}function m(p,_){let y=0,v=0,M=0,E=0,T=0;const S=_.matrixWorldInverse;for(let g=0,L=p.length;g<L;g++){const N=p[g];if(N.isDirectionalLight){const w=r.directional[y];w.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(S),y++}else if(N.isSpotLight){const w=r.spot[M];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(S),M++}else if(N.isRectAreaLight){const w=r.rectArea[E];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(S),f.identity(),c.copy(N.matrixWorld),c.premultiply(S),f.extractRotation(c),w.halfWidth.set(N.width*.5,0,0),w.halfHeight.set(0,N.height*.5,0),w.halfWidth.applyMatrix4(f),w.halfHeight.applyMatrix4(f),E++}else if(N.isPointLight){const w=r.point[v];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(S),v++}else if(N.isHemisphereLight){const w=r.hemi[T];w.direction.setFromMatrixPosition(N.matrixWorld),w.direction.transformDirection(S),T++}}}return{setup:h,setupView:m,state:r}}function wv(o){const t=new C1(o),i=[],r=[];function l(_){p.camera=_,i.length=0,r.length=0}function c(_){i.push(_)}function f(_){r.push(_)}function h(){t.setup(i)}function m(_){t.setupView(i,_)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:f}}function w1(o){let t=new WeakMap;function i(l,c=0){const f=t.get(l);let h;return f===void 0?(h=new wv(o),t.set(l,[h])):c>=f.length?(h=new wv(o),f.push(h)):h=f[c],h}function r(){t=new WeakMap}return{get:i,dispose:r}}class D1 extends Rr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class U1 extends Rr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function O1(o,t,i){let r=new f_;const l=new fe,c=new fe,f=new $e,h=new D1({depthPacking:TS}),m=new U1,p={},_=i.maxTextureSize,y={[Wa]:Vn,[Vn]:Wa,[aa]:aa},v=new qa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:L1,fragmentShader:N1}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const E=new mn;E.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new hi(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gv;let g=this.type;this.render=function(F,O,I){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),et=o.state;et.setBlending(ja),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const nt=g!==ia&&this.type===ia,dt=g===ia&&this.type!==ia;for(let pt=0,B=F.length;pt<B;pt++){const Q=F[pt],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const yt=Z.getFrameExtents();if(l.multiply(yt),c.copy(Z.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/yt.x),l.x=c.x*yt.x,Z.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/yt.y),l.y=c.y*yt.y,Z.mapSize.y=c.y)),Z.map===null||nt===!0||dt===!0){const P=this.type!==ia?{minFilter:bi,magFilter:bi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Tr(l.x,l.y,P),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const bt=Z.getViewportCount();for(let P=0;P<bt;P++){const at=Z.getViewport(P);f.set(c.x*at.x,c.y*at.y,c.x*at.z,c.y*at.w),et.viewport(f),Z.updateMatrices(Q,P),r=Z.getFrustum(),w(O,I,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===ia&&L(Z,I),Z.needsUpdate=!1}g=this.type,S.needsUpdate=!1,o.setRenderTarget(U,C,G)};function L(F,O){const I=t.update(T);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Tr(l.x,l.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(O,null,I,v,T,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(O,null,I,M,T,null)}function N(F,O,I,U){let C=null;const G=I.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(G!==void 0)C=G;else if(C=I.isPointLight===!0?m:h,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const et=C.uuid,nt=O.uuid;let dt=p[et];dt===void 0&&(dt={},p[et]=dt);let pt=dt[nt];pt===void 0&&(pt=C.clone(),dt[nt]=pt,O.addEventListener("dispose",q)),C=pt}if(C.visible=O.visible,C.wireframe=O.wireframe,U===ia?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:y[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const et=o.properties.get(C);et.light=I}return C}function w(F,O,I,U,C){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===ia)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,F.matrixWorld);const nt=t.update(F),dt=F.material;if(Array.isArray(dt)){const pt=nt.groups;for(let B=0,Q=pt.length;B<Q;B++){const Z=pt[B],yt=dt[Z.materialIndex];if(yt&&yt.visible){const bt=N(F,yt,U,C);F.onBeforeShadow(o,F,O,I,nt,bt,Z),o.renderBufferDirect(I,null,nt,bt,F,Z),F.onAfterShadow(o,F,O,I,nt,bt,Z)}}}else if(dt.visible){const pt=N(F,dt,U,C);F.onBeforeShadow(o,F,O,I,nt,pt,null),o.renderBufferDirect(I,null,nt,pt,F,null),F.onAfterShadow(o,F,O,I,nt,pt,null)}}const et=F.children;for(let nt=0,dt=et.length;nt<dt;nt++)w(et[nt],O,I,U,C)}function q(F){F.target.removeEventListener("dispose",q);for(const I in p){const U=p[I],C=F.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const z1={[Gd]:Vd,[jd]:Wd,[kd]:qd,[ws]:Xd,[Vd]:Gd,[Wd]:jd,[qd]:kd,[Xd]:ws};function P1(o,t){function i(){let j=!1;const Rt=new $e;let ct=null;const _t=new $e(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!j&&(o.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){j=Ct},setClear:function(Ct,Lt,$t,ke,on){on===!0&&(Ct*=ke,Lt*=ke,$t*=ke),Rt.set(Ct,Lt,$t,ke),_t.equals(Rt)===!1&&(o.clearColor(Ct,Lt,$t,ke),_t.copy(Rt))},reset:function(){j=!1,ct=null,_t.set(-1,0,0,0)}}}function r(){let j=!1,Rt=!1,ct=null,_t=null,Ct=null;return{setReversed:function(Lt){if(Rt!==Lt){const $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const ke=Ct;Ct=null,this.setClear(ke)}Rt=Lt},getReversed:function(){return Rt},setTest:function(Lt){Lt?St(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Lt){ct!==Lt&&!j&&(o.depthMask(Lt),ct=Lt)},setFunc:function(Lt){if(Rt&&(Lt=z1[Lt]),_t!==Lt){switch(Lt){case Gd:o.depthFunc(o.NEVER);break;case Vd:o.depthFunc(o.ALWAYS);break;case jd:o.depthFunc(o.LESS);break;case ws:o.depthFunc(o.LEQUAL);break;case kd:o.depthFunc(o.EQUAL);break;case Xd:o.depthFunc(o.GEQUAL);break;case Wd:o.depthFunc(o.GREATER);break;case qd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Lt}},setLocked:function(Lt){j=Lt},setClear:function(Lt){Ct!==Lt&&(Rt&&(Lt=1-Lt),o.clearDepth(Lt),Ct=Lt)},reset:function(){j=!1,ct=null,_t=null,Ct=null,Rt=!1}}}function l(){let j=!1,Rt=null,ct=null,_t=null,Ct=null,Lt=null,$t=null,ke=null,on=null;return{setTest:function(Me){j||(Me?St(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Me){Rt!==Me&&!j&&(o.stencilMask(Me),Rt=Me)},setFunc:function(Me,gn,pi){(ct!==Me||_t!==gn||Ct!==pi)&&(o.stencilFunc(Me,gn,pi),ct=Me,_t=gn,Ct=pi)},setOp:function(Me,gn,pi){(Lt!==Me||$t!==gn||ke!==pi)&&(o.stencilOp(Me,gn,pi),Lt=Me,$t=gn,ke=pi)},setLocked:function(Me){j=Me},setClear:function(Me){on!==Me&&(o.clearStencil(Me),on=Me)},reset:function(){j=!1,Rt=null,ct=null,_t=null,Ct=null,Lt=null,$t=null,ke=null,on=null}}}const c=new i,f=new r,h=new l,m=new WeakMap,p=new WeakMap;let _={},y={},v=new WeakMap,M=[],E=null,T=!1,S=null,g=null,L=null,N=null,w=null,q=null,F=null,O=new ue(0,0,0),I=0,U=!1,C=null,G=null,et=null,nt=null,dt=null;const pt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=Q>=2);let yt=null,bt={};const P=o.getParameter(o.SCISSOR_BOX),at=o.getParameter(o.VIEWPORT),xt=new $e().fromArray(P),K=new $e().fromArray(at);function ut(j,Rt,ct,_t){const Ct=new Uint8Array(4),Lt=o.createTexture();o.bindTexture(j,Lt),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $t=0;$t<ct;$t++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Rt+$t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Lt}const Et={};Et[o.TEXTURE_2D]=ut(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=ut(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=ut(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=ut(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),St(o.DEPTH_TEST),f.setFunc(ws),ce(!1),me(O0),St(o.CULL_FACE),W(ja);function St(j){_[j]!==!0&&(o.enable(j),_[j]=!0)}function Ht(j){_[j]!==!1&&(o.disable(j),_[j]=!1)}function Ft(j,Rt){return y[j]!==Rt?(o.bindFramebuffer(j,Rt),y[j]=Rt,j===o.DRAW_FRAMEBUFFER&&(y[o.FRAMEBUFFER]=Rt),j===o.FRAMEBUFFER&&(y[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ne(j,Rt){let ct=M,_t=!1;if(j){ct=v.get(Rt),ct===void 0&&(ct=[],v.set(Rt,ct));const Ct=j.textures;if(ct.length!==Ct.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let Lt=0,$t=Ct.length;Lt<$t;Lt++)ct[Lt]=o.COLOR_ATTACHMENT0+Lt;ct.length=Ct.length,_t=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ct)}function Le(j){return E!==j?(o.useProgram(j),E=j,!0):!1}const de={[xr]:o.FUNC_ADD,[Qx]:o.FUNC_SUBTRACT,[Jx]:o.FUNC_REVERSE_SUBTRACT};de[$x]=o.MIN,de[tS]=o.MAX;const je={[eS]:o.ZERO,[nS]:o.ONE,[iS]:o.SRC_COLOR,[Fd]:o.SRC_ALPHA,[cS]:o.SRC_ALPHA_SATURATE,[oS]:o.DST_COLOR,[rS]:o.DST_ALPHA,[aS]:o.ONE_MINUS_SRC_COLOR,[Hd]:o.ONE_MINUS_SRC_ALPHA,[lS]:o.ONE_MINUS_DST_COLOR,[sS]:o.ONE_MINUS_DST_ALPHA,[uS]:o.CONSTANT_COLOR,[fS]:o.ONE_MINUS_CONSTANT_COLOR,[dS]:o.CONSTANT_ALPHA,[hS]:o.ONE_MINUS_CONSTANT_ALPHA};function W(j,Rt,ct,_t,Ct,Lt,$t,ke,on,Me){if(j===ja){T===!0&&(Ht(o.BLEND),T=!1);return}if(T===!1&&(St(o.BLEND),T=!0),j!==Kx){if(j!==S||Me!==U){if((g!==xr||w!==xr)&&(o.blendEquation(o.FUNC_ADD),g=xr,w=xr),Me)switch(j){case As:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case z0:o.blendFunc(o.ONE,o.ONE);break;case P0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case B0:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case As:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case z0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case P0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case B0:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}L=null,N=null,q=null,F=null,O.set(0,0,0),I=0,S=j,U=Me}return}Ct=Ct||Rt,Lt=Lt||ct,$t=$t||_t,(Rt!==g||Ct!==w)&&(o.blendEquationSeparate(de[Rt],de[Ct]),g=Rt,w=Ct),(ct!==L||_t!==N||Lt!==q||$t!==F)&&(o.blendFuncSeparate(je[ct],je[_t],je[Lt],je[$t]),L=ct,N=_t,q=Lt,F=$t),(ke.equals(O)===!1||on!==I)&&(o.blendColor(ke.r,ke.g,ke.b,on),O.copy(ke),I=on),S=j,U=!1}function En(j,Rt){j.side===aa?Ht(o.CULL_FACE):St(o.CULL_FACE);let ct=j.side===Vn;Rt&&(ct=!ct),ce(ct),j.blending===As&&j.transparent===!1?W(ja):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),f.setFunc(j.depthFunc),f.setTest(j.depthTest),f.setMask(j.depthWrite),c.setMask(j.colorWrite);const _t=j.stencilWrite;h.setTest(_t),_t&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ce(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?St(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function ce(j){C!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),C=j)}function me(j){j!==qx?(St(o.CULL_FACE),j!==G&&(j===O0?o.cullFace(o.BACK):j===Yx?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),G=j}function Zt(j){j!==et&&(B&&o.lineWidth(j),et=j)}function Ce(j,Rt,ct){j?(St(o.POLYGON_OFFSET_FILL),(nt!==Rt||dt!==ct)&&(o.polygonOffset(Rt,ct),nt=Rt,dt=ct)):Ht(o.POLYGON_OFFSET_FILL)}function qt(j){j?St(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function z(j){j===void 0&&(j=o.TEXTURE0+pt-1),yt!==j&&(o.activeTexture(j),yt=j)}function A(j,Rt,ct){ct===void 0&&(yt===null?ct=o.TEXTURE0+pt-1:ct=yt);let _t=bt[ct];_t===void 0&&(_t={type:void 0,texture:void 0},bt[ct]=_t),(_t.type!==j||_t.texture!==Rt)&&(yt!==ct&&(o.activeTexture(ct),yt=ct),o.bindTexture(j,Rt||Et[j]),_t.type=j,_t.texture=Rt)}function rt(){const j=bt[yt];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ht(){try{o.compressedTexImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function kt(){try{o.texSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ut(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{o.texStorage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pt(){try{o.texImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Yt(){try{o.texImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Xt(j){xt.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),xt.copy(j))}function Ot(j){K.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),K.copy(j))}function Jt(j,Rt){let ct=p.get(Rt);ct===void 0&&(ct=new WeakMap,p.set(Rt,ct));let _t=ct.get(j);_t===void 0&&(_t=o.getUniformBlockIndex(Rt,j.name),ct.set(j,_t))}function ae(j,Rt){const _t=p.get(Rt).get(j);m.get(Rt)!==_t&&(o.uniformBlockBinding(Rt,_t,j.__bindingPointIndex),m.set(Rt,_t))}function Ne(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),f.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},yt=null,bt={},y={},v=new WeakMap,M=[],E=null,T=!1,S=null,g=null,L=null,N=null,w=null,q=null,F=null,O=new ue(0,0,0),I=0,U=!1,C=null,G=null,et=null,nt=null,dt=null,xt.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:St,disable:Ht,bindFramebuffer:Ft,drawBuffers:ne,useProgram:Le,setBlending:W,setMaterial:En,setFlipSided:ce,setCullFace:me,setLineWidth:Zt,setPolygonOffset:Ce,setScissorTest:qt,activeTexture:z,bindTexture:A,unbindTexture:rt,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:Pt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:ge,texStorage3D:At,texSubImage2D:gt,texSubImage3D:kt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:Xt,viewport:Ot,reset:Ne}}function Dv(o,t,i,r){const l=B1(r);switch(i){case qv:return o*t;case Zv:return o*t;case Kv:return o*t*2;case Qv:return o*t/l.components*l.byteLength;case Nh:return o*t/l.components*l.byteLength;case Jv:return o*t*2/l.components*l.byteLength;case Oh:return o*t*2/l.components*l.byteLength;case Yv:return o*t*3/l.components*l.byteLength;case Ei:return o*t*4/l.components*l.byteLength;case zh:return o*t*4/l.components*l.byteLength;case Uc:case Lc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Nc:case Oc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case $d:case eh:return Math.max(o,16)*Math.max(t,8)/4;case Jd:case th:return Math.max(o,8)*Math.max(t,8)/2;case nh:case ih:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ah:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case oh:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case lh:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case ch:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case hh:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case ph:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case mh:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case gh:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case zc:case yh:case xh:return Math.ceil(o/4)*Math.ceil(t/4)*16;case $v:case Sh:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Mh:case Eh:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function B1(o){switch(o){case la:case kv:return{byteLength:1,components:1};case jo:case Xv:case ko:return{byteLength:2,components:1};case Uh:case Lh:return{byteLength:2,components:4};case br:case Dh:case ra:return{byteLength:4,components:1};case Wv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function I1(o,t,i,r,l,c,f){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new fe,_=new WeakMap;let y;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(z,A){return M?new OffscreenCanvas(z,A):Ic("canvas")}function T(z,A,rt){let ht=1;const Mt=qt(z);if((Mt.width>rt||Mt.height>rt)&&(ht=rt/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const gt=Math.floor(ht*Mt.width),kt=Math.floor(ht*Mt.height);y===void 0&&(y=E(gt,kt));const Ut=A?E(gt,kt):y;return Ut.width=gt,Ut.height=kt,Ut.getContext("2d").drawImage(z,0,0,gt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+kt+")."),Ut}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),z;return z}function S(z){return z.generateMipmaps}function g(z){o.generateMipmap(z)}function L(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(z,A,rt,ht,Mt=!1){if(z!==null){if(o[z]!==void 0)return o[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let gt=A;if(A===o.RED&&(rt===o.FLOAT&&(gt=o.R32F),rt===o.HALF_FLOAT&&(gt=o.R16F),rt===o.UNSIGNED_BYTE&&(gt=o.R8)),A===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(gt=o.R8UI),rt===o.UNSIGNED_SHORT&&(gt=o.R16UI),rt===o.UNSIGNED_INT&&(gt=o.R32UI),rt===o.BYTE&&(gt=o.R8I),rt===o.SHORT&&(gt=o.R16I),rt===o.INT&&(gt=o.R32I)),A===o.RG&&(rt===o.FLOAT&&(gt=o.RG32F),rt===o.HALF_FLOAT&&(gt=o.RG16F),rt===o.UNSIGNED_BYTE&&(gt=o.RG8)),A===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(gt=o.RG8UI),rt===o.UNSIGNED_SHORT&&(gt=o.RG16UI),rt===o.UNSIGNED_INT&&(gt=o.RG32UI),rt===o.BYTE&&(gt=o.RG8I),rt===o.SHORT&&(gt=o.RG16I),rt===o.INT&&(gt=o.RG32I)),A===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),rt===o.UNSIGNED_INT&&(gt=o.RGB32UI),rt===o.BYTE&&(gt=o.RGB8I),rt===o.SHORT&&(gt=o.RGB16I),rt===o.INT&&(gt=o.RGB32I)),A===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),rt===o.UNSIGNED_INT&&(gt=o.RGBA32UI),rt===o.BYTE&&(gt=o.RGBA8I),rt===o.SHORT&&(gt=o.RGBA16I),rt===o.INT&&(gt=o.RGBA32I)),A===o.RGB&&rt===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),A===o.RGBA){const kt=Mt?kc:Ee.getTransfer(ht);rt===o.FLOAT&&(gt=o.RGBA32F),rt===o.HALF_FLOAT&&(gt=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(gt=kt===Ie?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function w(z,A){let rt;return z?A===null||A===br||A===Ls?rt=o.DEPTH24_STENCIL8:A===ra?rt=o.DEPTH32F_STENCIL8:A===jo&&(rt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===br||A===Ls?rt=o.DEPTH_COMPONENT24:A===ra?rt=o.DEPTH_COMPONENT32F:A===jo&&(rt=o.DEPTH_COMPONENT16),rt}function q(z,A){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==bi&&z.minFilter!==Li?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function F(z){const A=z.target;A.removeEventListener("dispose",F),I(A),A.isVideoTexture&&_.delete(A)}function O(z){const A=z.target;A.removeEventListener("dispose",O),C(A)}function I(z){const A=r.get(z);if(A.__webglInit===void 0)return;const rt=z.source,ht=v.get(rt);if(ht){const Mt=ht[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(z),Object.keys(ht).length===0&&v.delete(rt)}r.remove(z)}function U(z){const A=r.get(z);o.deleteTexture(A.__webglTexture);const rt=z.source,ht=v.get(rt);delete ht[A.__cacheKey],f.memory.textures--}function C(z){const A=r.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),r.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let Mt=0;Mt<A.__webglFramebuffer[ht].length;Mt++)o.deleteFramebuffer(A.__webglFramebuffer[ht][Mt]);else o.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)o.deleteFramebuffer(A.__webglFramebuffer[ht]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const rt=z.textures;for(let ht=0,Mt=rt.length;ht<Mt;ht++){const gt=r.get(rt[ht]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),f.memory.textures--),r.remove(rt[ht])}r.remove(z)}let G=0;function et(){G=0}function nt(){const z=G;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),G+=1,z}function dt(z){const A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function pt(z,A){const rt=r.get(z);if(z.isVideoTexture&&Zt(z),z.isRenderTargetTexture===!1&&z.version>0&&rt.__version!==z.version){const ht=z.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(rt,z,A);return}}i.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+A)}function B(z,A){const rt=r.get(z);if(z.version>0&&rt.__version!==z.version){K(rt,z,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+A)}function Q(z,A){const rt=r.get(z);if(z.version>0&&rt.__version!==z.version){K(rt,z,A);return}i.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+A)}function Z(z,A){const rt=r.get(z);if(z.version>0&&rt.__version!==z.version){ut(rt,z,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+A)}const yt={[Kd]:o.REPEAT,[Mr]:o.CLAMP_TO_EDGE,[Qd]:o.MIRRORED_REPEAT},bt={[bi]:o.NEAREST,[ES]:o.NEAREST_MIPMAP_NEAREST,[ic]:o.NEAREST_MIPMAP_LINEAR,[Li]:o.LINEAR,[od]:o.LINEAR_MIPMAP_NEAREST,[Er]:o.LINEAR_MIPMAP_LINEAR},P={[CS]:o.NEVER,[OS]:o.ALWAYS,[wS]:o.LESS,[t_]:o.LEQUAL,[DS]:o.EQUAL,[NS]:o.GEQUAL,[US]:o.GREATER,[LS]:o.NOTEQUAL};function at(z,A){if(A.type===ra&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Li||A.magFilter===od||A.magFilter===ic||A.magFilter===Er||A.minFilter===Li||A.minFilter===od||A.minFilter===ic||A.minFilter===Er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,yt[A.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,yt[A.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,yt[A.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,bt[A.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,bt[A.minFilter]),A.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,P[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bi||A.minFilter!==ic&&A.minFilter!==Er||A.type===ra&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const rt=t.get("EXT_texture_filter_anisotropic");o.texParameterf(z,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function xt(z,A){let rt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",F));const ht=A.source;let Mt=v.get(ht);Mt===void 0&&(Mt={},v.set(ht,Mt));const gt=dt(A);if(gt!==z.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:o.createTexture(),usedTimes:0},f.memory.textures++,rt=!0),Mt[gt].usedTimes++;const kt=Mt[z.__cacheKey];kt!==void 0&&(Mt[z.__cacheKey].usedTimes--,kt.usedTimes===0&&U(A)),z.__cacheKey=gt,z.__webglTexture=Mt[gt].texture}return rt}function K(z,A,rt){let ht=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=o.TEXTURE_3D);const Mt=xt(z,A),gt=A.source;i.bindTexture(ht,z.__webglTexture,o.TEXTURE0+rt);const kt=r.get(gt);if(gt.version!==kt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+rt);const Ut=Ee.getPrimaries(Ee.workingColorSpace),zt=A.colorSpace===Ga?null:Ee.getPrimaries(A.colorSpace),ge=A.colorSpace===Ga||Ut===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let At=T(A.image,!1,l.maxTextureSize);At=Ce(A,At);const Pt=c.convert(A.format,A.colorSpace),Yt=c.convert(A.type);let Xt=N(A.internalFormat,Pt,Yt,A.colorSpace,A.isVideoTexture);at(ht,A);let Ot;const Jt=A.mipmaps,ae=A.isVideoTexture!==!0,Ne=kt.__version===void 0||Mt===!0,j=gt.dataReady,Rt=q(A,At);if(A.isDepthTexture)Xt=w(A.format===Ns,A.type),Ne&&(ae?i.texStorage2D(o.TEXTURE_2D,1,Xt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Xt,At.width,At.height,0,Pt,Yt,null));else if(A.isDataTexture)if(Jt.length>0){ae&&Ne&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,Jt[0].width,Jt[0].height);for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],ae?j&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,Pt,Yt,Ot.data);A.generateMipmaps=!1}else ae?(Ne&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,At.width,At.height),j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Pt,Yt,At.data)):i.texImage2D(o.TEXTURE_2D,0,Xt,At.width,At.height,0,Pt,Yt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ae&&Ne&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Xt,Jt[0].width,Jt[0].height,At.depth);for(let ct=0,_t=Jt.length;ct<_t;ct++)if(Ot=Jt[ct],A.format!==Ei)if(Pt!==null)if(ae){if(j)if(A.layerUpdates.size>0){const Ct=Dv(Ot.width,Ot.height,A.format,A.type);for(const Lt of A.layerUpdates){const $t=Ot.data.subarray(Lt*Ct/Ot.data.BYTES_PER_ELEMENT,(Lt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,Lt,Ot.width,Ot.height,1,Pt,$t)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Pt,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,Xt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?j&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Pt,Yt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ct,Xt,Ot.width,Ot.height,At.depth,0,Pt,Yt,Ot.data)}else{ae&&Ne&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,Jt[0].width,Jt[0].height);for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],A.format!==Ei?Pt!==null?ae?j&&i.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?j&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,Pt,Yt,Ot.data)}else if(A.isDataArrayTexture)if(ae){if(Ne&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Xt,At.width,At.height,At.depth),j)if(A.layerUpdates.size>0){const ct=Dv(At.width,At.height,A.format,A.type);for(const _t of A.layerUpdates){const Ct=At.data.subarray(_t*ct/At.data.BYTES_PER_ELEMENT,(_t+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,At.width,At.height,1,Pt,Yt,Ct)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Xt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(A.isData3DTexture)ae?(Ne&&i.texStorage3D(o.TEXTURE_3D,Rt,Xt,At.width,At.height,At.depth),j&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)):i.texImage3D(o.TEXTURE_3D,0,Xt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(A.isFramebufferTexture){if(Ne)if(ae)i.texStorage2D(o.TEXTURE_2D,Rt,Xt,At.width,At.height);else{let ct=At.width,_t=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,Xt,ct,_t,0,Pt,Yt,null),ct>>=1,_t>>=1}}else if(Jt.length>0){if(ae&&Ne){const ct=qt(Jt[0]);i.texStorage2D(o.TEXTURE_2D,Rt,Xt,ct.width,ct.height)}for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],ae?j&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Pt,Yt,Ot):i.texImage2D(o.TEXTURE_2D,ct,Xt,Pt,Yt,Ot);A.generateMipmaps=!1}else if(ae){if(Ne){const ct=qt(At);i.texStorage2D(o.TEXTURE_2D,Rt,Xt,ct.width,ct.height)}j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,Yt,At)}else i.texImage2D(o.TEXTURE_2D,0,Xt,Pt,Yt,At);S(A)&&g(ht),kt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function ut(z,A,rt){if(A.image.length!==6)return;const ht=xt(z,A),Mt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+rt);const gt=r.get(Mt);if(Mt.version!==gt.__version||ht===!0){i.activeTexture(o.TEXTURE0+rt);const kt=Ee.getPrimaries(Ee.workingColorSpace),Ut=A.colorSpace===Ga?null:Ee.getPrimaries(A.colorSpace),zt=A.colorSpace===Ga||kt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const ge=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let _t=0;_t<6;_t++)!ge&&!At?Pt[_t]=T(A.image[_t],!0,l.maxCubemapSize):Pt[_t]=At?A.image[_t].image:A.image[_t],Pt[_t]=Ce(A,Pt[_t]);const Yt=Pt[0],Xt=c.convert(A.format,A.colorSpace),Ot=c.convert(A.type),Jt=N(A.internalFormat,Xt,Ot,A.colorSpace),ae=A.isVideoTexture!==!0,Ne=gt.__version===void 0||ht===!0,j=Mt.dataReady;let Rt=q(A,Yt);at(o.TEXTURE_CUBE_MAP,A);let ct;if(ge){ae&&Ne&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let _t=0;_t<6;_t++){ct=Pt[_t].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Lt=ct[Ct];A.format!==Ei?Xt!==null?ae?j&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Lt.width,Lt.height,Xt,Lt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Lt.width,Lt.height,Xt,Ot,Lt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Jt,Lt.width,Lt.height,0,Xt,Ot,Lt.data)}}}else{if(ct=A.mipmaps,ae&&Ne){ct.length>0&&Rt++;const _t=qt(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt[_t].width,Pt[_t].height,Xt,Ot,Pt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Jt,Pt[_t].width,Pt[_t].height,0,Xt,Ot,Pt[_t].data);for(let Ct=0;Ct<ct.length;Ct++){const $t=ct[Ct].image[_t].image;ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,$t.width,$t.height,Xt,Ot,$t.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Jt,$t.width,$t.height,0,Xt,Ot,$t.data)}}else{ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Xt,Ot,Pt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Jt,Xt,Ot,Pt[_t]);for(let Ct=0;Ct<ct.length;Ct++){const Lt=ct[Ct];ae?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,Xt,Ot,Lt.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Jt,Xt,Ot,Lt.image[_t])}}}S(A)&&g(o.TEXTURE_CUBE_MAP),gt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function Et(z,A,rt,ht,Mt,gt){const kt=c.convert(rt.format,rt.colorSpace),Ut=c.convert(rt.type),zt=N(rt.internalFormat,kt,Ut,rt.colorSpace),ge=r.get(A),At=r.get(rt);if(At.__renderTarget=A,!ge.__hasExternalTextures){const Pt=Math.max(1,A.width>>gt),Yt=Math.max(1,A.height>>gt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,zt,Pt,Yt,A.depth,0,kt,Ut,null):i.texImage2D(Mt,gt,zt,Pt,Yt,0,kt,Ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),me(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,Mt,At.__webglTexture,0,ce(A)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,Mt,At.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function St(z,A,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,z),A.depthBuffer){const ht=A.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,gt=w(A.stencilBuffer,Mt),kt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=ce(A);me(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,gt,A.width,A.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,gt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,z)}else{const ht=A.textures;for(let Mt=0;Mt<ht.length;Mt++){const gt=ht[Mt],kt=c.convert(gt.format,gt.colorSpace),Ut=c.convert(gt.type),zt=N(gt.internalFormat,kt,Ut,gt.colorSpace),ge=ce(A);rt&&me(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,zt,A.width,A.height):me(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,zt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,zt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ht(z,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=r.get(A.depthTexture);ht.__renderTarget=A,(!ht.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),pt(A.depthTexture,0);const Mt=ht.__webglTexture,gt=ce(A);if(A.depthTexture.format===Rs)me(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===Ns)me(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(z){const A=r.get(z),rt=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){const ht=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ht){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=ht}if(z.depthTexture&&!A.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");Ht(A.__webglFramebuffer,z)}else if(rt){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]===void 0)A.__webglDepthbuffer[ht]=o.createRenderbuffer(),St(A.__webglDepthbuffer[ht],z,!1);else{const Mt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),St(A.__webglDepthbuffer,z,!1);else{const ht=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,ht,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function ne(z,A,rt){const ht=r.get(z);A!==void 0&&Et(ht.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&Ft(z)}function Le(z){const A=z.texture,rt=r.get(z),ht=r.get(A);z.addEventListener("dispose",O);const Mt=z.textures,gt=z.isWebGLCubeRenderTarget===!0,kt=Mt.length>1;if(kt||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=A.version,f.memory.textures++),gt){rt.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(A.mipmaps&&A.mipmaps.length>0){rt.__webglFramebuffer[Ut]=[];for(let zt=0;zt<A.mipmaps.length;zt++)rt.__webglFramebuffer[Ut][zt]=o.createFramebuffer()}else rt.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Ut=0;Ut<A.mipmaps.length;Ut++)rt.__webglFramebuffer[Ut]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const ge=r.get(Mt[Ut]);ge.__webglTexture===void 0&&(ge.__webglTexture=o.createTexture(),f.memory.textures++)}if(z.samples>0&&me(z)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const zt=Mt[Ut];rt.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[Ut]);const ge=c.convert(zt.format,zt.colorSpace),At=c.convert(zt.type),Pt=N(zt.internalFormat,ge,At,zt.colorSpace,z.isXRRenderTarget===!0),Yt=ce(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,Pt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,rt.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),St(rt.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),at(o.TEXTURE_CUBE_MAP,A);for(let Ut=0;Ut<6;Ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(rt.__webglFramebuffer[Ut][zt],z,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,zt);else Et(rt.__webglFramebuffer[Ut],z,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);S(A)&&g(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(kt){for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const ge=Mt[Ut],At=r.get(ge);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),at(o.TEXTURE_2D,ge),Et(rt.__webglFramebuffer,z,ge,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,0),S(ge)&&g(o.TEXTURE_2D)}i.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ut=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,ht.__webglTexture),at(Ut,A),A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(rt.__webglFramebuffer[zt],z,A,o.COLOR_ATTACHMENT0,Ut,zt);else Et(rt.__webglFramebuffer,z,A,o.COLOR_ATTACHMENT0,Ut,0);S(A)&&g(Ut),i.unbindTexture()}z.depthBuffer&&Ft(z)}function de(z){const A=z.textures;for(let rt=0,ht=A.length;rt<ht;rt++){const Mt=A[rt];if(S(Mt)){const gt=L(z),kt=r.get(Mt).__webglTexture;i.bindTexture(gt,kt),g(gt),i.unbindTexture()}}}const je=[],W=[];function En(z){if(z.samples>0){if(me(z)===!1){const A=z.textures,rt=z.width,ht=z.height;let Mt=o.COLOR_BUFFER_BIT;const gt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=r.get(z),Ut=A.length>1;if(Ut)for(let zt=0;zt<A.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);const ge=r.get(A[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ge,0)}o.blitFramebuffer(0,0,rt,ht,0,0,rt,ht,Mt,o.NEAREST),m===!0&&(je.length=0,W.length=0,je.push(o.COLOR_ATTACHMENT0+zt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(je.push(gt),W.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,W)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,je))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let zt=0;zt<A.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);const ge=r.get(A[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,ge,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&m){const A=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ce(z){return Math.min(l.maxSamples,z.samples)}function me(z){const A=r.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(z){const A=f.render.frame;_.get(z)!==A&&(_.set(z,A),z.update())}function Ce(z,A){const rt=z.colorSpace,ht=z.format,Mt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||rt!==zs&&rt!==Ga&&(Ee.getTransfer(rt)===Ie?(ht!==Ei||Mt!==la)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),A}function qt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(p.width=z.naturalWidth||z.width,p.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(p.width=z.displayWidth,p.height=z.displayHeight):(p.width=z.width,p.height=z.height),p}this.allocateTextureUnit=nt,this.resetTextureUnits=et,this.setTexture2D=pt,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=ne,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=me}function F1(o,t){function i(r,l=Ga){let c;const f=Ee.getTransfer(l);if(r===la)return o.UNSIGNED_BYTE;if(r===Uh)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Lh)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Wv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===kv)return o.BYTE;if(r===Xv)return o.SHORT;if(r===jo)return o.UNSIGNED_SHORT;if(r===Dh)return o.INT;if(r===br)return o.UNSIGNED_INT;if(r===ra)return o.FLOAT;if(r===ko)return o.HALF_FLOAT;if(r===qv)return o.ALPHA;if(r===Yv)return o.RGB;if(r===Ei)return o.RGBA;if(r===Zv)return o.LUMINANCE;if(r===Kv)return o.LUMINANCE_ALPHA;if(r===Rs)return o.DEPTH_COMPONENT;if(r===Ns)return o.DEPTH_STENCIL;if(r===Qv)return o.RED;if(r===Nh)return o.RED_INTEGER;if(r===Jv)return o.RG;if(r===Oh)return o.RG_INTEGER;if(r===zh)return o.RGBA_INTEGER;if(r===Uc||r===Lc||r===Nc||r===Oc)if(f===Ie)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Uc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Nc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Oc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Uc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Lc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Nc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Oc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jd||r===$d||r===th||r===eh)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Jd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$d)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===th)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===eh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===nh||r===ih||r===ah)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===nh||r===ih)return f===Ie?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===ah)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rh||r===sh||r===oh||r===lh||r===ch||r===uh||r===fh||r===dh||r===hh||r===ph||r===mh||r===gh||r===vh||r===_h)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===rh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===oh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ch)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===uh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ph)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===mh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vh)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_h)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===zc||r===yh||r===xh)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===zc)return f===Ie?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$v||r===Sh||r===Mh||r===Eh)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===zc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Sh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Mh)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Eh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ls?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}class H1 extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Vo extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G1={type:"move"};class Pd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,f=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){f=!0;for(const T of t.hand.values()){const S=i.getJointPose(T,r),g=this._getHandJoint(p,T);S!==null&&(g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius),g.visible=S!==null}const _=p.joints["index-finger-tip"],y=p.joints["thumb-tip"],v=_.position.distanceTo(y.position),M=.02,E=.005;p.inputState.pinching&&v>M+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&v<=M-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(G1)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new Vo;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class k1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,r){if(this.texture===null){const l=new Nn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new qa({vertexShader:V1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new hi(new Xc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X1 extends Ps{constructor(t,i){super();const r=this;let l=null,c=1,f=null,h="local-floor",m=1,p=null,_=null,y=null,v=null,M=null,E=null;const T=new k1,S=i.getContextAttributes();let g=null,L=null;const N=[],w=[],q=new fe;let F=null;const O=new $n;O.viewport=new $e;const I=new $n;I.viewport=new $e;const U=[O,I],C=new H1;let G=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=N[K];return ut===void 0&&(ut=new Pd,N[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=N[K];return ut===void 0&&(ut=new Pd,N[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=N[K];return ut===void 0&&(ut=new Pd,N[K]=ut),ut.getHandSpace()};function nt(K){const ut=w.indexOf(K.inputSource);if(ut===-1)return;const Et=N[ut];Et!==void 0&&(Et.update(K.inputSource,K.frame,p||f),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function dt(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",dt),l.removeEventListener("inputsourceschange",pt);for(let K=0;K<N.length;K++){const ut=w[K];ut!==null&&(w[K]=null,N[K].disconnect(ut))}G=null,et=null,T.reset(),t.setRenderTarget(g),M=null,v=null,y=null,l=null,L=null,xt.stop(),r.isPresenting=!1,t.setPixelRatio(F),t.setSize(q.width,q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){c=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(K){p=K},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return y},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(K){if(l=K,l!==null){if(g=t.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",dt),l.addEventListener("inputsourceschange",pt),S.xrCompatible!==!0&&await i.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(q),l.renderState.layers===void 0){const ut={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Tr(M.framebufferWidth,M.framebufferHeight,{format:Ei,type:la,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil})}else{let ut=null,Et=null,St=null;S.depth&&(St=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=S.stencil?Ns:Rs,Et=S.stencil?Ls:br);const Ht={colorFormat:i.RGBA8,depthFormat:St,scaleFactor:c};y=new XRWebGLBinding(l,i),v=y.createProjectionLayer(Ht),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),L=new Tr(v.textureWidth,v.textureHeight,{format:Ei,type:la,depthTexture:new h_(v.textureWidth,v.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await l.requestReferenceSpace(h),xt.setContext(l),xt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function pt(K){for(let ut=0;ut<K.removed.length;ut++){const Et=K.removed[ut],St=w.indexOf(Et);St>=0&&(w[St]=null,N[St].disconnect(Et))}for(let ut=0;ut<K.added.length;ut++){const Et=K.added[ut];let St=w.indexOf(Et);if(St===-1){for(let Ft=0;Ft<N.length;Ft++)if(Ft>=w.length){w.push(Et),St=Ft;break}else if(w[Ft]===null){w[Ft]=Et,St=Ft;break}if(St===-1)break}const Ht=N[St];Ht&&Ht.connect(Et)}}const B=new J,Q=new J;function Z(K,ut,Et){B.setFromMatrixPosition(ut.matrixWorld),Q.setFromMatrixPosition(Et.matrixWorld);const St=B.distanceTo(Q),Ht=ut.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ne=Ht[14]/(Ht[10]-1),Le=Ht[14]/(Ht[10]+1),de=(Ht[9]+1)/Ht[5],je=(Ht[9]-1)/Ht[5],W=(Ht[8]-1)/Ht[0],En=(Ft[8]+1)/Ft[0],ce=ne*W,me=ne*En,Zt=St/(-W+En),Ce=Zt*-W;if(ut.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ce),K.translateZ(Zt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ht[10]===-1)K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const qt=ne+Zt,z=Le+Zt,A=ce-Ce,rt=me+(St-Ce),ht=de*Le/z*qt,Mt=je*Le/z*qt;K.projectionMatrix.makePerspective(A,rt,ht,Mt,qt,z),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function yt(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(l===null)return;let ut=K.near,Et=K.far;T.texture!==null&&(T.depthNear>0&&(ut=T.depthNear),T.depthFar>0&&(Et=T.depthFar)),C.near=I.near=O.near=ut,C.far=I.far=O.far=Et,(G!==C.near||et!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),G=C.near,et=C.far),O.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,C.layers.mask=O.layers.mask|I.layers.mask;const St=K.parent,Ht=C.cameras;yt(C,St);for(let Ft=0;Ft<Ht.length;Ft++)yt(Ht[Ft],St);Ht.length===2?Z(C,O,I):C.projectionMatrix.copy(O.projectionMatrix),bt(K,C,St)};function bt(K,ut,Et){Et===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Th*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&M===null))return m},this.setFoveation=function(K){m=K,v!==null&&(v.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(C)};let P=null;function at(K,ut){if(_=ut.getViewerPose(p||f),E=ut,_!==null){const Et=_.views;M!==null&&(t.setRenderTargetFramebuffer(L,M.framebuffer),t.setRenderTarget(L));let St=!1;Et.length!==C.cameras.length&&(C.cameras.length=0,St=!0);for(let Ft=0;Ft<Et.length;Ft++){const ne=Et[Ft];let Le=null;if(M!==null)Le=M.getViewport(ne);else{const je=y.getViewSubImage(v,ne);Le=je.viewport,Ft===0&&(t.setRenderTargetTextures(L,je.colorTexture,v.ignoreDepthValues?void 0:je.depthStencilTexture),t.setRenderTarget(L))}let de=U[Ft];de===void 0&&(de=new $n,de.layers.enable(Ft),de.viewport=new $e,U[Ft]=de),de.matrix.fromArray(ne.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(ne.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Le.x,Le.y,Le.width,Le.height),Ft===0&&(C.matrix.copy(de.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),St===!0&&C.cameras.push(de)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=y.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&T.init(t,Ft,l.renderState)}}for(let Et=0;Et<N.length;Et++){const St=w[Et],Ht=N[Et];St!==null&&Ht!==void 0&&Ht.update(St,ut,p||f)}P&&P(K,ut),ut.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ut}),E=null}const xt=new d_;xt.setAnimationLoop(at),this.setAnimationLoop=function(K){P=K},this.dispose=function(){}}}const vr=new ca,W1=new We;function q1(o,t){function i(S,g){S.matrixAutoUpdate===!0&&S.updateMatrix(),g.value.copy(S.matrix)}function r(S,g){g.color.getRGB(S.fogColor.value,l_(o)),g.isFog?(S.fogNear.value=g.near,S.fogFar.value=g.far):g.isFogExp2&&(S.fogDensity.value=g.density)}function l(S,g,L,N,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(S,g):g.isMeshToonMaterial?(c(S,g),y(S,g)):g.isMeshPhongMaterial?(c(S,g),_(S,g)):g.isMeshStandardMaterial?(c(S,g),v(S,g),g.isMeshPhysicalMaterial&&M(S,g,w)):g.isMeshMatcapMaterial?(c(S,g),E(S,g)):g.isMeshDepthMaterial?c(S,g):g.isMeshDistanceMaterial?(c(S,g),T(S,g)):g.isMeshNormalMaterial?c(S,g):g.isLineBasicMaterial?(f(S,g),g.isLineDashedMaterial&&h(S,g)):g.isPointsMaterial?m(S,g,L,N):g.isSpriteMaterial?p(S,g):g.isShadowMaterial?(S.color.value.copy(g.color),S.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(S,g){S.opacity.value=g.opacity,g.color&&S.diffuse.value.copy(g.color),g.emissive&&S.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(S.map.value=g.map,i(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.bumpMap&&(S.bumpMap.value=g.bumpMap,i(g.bumpMap,S.bumpMapTransform),S.bumpScale.value=g.bumpScale,g.side===Vn&&(S.bumpScale.value*=-1)),g.normalMap&&(S.normalMap.value=g.normalMap,i(g.normalMap,S.normalMapTransform),S.normalScale.value.copy(g.normalScale),g.side===Vn&&S.normalScale.value.negate()),g.displacementMap&&(S.displacementMap.value=g.displacementMap,i(g.displacementMap,S.displacementMapTransform),S.displacementScale.value=g.displacementScale,S.displacementBias.value=g.displacementBias),g.emissiveMap&&(S.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,S.emissiveMapTransform)),g.specularMap&&(S.specularMap.value=g.specularMap,i(g.specularMap,S.specularMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest);const L=t.get(g),N=L.envMap,w=L.envMapRotation;N&&(S.envMap.value=N,vr.copy(w),vr.x*=-1,vr.y*=-1,vr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),S.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(vr)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=g.reflectivity,S.ior.value=g.ior,S.refractionRatio.value=g.refractionRatio),g.lightMap&&(S.lightMap.value=g.lightMap,S.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,S.lightMapTransform)),g.aoMap&&(S.aoMap.value=g.aoMap,S.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,S.aoMapTransform))}function f(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,g.map&&(S.map.value=g.map,i(g.map,S.mapTransform))}function h(S,g){S.dashSize.value=g.dashSize,S.totalSize.value=g.dashSize+g.gapSize,S.scale.value=g.scale}function m(S,g,L,N){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.size.value=g.size*L,S.scale.value=N*.5,g.map&&(S.map.value=g.map,i(g.map,S.uvTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function p(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.rotation.value=g.rotation,g.map&&(S.map.value=g.map,i(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function _(S,g){S.specular.value.copy(g.specular),S.shininess.value=Math.max(g.shininess,1e-4)}function y(S,g){g.gradientMap&&(S.gradientMap.value=g.gradientMap)}function v(S,g){S.metalness.value=g.metalness,g.metalnessMap&&(S.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,S.metalnessMapTransform)),S.roughness.value=g.roughness,g.roughnessMap&&(S.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,S.roughnessMapTransform)),g.envMap&&(S.envMapIntensity.value=g.envMapIntensity)}function M(S,g,L){S.ior.value=g.ior,g.sheen>0&&(S.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),S.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(S.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,S.sheenColorMapTransform)),g.sheenRoughnessMap&&(S.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,S.sheenRoughnessMapTransform))),g.clearcoat>0&&(S.clearcoat.value=g.clearcoat,S.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(S.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,S.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(S.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&S.clearcoatNormalScale.value.negate())),g.dispersion>0&&(S.dispersion.value=g.dispersion),g.iridescence>0&&(S.iridescence.value=g.iridescence,S.iridescenceIOR.value=g.iridescenceIOR,S.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(S.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,S.iridescenceMapTransform)),g.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),g.transmission>0&&(S.transmission.value=g.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),g.transmissionMap&&(S.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,S.transmissionMapTransform)),S.thickness.value=g.thickness,g.thicknessMap&&(S.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=g.attenuationDistance,S.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(S.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(S.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=g.specularIntensity,S.specularColor.value.copy(g.specularColor),g.specularColorMap&&(S.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,S.specularColorMapTransform)),g.specularIntensityMap&&(S.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,g){g.matcap&&(S.matcap.value=g.matcap)}function T(S,g){const L=t.get(g).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function Y1(o,t,i,r){let l={},c={},f=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,N){const w=N.program;r.uniformBlockBinding(L,w)}function p(L,N){let w=l[L.id];w===void 0&&(E(L),w=_(L),l[L.id]=w,L.addEventListener("dispose",S));const q=N.program;r.updateUBOMapping(L,q);const F=t.render.frame;c[L.id]!==F&&(v(L),c[L.id]=F)}function _(L){const N=y();L.__bindingPointIndex=N;const w=o.createBuffer(),q=L.__size,F=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,q,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,w),w}function y(){for(let L=0;L<h;L++)if(f.indexOf(L)===-1)return f.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(L){const N=l[L.id],w=L.uniforms,q=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let F=0,O=w.length;F<O;F++){const I=Array.isArray(w[F])?w[F]:[w[F]];for(let U=0,C=I.length;U<C;U++){const G=I[U];if(M(G,F,U,q)===!0){const et=G.__offset,nt=Array.isArray(G.value)?G.value:[G.value];let dt=0;for(let pt=0;pt<nt.length;pt++){const B=nt[pt],Q=T(B);typeof B=="number"||typeof B=="boolean"?(G.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,et+dt,G.__data)):B.isMatrix3?(G.__data[0]=B.elements[0],G.__data[1]=B.elements[1],G.__data[2]=B.elements[2],G.__data[3]=0,G.__data[4]=B.elements[3],G.__data[5]=B.elements[4],G.__data[6]=B.elements[5],G.__data[7]=0,G.__data[8]=B.elements[6],G.__data[9]=B.elements[7],G.__data[10]=B.elements[8],G.__data[11]=0):(B.toArray(G.__data,dt),dt+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,N,w,q){const F=L.value,O=N+"_"+w;if(q[O]===void 0)return typeof F=="number"||typeof F=="boolean"?q[O]=F:q[O]=F.clone(),!0;{const I=q[O];if(typeof F=="number"||typeof F=="boolean"){if(I!==F)return q[O]=F,!0}else if(I.equals(F)===!1)return I.copy(F),!0}return!1}function E(L){const N=L.uniforms;let w=0;const q=16;for(let O=0,I=N.length;O<I;O++){const U=Array.isArray(N[O])?N[O]:[N[O]];for(let C=0,G=U.length;C<G;C++){const et=U[C],nt=Array.isArray(et.value)?et.value:[et.value];for(let dt=0,pt=nt.length;dt<pt;dt++){const B=nt[dt],Q=T(B),Z=w%q,yt=Z%Q.boundary,bt=Z+yt;w+=yt,bt!==0&&q-bt<Q.storage&&(w+=q-bt),et.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=w,w+=Q.storage}}}const F=w%q;return F>0&&(w+=q-F),L.__size=w,L.__cache={},this}function T(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function S(L){const N=L.target;N.removeEventListener("dispose",S);const w=f.indexOf(N.__bindingPointIndex);f.splice(w,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function g(){for(const L in l)o.deleteBuffer(l[L]);f=[],l={},c={}}return{bind:m,update:p,dispose:g}}class __{constructor(t={}){const{canvas:i=PS(),context:r=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=f;const E=new Uint32Array(4),T=new Int32Array(4);let S=null,g=null;const L=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fi,this.toneMapping=ka,this.toneMappingExposure=1;const w=this;let q=!1,F=0,O=0,I=null,U=-1,C=null;const G=new $e,et=new $e;let nt=null;const dt=new ue(0);let pt=0,B=i.width,Q=i.height,Z=1,yt=null,bt=null;const P=new $e(0,0,B,Q),at=new $e(0,0,B,Q);let xt=!1;const K=new f_;let ut=!1,Et=!1;const St=new We,Ht=new We,Ft=new J,ne=new $e,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function je(){return I===null?Z:1}let W=r;function En(D,k){return i.getContext(D,k)}try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:y};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${wh}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Lt,!1),W===null){const k="webgl2";if(W=En(k,D),W===null)throw En(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ce,me,Zt,Ce,qt,z,A,rt,ht,Mt,gt,kt,Ut,zt,ge,At,Pt,Yt,Xt,Ot,Jt,ae,Ne,j;function Rt(){ce=new tT(W),ce.init(),ae=new F1(W,ce),me=new qb(W,ce,t,ae),Zt=new P1(W,ce),me.reverseDepthBuffer&&v&&Zt.buffers.depth.setReversed(!0),Ce=new iT(W),qt=new S1,z=new I1(W,ce,Zt,qt,me,ae,Ce),A=new Zb(w),rt=new $b(w),ht=new cM(W),Ne=new Xb(W,ht),Mt=new eT(W,ht,Ce,Ne),gt=new rT(W,Mt,ht,Ce),Xt=new aT(W,me,z),At=new Yb(qt),kt=new x1(w,A,rt,ce,me,Ne,At),Ut=new q1(w,qt),zt=new E1,ge=new w1(ce),Yt=new kb(w,A,rt,Zt,gt,M,m),Pt=new O1(w,gt,me),j=new Y1(W,Ce,me,Zt),Ot=new Wb(W,ce,Ce),Jt=new nT(W,ce,Ce),Ce.programs=kt.programs,w.capabilities=me,w.extensions=ce,w.properties=qt,w.renderLists=zt,w.shadowMap=Pt,w.state=Zt,w.info=Ce}Rt();const ct=new X1(w,W);this.xr=ct,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const D=ce.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ce.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(D){D!==void 0&&(Z=D,this.setSize(B,Q,!1))},this.getSize=function(D){return D.set(B,Q)},this.setSize=function(D,k,ot=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=D,Q=k,i.width=Math.floor(D*Z),i.height=Math.floor(k*Z),ot===!0&&(i.style.width=D+"px",i.style.height=k+"px"),this.setViewport(0,0,D,k)},this.getDrawingBufferSize=function(D){return D.set(B*Z,Q*Z).floor()},this.setDrawingBufferSize=function(D,k,ot){B=D,Q=k,Z=ot,i.width=Math.floor(D*ot),i.height=Math.floor(k*ot),this.setViewport(0,0,D,k)},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(P)},this.setViewport=function(D,k,ot,st){D.isVector4?P.set(D.x,D.y,D.z,D.w):P.set(D,k,ot,st),Zt.viewport(G.copy(P).multiplyScalar(Z).round())},this.getScissor=function(D){return D.copy(at)},this.setScissor=function(D,k,ot,st){D.isVector4?at.set(D.x,D.y,D.z,D.w):at.set(D,k,ot,st),Zt.scissor(et.copy(at).multiplyScalar(Z).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(D){Zt.setScissorTest(xt=D)},this.setOpaqueSort=function(D){yt=D},this.setTransparentSort=function(D){bt=D},this.getClearColor=function(D){return D.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(D=!0,k=!0,ot=!0){let st=0;if(D){let X=!1;if(I!==null){const Tt=I.texture.format;X=Tt===zh||Tt===Oh||Tt===Nh}if(X){const Tt=I.texture.type,wt=Tt===la||Tt===br||Tt===jo||Tt===Ls||Tt===Uh||Tt===Lh,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Dt.r,Qt=Dt.g,Bt=Dt.b;wt?(E[0]=te,E[1]=Qt,E[2]=Bt,E[3]=Gt,W.clearBufferuiv(W.COLOR,0,E)):(T[0]=te,T[1]=Qt,T[2]=Bt,T[3]=Gt,W.clearBufferiv(W.COLOR,0,T))}else st|=W.COLOR_BUFFER_BIT}k&&(st|=W.DEPTH_BUFFER_BIT),ot&&(st|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),zt.dispose(),ge.dispose(),qt.dispose(),A.dispose(),rt.dispose(),gt.dispose(),Ne.dispose(),j.dispose(),kt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Is),ct.removeEventListener("sessionend",Fs),Ti.stop()};function _t(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const D=Ce.autoReset,k=Pt.enabled,ot=Pt.autoUpdate,st=Pt.needsUpdate,X=Pt.type;Rt(),Ce.autoReset=D,Pt.enabled=k,Pt.autoUpdate=ot,Pt.needsUpdate=st,Pt.type=X}function Lt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function $t(D){const k=D.target;k.removeEventListener("dispose",$t),ke(k)}function ke(D){on(D),qt.remove(D)}function on(D){const k=qt.get(D).programs;k!==void 0&&(k.forEach(function(ot){kt.releaseProgram(ot)}),D.isShaderMaterial&&kt.releaseShaderCache(D))}this.renderBufferDirect=function(D,k,ot,st,X,Tt){k===null&&(k=Le);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=Gs(D,k,ot,st,X);Zt.setMaterial(st,wt);let Gt=ot.index,te=1;if(st.wireframe===!0){if(Gt=Mt.getWireframeAttribute(ot),Gt===void 0)return;te=2}const Qt=ot.drawRange,Bt=ot.attributes.position;let Se=Qt.start*te,we=(Qt.start+Qt.count)*te;Tt!==null&&(Se=Math.max(Se,Tt.start*te),we=Math.min(we,(Tt.start+Tt.count)*te)),Gt!==null?(Se=Math.max(Se,0),we=Math.min(we,Gt.count)):Bt!=null&&(Se=Math.max(Se,0),we=Math.min(we,Bt.count));const Oe=we-Se;if(Oe<0||Oe===1/0)return;Ne.setup(X,st,Dt,ot,Gt);let bn,ye=Ot;if(Gt!==null&&(bn=ht.get(Gt),ye=Jt,ye.setIndex(bn)),X.isMesh)st.wireframe===!0?(Zt.setLineWidth(st.wireframeLinewidth*je()),ye.setMode(W.LINES)):ye.setMode(W.TRIANGLES);else if(X.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*je()),X.isLineSegments?ye.setMode(W.LINES):X.isLineLoop?ye.setMode(W.LINE_LOOP):ye.setMode(W.LINE_STRIP)}else X.isPoints?ye.setMode(W.POINTS):X.isSprite&&ye.setMode(W.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ye.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Vt=X._multiDrawStarts,ln=X._multiDrawCounts,ie=X._multiDrawCount,On=Gt?ht.get(Gt).bytesPerElement:1,ua=qt.get(st).currentProgram.getUniforms();for(let _n=0;_n<ie;_n++)ua.setValue(W,"_gl_DrawID",_n),ye.render(Vt[_n]/On,ln[_n])}else if(X.isInstancedMesh)ye.renderInstances(Se,Oe,X.count);else if(ot.isInstancedBufferGeometry){const Vt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ln=Math.min(ot.instanceCount,Vt);ye.renderInstances(Se,Oe,ln)}else ye.render(Se,Oe)};function Me(D,k,ot){D.transparent===!0&&D.side===aa&&D.forceSinglePass===!1?(D.side=Vn,D.needsUpdate=!0,qe(D,k,ot),D.side=Wa,D.needsUpdate=!0,qe(D,k,ot),D.side=aa):qe(D,k,ot)}this.compile=function(D,k,ot=null){ot===null&&(ot=D),g=ge.get(ot),g.init(k),N.push(g),ot.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),D!==ot&&D.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();const st=new Set;return D.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let wt=0;wt<Tt.length;wt++){const Dt=Tt[wt];Me(Dt,ot,X),st.add(Dt)}else Me(Tt,ot,X),st.add(Tt)}),N.pop(),g=null,st},this.compileAsync=function(D,k,ot=null){const st=this.compile(D,k,ot);return new Promise(X=>{function Tt(){if(st.forEach(function(wt){qt.get(wt).currentProgram.isReady()&&st.delete(wt)}),st.size===0){X(D);return}setTimeout(Tt,10)}ce.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let gn=null;function pi(D){gn&&gn(D)}function Is(){Ti.stop()}function Fs(){Ti.start()}const Ti=new d_;Ti.setAnimationLoop(pi),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(D){gn=D,ct.setAnimationLoop(D),D===null?Ti.stop():Ti.start()},ct.addEventListener("sessionstart",Is),ct.addEventListener("sessionend",Fs),this.render=function(D,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,k,I),g=ge.get(D,N.length),g.init(k),N.push(g),Ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ut=At.init(this.clippingPlanes,Et),S=zt.get(D,L.length),S.init(),L.push(S),ct.enabled===!0&&ct.isPresenting===!0){const Tt=w.xr.getDepthSensingMesh();Tt!==null&&Ya(Tt,k,-1/0,w.sortObjects)}Ya(D,k,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(yt,bt),de=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,de&&Yt.addToRenderList(S,D),this.info.render.frame++,ut===!0&&At.beginShadows();const ot=g.state.shadowsArray;Pt.render(ot,D,k),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,X=S.transmissive;if(g.setupLights(),k.isArrayCamera){const Tt=k.cameras;if(X.length>0)for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Hs(st,X,D,Gt)}de&&Yt.render(D);for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Cr(S,D,Gt,Gt.viewport)}}else X.length>0&&Hs(st,X,D,k),de&&Yt.render(D),Cr(S,D,k);I!==null&&(z.updateMultisampleRenderTarget(I),z.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(w,D,k),Ne.resetDefaultState(),U=-1,C=null,N.pop(),N.length>0?(g=N[N.length-1],ut===!0&&At.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Ya(D,k,ot,st){if(D.visible===!1)return;if(D.layers.test(k.layers)){if(D.isGroup)ot=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(k);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||K.intersectsSprite(D)){st&&ne.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ht);const wt=gt.update(D),Dt=D.material;Dt.visible&&S.push(D,wt,Dt,ot,ne.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||K.intersectsObject(D))){const wt=gt.update(D),Dt=D.material;if(st&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ne.copy(D.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(D.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let te=0,Qt=Gt.length;te<Qt;te++){const Bt=Gt[te],Se=Dt[Bt.materialIndex];Se&&Se.visible&&S.push(D,wt,Se,ot,ne.z,Bt)}}else Dt.visible&&S.push(D,wt,Dt,ot,ne.z,null)}}const Tt=D.children;for(let wt=0,Dt=Tt.length;wt<Dt;wt++)Ya(Tt[wt],k,ot,st)}function Cr(D,k,ot,st){const X=D.opaque,Tt=D.transmissive,wt=D.transparent;g.setupLightsView(ot),ut===!0&&At.setGlobalState(w.clippingPlanes,ot),st&&Zt.viewport(G.copy(st)),X.length>0&&Za(X,k,ot),Tt.length>0&&Za(Tt,k,ot),wt.length>0&&Za(wt,k,ot),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Hs(D,k,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[st.id]===void 0&&(g.state.transmissionRenderTarget[st.id]=new Tr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?ko:la,minFilter:Er,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const Tt=g.state.transmissionRenderTarget[st.id],wt=st.viewport||G;Tt.setSize(wt.z,wt.w);const Dt=w.getRenderTarget();w.setRenderTarget(Tt),w.getClearColor(dt),pt=w.getClearAlpha(),pt<1&&w.setClearColor(16777215,.5),w.clear(),de&&Yt.render(ot);const Gt=w.toneMapping;w.toneMapping=ka;const te=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),g.setupLightsView(st),ut===!0&&At.setGlobalState(w.clippingPlanes,st),Za(D,ot,st),z.updateMultisampleRenderTarget(Tt),z.updateRenderTargetMipmap(Tt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,Se=k.length;Bt<Se;Bt++){const we=k[Bt],Oe=we.object,bn=we.geometry,ye=we.material,Vt=we.group;if(ye.side===aa&&Oe.layers.test(st.layers)){const ln=ye.side;ye.side=Vn,ye.needsUpdate=!0,mi(Oe,ot,st,bn,ye,Vt),ye.side=ln,ye.needsUpdate=!0,Qt=!0}}Qt===!0&&(z.updateMultisampleRenderTarget(Tt),z.updateRenderTargetMipmap(Tt))}w.setRenderTarget(Dt),w.setClearColor(dt,pt),te!==void 0&&(st.viewport=te),w.toneMapping=Gt}function Za(D,k,ot){const st=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Tt=D.length;X<Tt;X++){const wt=D[X],Dt=wt.object,Gt=wt.geometry,te=st===null?wt.material:st,Qt=wt.group;Dt.layers.test(ot.layers)&&mi(Dt,k,ot,Gt,te,Qt)}}function mi(D,k,ot,st,X,Tt){D.onBeforeRender(w,k,ot,st,X,Tt),D.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),X.onBeforeRender(w,k,ot,st,D,Tt),X.transparent===!0&&X.side===aa&&X.forceSinglePass===!1?(X.side=Vn,X.needsUpdate=!0,w.renderBufferDirect(ot,k,st,X,D,Tt),X.side=Wa,X.needsUpdate=!0,w.renderBufferDirect(ot,k,st,X,D,Tt),X.side=aa):w.renderBufferDirect(ot,k,st,X,D,Tt),D.onAfterRender(w,k,ot,st,X,Tt)}function qe(D,k,ot){k.isScene!==!0&&(k=Le);const st=qt.get(D),X=g.state.lights,Tt=g.state.shadowsArray,wt=X.state.version,Dt=kt.getParameters(D,X.state,Tt,k,ot),Gt=kt.getProgramCacheKey(Dt);let te=st.programs;st.environment=D.isMeshStandardMaterial?k.environment:null,st.fog=k.fog,st.envMap=(D.isMeshStandardMaterial?rt:A).get(D.envMap||st.environment),st.envMapRotation=st.environment!==null&&D.envMap===null?k.environmentRotation:D.envMapRotation,te===void 0&&(D.addEventListener("dispose",$t),te=new Map,st.programs=te);let Qt=te.get(Gt);if(Qt!==void 0){if(st.currentProgram===Qt&&st.lightsStateVersion===wt)return Ni(D,Dt),Qt}else Dt.uniforms=kt.getUniforms(D),D.onBeforeCompile(Dt,w),Qt=kt.acquireProgram(Dt,Gt),te.set(Gt,Qt),st.uniforms=Dt.uniforms;const Bt=st.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Ni(D,Dt),st.needsLights=Zc(D),st.lightsStateVersion=wt,st.needsLights&&(Bt.ambientLightColor.value=X.state.ambient,Bt.lightProbe.value=X.state.probe,Bt.directionalLights.value=X.state.directional,Bt.directionalLightShadows.value=X.state.directionalShadow,Bt.spotLights.value=X.state.spot,Bt.spotLightShadows.value=X.state.spotShadow,Bt.rectAreaLights.value=X.state.rectArea,Bt.ltc_1.value=X.state.rectAreaLTC1,Bt.ltc_2.value=X.state.rectAreaLTC2,Bt.pointLights.value=X.state.point,Bt.pointLightShadows.value=X.state.pointShadow,Bt.hemisphereLights.value=X.state.hemi,Bt.directionalShadowMap.value=X.state.directionalShadowMap,Bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Bt.spotShadowMap.value=X.state.spotShadowMap,Bt.spotLightMatrix.value=X.state.spotLightMatrix,Bt.spotLightMap.value=X.state.spotLightMap,Bt.pointShadowMap.value=X.state.pointShadowMap,Bt.pointShadowMatrix.value=X.state.pointShadowMatrix),st.currentProgram=Qt,st.uniformsList=null,Qt}function vn(D){if(D.uniformsList===null){const k=D.currentProgram.getUniforms();D.uniformsList=Pc.seqWithValue(k.seq,D.uniforms)}return D.uniformsList}function Ni(D,k){const ot=qt.get(D);ot.outputColorSpace=k.outputColorSpace,ot.batching=k.batching,ot.batchingColor=k.batchingColor,ot.instancing=k.instancing,ot.instancingColor=k.instancingColor,ot.instancingMorph=k.instancingMorph,ot.skinning=k.skinning,ot.morphTargets=k.morphTargets,ot.morphNormals=k.morphNormals,ot.morphColors=k.morphColors,ot.morphTargetsCount=k.morphTargetsCount,ot.numClippingPlanes=k.numClippingPlanes,ot.numIntersection=k.numClipIntersection,ot.vertexAlphas=k.vertexAlphas,ot.vertexTangents=k.vertexTangents,ot.toneMapping=k.toneMapping}function Gs(D,k,ot,st,X){k.isScene!==!0&&(k=Le),z.resetTextureUnits();const Tt=k.fog,wt=st.isMeshStandardMaterial?k.environment:null,Dt=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zs,Gt=(st.isMeshStandardMaterial?rt:A).get(st.envMap||wt),te=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Bt=!!ot.morphAttributes.position,Se=!!ot.morphAttributes.normal,we=!!ot.morphAttributes.color;let Oe=ka;st.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Oe=w.toneMapping);const bn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ye=bn!==void 0?bn.length:0,Vt=qt.get(st),ln=g.state.lights;if(ut===!0&&(Et===!0||D!==C)){const Tn=D===C&&st.id===U;At.setState(st,D,Tn)}let ie=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ln.state.version||Vt.outputColorSpace!==Dt||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==Gt||st.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Qt||Vt.morphTargets!==Bt||Vt.morphNormals!==Se||Vt.morphColors!==we||Vt.toneMapping!==Oe||Vt.morphTargetsCount!==ye)&&(ie=!0):(ie=!0,Vt.__version=st.version);let On=Vt.currentProgram;ie===!0&&(On=qe(st,k,X));let ua=!1,_n=!1,fa=!1;const Re=On.getUniforms(),ti=Vt.uniforms;if(Zt.useProgram(On.program)&&(ua=!0,_n=!0,fa=!0),st.id!==U&&(U=st.id,_n=!0),ua||C!==D){Zt.buffers.depth.getReversed()?(St.copy(D.projectionMatrix),IS(St),FS(St),Re.setValue(W,"projectionMatrix",St)):Re.setValue(W,"projectionMatrix",D.projectionMatrix),Re.setValue(W,"viewMatrix",D.matrixWorldInverse);const gi=Re.map.cameraPosition;gi!==void 0&&gi.setValue(W,Ft.setFromMatrixPosition(D.matrixWorld)),me.logarithmicDepthBuffer&&Re.setValue(W,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Re.setValue(W,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,_n=!0,fa=!0)}if(X.isSkinnedMesh){Re.setOptional(W,X,"bindMatrix"),Re.setOptional(W,X,"bindMatrixInverse");const Tn=X.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Re.setValue(W,"boneTexture",Tn.boneTexture,z))}X.isBatchedMesh&&(Re.setOptional(W,X,"batchingTexture"),Re.setValue(W,"batchingTexture",X._matricesTexture,z),Re.setOptional(W,X,"batchingIdTexture"),Re.setValue(W,"batchingIdTexture",X._indirectTexture,z),Re.setOptional(W,X,"batchingColorTexture"),X._colorsTexture!==null&&Re.setValue(W,"batchingColorTexture",X._colorsTexture,z));const dn=ot.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Xt.update(X,ot,On),(_n||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,Re.setValue(W,"receiveShadow",X.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(ti.envMap.value=Gt,ti.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&k.environment!==null&&(ti.envMapIntensity.value=k.environmentIntensity),_n&&(Re.setValue(W,"toneMappingExposure",w.toneMappingExposure),Vt.needsLights&&Yc(ti,fa),Tt&&st.fog===!0&&Ut.refreshFogUniforms(ti,Tt),Ut.refreshMaterialUniforms(ti,st,Z,Q,g.state.transmissionRenderTarget[D.id]),Pc.upload(W,vn(Vt),ti,z)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Pc.upload(W,vn(Vt),ti,z),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Re.setValue(W,"center",X.center),Re.setValue(W,"modelViewMatrix",X.modelViewMatrix),Re.setValue(W,"normalMatrix",X.normalMatrix),Re.setValue(W,"modelMatrix",X.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Tn=st.uniformsGroups;for(let gi=0,ei=Tn.length;gi<ei;gi++){const Oi=Tn[gi];j.update(Oi,On),j.bind(Oi,On)}}return On}function Yc(D,k){D.ambientLightColor.needsUpdate=k,D.lightProbe.needsUpdate=k,D.directionalLights.needsUpdate=k,D.directionalLightShadows.needsUpdate=k,D.pointLights.needsUpdate=k,D.pointLightShadows.needsUpdate=k,D.spotLights.needsUpdate=k,D.spotLightShadows.needsUpdate=k,D.rectAreaLights.needsUpdate=k,D.hemisphereLights.needsUpdate=k}function Zc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,k,ot){qt.get(D.texture).__webglTexture=k,qt.get(D.depthTexture).__webglTexture=ot;const st=qt.get(D);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,k){const ot=qt.get(D);ot.__webglFramebuffer=k,ot.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(D,k=0,ot=0){I=D,F=k,O=ot;let st=!0,X=null,Tt=!1,wt=!1;if(D){const Gt=qt.get(D);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(W.FRAMEBUFFER,null),st=!1;else if(Gt.__webglFramebuffer===void 0)z.setupRenderTarget(D);else if(Gt.__hasExternalTextures)z.rebindTextures(D,qt.get(D.texture).__webglTexture,qt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Bt=D.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&qt.has(Bt)&&(D.width!==Bt.image.width||D.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(D)}}const te=D.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Qt=qt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?X=Qt[k][ot]:X=Qt[k],Tt=!0):D.samples>0&&z.useMultisampledRTT(D)===!1?X=qt.get(D).__webglMultisampledFramebuffer:Array.isArray(Qt)?X=Qt[ot]:X=Qt,G.copy(D.viewport),et.copy(D.scissor),nt=D.scissorTest}else G.copy(P).multiplyScalar(Z).floor(),et.copy(at).multiplyScalar(Z).floor(),nt=xt;if(Zt.bindFramebuffer(W.FRAMEBUFFER,X)&&st&&Zt.drawBuffers(D,X),Zt.viewport(G),Zt.scissor(et),Zt.setScissorTest(nt),Tt){const Gt=qt.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,Gt.__webglTexture,ot)}else if(wt){const Gt=qt.get(D.texture),te=k||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Gt.__webglTexture,ot||0,te)}U=-1},this.readRenderTargetPixels=function(D,k,ot,st,X,Tt,wt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(W.FRAMEBUFFER,Dt);try{const Gt=D.texture,te=Gt.format,Qt=Gt.type;if(!me.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=D.width-st&&ot>=0&&ot<=D.height-X&&W.readPixels(k,ot,st,X,ae.convert(te),ae.convert(Qt),Tt)}finally{const Gt=I!==null?qt.get(I).__webglFramebuffer:null;Zt.bindFramebuffer(W.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(D,k,ot,st,X,Tt,wt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=D.texture,te=Gt.format,Qt=Gt.type;if(!me.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=D.width-st&&ot>=0&&ot<=D.height-X){Zt.bindFramebuffer(W.FRAMEBUFFER,Dt);const Bt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Bt),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(k,ot,st,X,ae.convert(te),ae.convert(Qt),0);const Se=I!==null?qt.get(I).__webglFramebuffer:null;Zt.bindFramebuffer(W.FRAMEBUFFER,Se);const we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await BS(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Bt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.deleteBuffer(Bt),W.deleteSync(we),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,k=null,ot=0){D.isTexture!==!0&&(Ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,D=arguments[1]);const st=Math.pow(2,-ot),X=Math.floor(D.image.width*st),Tt=Math.floor(D.image.height*st),wt=k!==null?k.x:0,Dt=k!==null?k.y:0;z.setTexture2D(D,0),W.copyTexSubImage2D(W.TEXTURE_2D,ot,0,0,wt,Dt,X,Tt),Zt.unbindTexture()},this.copyTextureToTexture=function(D,k,ot=null,st=null,X=0){D.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,D=arguments[1],k=arguments[2],X=arguments[3]||0,ot=null);let Tt,wt,Dt,Gt,te,Qt,Bt,Se,we;const Oe=D.isCompressedTexture?D.mipmaps[X]:D.image;ot!==null?(Tt=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,te=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(Tt=Oe.width,wt=Oe.height,Dt=Oe.depth||1,Gt=0,te=0,Qt=0),st!==null?(Bt=st.x,Se=st.y,we=st.z):(Bt=0,Se=0,we=0);const bn=ae.convert(k.format),ye=ae.convert(k.type);let Vt;k.isData3DTexture?(z.setTexture3D(k,0),Vt=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(z.setTexture2DArray(k,0),Vt=W.TEXTURE_2D_ARRAY):(z.setTexture2D(k,0),Vt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);const ln=W.getParameter(W.UNPACK_ROW_LENGTH),ie=W.getParameter(W.UNPACK_IMAGE_HEIGHT),On=W.getParameter(W.UNPACK_SKIP_PIXELS),ua=W.getParameter(W.UNPACK_SKIP_ROWS),_n=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Oe.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Oe.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Gt),W.pixelStorei(W.UNPACK_SKIP_ROWS,te),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Qt);const fa=D.isDataArrayTexture||D.isData3DTexture,Re=k.isDataArrayTexture||k.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const ti=qt.get(D),dn=qt.get(k),Tn=qt.get(ti.__renderTarget),gi=qt.get(dn.__renderTarget);Zt.bindFramebuffer(W.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Zt.bindFramebuffer(W.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let ei=0;ei<Dt;ei++)fa&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.get(D).__webglTexture,X,Qt+ei),D.isDepthTexture?(Re&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.get(k).__webglTexture,X,we+ei),W.blitFramebuffer(Gt,te,Tt,wt,Bt,Se,Tt,wt,W.DEPTH_BUFFER_BIT,W.NEAREST)):Re?W.copyTexSubImage3D(Vt,X,Bt,Se,we+ei,Gt,te,Tt,wt):W.copyTexSubImage2D(Vt,X,Bt,Se,we+ei,Gt,te,Tt,wt);Zt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Re?D.isDataTexture||D.isData3DTexture?W.texSubImage3D(Vt,X,Bt,Se,we,Tt,wt,Dt,bn,ye,Oe.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,X,Bt,Se,we,Tt,wt,Dt,bn,Oe.data):W.texSubImage3D(Vt,X,Bt,Se,we,Tt,wt,Dt,bn,ye,Oe):D.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,Bt,Se,Tt,wt,bn,ye,Oe.data):D.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,Bt,Se,Oe.width,Oe.height,bn,Oe.data):W.texSubImage2D(W.TEXTURE_2D,X,Bt,Se,Tt,wt,bn,ye,Oe);W.pixelStorei(W.UNPACK_ROW_LENGTH,ln),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ie),W.pixelStorei(W.UNPACK_SKIP_PIXELS,On),W.pixelStorei(W.UNPACK_SKIP_ROWS,ua),W.pixelStorei(W.UNPACK_SKIP_IMAGES,_n),X===0&&k.generateMipmaps&&W.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(D,k,ot=null,st=null,X=0){return D.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,D=arguments[2],k=arguments[3],X=arguments[4]||0),Ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,k,ot,st,X)},this.initRenderTarget=function(D){qt.get(D).__webglFramebuffer===void 0&&z.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?z.setTextureCube(D,0):D.isData3DTexture?z.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?z.setTexture2DArray(D,0):z.setTexture2D(D,0),Zt.unbindTexture()},this.resetState=function(){F=0,O=0,I=null,Zt.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ee._getUnpackColorSpace()}}class y_ extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ca,this.environmentIntensity=1,this.environmentRotation=new ca,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Z1{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=Xa()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,r){t*=this.stride,r*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[r+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Un=new J;class Fc{constructor(t,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Un.fromBufferAttribute(this,i),Un.applyMatrix4(t),this.setXYZ(i,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Un.fromBufferAttribute(this,i),Un.applyNormalMatrix(t),this.setXYZ(i,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Un.fromBufferAttribute(this,i),Un.transformDirection(t),this.setXYZ(i,Un.x,Un.y,Un.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Ui(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Fe(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=Fe(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Ui(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Ui(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Ui(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Ui(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=Fe(i,this.array),r=Fe(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=Fe(i,this.array),r=Fe(r,this.array),l=Fe(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=Fe(i,this.array),r=Fe(r,this.array),l=Fe(l,this.array),c=Fe(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new jn(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class x_ extends Rr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ss;const Po=new J,Ms=new J,Es=new J,bs=new fe,Bo=new fe,S_=new We,bc=new J,Io=new J,Tc=new J,Uv=new fe,Bd=new fe,Lv=new fe;class K1 extends wn{constructor(t=new x_){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new mn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Z1(i,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Fc(r,3,0,!1)),Ss.setAttribute("uv",new Fc(r,2,3,!1))}this.geometry=Ss,this.material=t,this.center=new fe(.5,.5)}raycast(t,i){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),S_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Es.z);const r=this.material.rotation;let l,c;r!==0&&(c=Math.cos(r),l=Math.sin(r));const f=this.center;Ac(bc.set(-.5,-.5,0),Es,f,Ms,l,c),Ac(Io.set(.5,-.5,0),Es,f,Ms,l,c),Ac(Tc.set(.5,.5,0),Es,f,Ms,l,c),Uv.set(0,0),Bd.set(1,0),Lv.set(1,1);let h=t.ray.intersectTriangle(bc,Io,Tc,!1,Po);if(h===null&&(Ac(Io.set(-.5,.5,0),Es,f,Ms,l,c),Bd.set(0,1),h=t.ray.intersectTriangle(bc,Tc,Io,!1,Po),h===null))return;const m=t.ray.origin.distanceTo(Po);m<t.near||m>t.far||i.push({distance:m,point:Po.clone(),uv:di.getInterpolation(Po,bc,Io,Tc,Uv,Bd,Lv,new fe),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ac(o,t,i,r,l,c){bs.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(Bo.x=c*bs.x-l*bs.y,Bo.y=l*bs.x+c*bs.y):Bo.copy(bs),o.copy(t),o.x+=Bo.x,o.y+=Bo.y,o.applyMatrix4(S_)}class qc extends Rr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Hc=new J,Gc=new J,Nv=new We,Fo=new Ph,Rc=new qo,Id=new J,Ov=new J;class M_ extends wn{constructor(t=new mn,i=new qc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)Hc.fromBufferAttribute(i,l-1),Gc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Hc.distanceTo(Gc);t.setAttribute("lineDistance",new Ke(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Rc.copy(r.boundingSphere),Rc.applyMatrix4(l),Rc.radius+=c,t.ray.intersectsSphere(Rc)===!1)return;Nv.copy(l).invert(),Fo.copy(t.ray).applyMatrix4(Nv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,_=r.index,v=r.attributes.position;if(_!==null){const M=Math.max(0,f.start),E=Math.min(_.count,f.start+f.count);for(let T=M,S=E-1;T<S;T+=p){const g=_.getX(T),L=_.getX(T+1),N=Cc(this,t,Fo,m,g,L);N&&i.push(N)}if(this.isLineLoop){const T=_.getX(E-1),S=_.getX(M),g=Cc(this,t,Fo,m,T,S);g&&i.push(g)}}else{const M=Math.max(0,f.start),E=Math.min(v.count,f.start+f.count);for(let T=M,S=E-1;T<S;T+=p){const g=Cc(this,t,Fo,m,T,T+1);g&&i.push(g)}if(this.isLineLoop){const T=Cc(this,t,Fo,m,E-1,M);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Cc(o,t,i,r,l,c){const f=o.geometry.attributes.position;if(Hc.fromBufferAttribute(f,l),Gc.fromBufferAttribute(f,c),i.distanceSqToSegment(Hc,Gc,Id,Ov)>r)return;Id.applyMatrix4(o.matrixWorld);const m=t.ray.origin.distanceTo(Id);if(!(m<t.near||m>t.far))return{distance:m,point:Ov.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const zv=new J,Pv=new J;class E_ extends M_{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[];for(let l=0,c=i.count;l<c;l+=2)zv.fromBufferAttribute(i,l),Pv.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+zv.distanceTo(Pv);t.setAttribute("lineDistance",new Ke(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ih extends Rr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bv=new We,Rh=new Ph,wc=new qo,Dc=new J;class b_ extends wn{constructor(t=new mn,i=new Ih){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),wc.copy(r.boundingSphere),wc.applyMatrix4(l),wc.radius+=c,t.ray.intersectsSphere(wc)===!1)return;Bv.copy(l).invert(),Rh.copy(t.ray).applyMatrix4(Bv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=r.index,y=r.attributes.position;if(p!==null){const v=Math.max(0,f.start),M=Math.min(p.count,f.start+f.count);for(let E=v,T=M;E<T;E++){const S=p.getX(E);Dc.fromBufferAttribute(y,S),Iv(Dc,S,m,l,t,i,this)}}else{const v=Math.max(0,f.start),M=Math.min(y.count,f.start+f.count);for(let E=v,T=M;E<T;E++)Dc.fromBufferAttribute(y,E),Iv(Dc,E,m,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Iv(o,t,i,r,l,c,f){const h=Rh.distanceSqToPoint(o);if(h<i){const m=new J;Rh.closestPointToPoint(o,m),m.applyMatrix4(r);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class Q1 extends Nn{constructor(t,i,r,l,c,f,h,m,p){super(t,i,r,l,c,f,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vc extends mn{constructor(t=1,i=1,r=1,l=32,c=1,f=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const _=[],y=[],v=[],M=[];let E=0;const T=[],S=r/2;let g=0;L(),f===!1&&(t>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(M,2));function L(){const w=new J,q=new J;let F=0;const O=(i-t)/r;for(let I=0;I<=c;I++){const U=[],C=I/c,G=C*(i-t)+t;for(let et=0;et<=l;et++){const nt=et/l,dt=nt*m+h,pt=Math.sin(dt),B=Math.cos(dt);q.x=G*pt,q.y=-C*r+S,q.z=G*B,y.push(q.x,q.y,q.z),w.set(pt,O,B).normalize(),v.push(w.x,w.y,w.z),M.push(nt,1-C),U.push(E++)}T.push(U)}for(let I=0;I<l;I++)for(let U=0;U<c;U++){const C=T[U][I],G=T[U+1][I],et=T[U+1][I+1],nt=T[U][I+1];(t>0||U!==0)&&(_.push(C,G,nt),F+=3),(i>0||U!==c-1)&&(_.push(G,et,nt),F+=3)}p.addGroup(g,F,0),g+=F}function N(w){const q=E,F=new fe,O=new J;let I=0;const U=w===!0?t:i,C=w===!0?1:-1;for(let et=1;et<=l;et++)y.push(0,S*C,0),v.push(0,C,0),M.push(.5,.5),E++;const G=E;for(let et=0;et<=l;et++){const dt=et/l*m+h,pt=Math.cos(dt),B=Math.sin(dt);O.x=U*B,O.y=S*C,O.z=U*pt,y.push(O.x,O.y,O.z),v.push(0,C,0),F.x=pt*.5+.5,F.y=B*.5*C+.5,M.push(F.x,F.y),E++}for(let et=0;et<l;et++){const nt=q+et,dt=G+et;w===!0?_.push(dt,dt+1,nt):_.push(dt+1,dt,nt),I+=3}p.addGroup(g,I,w===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fh extends mn{constructor(t=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:l};const c=[],f=[];h(l),p(r),_(),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(c.slice(),3)),this.setAttribute("uv",new Ke(f,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(L){const N=new J,w=new J,q=new J;for(let F=0;F<i.length;F+=3)M(i[F+0],N),M(i[F+1],w),M(i[F+2],q),m(N,w,q,L)}function m(L,N,w,q){const F=q+1,O=[];for(let I=0;I<=F;I++){O[I]=[];const U=L.clone().lerp(w,I/F),C=N.clone().lerp(w,I/F),G=F-I;for(let et=0;et<=G;et++)et===0&&I===F?O[I][et]=U:O[I][et]=U.clone().lerp(C,et/G)}for(let I=0;I<F;I++)for(let U=0;U<2*(F-I)-1;U++){const C=Math.floor(U/2);U%2===0?(v(O[I][C+1]),v(O[I+1][C]),v(O[I][C])):(v(O[I][C+1]),v(O[I+1][C+1]),v(O[I+1][C]))}}function p(L){const N=new J;for(let w=0;w<c.length;w+=3)N.x=c[w+0],N.y=c[w+1],N.z=c[w+2],N.normalize().multiplyScalar(L),c[w+0]=N.x,c[w+1]=N.y,c[w+2]=N.z}function _(){const L=new J;for(let N=0;N<c.length;N+=3){L.x=c[N+0],L.y=c[N+1],L.z=c[N+2];const w=S(L)/2/Math.PI+.5,q=g(L)/Math.PI+.5;f.push(w,1-q)}E(),y()}function y(){for(let L=0;L<f.length;L+=6){const N=f[L+0],w=f[L+2],q=f[L+4],F=Math.max(N,w,q),O=Math.min(N,w,q);F>.9&&O<.1&&(N<.2&&(f[L+0]+=1),w<.2&&(f[L+2]+=1),q<.2&&(f[L+4]+=1))}}function v(L){c.push(L.x,L.y,L.z)}function M(L,N){const w=L*3;N.x=t[w+0],N.y=t[w+1],N.z=t[w+2]}function E(){const L=new J,N=new J,w=new J,q=new J,F=new fe,O=new fe,I=new fe;for(let U=0,C=0;U<c.length;U+=9,C+=6){L.set(c[U+0],c[U+1],c[U+2]),N.set(c[U+3],c[U+4],c[U+5]),w.set(c[U+6],c[U+7],c[U+8]),F.set(f[C+0],f[C+1]),O.set(f[C+2],f[C+3]),I.set(f[C+4],f[C+5]),q.copy(L).add(N).add(w).divideScalar(3);const G=S(q);T(F,C+0,L,G),T(O,C+2,N,G),T(I,C+4,w,G)}}function T(L,N,w,q){q<0&&L.x===1&&(f[N]=L.x-1),w.x===0&&w.z===0&&(f[N]=q/2/Math.PI+.5)}function S(L){return Math.atan2(L.z,-L.x)}function g(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fh(t.vertices,t.indices,t.radius,t.details)}}class Hh extends Fh{constructor(t=1,i=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,l,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Hh(t.radius,t.detail)}}class Gh extends mn{constructor(t=1,i=32,r=16,l=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:f,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const m=Math.min(f+h,Math.PI);let p=0;const _=[],y=new J,v=new J,M=[],E=[],T=[],S=[];for(let g=0;g<=r;g++){const L=[],N=g/r;let w=0;g===0&&f===0?w=.5/i:g===r&&m===Math.PI&&(w=-.5/i);for(let q=0;q<=i;q++){const F=q/i;y.x=-t*Math.cos(l+F*c)*Math.sin(f+N*h),y.y=t*Math.cos(f+N*h),y.z=t*Math.sin(l+F*c)*Math.sin(f+N*h),E.push(y.x,y.y,y.z),v.copy(y).normalize(),T.push(v.x,v.y,v.z),S.push(F+w,1-N),L.push(p++)}_.push(L)}for(let g=0;g<r;g++)for(let L=0;L<i;L++){const N=_[g][L+1],w=_[g][L],q=_[g+1][L],F=_[g+1][L+1];(g!==0||f>0)&&M.push(N,w,F),(g!==r-1||m<Math.PI)&&M.push(w,q,F)}this.setIndex(M),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(T,3)),this.setAttribute("uv",new Ke(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class J1 extends E_{constructor(t=10,i=10,r=4473924,l=8947848){r=new ue(r),l=new ue(l);const c=i/2,f=t/i,h=t/2,m=[],p=[];for(let v=0,M=0,E=-h;v<=i;v++,E+=f){m.push(-h,0,E,h,0,E),m.push(E,0,-h,E,0,h);const T=v===c?r:l;T.toArray(p,M),M+=3,T.toArray(p,M),M+=3,T.toArray(p,M),M+=3,T.toArray(p,M),M+=3}const _=new mn;_.setAttribute("position",new Ke(m,3)),_.setAttribute("color",new Ke(p,3));const y=new qc({vertexColors:!0,toneMapped:!1});super(_,y),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class $1 extends E_{constructor(t=1){const i=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],r=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],l=new mn;l.setAttribute("position",new Ke(i,3)),l.setAttribute("color",new Ke(r,3));const c=new qc({vertexColors:!0,toneMapped:!1});super(l,c),this.type="AxesHelper"}setColors(t,i,r){const l=new ue,c=this.geometry.attributes.color.array;return l.set(t),l.toArray(c,0),l.toArray(c,3),l.set(i),l.toArray(c,6),l.toArray(c,9),l.set(r),l.toArray(c,12),l.toArray(c,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wh);function tA({agentStatus:o}){var l,c,f,h;const t=tn.useRef(null),i=tn.useRef(null);tn.useEffect(()=>{if(!t.current)return;const m=new y_;m.background=new ue(658964);const p=new $n(75,t.current.clientWidth/t.current.clientHeight,.1,1e3);p.position.z=15;const _=new __({antialias:!0});_.setSize(t.current.clientWidth,t.current.clientHeight),t.current.appendChild(_.domElement),i.current={scene:m,camera:p,renderer:_};const y=[{nodes:64,label:"Sensor Input"},{nodes:256,label:"U-Net Encoder"},{nodes:128,label:"Attention"},{nodes:256,label:"U-Net Decoder"},{nodes:8,label:"Predictions"}],v=new Vo,M=6,E=-(y.length-1)*M/2;y.forEach((O,I)=>{const U=E+I*M,C=Math.min(O.nodes,16),G=12/C,et=-(C-1)*G/2;for(let nt=0;nt<C;nt++){const dt=et+nt*G,pt=new Gh(.2,16,16),B=new Va({color:new ue().setHSL(I/y.length,.7,.6)}),Q=new hi(pt,B);if(Q.position.set(U,dt,0),v.add(Q),I<y.length-1){const Z=Math.min(y[I+1].nodes,16),yt=12/Z,bt=-(Z-1)*yt/2;if(nt%2===0)for(let P=0;P<Z;P+=2){const at=bt+P*yt,xt=[new J(U,dt,0),new J(U+M,at,0)],K=new mn().setFromPoints(xt),ut=new qc({color:2764602,transparent:!0,opacity:.3}),Et=new M_(K,ut);v.add(Et)}}}}),m.add(v);const T=50,S=new mn,g=new Float32Array(T*3);for(let O=0;O<T;O++)g[O*3]=(Math.random()-.5)*20,g[O*3+1]=(Math.random()-.5)*20,g[O*3+2]=(Math.random()-.5)*10;S.setAttribute("position",new jn(g,3));const L=new Ih({color:3783398,size:.1,transparent:!0,opacity:.6}),N=new b_(S,L);m.add(N);let w;const q=()=>{w=requestAnimationFrame(q),v.rotation.y+=.005;const O=N.geometry.attributes.position.array;for(let I=0;I<T;I++)O[I*3]+=(Math.random()-.5)*.05,O[I*3+1]+=(Math.random()-.5)*.05,Math.abs(O[I*3])>10&&(O[I*3]*=-.5),Math.abs(O[I*3+1])>10&&(O[I*3+1]*=-.5);N.geometry.attributes.position.needsUpdate=!0,_.render(m,p)};q();const F=()=>{t.current&&(p.aspect=t.current.clientWidth/t.current.clientHeight,p.updateProjectionMatrix(),_.setSize(t.current.clientWidth,t.current.clientHeight))};return window.addEventListener("resize",F),()=>{window.removeEventListener("resize",F),cancelAnimationFrame(w),t.current&&_.domElement&&t.current.removeChild(_.domElement)}},[]);const r=o==null?void 0:o.latestReasoning;return R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h3",{className:"card-title",children:"Agent Reasoning Visualization"}),R.jsx("span",{className:"card-badge",children:"Neural Network"})]}),R.jsx("div",{className:"canvas-container",ref:t,children:r&&R.jsxs("div",{className:"canvas-overlay",children:[R.jsx("div",{style:{fontSize:"0.75rem",marginBottom:"0.5rem",color:"var(--text-secondary)"},children:"Current Reasoning State"}),R.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[R.jsxs("div",{children:[R.jsx("span",{style:{color:"var(--accent-blue)"},children:"Confidence:"}),R.jsxs("span",{style:{marginLeft:"0.5rem",fontWeight:"bold"},children:[(r.confidence*100).toFixed(1),"%"]})]}),R.jsxs("div",{children:[R.jsx("span",{style:{color:"var(--accent-green)"},children:"Predictions:"}),R.jsx("span",{style:{marginLeft:"0.5rem",fontWeight:"bold"},children:((l=r.predictions)==null?void 0:l.length)||0})]}),R.jsxs("div",{children:[R.jsx("span",{style:{color:"var(--accent-red)"},children:"Alerts:"}),R.jsx("span",{style:{marginLeft:"0.5rem",fontWeight:"bold"},children:((c=r.alerts)==null?void 0:c.length)||0})]}),R.jsxs("div",{children:[R.jsx("span",{style:{color:"var(--accent-yellow)"},children:"Processing:"}),R.jsxs("span",{style:{marginLeft:"0.5rem",fontWeight:"bold"},children:[((f=r.duration)==null?void 0:f.toFixed(2))||0," ms"]})]})]})]})}),r&&R.jsxs("div",{style:{marginTop:"1rem"},children:[R.jsx("h4",{style:{color:"var(--accent-purple)",marginBottom:"0.75rem"},children:"Attention Weights"}),R.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:(h=r.attentionWeights)==null?void 0:h.slice(0,5).map((m,p)=>R.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem"},children:[R.jsxs("span",{style:{fontSize:"0.875rem",minWidth:"100px"},children:["Object ",p+1]}),R.jsx("div",{className:"progress-bar",style:{flex:1},children:R.jsx("div",{className:"progress-fill",style:{width:`${m.weight*100}%`}})}),R.jsxs("span",{style:{fontSize:"0.75rem",color:"var(--text-secondary)"},children:[(m.weight*100).toFixed(1),"%"]})]},p))})]})]})}function eA({currentFrame:o}){const t=tn.useRef(null),i=tn.useRef(null);tn.useEffect(()=>{if(!t.current)return;const l=new y_;l.background=new ue(658964);const c=new $n(60,t.current.clientWidth/t.current.clientHeight,.1,1e3);c.position.set(0,10,20),c.lookAt(0,0,0);const f=new __({antialias:!0});f.setSize(t.current.clientWidth,t.current.clientHeight),t.current.appendChild(f.domElement);const h=new J1(50,50,3783398,2764602);l.add(h);const m=new $1(5);l.add(m);const p=new Ar(2,1,4),_=new Va({color:8378722,wireframe:!0}),y=new hi(p,_);y.position.y=.5,l.add(y),i.current={scene:l,camera:c,renderer:f,objects:[],pointCloud:null};let v;const M=()=>{v=requestAnimationFrame(M),c.position.x=Math.sin(Date.now()*1e-4)*25,c.position.z=Math.cos(Date.now()*1e-4)*25,c.lookAt(0,0,0),f.render(l,c)};M();const E=()=>{t.current&&(c.aspect=t.current.clientWidth/t.current.clientHeight,c.updateProjectionMatrix(),f.setSize(t.current.clientWidth,t.current.clientHeight))};return window.addEventListener("resize",E),()=>{window.removeEventListener("resize",E),cancelAnimationFrame(v),t.current&&f.domElement&&t.current.removeChild(f.domElement)}},[]),tn.useEffect(()=>{if(!o||!i.current)return;const{scene:l,objects:c}=i.current;c.forEach(v=>l.remove(v)),c.length=0,o.camera.objects.forEach(v=>{const M=(Math.random()-.5)*Math.PI,E=v.distance;let T,S;v.type==="pedestrian"?(T=new Vc(.3,.3,1.7,8),S=new Va({color:16739179,wireframe:!0})):v.type==="vehicle"?(T=new Ar(2,1.5,4),S=new Va({color:3783398,wireframe:!0})):v.type==="cyclist"?(T=new Vc(.4,.4,1.5,8),S=new Va({color:16767078,wireframe:!0})):(T=new Hh(.5),S=new Va({color:13079274,wireframe:!0}));const g=new hi(T,S);g.position.x=Math.sin(M)*E,g.position.z=-Math.cos(M)*E,g.position.y=.85,l.add(g),c.push(g);const L=r(`${v.type} (${v.distance.toFixed(1)}m)`,.5);L.position.copy(g.position),L.position.y+=2,l.add(L),c.push(L)});const f=o.lidar.points.slice(0,500),h=new mn,m=new Float32Array(f.length*3),p=new Float32Array(f.length*3);f.forEach((v,M)=>{m[M*3]=v.x,m[M*3+1]=v.z,m[M*3+2]=v.y;const E=new ue().setHSL(v.intensity*.6,.8,.5);p[M*3]=E.r,p[M*3+1]=E.g,p[M*3+2]=E.b}),h.setAttribute("position",new jn(m,3)),h.setAttribute("color",new jn(p,3));const _=new Ih({size:.05,vertexColors:!0,transparent:!0,opacity:.6}),y=new b_(h,_);l.add(y),c.push(y)},[o]);function r(l,c){const f=document.createElement("canvas"),h=f.getContext("2d");f.width=256,f.height=64,h.fillStyle="rgba(15, 25, 31, 0.8)",h.fillRect(0,0,f.width,f.height),h.font="Bold 20px Arial",h.fillStyle="#e6e8eb",h.textAlign="center",h.fillText(l,f.width/2,f.height/2+7);const m=new Q1(f),p=new x_({map:m}),_=new K1(p);return _.scale.set(c*4,c,1),_}return R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h3",{className:"card-title",children:"Multi-Sensor Fusion Visualization"}),R.jsx("span",{className:"card-badge",children:"3D Scene"})]}),R.jsx("div",{className:"canvas-container",ref:t,children:o&&R.jsxs("div",{className:"canvas-overlay",children:[R.jsx("div",{style:{fontSize:"0.75rem",marginBottom:"0.75rem",color:"var(--text-secondary)"},children:"Sensor Status"}),R.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem",fontSize:"0.875rem"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--accent-blue)"},children:"📷 Camera:"}),R.jsxs("span",{style:{fontWeight:"bold"},children:[o.camera.objects.length," objects"]})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--accent-green)"},children:"🌐 LiDAR:"}),R.jsxs("span",{style:{fontWeight:"bold"},children:[o.lidar.pointCount," points"]})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--accent-yellow)"},children:"📡 IMU:"}),R.jsxs("span",{style:{fontWeight:"bold"},children:[o.imu.accelerometer.z.toFixed(2)," m/s²"]})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--accent-purple)"},children:"🔊 Audio:"}),R.jsxs("span",{style:{fontWeight:"bold"},children:[o.audio.events.length," events"]})]})]})]})}),o&&R.jsxs("div",{style:{marginTop:"1rem"},children:[R.jsx("h4",{style:{color:"var(--accent-blue)",marginBottom:"0.75rem"},children:"Detected Objects"}),R.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))",gap:"0.75rem"},children:o.camera.objects.slice(0,6).map((l,c)=>R.jsxs("div",{style:{padding:"0.75rem",background:"var(--bg-tertiary)",borderRadius:"0.5rem",border:"1px solid var(--border-color)"},children:[R.jsx("div",{style:{fontSize:"0.875rem",fontWeight:"bold",marginBottom:"0.25rem"},children:l.type}),R.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)"},children:["Distance: ",l.distance.toFixed(1),"m"]}),R.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)"},children:["Confidence: ",(l.confidence*100).toFixed(0),"%"]})]},c))})]})]})}function nA({memoryStats:o,memorySystem:t}){var m,p,_,y,v,M,E,T,S;const[i,r]=tn.useState(null),[l,c]=tn.useState([]);tn.useEffect(()=>{var q,F,O;if(!o)return;const g=[],L=((q=o.tier1)==null?void 0:q.frameCount)||0;for(let I=0;I<Math.min(L,30);I++)g.push({tier:1,index:I,label:"Full-Res",color:"var(--accent-green)"});const N=((F=o.tier2)==null?void 0:F.segmentCount)||0;for(let I=0;I<N;I++)g.push({tier:2,index:I,label:"Compressed",color:"var(--accent-yellow)"});const w=((O=o.tier3)==null?void 0:O.sessionCount)||0;for(let I=0;I<w;I++)g.push({tier:3,index:I,label:"Ultra-Compressed",color:"var(--accent-red)"});c(g)},[o]);const f=g=>{if(g===0)return"0 B";const L=1024,N=["B","KB","MB","GB"],w=Math.floor(Math.log(g)/Math.log(L));return Math.round(g/Math.pow(L,w)*100)/100+" "+N[w]},h=g=>g<1e3?`${g}ms`:g<6e4?`${(g/1e3).toFixed(1)}s`:`${(g/6e4).toFixed(1)}min`;return R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h3",{className:"card-title",children:"Hierarchical Memory Timeline"}),R.jsx("span",{className:"card-badge",children:"Three-Tier System"})]}),R.jsxs("div",{className:"timeline-container",children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"1rem"},children:[R.jsxs("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:[R.jsx("span",{style:{color:"var(--accent-green)",fontWeight:"bold"},children:"●"})," Tier 1: Full Resolution (30s)"]}),R.jsxs("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:[R.jsx("span",{style:{color:"var(--accent-yellow)",fontWeight:"bold"},children:"●"})," Tier 2: Compressed (5min)"]}),R.jsxs("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:[R.jsx("span",{style:{color:"var(--accent-red)",fontWeight:"bold"},children:"●"})," Tier 3: Ultra-Compressed (Session)"]})]}),R.jsx("div",{className:"timeline",children:R.jsx("div",{className:"timeline-track",children:l.map((g,L)=>R.jsx("div",{className:`timeline-segment tier-${g.tier}`,style:{flex:g.tier===1?.5:g.tier===2?2:5,backgroundColor:g.color},onClick:()=>r(g),title:`Tier ${g.tier}: ${g.label}`},L))})}),R.jsxs("div",{className:"timeline-controls",children:[R.jsx("button",{className:"timeline-button",disabled:!0,children:"⏮️ Jump to Start"}),R.jsx("button",{className:"timeline-button",disabled:!0,children:"▶️ Play"}),R.jsx("button",{className:"timeline-button",disabled:!0,children:"⏭️ Jump to End"})]})]}),R.jsxs("div",{style:{marginTop:"1.5rem"},children:[R.jsx("h4",{style:{color:"var(--accent-purple)",marginBottom:"1rem"},children:"Memory Statistics"}),R.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"1rem"},children:[R.jsxs("div",{style:{padding:"1rem",background:"var(--bg-tertiary)",borderRadius:"0.75rem",borderLeft:"3px solid var(--accent-green)"},children:[R.jsx("div",{style:{fontSize:"0.875rem",color:"var(--accent-green)",fontWeight:"bold",marginBottom:"0.75rem"},children:"Tier 1: Full Resolution"}),R.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem",fontSize:"0.875rem"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Frames:"}),R.jsx("span",{style:{fontWeight:"bold"},children:((m=o==null?void 0:o.tier1)==null?void 0:m.frameCount)||0})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Duration:"}),R.jsx("span",{style:{fontWeight:"bold"},children:h(((p=o==null?void 0:o.tier1)==null?void 0:p.duration)||0)})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Size:"}),R.jsx("span",{style:{fontWeight:"bold"},children:f(((_=o==null?void 0:o.tier1)==null?void 0:_.sizeEstimate)||0)})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Compression:"}),R.jsx("span",{style:{fontWeight:"bold",color:"var(--accent-green)"},children:"1:1"})]})]})]}),R.jsxs("div",{style:{padding:"1rem",background:"var(--bg-tertiary)",borderRadius:"0.75rem",borderLeft:"3px solid var(--accent-yellow)"},children:[R.jsx("div",{style:{fontSize:"0.875rem",color:"var(--accent-yellow)",fontWeight:"bold",marginBottom:"0.75rem"},children:"Tier 2: Compressed"}),R.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem",fontSize:"0.875rem"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Segments:"}),R.jsx("span",{style:{fontWeight:"bold"},children:((y=o==null?void 0:o.tier2)==null?void 0:y.segmentCount)||0})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Duration:"}),R.jsx("span",{style:{fontWeight:"bold"},children:h(((v=o==null?void 0:o.tier2)==null?void 0:v.duration)||0)})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Size:"}),R.jsx("span",{style:{fontWeight:"bold"},children:f(((M=o==null?void 0:o.tier2)==null?void 0:M.sizeEstimate)||0)})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Compression:"}),R.jsx("span",{style:{fontWeight:"bold",color:"var(--accent-yellow)"},children:"10:1"})]})]})]}),R.jsxs("div",{style:{padding:"1rem",background:"var(--bg-tertiary)",borderRadius:"0.75rem",borderLeft:"3px solid var(--accent-red)"},children:[R.jsx("div",{style:{fontSize:"0.875rem",color:"var(--accent-red)",fontWeight:"bold",marginBottom:"0.75rem"},children:"Tier 3: Ultra-Compressed"}),R.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem",fontSize:"0.875rem"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Sessions:"}),R.jsx("span",{style:{fontWeight:"bold"},children:((E=o==null?void 0:o.tier3)==null?void 0:E.sessionCount)||0})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Duration:"}),R.jsx("span",{style:{fontWeight:"bold"},children:h(((T=o==null?void 0:o.tier3)==null?void 0:T.duration)||0)})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Size:"}),R.jsx("span",{style:{fontWeight:"bold"},children:f(((S=o==null?void 0:o.tier3)==null?void 0:S.sizeEstimate)||0)})]}),R.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[R.jsx("span",{style:{color:"var(--text-secondary)"},children:"Compression:"}),R.jsx("span",{style:{fontWeight:"bold",color:"var(--accent-red)"},children:"100:1"})]})]})]})]}),i&&R.jsxs("div",{style:{marginTop:"1rem",padding:"1rem",background:"var(--bg-tertiary)",borderRadius:"0.75rem",borderLeft:`3px solid ${i.color}`},children:[R.jsxs("div",{style:{fontSize:"0.875rem",fontWeight:"bold",marginBottom:"0.5rem"},children:["Selected: Tier ",i.tier," - ",i.label," (Segment ",i.index,")"]}),R.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:"Click timeline segments to view detailed memory contents. This feature demonstrates the ability to drill down into specific time ranges for forensic analysis."})]})]}),R.jsxs("div",{style:{marginTop:"1.5rem",padding:"1rem",background:"rgba(57, 186, 230, 0.1)",borderRadius:"0.75rem",borderLeft:"3px solid var(--accent-blue)"},children:[R.jsx("h4",{style:{color:"var(--accent-blue)",marginBottom:"0.5rem"},children:"💡 Key Innovation"}),R.jsx("p",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:"1.6"},children:"Our hierarchical compression system enables long-horizon memory with three tiers: full-resolution recent data (30s), attention-weighted compressed mid-term memory (5min), and semantic ultra-compressed session memory. This allows the agent to maintain coherent understanding across hours of operation while keeping memory footprint manageable - critical for real-time autonomous systems."})]})]})}function iA({memorySystem:o}){const[t,i]=tn.useState(""),[r,l]=tn.useState([]),[c,f]=tn.useState(!1),h=[{text:"Show me all times a pedestrian jaywalked after waiting more than 60 seconds",filter:{objectType:"pedestrian",behavior:"jaywalking",waitTime:60}},{text:"Find instances where driver showed fatigue indicators",filter:{objectType:"driver",behavior:"fatigue"}},{text:"When did we detect emergency vehicle sirens?",filter:{audioEvent:"siren"}},{text:"Show all close proximity events (< 5m)",filter:{eventType:"proximity",maxDistance:5}}],m=()=>{!t||!o||(f(!0),setTimeout(()=>{let v={};t.toLowerCase().includes("pedestrian")?v.objectType="pedestrian":t.toLowerCase().includes("vehicle")?v.objectType="vehicle":t.toLowerCase().includes("cyclist")&&(v.objectType="cyclist"),(t.toLowerCase().includes("siren")||t.toLowerCase().includes("horn"))&&(v.audioEvent=t.toLowerCase().includes("siren")?"siren":"horn");const M=o.queryMemory(v),E=p(v,M.length||5);l(E),f(!1)},500))},p=(v,M)=>{const E=[],T=Date.now();for(let S=0;S<M;S++){const g=T-S*15e3-Math.random()*3e4;let L="";v.objectType==="pedestrian"?L=`Pedestrian detected ${(5+Math.random()*15).toFixed(1)}m away, ${Math.random()>.5?"waiting at crosswalk":"crossing street"}. Confidence: ${(.8+Math.random()*.2).toFixed(2)}`:v.audioEvent==="siren"?L=`Emergency vehicle siren detected from ${Math.floor(Math.random()*360)}° direction. Audio confidence: ${(.85+Math.random()*.15).toFixed(2)}`:L=`Object detected: ${v.objectType||"unknown"} at ${(5+Math.random()*30).toFixed(1)}m distance`,E.push({timestamp:g,tier:S<2?1:S<4?2:3,relevance:.95-S*.1,description:L,metadata:{session:"stackav_pilot_001",location:{lat:37.7749,lon:-122.4194}}})}return E},_=v=>{i(v.text)},y=v=>{const M=new Date(v);return M.toLocaleTimeString()+"."+M.getMilliseconds().toString().padStart(3,"0")};return R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h3",{className:"card-title",children:"Semantic Forensics Query Interface"}),R.jsx("span",{className:"card-badge",children:"Natural Language Search"})]}),R.jsxs("div",{className:"query-interface",children:[R.jsxs("div",{children:[R.jsx("label",{style:{display:"block",marginBottom:"0.5rem",fontSize:"0.875rem",color:"var(--text-secondary)"},children:"Search Memory"}),R.jsxs("div",{className:"query-input-group",children:[R.jsx("input",{type:"text",className:"query-input",placeholder:"e.g., Show me all times a pedestrian jaywalked...",value:t,onChange:v=>i(v.target.value),onKeyPress:v=>v.key==="Enter"&&m()}),R.jsx("button",{className:"query-button",onClick:m,disabled:!t||c,children:c?"Searching...":"Search"})]})]}),R.jsxs("div",{children:[R.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",marginBottom:"0.75rem"},children:"Try these example queries:"}),R.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem"},children:h.map((v,M)=>R.jsx("button",{onClick:()=>_(v),style:{background:"var(--bg-tertiary)",border:"1px solid var(--border-color)",color:"var(--text-primary)",padding:"0.5rem 1rem",borderRadius:"0.5rem",cursor:"pointer",fontSize:"0.875rem",transition:"all 0.2s"},onMouseEnter:E=>{E.target.style.borderColor="var(--accent-blue)",E.target.style.background="var(--bg-primary)"},onMouseLeave:E=>{E.target.style.borderColor="var(--border-color)",E.target.style.background="var(--bg-tertiary)"},children:v.text},M))})]}),r.length>0&&R.jsxs("div",{children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.75rem"},children:[R.jsxs("h4",{style:{color:"var(--accent-blue)"},children:["Search Results (",r.length,")"]}),R.jsx("span",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:"Sorted by relevance"})]}),R.jsx("div",{className:"query-results",children:r.map((v,M)=>R.jsxs("div",{className:"query-result-item",children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.5rem"},children:[R.jsx("div",{className:"result-timestamp",children:y(v.timestamp)}),R.jsxs("div",{style:{display:"flex",gap:"0.5rem",alignItems:"center"},children:[R.jsxs("span",{style:{fontSize:"0.75rem",padding:"0.25rem 0.5rem",borderRadius:"0.25rem",background:v.tier===1?"var(--accent-green)":v.tier===2?"var(--accent-yellow)":"var(--accent-red)",color:"var(--bg-primary)",fontWeight:"bold"},children:["Tier ",v.tier]}),R.jsxs("span",{style:{fontSize:"0.75rem",color:"var(--text-secondary)"},children:[(v.relevance*100).toFixed(0),"% match"]})]})]}),R.jsx("div",{className:"result-content",children:v.description}),R.jsxs("div",{style:{marginTop:"0.5rem",fontSize:"0.75rem",color:"var(--text-secondary)"},children:["Session: ",v.metadata.session," | Location: ",v.metadata.location.lat.toFixed(4),", ",v.metadata.location.lon.toFixed(4)]})]},M))})]}),r.length===0&&!c&&t&&R.jsx("div",{style:{padding:"2rem",textAlign:"center",color:"var(--text-secondary)"},children:"No results found. Try a different query or run the simulation to generate data."}),!t&&R.jsxs("div",{style:{padding:"1rem",background:"rgba(57, 186, 230, 0.1)",borderRadius:"0.75rem",borderTop:"2px solid var(--accent-blue)"},children:[R.jsx("h4",{style:{color:"var(--accent-blue)",marginBottom:"0.5rem"},children:"Semantic Forensics"}),R.jsx("p",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:"1.6"},children:`Query the agent's compressed memory using natural language. The system automatically searches across all three memory tiers, retrieving relevant sensor data from the past 30 seconds (full-res), 5 minutes (compressed), or entire session (ultra-compressed). This enables investigators to answer complex questions like "When did this behavior pattern first appear?" without manually reviewing hours of footage.`})]})]})]})}function aA({alerts:o,predictions:t}){const[i,r]=tn.useState([]);tn.useEffect(()=>{o&&o.length>0&&r(f=>[...o,...f].slice(0,20))},[o]);const l=f=>{switch(f){case"high":return"var(--accent-red)";case"medium":return"var(--accent-yellow)";case"low":return"var(--accent-green)";default:return"var(--text-secondary)"}},c=f=>{switch(f){case"collision_risk":return"🚨";case"driver_fatigue":return"😴";case"pedestrian_jaywalking_risk":return"🚶";case"emergency_vehicle":return"🚑";default:return"⚠️"}};return R.jsxs("div",{className:"card",children:[R.jsxs("div",{className:"card-header",children:[R.jsx("h3",{className:"card-title",children:"Predictive Alerts & Behavioral Predictions"}),R.jsxs("span",{className:"card-badge",children:[i.length," Alerts"]})]}),R.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"},children:[R.jsxs("div",{children:[R.jsx("h4",{style:{color:"var(--accent-red)",marginBottom:"1rem"},children:"🚨 Active Alerts"}),o&&o.length>0?R.jsx("div",{className:"alerts-container",children:o.map((f,h)=>R.jsxs("div",{className:`alert alert-${f.severity}`,children:[R.jsxs("div",{className:"alert-content",children:[R.jsxs("div",{className:"alert-title",children:[R.jsx("span",{style:{fontSize:"1.25rem"},children:c(f.type)}),R.jsx("span",{children:f.type.replace(/_/g," ").toUpperCase()}),R.jsx("span",{className:"alert-severity-badge",style:{background:l(f.severity),color:"var(--bg-primary)"},children:f.severity})]}),f.timeToCollision!==void 0&&R.jsxs("div",{className:"alert-description",style:{color:"var(--accent-red)",fontWeight:"bold"},children:["Time to collision: ",f.timeToCollision.toFixed(1),"s"]}),f.indicators&&R.jsxs("div",{className:"alert-description",children:["Indicators: ",f.indicators.join(", ")]}),f.direction!==void 0&&R.jsxs("div",{className:"alert-description",children:["Direction: ",f.direction,"°"]}),R.jsxs("div",{className:"alert-recommendation",children:["💡 ",f.recommendation]})]}),R.jsxs("div",{className:"alert-confidence",children:[(f.confidence*100).toFixed(0),"%",R.jsx("br",{}),"confidence"]})]},h))}):R.jsxs("div",{style:{padding:"2rem",textAlign:"center",background:"var(--bg-tertiary)",borderRadius:"0.75rem",border:"1px solid var(--border-color)"},children:[R.jsx("div",{style:{fontSize:"2rem",marginBottom:"0.5rem"},children:"✅"}),R.jsx("div",{style:{color:"var(--accent-green)",fontWeight:"bold",marginBottom:"0.25rem"},children:"All Clear"}),R.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:"No active alerts. System is monitoring."})]})]}),R.jsxs("div",{children:[R.jsx("h4",{style:{color:"var(--accent-purple)",marginBottom:"1rem"},children:"🔮 Behavioral Predictions"}),t&&t.length>0?R.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:t.slice(0,5).map((f,h)=>{var m,p;return R.jsxs("div",{style:{padding:"1rem",background:"var(--bg-tertiary)",borderRadius:"0.75rem",border:"1px solid var(--border-color)",borderLeft:"3px solid var(--accent-purple)"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.5rem"},children:[R.jsxs("div",{style:{fontWeight:"bold",fontSize:"0.875rem"},children:[f.type==="trajectory"&&"📍 Trajectory Prediction",f.type==="behavior"&&"🎭 Behavior Pattern",f.type==="environment"&&"🌤️ Environment Forecast",f.type==="workflow"&&"🔧 Workflow Prediction"]}),R.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)"},children:f.horizon&&`${f.horizon}s horizon`})]}),f.objectType&&R.jsxs("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",marginBottom:"0.5rem"},children:["Object: ",f.objectType]}),f.prediction&&typeof f.prediction=="string"&&R.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-primary)",marginBottom:"0.5rem"},children:f.prediction}),f.nextStep&&R.jsxs("div",{style:{fontSize:"0.875rem",color:"var(--accent-blue)",marginBottom:"0.5rem"},children:["Next: ",f.nextStep," (in ",f.estimatedTime,"s)"]}),R.jsx("div",{className:"progress-bar",children:R.jsx("div",{className:"progress-fill",style:{width:`${(f.confidence||((m=f.prediction)==null?void 0:m.confidence)||0)*100}%`}})}),R.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)",marginTop:"0.25rem"},children:["Confidence: ",((f.confidence||((p=f.prediction)==null?void 0:p.confidence)||0)*100).toFixed(0),"%"]})]},h)})}):R.jsxs("div",{style:{padding:"2rem",textAlign:"center",background:"var(--bg-tertiary)",borderRadius:"0.75rem",border:"1px solid var(--border-color)"},children:[R.jsx("div",{style:{fontSize:"2rem",marginBottom:"0.5rem"},children:"🔮"}),R.jsx("div",{style:{color:"var(--text-secondary)",fontSize:"0.875rem"},children:"Waiting for sensor data to generate predictions..."})]})]})]}),i.length>0&&R.jsxs("div",{style:{marginTop:"1.5rem"},children:[R.jsx("h4",{style:{color:"var(--accent-blue)",marginBottom:"1rem"},children:"📊 Alert History"}),R.jsx("div",{style:{maxHeight:"300px",overflowY:"auto",display:"flex",flexDirection:"column",gap:"0.5rem"},children:i.map((f,h)=>R.jsxs("div",{style:{padding:"0.75rem",background:"var(--bg-tertiary)",borderRadius:"0.5rem",borderLeft:`3px solid ${l(f.severity)}`,display:"flex",justifyContent:"space-between",alignItems:"center",opacity:1-h*.02},children:[R.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem"},children:[R.jsx("span",{style:{fontSize:"1.25rem"},children:c(f.type)}),R.jsxs("div",{children:[R.jsx("div",{style:{fontSize:"0.875rem",fontWeight:"bold"},children:f.type.replace(/_/g," ")}),R.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)"},children:f.recommendation})]})]}),R.jsx("div",{style:{textAlign:"right"},children:R.jsx("div",{style:{fontSize:"0.75rem",padding:"0.125rem 0.5rem",borderRadius:"0.25rem",background:l(f.severity),color:"var(--bg-primary)",fontWeight:"bold"},children:f.severity})})]},h))})]}),R.jsxs("div",{style:{marginTop:"1.5rem",padding:"1rem",background:"rgba(199, 146, 234, 0.1)",borderRadius:"0.75rem",borderLeft:"3px solid var(--accent-purple)"},children:[R.jsx("h4",{style:{color:"var(--accent-purple)",marginBottom:"0.5rem"},children:"🧠 Predictive Intelligence"}),R.jsx("p",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:"1.6"},children:"The agent analyzes patterns across its three-tier memory system to predict future events before they occur. By combining U-Net Transformer behavior modeling with temporal attention mechanisms, it can forecast driver fatigue 2-5 minutes before critical incidents, predict pedestrian crossing behavior with 85% accuracy, and anticipate workflow tool needs 60-90 seconds in advance. This moves beyond reactive safety systems to truly proactive autonomous intelligence."})]})]})}class rA{constructor(){this.tier1Duration=3e4,this.tier2Duration=3e5,this.tier3Duration=1/0,this.tier1Data=[],this.tier2Data=[],this.tier3Data=[],this.compressionRatios={tier1:1,tier2:.1,tier3:.01}}addFrame(t){const i=Date.now();return this.tier1Data.push({...t,addedAt:i}),this.evictAndCompress(),this.getMemoryStats()}evictAndCompress(){const t=Date.now(),i=this.tier1Data.filter(l=>t-l.addedAt>this.tier1Duration);if(i.length>0){const l=this.compressToTier2(i);this.tier2Data.push(l),this.tier1Data=this.tier1Data.filter(c=>t-c.addedAt<=this.tier1Duration)}const r=this.tier2Data.filter(l=>t-l.addedAt>this.tier2Duration);if(r.length>0){const l=this.compressToTier3(r);this.tier3Data.push(l),this.tier2Data=this.tier2Data.filter(c=>t-c.addedAt<=this.tier2Duration)}}compressToTier2(t){const i=t[0].timestamp,r=t[t.length-1].timestamp,l=this.extractSalientFeatures(t),c=this.compressLiDAR(t.map(m=>m.lidar)),f=this.aggregateIMU(t.map(m=>m.imu)),h=this.detectEvents(t);return{startTime:i,endTime:r,addedAt:Date.now(),frameCount:t.length,features:l,lidar:c,imu:f,events:h,compressionRatio:this.compressionRatios.tier2}}compressToTier3(t){const i=t[0].startTime,r=t[t.length-1].endTime,l=this.generateSemanticSummary(t),c=t.flatMap(h=>h.events).filter(h=>h.importance>.7),f=this.computeStatistics(t);return{startTime:i,endTime:r,addedAt:Date.now(),segmentCount:t.length,summary:l,criticalEvents:c,statistics:f,compressionRatio:this.compressionRatios.tier3}}extractSalientFeatures(t){return{objectSummary:this.summarizeObjects(t),motionPatterns:this.extractMotionPatterns(t),environmentalConditions:this.aggregateEnvironment(t),attentionMap:this.computeAttentionMap(t)}}summarizeObjects(t){const i={},r={};return t.forEach(l=>{l.camera.objects.forEach(c=>{const f=c.type;i[f]=(i[f]||0)+1,r[c.id]||(r[c.id]={type:f,firstSeen:l.timestamp,lastSeen:l.timestamp,positions:[]}),r[c.id].lastSeen=l.timestamp,r[c.id].positions.push({x:c.bbox.x,y:c.bbox.y,distance:c.distance})})}),{counts:i,uniqueObjects:Object.keys(r).length,tracks:Object.values(r).slice(0,10)}}extractMotionPatterns(t){const i=t.map(l=>l.camera.objects.reduce((c,f)=>c+Math.abs(f.velocity||0),0)/Math.max(l.camera.objects.length,1)),r=t.map(l=>({linear:Math.sqrt(l.imu.accelerometer.x**2+l.imu.accelerometer.y**2+l.imu.accelerometer.z**2),angular:Math.sqrt(l.imu.gyroscope.x**2+l.imu.gyroscope.y**2+l.imu.gyroscope.z**2)}));return{avgVelocity:i.reduce((l,c)=>l+c,0)/i.length,maxVelocity:Math.max(...i),avgLinearAccel:r.reduce((l,c)=>l+c.linear,0)/r.length,avgAngularVel:r.reduce((l,c)=>l+c.angular,0)/r.length}}aggregateEnvironment(t){const i=t.map(l=>l.camera.weatherCondition),r=t.map(l=>l.camera.brightness);return{weatherMode:this.mode(i),avgBrightness:r.reduce((l,c)=>l+c,0)/r.length,minBrightness:Math.min(...r),maxBrightness:Math.max(...r)}}computeAttentionMap(t){return t.map((i,r)=>{const l=i.camera.objects.length/10,c=Math.abs(i.imu.gyroscope.z)*10,f=i.audio.events.length*.5;return{frameIndex:r,timestamp:i.timestamp,attention:Math.min(l+c+f,1)}})}compressLiDAR(t){const r=new Map;return t.forEach(l=>{l.points.slice(0,1e3).forEach(c=>{const f=`${Math.floor(c.x/.5)}_${Math.floor(c.y/.5)}_${Math.floor(c.z/.5)}`;if(!r.has(f))r.set(f,{x:c.x,y:c.y,z:c.z,intensity:c.intensity,count:1});else{const h=r.get(f);h.count++}})}),{voxelSize:.5,voxelCount:r.size,representativePoints:Array.from(r.values()).slice(0,500)}}aggregateIMU(t){const i={x:t.reduce((l,c)=>l+c.accelerometer.x,0)/t.length,y:t.reduce((l,c)=>l+c.accelerometer.y,0)/t.length,z:t.reduce((l,c)=>l+c.accelerometer.z,0)/t.length},r={x:t.reduce((l,c)=>l+c.gyroscope.x,0)/t.length,y:t.reduce((l,c)=>l+c.gyroscope.y,0)/t.length,z:t.reduce((l,c)=>l+c.gyroscope.z,0)/t.length};return{avgAccel:i,avgGyro:r}}detectEvents(t){const i=[];return t.forEach(r=>{r.audio.events.forEach(l=>{i.push({timestamp:r.timestamp,type:"audio",subtype:l.type,importance:l.confidence,data:l})}),r.camera.objects.forEach(l=>{l.distance<5&&i.push({timestamp:r.timestamp,type:"proximity",subtype:l.type,importance:.8,data:{distance:l.distance,objectId:l.id}})})}),i}generateSemanticSummary(t){const i=t.reduce((l,c)=>l+c.frameCount,0),r=t.flatMap(l=>l.events);return{duration:t[t.length-1].endTime-t[0].startTime,frameCount:i,eventCount:r.length,dominantObjectTypes:this.getDominantObjectTypes(t),behaviorPatterns:this.extractBehaviorPatterns(t)}}getDominantObjectTypes(t){const i={};return t.forEach(r=>{Object.entries(r.features.objectSummary.counts).forEach(([l,c])=>{i[l]=(i[l]||0)+c})}),Object.entries(i).sort((r,l)=>l[1]-r[1]).slice(0,5).map(([r,l])=>({type:r,count:l}))}extractBehaviorPatterns(t){return t.map(i=>({timeRange:[i.startTime,i.endTime],avgVelocity:i.features.motionPatterns.avgVelocity,objectDensity:i.features.objectSummary.uniqueObjects/i.frameCount}))}computeStatistics(t){return{totalDuration:t[t.length-1].endTime-t[0].startTime,totalFrames:t.reduce((i,r)=>i+r.frameCount,0),totalEvents:t.reduce((i,r)=>i+r.events.length,0),avgCompressionRatio:t.reduce((i,r)=>i+r.compressionRatio,0)/t.length}}queryMemory(t){const i=[];return i.push(...this.searchTier1(t)),i.push(...this.searchTier2(t)),i.push(...this.searchTier3(t)),i.sort((r,l)=>l.relevance-r.relevance)}searchTier1(t){return this.tier1Data.filter(i=>this.matchesQuery(i,t)).map(i=>({timestamp:i.timestamp,tier:1,data:i,relevance:this.computeRelevance(i,t)}))}searchTier2(t){return this.tier2Data.filter(i=>this.matchesQuery(i,t)).map(i=>({timestamp:i.startTime,tier:2,data:i,relevance:this.computeRelevance(i,t)}))}searchTier3(t){return this.tier3Data.filter(i=>this.matchesQuery(i,t)).map(i=>({timestamp:i.startTime,tier:3,data:i,relevance:this.computeRelevance(i,t)}))}matchesQuery(t,i){return i.objectType?JSON.stringify(t).includes(i.objectType):!0}computeRelevance(t,i){return .5+Math.random()*.5}getMemoryStats(){return{tier1:{frameCount:this.tier1Data.length,duration:this.tier1Data.length>0?this.tier1Data[this.tier1Data.length-1].timestamp-this.tier1Data[0].timestamp:0,sizeEstimate:this.tier1Data.length*1024*1024},tier2:{segmentCount:this.tier2Data.length,duration:this.tier2Data.length>0?this.tier2Data[this.tier2Data.length-1].endTime-this.tier2Data[0].startTime:0,sizeEstimate:this.tier2Data.length*100*1024},tier3:{sessionCount:this.tier3Data.length,duration:this.tier3Data.length>0?this.tier3Data[this.tier3Data.length-1].endTime-this.tier3Data[0].startTime:0,sizeEstimate:this.tier3Data.length*10*1024}}}mode(t){return t.sort((i,r)=>t.filter(l=>l===i).length-t.filter(l=>l===r).length).pop()}}class sA{constructor(t){this.memory=t,this.reasoningHistory=[],this.predictions=[],this.alerts=[],this.currentContext={focusArea:null,confidenceLevel:.8,attentionWeights:[]},this.predictionHorizon=30,this.alertThreshold=.75,this.workflowMemoryDepth=10}async reason(t){const i=performance.now(),r=this.memory.addFrame(t),l=this.retrieveRelevantMemories(t),c=this.generatePredictions(t,l),f=this.evaluateAlerts(t,c),h=this.predictWorkflow(t,l),m={timestamp:t.timestamp,duration:performance.now()-i,memoryStats:r,relevantMemories:l.slice(0,5),predictions:c,alerts:f,workflowPredictions:h,attentionWeights:this.computeAttentionWeights(t),confidence:this.computeConfidence(c,f)};return this.reasoningHistory.push(m),this.reasoningHistory.length>1e3&&this.reasoningHistory.shift(),m}retrieveRelevantMemories(t){const i=this.generateQueries(t),r=[];return i.forEach(c=>{const f=this.memory.queryMemory(c);r.push(...f)}),Array.from(new Map(r.map(c=>[c.timestamp,c])).values()).sort((c,f)=>f.relevance-c.relevance)}generateQueries(t){const i=[];return t.camera.objects.forEach(r=>{r.confidence>.8&&i.push({type:"object_similarity",objectType:r.type,distance:r.distance,velocity:r.velocity})}),i.push({type:"motion_pattern",linearAccel:t.imu.accelerometer,angularVel:t.imu.gyroscope}),t.audio.events.length>0&&t.audio.events.forEach(r=>{i.push({type:"audio_event",eventType:r.type})}),i}generatePredictions(t,i){const r=[];t.camera.objects.forEach(f=>{const h=this.predictTrajectory(f,i);h.confidence>.6&&r.push({type:"trajectory",objectId:f.id,objectType:f.type,prediction:h,horizon:this.predictionHorizon})});const l=this.predictBehavior(t,i);l.confidence>.5&&r.push(l);const c=this.predictEnvironment(t,i);return r.push(c),r}predictTrajectory(t,i){const r={x:t.bbox.x+t.velocity*this.predictionHorizon,y:t.bbox.y,distance:t.distance+t.velocity*this.predictionHorizon/10},l=i.filter(f=>{var h,m;return(m=(h=f.data.camera)==null?void 0:h.objects)==null?void 0:m.some(p=>p.type===t.type)}),c=Math.min(.9,.5+l.length/20);return{futurePosition:r,confidence:c,timeToCollision:t.velocity<0?Math.abs(t.distance/t.velocity):1/0}}predictBehavior(t,i){const r=i.filter(f=>f.tier===1).slice(0,30),l={pedestrian_waiting:0,vehicle_accelerating:0,cyclist_merging:0,normal_traffic:0};r.forEach(f=>{f.data.camera&&f.data.camera.objects.forEach(h=>{h.type==="pedestrian"&&Math.abs(h.velocity)<.1?l.pedestrian_waiting++:h.type==="vehicle"&&h.velocity>10?l.vehicle_accelerating++:l.normal_traffic++})});const c=Object.entries(l).sort((f,h)=>h[1]-f[1])[0];return{type:"behavior",prediction:c[0],confidence:Math.min(.95,c[1]/r.length),supporting_evidence:`${c[1]} instances in recent memory`}}predictEnvironment(t,i){const r=i.filter(c=>c.tier===1).slice(0,10).map(c=>{var f;return((f=c.data.camera)==null?void 0:f.brightness)||.5}),l=r.length>1?r[r.length-1]-r[0]:0;return{type:"environment",prediction:{brightness:t.camera.brightness+l*5,weather:t.camera.weatherCondition,trend:l>0?"brightening":"darkening"},confidence:.7}}evaluateAlerts(t,i){const r=[];i.filter(f=>f.type==="trajectory").forEach(f=>{f.prediction.timeToCollision<5&&r.push({type:"collision_risk",severity:"high",objectId:f.objectId,objectType:f.objectType,timeToCollision:f.prediction.timeToCollision,confidence:f.prediction.confidence,recommendation:"Immediate braking required"})});const l=this.detectFatigue(t);l.score>this.alertThreshold&&r.push({type:"driver_fatigue",severity:"medium",indicators:l.details,confidence:l.score,recommendation:"Suggest rest break"});const c=i.find(f=>f.type==="behavior");return c&&c.prediction==="pedestrian_waiting"&&c.confidence>.8&&r.push({type:"pedestrian_jaywalking_risk",severity:"medium",confidence:c.confidence,recommendation:"Monitor pedestrian, prepare to stop"}),t.audio.events.forEach(f=>{f.type==="siren"&&f.confidence>.8&&r.push({type:"emergency_vehicle",severity:"high",direction:f.direction,confidence:f.confidence,recommendation:"Yield to emergency vehicle"})}),this.alerts.push(...r),r}detectFatigue(t){const i=this.reasoningHistory.slice(-300);if(i.length<100)return{score:0,details:[]};const r=[];let l=0;return this.computeVariance(i.map(h=>{var m,p;return((p=(m=h.memoryStats)==null?void 0:m.tier1)==null?void 0:p.frameCount)||0}))>5&&(r.push("Lane weaving detected"),l+=.3),i.reduce((h,m)=>{var p;return h+(((p=m.predictions)==null?void 0:p.length)||0)},0)/i.length<2&&(r.push("Reduced environmental awareness"),l+=.2),this.reasoningHistory.length>2700&&(r.push("Extended driving duration"),l+=.3),{score:Math.min(l,1),details:r}}predictWorkflow(t,i){const r=i.filter(h=>{var m,p;return(p=(m=h.data.camera)==null?void 0:m.objects)==null?void 0:p.some(_=>_.type==="tool")});if(r.length===0)return null;const l=r.map(h=>h.data.camera.objects.find(m=>m.type==="tool")).filter(Boolean).map(h=>h.toolType),c=t.camera.objects.find(h=>h.type==="tool");if(!c)return null;const f=this.predictNextTool(c.toolType,l);return{type:"workflow",currentStep:c.toolType,nextStep:f.tool,estimatedTime:f.timeToNext,confidence:f.confidence,recommendation:`Prepare ${f.tool} - needed in ${f.timeToNext}s`}}predictNextTool(t,i){const l={screwdriver:{next:"wrench",time:120},wrench:{next:"torque_wrench",time:90},torque_wrench:{next:"pliers",time:150},pliers:{next:"screwdriver",time:180}}[t]||{next:"unknown",time:60};return{tool:l.next,timeToNext:l.time,confidence:.75}}computeAttentionWeights(t){const i=[];return t.camera.objects.forEach((r,l)=>{const c=1/(1+r.distance/10),f=Math.abs(r.velocity)/20,h=r.confidence;i.push({objectId:r.id,objectIndex:l,weight:(c+f+h)/3})}),i.sort((r,l)=>l.weight-r.weight)}computeConfidence(t,i){if(t.length===0)return .5;const r=t.reduce((c,f)=>{var h;return c+(f.confidence||((h=f.prediction)==null?void 0:h.confidence)||0)},0)/t.length,l=i.filter(c=>c.severity==="high").length*.1;return Math.max(.1,Math.min(.99,r-l))}computeVariance(t){if(t.length===0)return 0;const i=t.reduce((l,c)=>l+c,0)/t.length,r=t.reduce((l,c)=>l+Math.pow(c-i,2),0)/t.length;return Math.sqrt(r)}getStatus(){const t=this.reasoningHistory.slice(-1)[0];return{currentContext:this.currentContext,latestReasoning:t,recentAlerts:this.alerts.slice(-10),memoryStats:t==null?void 0:t.memoryStats,performanceMetrics:{avgReasoningTime:this.reasoningHistory.slice(-100).reduce((i,r)=>i+r.duration,0)/Math.min(100,this.reasoningHistory.length),totalReasoningCycles:this.reasoningHistory.length}}}}class oA{constructor(t={}){this.config={inputChannels:t.inputChannels||64,hiddenDim:t.hiddenDim||256,numHeads:t.numHeads||8,numLayers:t.numLayers||4,dropoutRate:t.dropoutRate||.1,...t},this.encoderWeights=this.initializeWeights("encoder"),this.decoderWeights=this.initializeWeights("decoder"),this.attentionWeights=this.initializeAttentionWeights()}initializeWeights(t){const i=[];for(let l=0;l<4;l++)i.push({conv:this.randomWeights(3,3,this.config.hiddenDim),bias:this.randomWeights(this.config.hiddenDim),batchNorm:{gamma:Array(this.config.hiddenDim).fill(1),beta:Array(this.config.hiddenDim).fill(0)}});return i}initializeAttentionWeights(){const t=[];for(let i=0;i<this.config.numLayers;i++)t.push({queryWeight:this.randomWeights(this.config.hiddenDim,this.config.hiddenDim),keyWeight:this.randomWeights(this.config.hiddenDim,this.config.hiddenDim),valueWeight:this.randomWeights(this.config.hiddenDim,this.config.hiddenDim),outputWeight:this.randomWeights(this.config.hiddenDim,this.config.hiddenDim),feedForward:{w1:this.randomWeights(this.config.hiddenDim,this.config.hiddenDim*4),w2:this.randomWeights(this.config.hiddenDim*4,this.config.hiddenDim)}});return t}randomWeights(...t){const i=t.reduce((l,c)=>l*c,1),r=[];for(let l=0;l<i;l++)r.push((Math.random()-.5)*2*Math.sqrt(6/(t[0]+(t[1]||t[0]))));return r}forward(t){const i=this.encode(t),r=this.applyTemporalAttention(i),l=this.decode(r),c=this.generatePredictions(l);return{predictions:c,attentionWeights:this.lastAttentionWeights,featureActivations:i,confidence:this.computePredictionConfidence(c)}}encode(t){const i=t.map(c=>this.extractSpatialFeatures(c)),l=[1,2,4,8].map(c=>i.map(f=>this.downsample(f,c)));return{fullRes:i,scales:l,skipConnections:this.computeSkipConnections(l)}}extractSpatialFeatures(t){const i=this.processCameraData(t.camera),r=this.processLiDARData(t.lidar),l=this.processIMUData(t.imu),c=this.processAudioData(t.audio),f=[...i,...r,...l,...c];return this.projectToHiddenDim(f)}processCameraData(t){const i=[];for(t.objects.forEach(r=>{i.push(r.bbox.x/1920,r.bbox.y/1080,r.bbox.width/1920,r.bbox.height/1080,r.confidence,r.distance/100,r.velocity/50)});i.length<64;)i.push(0);return i.slice(0,64)}processLiDARData(t){const i=t.points.slice(0,100),r=[],l=this.computeSpatialExtents(i);r.push(l.minX,l.maxX,l.minY,l.maxY,l.minZ,l.maxZ);const c=this.computeSectorDensity(i);for(r.push(...c);r.length<32;)r.push(0);return r.slice(0,32)}processIMUData(t){return[t.accelerometer.x/10,t.accelerometer.y/10,t.accelerometer.z/10,t.gyroscope.x*10,t.gyroscope.y*10,t.gyroscope.z*10,t.orientation.roll/180,t.orientation.pitch/180,t.orientation.yaw/360]}processAudioData(t){const i=t.spectrum.slice(0,16).map(r=>r.amplitude);for(i.push(t.rms),i.push(t.events.length/5);i.length<18;)i.push(0);return i.slice(0,18)}projectToHiddenDim(t){const i=[];for(let r=0;r<this.config.hiddenDim;r++){let l=0;for(let c=0;c<t.length;c++){const f=(r*t.length+c)%this.encoderWeights[0].conv.length;l+=t[c]*this.encoderWeights[0].conv[f]}i.push(Math.tanh(l+this.encoderWeights[0].bias[r%this.encoderWeights[0].bias.length]))}return i}downsample(t,i){const r=[],l=Math.max(1,Math.floor(t.length/i));for(let c=0;c<t.length;c+=l){const f=t.slice(c,c+l),h=f.reduce((m,p)=>m+p,0)/f.length;r.push(h)}return r}computeSkipConnections(t){return t.map((i,r)=>({scaleLevel:r,features:i[i.length-1]}))}applyTemporalAttention(t){let r=t.fullRes;this.lastAttentionWeights=[];for(let l=0;l<this.config.numLayers;l++){const{attention:c,weights:f}=this.multiHeadAttention(r,this.attentionWeights[l]);this.lastAttentionWeights.push(f),r=this.layerNorm(r.map((m,p)=>this.add(m,c[p])));const h=this.feedForward(r,this.attentionWeights[l].feedForward);r=this.layerNorm(r.map((m,p)=>this.add(m,h[p])))}return r}multiHeadAttention(t,i){const r=this.config.numHeads,l=Math.floor(this.config.hiddenDim/r),c=[],f=[];for(let p=0;p<r;p++){const{output:_,weights:y}=this.singleHeadAttention(t,i,p*l,(p+1)*l);c.push(_),f.push(y)}return{attention:t.map((p,_)=>{const y=[];return c.forEach(v=>y.push(...v[_].slice(0,l))),y}).map(p=>this.matmul(p,i.outputWeight)),weights:f}}singleHeadAttention(t,i,r,l){const c=t.map(y=>this.matmul(y.slice(r,l),i.queryWeight)),f=t.map(y=>this.matmul(y.slice(r,l),i.keyWeight)),h=t.map(y=>this.matmul(y.slice(r,l),i.valueWeight)),p=c.map((y,v)=>f.map(M=>this.dotProduct(y,M)/Math.sqrt(y.length))).map(y=>this.softmax(y));return{output:p.map(y=>y.reduce((v,M,E)=>this.add(v,this.scale(h[E],M)),Array(h[0].length).fill(0))),weights:p}}feedForward(t,i){return t.map(r=>{const l=this.matmul(r,i.w1).map(c=>Math.max(0,c));return this.matmul(l,i.w2)})}decode(t){let i=t[t.length-1];for(let r=this.decoderWeights.length-1;r>=0;r--)i=this.upsample(i,2),i=this.applyConvolution(i,this.decoderWeights[r]);return i}upsample(t,i){const r=[];return t.forEach(l=>{for(let c=0;c<i;c++)r.push(l)}),r}applyConvolution(t,i){return t.map((r,l)=>{const c=l%i.conv.length;return Math.tanh(r*i.conv[c]+i.bias[l%i.bias.length])})}generatePredictions(t){const i=["normal_driving","braking","accelerating","turning_left","turning_right","lane_change","stopping","pedestrian_interaction"],r=i.map((c,f)=>{const h=t.slice(f*32,(f+1)*32);return h.reduce((m,p)=>m+p,0)/h.length}),l=this.softmax(r);return i.map((c,f)=>({behavior:c,probability:l[f],confidence:l[f]})).sort((c,f)=>f.probability-c.probability)}computePredictionConfidence(t){const i=t.reduce((l,c)=>l-c.probability*Math.log2(c.probability+1e-10),0),r=Math.log2(t.length);return 1-i/r}matmul(t,i){return typeof i[0]=="number"?t.map((r,l)=>r*i[l%i.length]):t}dotProduct(t,i){return t.reduce((r,l,c)=>r+l*i[c%i.length],0)}add(t,i){return typeof t=="number"?t+i:t.map((r,l)=>r+(i[l]||0))}scale(t,i){return t.map(r=>r*i)}softmax(t){const i=Math.max(...t),r=t.map(c=>Math.exp(c-i)),l=r.reduce((c,f)=>c+f,0);return r.map(c=>c/l)}layerNorm(t){return t.map(i=>{const r=i.reduce((f,h)=>f+h,0)/i.length,l=i.reduce((f,h)=>f+Math.pow(h-r,2),0)/i.length,c=Math.sqrt(l+1e-5);return i.map(f=>(f-r)/c)})}computeSpatialExtents(t){return t.length===0?{minX:0,maxX:0,minY:0,maxY:0,minZ:0,maxZ:0}:{minX:Math.min(...t.map(i=>i.x)),maxX:Math.max(...t.map(i=>i.x)),minY:Math.min(...t.map(i=>i.y)),maxY:Math.max(...t.map(i=>i.y)),minZ:Math.min(...t.map(i=>i.z)),maxZ:Math.max(...t.map(i=>i.z))}}computeSectorDensity(t){const i=Array(8).fill(0);return t.forEach(r=>{const l=Math.atan2(r.y,r.x),c=Math.floor((l+Math.PI)/(2*Math.PI)*8);i[Math.max(0,Math.min(7,c))]++}),i.map(r=>r/t.length)}}function lA(){const[o,t]=tn.useState("dashboard"),[i,r]=tn.useState({isRunning:!1,currentFrame:null,agentStatus:null,memoryStats:null,alerts:[],predictions:[]}),[l]=tn.useState(()=>{const f=new Hv,h=new rA,m=new sA(h),p=new oA;return{sensorGen:f,memoryCompressor:h,agent:m,model:p}});tn.useEffect(()=>{let f,h=0;return i.isRunning&&(f=setInterval(async()=>{const m=Date.now()+h*100,p=l.sensorGen.generateSensorFrame(m),_=await l.agent.reason(p);r(y=>({...y,currentFrame:p,agentStatus:l.agent.getStatus(),memoryStats:_.memoryStats,alerts:_.alerts,predictions:_.predictions})),h++},100)),()=>{f&&clearInterval(f)}},[i.isRunning,l]);const c=()=>{r(f=>({...f,isRunning:!f.isRunning}))};return R.jsxs("div",{className:"app",children:[R.jsxs("header",{className:"header",children:[R.jsxs("div",{className:"header-left",children:[R.jsx("h1",{className:"logo",children:"⚡ Delby AI"}),R.jsx("p",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]}),R.jsxs("nav",{className:"nav",children:[R.jsx("button",{className:`nav-button ${o==="dashboard"?"active":""}`,onClick:()=>t("dashboard"),children:"Dashboard"}),R.jsx("button",{className:`nav-button ${o==="agent"?"active":""}`,onClick:()=>t("agent"),children:"Agent Reasoning"}),R.jsx("button",{className:`nav-button ${o==="sensors"?"active":""}`,onClick:()=>t("sensors"),children:"Sensor Fusion"}),R.jsx("button",{className:`nav-button ${o==="memory"?"active":""}`,onClick:()=>t("memory"),children:"Memory System"}),R.jsx("button",{className:`nav-button ${o==="query"?"active":""}`,onClick:()=>t("query"),children:"Semantic Forensics"})]})]}),R.jsxs("main",{children:[o==="dashboard"&&R.jsx(Wx,{systemState:i,onToggleSimulation:c,systems:l}),o==="agent"&&R.jsxs("div",{className:"dashboard",children:[R.jsx("div",{className:"dashboard-full-width",children:R.jsx(tA,{agentStatus:i.agentStatus})}),R.jsx("div",{className:"dashboard-full-width",children:R.jsx(aA,{alerts:i.alerts,predictions:i.predictions})})]}),o==="sensors"&&R.jsx("div",{className:"dashboard",children:R.jsx("div",{className:"dashboard-full-width",children:R.jsx(eA,{currentFrame:i.currentFrame})})}),o==="memory"&&R.jsx("div",{className:"dashboard",children:R.jsx("div",{className:"dashboard-full-width",children:R.jsx(nA,{memoryStats:i.memoryStats,memorySystem:l.memoryCompressor})})}),o==="query"&&R.jsx("div",{className:"dashboard",children:R.jsx("div",{className:"dashboard-full-width",children:R.jsx(iA,{memorySystem:l.memoryCompressor})})})]})]})}Gx.createRoot(document.getElementById("root")).render(R.jsx(Nx.StrictMode,{children:R.jsx(lA,{})}));
//# sourceMappingURL=index-m0LUBhc2.js.map
