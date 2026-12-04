"use strict";(()=>{var Cb=Object.create;var jh=Object.defineProperty;var bb=Object.getOwnPropertyDescriptor;var Ab=Object.getOwnPropertyNames;var Tb=Object.getPrototypeOf,Ib=Object.prototype.hasOwnProperty;var rl=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(n){throw a=[n],n}};var Vn=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}},wb=(t,e)=>{for(var a in e)jh(t,a,{get:e[a],enumerable:!0})},Eb=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Ab(e))!Ib.call(t,i)&&i!==a&&jh(t,i,{get:()=>e[i],enumerable:!(n=bb(e,i))||n.enumerable});return t};var An=(t,e,a)=>(a=t!=null?Cb(Tb(t)):{},Eb(e||!t||!t.__esModule?jh(a,"default",{value:t,enumerable:!0}):a,t));var V0=Vn(Bt=>{"use strict";function ap(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<oc(i,e))t[n]=e,t[a]=i,a=n;else break e}}function qn(t){return t.length===0?null:t[0]}function uc(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>oc(o,a))l<i&&0>oc(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>oc(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function oc(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Bt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(U0=performance,Bt.unstable_now=function(){return U0.now()}):($h=Date,N0=$h.now(),Bt.unstable_now=function(){return $h.now()-N0});var U0,$h,N0,Si=[],Ji=[],Rb=1,hn=null,La=3,np=!1,ol=!1,ll=!1,ip=!1,F0=typeof setTimeout=="function"?setTimeout:null,z0=typeof clearTimeout=="function"?clearTimeout:null,O0=typeof setImmediate<"u"?setImmediate:null;function lc(t){for(var e=qn(Ji);e!==null;){if(e.callback===null)uc(Ji);else if(e.startTime<=t)uc(Ji),e.sortIndex=e.expirationTime,ap(Si,e);else break;e=qn(Ji)}}function sp(t){if(ll=!1,lc(t),!ol)if(qn(Si)!==null)ol=!0,Er||(Er=!0,wr());else{var e=qn(Ji);e!==null&&rp(sp,e.startTime-t)}}var Er=!1,ul=-1,k0=5,H0=-1;function G0(){return ip?!0:!(Bt.unstable_now()-H0<k0)}function ep(){if(ip=!1,Er){var t=Bt.unstable_now();H0=t;var e=!0;try{e:{ol=!1,ll&&(ll=!1,z0(ul),ul=-1),np=!0;var a=La;try{t:{for(lc(t),hn=qn(Si);hn!==null&&!(hn.expirationTime>t&&G0());){var n=hn.callback;if(typeof n=="function"){hn.callback=null,La=hn.priorityLevel;var i=n(hn.expirationTime<=t);if(t=Bt.unstable_now(),typeof i=="function"){hn.callback=i,lc(t),e=!0;break t}hn===qn(Si)&&uc(Si),lc(t)}else uc(Si);hn=qn(Si)}if(hn!==null)e=!0;else{var s=qn(Ji);s!==null&&rp(sp,s.startTime-t),e=!1}}break e}finally{hn=null,La=a,np=!1}e=void 0}}finally{e?wr():Er=!1}}}var wr;typeof O0=="function"?wr=function(){O0(ep)}:typeof MessageChannel<"u"?(tp=new MessageChannel,B0=tp.port2,tp.port1.onmessage=ep,wr=function(){B0.postMessage(null)}):wr=function(){F0(ep,0)};var tp,B0;function rp(t,e){ul=F0(function(){t(Bt.unstable_now())},e)}Bt.unstable_IdlePriority=5;Bt.unstable_ImmediatePriority=1;Bt.unstable_LowPriority=4;Bt.unstable_NormalPriority=3;Bt.unstable_Profiling=null;Bt.unstable_UserBlockingPriority=2;Bt.unstable_cancelCallback=function(t){t.callback=null};Bt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k0=0<t?Math.floor(1e3/t):5};Bt.unstable_getCurrentPriorityLevel=function(){return La};Bt.unstable_next=function(t){switch(La){case 1:case 2:case 3:var e=3;break;default:e=La}var a=La;La=e;try{return t()}finally{La=a}};Bt.unstable_requestPaint=function(){ip=!0};Bt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=La;La=t;try{return e()}finally{La=a}};Bt.unstable_scheduleCallback=function(t,e,a){var n=Bt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:Rb++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,ap(Ji,t),qn(Si)===null&&t===qn(Ji)&&(ll?(z0(ul),ul=-1):ll=!0,rp(sp,a-n))):(t.sortIndex=i,ap(Si,t),ol||np||(ol=!0,Er||(Er=!0,wr()))),t};Bt.unstable_shouldYield=G0;Bt.unstable_wrapCallback=function(t){var e=La;return function(){var a=La;La=e;try{return t.apply(this,arguments)}finally{La=a}}}});var W0=Vn((P2,q0)=>{"use strict";q0.exports=V0()});var iS=Vn(Je=>{"use strict";var up=Symbol.for("react.transitional.element"),Db=Symbol.for("react.portal"),Pb=Symbol.for("react.fragment"),Ub=Symbol.for("react.strict_mode"),Nb=Symbol.for("react.profiler"),Ob=Symbol.for("react.consumer"),Bb=Symbol.for("react.context"),Fb=Symbol.for("react.forward_ref"),zb=Symbol.for("react.suspense"),kb=Symbol.for("react.memo"),J0=Symbol.for("react.lazy"),Hb=Symbol.for("react.activity"),Gb=Symbol.for("react.view_transition"),X0=Symbol.iterator;function Vb(t){return t===null||typeof t!="object"?null:(t=X0&&t[X0]||t["@@iterator"],typeof t=="function"?t:null)}var Q0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j0=Object.assign,$0={};function Dr(t,e,a){this.props=t,this.context=e,this.refs=$0,this.updater=a||Q0}Dr.prototype.isReactComponent={};Dr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Dr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function eS(){}eS.prototype=Dr.prototype;function cp(t,e,a){this.props=t,this.context=e,this.refs=$0,this.updater=a||Q0}var fp=cp.prototype=new eS;fp.constructor=cp;j0(fp,Dr.prototype);fp.isPureReactComponent=!0;var Y0=Array.isArray;function lp(){}var Rt={H:null,A:null,T:null,S:null},tS=Object.prototype.hasOwnProperty;function dp(t,e,a){var n=a.ref;return{$$typeof:up,type:t,key:e,ref:n!==void 0?n:null,props:a}}function qb(t,e){return dp(t.type,e,t.props)}function hp(t){return typeof t=="object"&&t!==null&&t.$$typeof===up}function Wb(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Z0=/\/+/g;function op(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Wb(""+t.key):e.toString(36)}function Xb(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(lp,lp):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Rr(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case up:case Db:r=!0;break;case J0:return r=t._init,Rr(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+op(t,0):n,Y0(i)?(a="",r!=null&&(a=r.replace(Z0,"$&/")+"/"),Rr(i,e,a,"",function(u){return u})):i!=null&&(hp(i)&&(i=qb(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(Z0,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(Y0(t))for(var l=0;l<t.length;l++)n=t[l],s=o+op(n,l),r+=Rr(n,e,a,s,i);else if(l=Vb(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+op(n,l++),r+=Rr(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return Rr(Xb(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function cc(t,e,a){if(t==null)return t;var n=[],i=0;return Rr(t,n,"","",function(s){return e.call(a,s,i++)}),n}function Yb(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var K0=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function aS(t){var e=Rt.T,a={};a.types=e!==null?e.types:null,Rt.T=a;try{var n=t(),i=Rt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(lp,K0)}catch(s){K0(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),Rt.T=e}}function nS(t){var e=Rt.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else aS(nS.bind(null,t))}var Zb={map:cc,forEach:function(t,e,a){cc(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return cc(t,function(){e++}),e},toArray:function(t){return cc(t,function(e){return e})||[]},only:function(t){if(!hp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Je.Activity=Hb;Je.Children=Zb;Je.Component=Dr;Je.Fragment=Pb;Je.Profiler=Nb;Je.PureComponent=cp;Je.StrictMode=Ub;Je.Suspense=zb;Je.ViewTransition=Gb;Je.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Rt;Je.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Rt.H.useMemoCache(t)}};Je.addTransitionType=nS;Je.cache=function(t){return function(){return t.apply(null,arguments)}};Je.cacheSignal=function(){return null};Je.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=j0({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!tS.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return dp(t.type,i,n)};Je.createContext=function(t){return t={$$typeof:Bb,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:Ob,_context:t},t};Je.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)tS.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return dp(t,s,i)};Je.createRef=function(){return{current:null}};Je.forwardRef=function(t){return{$$typeof:Fb,render:t}};Je.isValidElement=hp;Je.lazy=function(t){return{$$typeof:J0,_payload:{_status:-1,_result:t},_init:Yb}};Je.memo=function(t,e){return{$$typeof:kb,type:t,compare:e===void 0?null:e}};Je.startTransition=aS;Je.unstable_useCacheRefresh=function(){return Rt.H.useCacheRefresh()};Je.use=function(t){return Rt.H.use(t)};Je.useActionState=function(t,e,a){return Rt.H.useActionState(t,e,a)};Je.useCallback=function(t,e){return Rt.H.useCallback(t,e)};Je.useContext=function(t){return Rt.H.useContext(t)};Je.useDebugValue=function(){};Je.useDeferredValue=function(t,e){return Rt.H.useDeferredValue(t,e)};Je.useEffect=function(t,e){return Rt.H.useEffect(t,e)};Je.useEffectEvent=function(t){return Rt.H.useEffectEvent(t)};Je.useId=function(){return Rt.H.useId()};Je.useImperativeHandle=function(t,e,a){return Rt.H.useImperativeHandle(t,e,a)};Je.useInsertionEffect=function(t,e){return Rt.H.useInsertionEffect(t,e)};Je.useLayoutEffect=function(t,e){return Rt.H.useLayoutEffect(t,e)};Je.useMemo=function(t,e){return Rt.H.useMemo(t,e)};Je.useOptimistic=function(t,e){return Rt.H.useOptimistic(t,e)};Je.useReducer=function(t,e,a){return Rt.H.useReducer(t,e,a)};Je.useRef=function(t){return Rt.H.useRef(t)};Je.useState=function(t){return Rt.H.useState(t)};Je.useSyncExternalStore=function(t,e,a){return Rt.H.useSyncExternalStore(t,e,a)};Je.useTransition=function(){return Rt.H.useTransition()};Je.version="19.3.1"});var Gs=Vn((N2,sS)=>{"use strict";sS.exports=iS()});var lS=Vn(Ca=>{"use strict";var Kb=Gs();function oS(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qi(){}var Ea={d:{f:Qi,r:function(){throw Error(oS(522))},D:Qi,C:Qi,L:Qi,m:Qi,X:Qi,S:Qi,M:Qi},p:0,findDOMNode:null},Jb=Symbol.for("react.portal"),Qb=Symbol.for("react.recoverable"),rS=Symbol.for("react.optimistic_key");function jb(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jb,key:n==null?null:n===rS?rS:""+n,children:t,containerInfo:e,implementation:a}}var cl=Kb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function fc(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ca.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ea;Ca.browser=function(t){return{$$typeof:Qb,_reason:t}};Ca.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(oS(299));return jb(t,e,null,a)};Ca.flushSync=function(t){var e=cl.T,a=Ea.p;try{if(cl.T=null,Ea.p=2,t)return t()}finally{cl.T=e,Ea.p=a,Ea.d.f()}};Ca.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ea.d.C(t,e))};Ca.prefetchDNS=function(t){typeof t=="string"&&Ea.d.D(t)};Ca.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=fc(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Ea.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&Ea.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ca.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=fc(e.as,e.crossOrigin);Ea.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Ea.d.M(t)};Ca.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=fc(a,e.crossOrigin);Ea.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ca.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=fc(e.as,e.crossOrigin);Ea.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Ea.d.m(t)};Ca.requestFormReset=function(t){Ea.d.r(t)};Ca.unstable_batchedUpdates=function(t,e){return t(e)};Ca.useFormState=function(t,e,a){return cl.H.useFormState(t,e,a)};Ca.useFormStatus=function(){return cl.H.useHostTransitionStatus()};Ca.version="19.3.1"});var fS=Vn((B2,cS)=>{"use strict";function uS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uS)}catch(t){console.error(t)}}uS(),cS.exports=lS()});var QM=Vn(Yf=>{"use strict";var aa=W0(),Jv=Gs(),$b=fS();function ae(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ql(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function jv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function $v(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function dS(t){if(Ql(t)!==t)throw Error(ae(188))}function eA(t){var e=t.alternate;if(!e){if(e=Ql(t),e===null)throw Error(ae(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return dS(i),t;if(s===n)return dS(i),e;s=s.sibling}throw Error(ae(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(ae(189))}}if(a.alternate!==n)throw Error(ae(190))}if(a.tag!==3)throw Error(ae(188));return a.stateNode.current===a?t:e}function ey(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=ey(t),e!==null)return e;t=t.sibling}return null}function qa(t,e,a,n,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&qa(t.child,e,a,n,i,s))return!0;t=t.sibling}return!1}function ur(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function hS(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function ty(t){var e=[null,null],a=ur(t);return a===null||ay(e,t,a.child,{foundSelf:!1}),e}function ay(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&ay(t,e,a.child,n))return!0;a=a.sibling}return!1}function ta(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(ae(559))}}var zr=null,Wp=null;function tA(t,e,a){return t===a?!0:t===e?(zr=t,!0):!1}function aA(t,e,a){return t===a?(Wp=t,!1):t===e?(Wp!==null&&(zr=t),!0):!1}function pS(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Xp(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var s=e;s;s=a(s))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var wt=Object.assign,nA=Symbol.for("react.element"),dc=Symbol.for("react.transitional.element"),xl=Symbol.for("react.portal"),kr=Symbol.for("react.fragment"),ny=Symbol.for("react.strict_mode"),Yp=Symbol.for("react.profiler"),iy=Symbol.for("react.consumer"),Jn=Symbol.for("react.context"),ag=Symbol.for("react.forward_ref"),Zp=Symbol.for("react.suspense"),Kp=Symbol.for("react.suspense_list"),ng=Symbol.for("react.memo"),ts=Symbol.for("react.lazy"),Jp=Symbol.for("react.activity"),iA=Symbol.for("react.legacy_hidden"),sA=Symbol.for("react.memo_cache_sentinel"),Qp=Symbol.for("react.view_transition"),rA=Symbol.for("react.recoverable"),mS=Symbol.iterator;function fl(t){return t===null||typeof t!="object"?null:(t=mS&&t[mS]||t["@@iterator"],typeof t=="function"?t:null)}var oA=Symbol.for("react.client.reference");function jp(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===oA?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case kr:return"Fragment";case Yp:return"Profiler";case ny:return"StrictMode";case Zp:return"Suspense";case Kp:return"SuspenseList";case Jp:return"Activity";case Qp:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case xl:return"Portal";case Jn:return t.displayName||"Context";case iy:return(t._context.displayName||"Context")+".Consumer";case ag:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ng:return e=t.displayName||null,e!==null?e:jp(t.type)||"Memo";case ts:e=t._payload,t=t._init;try{return jp(t(e))}catch{}}return null}var Sl=Array.isArray,Ye=Jv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,yt=$b.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Js={pending:!1,data:null,method:null,action:null},$p=[],Hr=-1;function ni(t){return{current:t}}function ga(t){0>Hr||(t.current=$p[Hr],$p[Hr]=null,Hr--)}function Ut(t,e){Hr++,$p[Hr]=t.current,t.current=e}var ei=ni(null),Nl=ni(null),cs=ni(null),jc=ni(null);function $c(t,e){switch(Ut(cs,e),Ut(Nl,t),Ut(ei,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?wv(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=wv(e),t=AM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ga(ei),Ut(ei,t)}function oo(){ga(ei),ga(Nl),ga(cs)}function em(t){var e=t.memoizedState;e!==null&&(So._currentValue=e.memoizedState,Ut(jc,t)),e=ei.current;var a=AM(e,t.type);e!==a&&(Ut(Nl,t),Ut(ei,a))}function ef(t){Nl.current===t&&(ga(ei),ga(Nl)),jc.current===t&&(ga(jc),So._currentValue=Js)}var pp,gS;function $i(t){if(pp===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);pp=e&&e[1]||"",gS=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pp+t+gS}var mp=!1;function gp(t,e){if(!t||mp)return"";mp=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(S){var c=S}Reflect.construct(t,[],p)}else{try{p.call()}catch(S){c=S}p=!1;try{var h=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(h!==void 0?Object.defineProperty(t.prototype,"props",h):delete t.prototype.props)}}}else{try{throw Error()}catch(S){c=S}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(S){if(S&&c&&typeof S.stack=="string")return[S.stack,c.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var d=`
`+l[n].replace(" at new "," at ");return t.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",t.displayName)),d}while(1<=n&&0<=i);break}}}finally{mp=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?$i(a):""}function lA(t,e){switch(t.tag){case 26:case 27:case 5:return $i(t.type);case 16:return $i("Lazy");case 13:return t.child!==e&&e!==null?$i("Suspense Fallback"):$i("Suspense");case 19:return $i("SuspenseList");case 0:case 15:return gp(t.type,!1);case 11:return gp(t.type.render,!1);case 1:return gp(t.type,!0);case 31:return $i("Activity");case 30:return $i("ViewTransition");default:return""}}function xS(t){try{var e="",a=null;do e+=lA(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var tm=Object.prototype.hasOwnProperty,ig=aa.unstable_scheduleCallback,xp=aa.unstable_cancelCallback,uA=aa.unstable_shouldYield,cA=aa.unstable_requestPaint,tn=aa.unstable_now,fA=aa.unstable_getCurrentPriorityLevel,sy=aa.unstable_ImmediatePriority,ry=aa.unstable_UserBlockingPriority,tf=aa.unstable_NormalPriority,dA=aa.unstable_LowPriority,oy=aa.unstable_IdlePriority,hA=aa.log,pA=aa.unstable_setDisableYieldValue,jl=null,an=null;function is(t){if(typeof hA=="function"&&pA(t),an&&typeof an.setStrictMode=="function")try{an.setStrictMode(jl,t)}catch{}}var nn=Math.clz32?Math.clz32:xA,mA=Math.log,gA=Math.LN2;function xA(t){return t>>>=0,t===0?32:31-(mA(t)/gA|0)|0}var hc=256,pc=262144,mc=4194304;function Ws(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function If(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Ws(n):(r&=o,r!==0?i=Ws(r):a||(a=o&~t,a!==0&&(i=Ws(a))))):(o=n&~s,o!==0?i=Ws(o):r!==0?i=Ws(r):a||(a=n&~t,a!==0&&(i=Ws(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function $l(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function ly(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-nn(a),i=1<<n;e|=t[n],a&=~i}return e}function SA(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uy(){var t=mc;return mc<<=1,(mc&62914560)===0&&(mc=4194304),t}function Sp(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function eu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function vA(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var d=31-nn(a),p=1<<d;o[d]=0,l[d]=-1;var c=u[d];if(c!==null)for(u[d]=null,d=0;d<c.length;d++){var h=c[d];h!==null&&(h.lane&=-536870913)}a&=~p}n!==0&&cy(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function cy(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-nn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function fy(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-nn(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function dy(t,e){var a=e&-e;return a=(a&42)!==0?1:sg(a),(a&(t.suspendedLanes|e))!==0?0:a}function sg(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rg(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function hy(){var t=yt.p;return t!==0?t:(t=window.event,t===void 0?32:ZM(t.type))}function SS(t,e){var a=yt.p;try{return yt.p=t,e()}finally{yt.p=a}}var Ri=Math.random().toString(36).slice(2),pa="__reactFiber$"+Ri,Wa="__reactProps$"+Ri,_o="__reactContainer$"+Ri,vS="__reactEvents$"+Ri,yA="__reactListeners$"+Ri,_A="__reactHandles$"+Ri,yS="__reactResources$"+Ri,tu="__reactMarker$"+Ri,af="__reactLoad$"+Ri;function wf(t){delete t[pa],delete t[Wa],delete t[yA],delete t[_A]}function Zs(t){var e;if(e=t[pa])return e;for(var a=t.parentNode;a;){if(e=a[_o]||a[pa]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Bv(t);t!==null;){if(a=t[pa])return a;t=Bv(t)}return e}t=a,a=t.parentNode}return null}function Mo(t){if(t=t[pa]||t[_o]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function vl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(ae(33))}function Qr(t){var e=t[yS];return e||(e=t[yS]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function la(t){t[tu]=!0}function py(t){t[af]=void 0}var my=new Set,gy={};function cr(t,e){lo(t,e),lo(t+"Capture",e)}function lo(t,e){for(gy[t]=e,t=0;t<e.length;t++)my.add(e[t])}var MA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),_S={},MS={};function LA(t){return tm.call(MS,t)?!0:tm.call(_S,t)?!1:MA.test(t)?MS[t]=!0:(_S[t]=!0,!1)}var mt=!1;function LS(){var t=mt;return mt=!1,t}function Pc(t,e,a){if(LA(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function gc(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function vi(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function Qa(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function xy(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function CA(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function am(t){if(!t._valueTracker){var e=xy(t)?"checked":"value";t._valueTracker=CA(t,e,""+t[e])}}function Sy(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=xy(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var bA=/[\n"\\]/g;function Sn(t){return t.replace(bA,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function nm(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Qa(e)):t.value!==""+Qa(e)&&(t.value=""+Qa(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?vp(t,Qa(t.value)):vp(t,Qa(e)):a!=null?vp(t,Qa(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Qa(o):t.removeAttribute("name")}function vy(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){am(t);return}a=a!=null?""+Qa(a):"",e=e!=null?""+Qa(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),am(t)}function vp(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function jr(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Qa(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function yy(t,e,a){if(e!=null&&(e=""+Qa(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Qa(a):""}function _y(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(ae(92));if(Sl(n)){if(1<n.length)throw Error(ae(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Qa(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),am(t)}function uo(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var AA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function CS(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||AA.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function My(t,e,a){if(e!=null&&typeof e!="object")throw Error(ae(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",mt=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(CS(t,i,n),mt=!0)}else for(var s in e)e.hasOwnProperty(s)&&CS(t,s,e[s])}function og(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var TA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),IA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Uc(t){return IA.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qn(){}var im=null;function lg(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Gr=null,$r=null;function bS(t){var e=Mo(t);if(e&&(t=e.stateNode)){var a=t[Wa]||null;e:switch(t=e.stateNode,e.type){case"input":if(nm(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Sn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Wa]||null;if(!i)throw Error(ae(90));nm(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&Sy(n)}break e;case"textarea":yy(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&jr(t,!!a.multiple,e,!1)}}}var yp=!1;function Ly(t,e,a){if(yp)return t(e,a);yp=!0;try{var n=t(e);return n}finally{if(yp=!1,(Gr!==null||$r!==null)&&(Vf(),Gr&&(e=Gr,t=$r,$r=Gr=null,bS(e),t)))for(e=0;e<t.length;e++)bS(t[e])}}function Ol(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Wa]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(ae(231,e,typeof a));return a}var bi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sm=!1;if(bi)try{Pr={},Object.defineProperty(Pr,"passive",{get:function(){sm=!0}}),window.addEventListener("test",Pr,Pr),window.removeEventListener("test",Pr,Pr)}catch{sm=!1}var Pr,ss=null,ug=null,Nc=null;function Cy(){if(Nc)return Nc;var t,e=ug,a=e.length,n,i="value"in ss?ss.value:ss.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return Nc=i.slice(t,1<n?1-n:void 0)}function Oc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function xc(){return!0}function AS(){return!1}function Ua(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?xc:AS,this.isPropagationStopped=AS,this}return wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=xc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=xc)},persist:function(){},isPersistent:xc}),e}var bs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ef=Ua(bs),au=wt({},bs,{view:0,detail:0}),wA=Ua(au),_p,Mp,dl,Rf=wt({},au,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cg,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==dl&&(dl&&t.type==="mousemove"?(_p=t.screenX-dl.screenX,Mp=t.screenY-dl.screenY):Mp=_p=0,dl=t),_p)},movementY:function(t){return"movementY"in t?t.movementY:Mp}}),TS=Ua(Rf),EA=wt({},Rf,{dataTransfer:0}),RA=Ua(EA),DA=wt({},au,{relatedTarget:0}),Lp=Ua(DA),PA=wt({},bs,{animationName:0,elapsedTime:0,pseudoElement:0}),UA=Ua(PA),NA=wt({},bs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),OA=Ua(NA),BA=wt({},bs,{data:0}),IS=Ua(BA),FA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function HA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=kA[t])?!!e[t]:!1}function cg(){return HA}var GA=wt({},au,{key:function(t){if(t.key){var e=FA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Oc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?zA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cg,charCode:function(t){return t.type==="keypress"?Oc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Oc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),VA=Ua(GA),qA=wt({},Rf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wS=Ua(qA),WA=wt({},bs,{submitter:0}),XA=Ua(WA),YA=wt({},au,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cg}),ZA=Ua(YA),KA=wt({},bs,{propertyName:0,elapsedTime:0,pseudoElement:0}),JA=Ua(KA),QA=wt({},Rf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jA=Ua(QA),$A=wt({},bs,{newState:0,oldState:0,source:0}),eT=Ua($A),tT=[9,13,27,32],fg=bi&&"CompositionEvent"in window,Ml=null;bi&&"documentMode"in document&&(Ml=document.documentMode);var aT=bi&&"TextEvent"in window&&!Ml,by=bi&&(!fg||Ml&&8<Ml&&11>=Ml),ES=" ",RS=!1;function Ay(t,e){switch(t){case"keyup":return tT.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ty(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vr=!1;function nT(t,e){switch(t){case"compositionend":return Ty(e);case"keypress":return e.which!==32?null:(RS=!0,ES);case"textInput":return t=e.data,t===ES&&RS?null:t;default:return null}}function iT(t,e){if(Vr)return t==="compositionend"||!fg&&Ay(t,e)?(t=Cy(),Nc=ug=ss=null,Vr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return by&&e.locale!=="ko"?null:e.data;default:return null}}var sT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function DS(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!sT[t.type]:e==="textarea"}function Iy(t,e,a,n){Gr?$r?$r.push(n):$r=[n]:Gr=n,e=bf(e,"onChange"),0<e.length&&(a=new Ef("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Ll=null,Bl=null;function rT(t){LM(t,0)}function Df(t){var e=vl(t);if(Sy(e))return t}function PS(t,e){if(t==="change")return e}var wy=!1;bi&&(bi?(vc="oninput"in document,vc||(Cp=document.createElement("div"),Cp.setAttribute("oninput","return;"),vc=typeof Cp.oninput=="function"),Sc=vc):Sc=!1,wy=Sc&&(!document.documentMode||9<document.documentMode));var Sc,vc,Cp;function US(){Ll&&(Ll.detachEvent("onpropertychange",Ey),Bl=Ll=null)}function Ey(t){if(t.propertyName==="value"&&Df(Bl)){var e=[];Iy(e,Bl,t,lg(t)),Ly(rT,e)}}function oT(t,e,a){t==="focusin"?(US(),Ll=e,Bl=a,Ll.attachEvent("onpropertychange",Ey)):t==="focusout"&&US()}function lT(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Df(Bl)}function uT(t,e){if(t==="click")return Df(e)}function cT(t,e){if(t==="input"||t==="change")return Df(e)}function fT(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var rn=typeof Object.is=="function"?Object.is:fT;function Fl(t,e){if(rn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!tm.call(e,i)||!rn(t[i],e[i]))return!1}return!0}function rm(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function NS(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function OS(t,e){var a=NS(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=NS(a)}}function Ry(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Ry(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Dy(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=rm(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=rm(t.document)}return e}function dg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var dT=bi&&"documentMode"in document&&11>=document.documentMode,qr=null,om=null,Cl=null,lm=!1;function BS(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lm||qr==null||qr!==rm(n)||(n=qr,"selectionStart"in n&&dg(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Cl&&Fl(Cl,n)||(Cl=n,n=bf(om,"onSelect"),0<n.length&&(e=new Ef("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=qr)))}function Vs(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Wr={animationend:Vs("Animation","AnimationEnd"),animationiteration:Vs("Animation","AnimationIteration"),animationstart:Vs("Animation","AnimationStart"),transitionrun:Vs("Transition","TransitionRun"),transitionstart:Vs("Transition","TransitionStart"),transitioncancel:Vs("Transition","TransitionCancel"),transitionend:Vs("Transition","TransitionEnd")},bp={},Py={};bi&&(Py=document.createElement("div").style,"AnimationEvent"in window||(delete Wr.animationend.animation,delete Wr.animationiteration.animation,delete Wr.animationstart.animation),"TransitionEvent"in window||delete Wr.transitionend.transition);function fr(t){if(bp[t])return bp[t];if(!Wr[t])return t;var e=Wr[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Py)return bp[t]=e[a];return t}var Uy=fr("animationend"),Ny=fr("animationiteration"),Oy=fr("animationstart"),hT=fr("transitionrun"),pT=fr("transitionstart"),mT=fr("transitioncancel"),By=fr("transitionend"),Fy=new Map,um="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");um.push("scrollEnd");function Dn(t,e){Fy.set(t,e),cr(e,[t])}var gT=0;function Ai(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Rn.identifierPrefix;var a=gT++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function FS(t){if(t==null||typeof t=="string")return t;var e=null,a=ro;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function Di(t,e){return t=FS(t),e=FS(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var nf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mn=[],Xr=0,hg=0;function Pf(){for(var t=Xr,e=hg=Xr=0;e<t;){var a=mn[e];mn[e++]=null;var n=mn[e];mn[e++]=null;var i=mn[e];mn[e++]=null;var s=mn[e];if(mn[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&zy(a,i,s)}}function Uf(t,e,a,n){mn[Xr++]=t,mn[Xr++]=e,mn[Xr++]=a,mn[Xr++]=n,hg|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function pg(t,e,a,n){return Uf(t,e,a,n),sf(t)}function dr(t,e){return Uf(t,null,null,e),sf(t)}function zy(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-nn(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function sf(t){if(50<Ul)throw Ul=0,Xc=null,Error(ae(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Yr={};function xT(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ga(t,e,a,n){return new xT(t,e,a,n)}function mg(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Li(t,e){var a=t.alternate;return a===null?(a=Ga(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function ky(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Bc(t,e,a,n,i,s){var r=0;if(n=t,typeof n=="function")mg(n)&&(r=1);else if(typeof n=="string")r=VI(t,a,ei.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case Jp:return t=Ga(31,a,e,i),t.elementType=Jp,t.lanes=s,t;case kr:return Qs(a.children,i,s,e);case ny:r=8,i|=24;break;case Yp:return t=Ga(12,a,e,i|2),t.elementType=Yp,t.lanes=s,t;case Zp:return t=Ga(13,a,e,i),t.elementType=Zp,t.lanes=s,t;case Kp:return t=Ga(19,a,e,i),t.elementType=Kp,t.lanes=s,t;case iA:case Qp:return t=i|32,t=Ga(30,a,e,t),t.elementType=Qp,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Jn:r=10;break e;case iy:r=9;break e;case ag:r=11;break e;case ng:r=14;break e;case ts:r=16,n=null;break e}r=29,a=Error(ae(130,t===null?"null":typeof t,"")),n=null}return e=Ga(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function Qs(t,e,a,n){return t=Ga(7,t,n,e),t.lanes=a,t}function Ap(t,e,a){return t=Ga(6,t,null,e),t.lanes=a,t}function Hy(t){var e=Ga(18,null,null,0);return e.stateNode=t,e}function Tp(t,e,a){return e=Ga(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var zS=new WeakMap;function vn(t,e){if(typeof t=="object"&&t!==null){var a=zS.get(t);return a!==void 0?a:(e={value:t,source:e,stack:xS(e)},zS.set(t,e),e)}return{value:t,source:e,stack:xS(e)}}var Zr=[],Kr=0,rf=null,zl=0,gn=[],xn=0,ys=null,jn=1,$n="";function _i(t,e){Zr[Kr++]=zl,Zr[Kr++]=rf,rf=t,zl=e}function Gy(t,e,a){gn[xn++]=jn,gn[xn++]=$n,gn[xn++]=ys,ys=t;var n=jn;t=$n;var i=32-nn(n)-1;n&=~(1<<i),a+=1;var s=32-nn(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,jn=1<<32-nn(e)+i|a<<i|n,$n=s+t}else jn=1<<s|a<<i|n,$n=t}function Nf(t){t.return!==null&&(_i(t,1),Gy(t,1,0))}function gg(t){for(;t===rf;)rf=Zr[--Kr],Zr[Kr]=null,zl=Zr[--Kr],Zr[Kr]=null;for(;t===ys;)ys=gn[--xn],gn[xn]=null,$n=gn[--xn],gn[xn]=null,jn=gn[--xn],gn[xn]=null}function Vy(t,e){gn[xn++]=jn,gn[xn++]=$n,gn[xn++]=ys,jn=e.id,$n=e.overflow,ys=t}var ua=null,Pt=null,nt=!1,fs=null,yn=!1,cm=Error(ae(519));function _s(t){var e=Error(ae(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw kl(vn(e,t)),cm}function kS(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[pa]=t,e[Wa]=n,a){case"dialog":st("cancel",e),st("close",e);break;case"iframe":case"object":case"embed":st("load",e);break;case"video":case"audio":for(a=0;a<ql.length;a++)st(ql[a],e);break;case"source":st("error",e);break;case"img":case"image":case"link":st("error",e),st("load",e);break;case"details":st("toggle",e);break;case"input":st("invalid",e),vy(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":st("invalid",e);break;case"textarea":st("invalid",e),_y(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||bM(e.textContent,a)?(n.popover!=null&&(st("beforetoggle",e),st("toggle",e)),n.onScroll!=null&&st("scroll",e),n.onScrollEnd!=null&&st("scrollend",e),n.onClick!=null&&(e.onclick=Qn),e=!0):e=!1,e||_s(t,!0)}function of(t){for(ua=t.return;ua;)switch(ua.tag){case 5:case 31:case 13:yn=!1;return;case 27:case 3:yn=!0;return;default:ua=ua.return}}function Ur(t){if(t!==ua)return!1;if(!nt)return of(t),nt=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Zm(t.type,t.memoizedProps)),a=!a),a&&Pt&&_s(t),of(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(317));Pt=Ov(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(317));Pt=Ov(t)}else e===27?(e=Pt,As(t.type)?(t=jm,jm=null,Pt=t):Pt=e):Pt=ua?_n(t.stateNode.nextSibling):null;return!0}function tr(){Pt=ua=null,nt=!1}function Ip(){var t=fs;return t!==null&&(ka===null?ka=t:ka.push.apply(ka,t),fs=null),t}function kl(t){fs===null?fs=[t]:fs.push(t)}var fm=ni(null),hr=null,Mi=null;function rs(t,e,a){Ut(fm,e._currentValue),e._currentValue=a}function Ci(t){t._currentValue=fm.current,ga(fm)}function Fc(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function dm(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),Fc(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(ae(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),Fc(r,a,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),Fc(i.return,a,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function ar(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(ae(387));if(r=r.memoizedProps,r!==null){var o=i.type;rn(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===jc.current){if(r=i.alternate,r===null)throw Error(ae(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(So):t=[So])}i=i.return}return t!==null&&dm(e,t,a,n),e.flags|=262144,t!==null}function lf(t){for(t=t.firstContext;t!==null;){if(!rn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function nr(t){hr=t,Mi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ma(t){return qy(hr,t)}function yc(t,e){return hr===null&&nr(t),qy(t,e)}function qy(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Mi===null){if(t===null)throw Error(ae(308));Mi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Mi=Mi.next=e;return a}var ST=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},vT=aa.unstable_scheduleCallback,yT=aa.unstable_NormalPriority,Jt={$$typeof:Jn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xg(){return{controller:new ST,data:new Map,refCount:0}}function nu(t){t.refCount--,t.refCount===0&&vT(yT,function(){t.controller.abort()})}function HS(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var yl=null;function _T(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var bl=null,hm=0,ir=0,eo=null;function MT(t,e){if(bl===null){var a=bl=[];hm=0,ir=Wg(),eo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return hm++,e.then(GS,GS),e}function GS(){if(--hm===0&&(yl=null,bl!==null)){eo!==null&&(eo.status="fulfilled");var t=bl;bl=null,ir=0,eo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function LT(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var VS=Ye.S;Ye.S=function(t,e){if(lM=tn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&MT(t,e),yl!==null)for(var a=mo;a!==null;)HS(a,yl),a=a.next;if(a=t.types,a!==null){for(var n=mo;n!==null;)HS(n,a),n=n.next;if(ir!==0){n=yl,n===null&&(n=yl=[]);for(var i=0;i<a.length;i++){var s=a[i];n.indexOf(s)===-1&&n.push(s)}}}VS!==null&&VS(t,e)};var js=ni(null);function Sg(){var t=js.current;return t!==null?t:It.pooledCache}function zc(t,e){e===null?Ut(js,js.current):Ut(js,e.pool)}function Wy(){var t=Sg();return t===null?null:{parent:Jt._currentValue,pool:t}}var Lo=Error(ae(460)),vg=Error(ae(474)),Of=Error(ae(542)),uf={then:function(){}};function qS(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Xy(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Qn,Qn),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,XS(t),t===void 0&&!("reason"in e)?Error(ae(600)):t;default:if(typeof e.status=="string")e.then(Qn,Qn);else{if(t=It,t!==null&&100<t.shellSuspendCounter)throw Error(ae(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,XS(t),t}throw $s=e,Lo}}function Xs(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?($s=a,Lo):a}}var $s=null;function WS(){if($s===null)throw Error(ae(459));var t=$s;return $s=null,t}function XS(t){if(t===Lo||t===Of)throw Error(ae(483))}var to=null,Hl=0;function _c(t){var e=Hl;return Hl+=1,to===null&&(to=[]),Xy(to,t,e)}function ji(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Mc(t,e){throw e.$$typeof===nA?Error(ae(525)):(t=Object.prototype.toString.call(e),Error(ae(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Yy(t){function e(f,m){if(t){var y=f.deletions;y===null?(f.deletions=[m],f.flags|=16):y.push(m)}}function a(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function n(f){for(var m=new Map;f!==null;)f.key===null?m.set(f.index,f):m.set(f.key,f),f=f.sibling;return m}function i(f,m){return f=Li(f,m),f.index=0,f.sibling=null,f}function s(f,m,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<m?(f.flags|=2,m):y):(f.flags|=134217730,m)):(f.flags|=1048576,m)}function r(f){return t&&f.alternate===null&&(f.flags|=134217730),f}function o(f,m,y,_){return m===null||m.tag!==6?(m=Ap(y,f.mode,_),m.return=f,m):(m=i(m,y),m.return=f,m)}function l(f,m,y,_){var A=y.type;return A===kr?(f=d(f,m,y.props.children,_,y.key),ji(f,y),f):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===ts&&Xs(A)===m.type)?(m=i(m,y.props),ji(m,y),m.return=f,m):(m=Bc(y.type,y.key,y.props,null,f.mode,_),ji(m,y),m.return=f,m)}function u(f,m,y,_){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Tp(y,f.mode,_),m.return=f,m):(m=i(m,y.children||[]),m.return=f,m)}function d(f,m,y,_,A){return m===null||m.tag!==7?(m=Qs(y,f.mode,_,A),m.return=f,m):(m=i(m,y),m.return=f,m)}function p(f,m,y){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Ap(""+m,f.mode,y),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case dc:return y=Bc(m.type,m.key,m.props,null,f.mode,y),ji(y,m),y.return=f,y;case xl:return m=Tp(m,f.mode,y),m.return=f,m;case ts:return m=Xs(m),p(f,m,y)}if(Sl(m)||fl(m))return m=Qs(m,f.mode,y,null),m.return=f,m;if(typeof m.then=="function")return p(f,_c(m),y);if(m.$$typeof===Jn)return p(f,yc(f,m),y);Mc(f,m)}return null}function c(f,m,y,_){var A=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return A!==null?null:o(f,m,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case dc:return y.key===A?l(f,m,y,_):null;case xl:return y.key===A?u(f,m,y,_):null;case ts:return y=Xs(y),c(f,m,y,_)}if(Sl(y)||fl(y))return A!==null?null:d(f,m,y,_,null);if(typeof y.then=="function")return c(f,m,_c(y),_);if(y.$$typeof===Jn)return c(f,m,yc(f,y),_);Mc(f,y)}return null}function h(f,m,y,_,A){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return f=f.get(y)||null,o(m,f,""+_,A);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case dc:return f=f.get(_.key===null?y:_.key)||null,l(m,f,_,A);case xl:return f=f.get(_.key===null?y:_.key)||null,u(m,f,_,A);case ts:return _=Xs(_),h(f,m,y,_,A)}if(Sl(_)||fl(_))return f=f.get(y)||null,d(m,f,_,A,null);if(typeof _.then=="function")return h(f,m,y,_c(_),A);if(_.$$typeof===Jn)return h(f,m,y,yc(m,_),A);Mc(m,_)}return null}function S(f,m,y,_){for(var A=null,T=null,x=m,L=m=0,P=null;x!==null&&L<y.length;L++){x.index>L?(P=x,x=null):P=x.sibling;var I=c(f,x,y[L],_);if(I===null){x===null&&(x=P);break}t&&x&&I.alternate===null&&e(f,x),m=s(I,m,L),T===null?A=I:T.sibling=I,T=I,x=P}if(L===y.length)return a(f,x),nt&&_i(f,L),A;if(x===null){for(;L<y.length;L++)x=p(f,y[L],_),x!==null&&(m=s(x,m,L),T===null?A=x:T.sibling=x,T=x);return nt&&_i(f,L),A}for(x=n(x);L<y.length;L++)P=h(x,f,L,y[L],_),P!==null&&(t&&(I=P.alternate,I!==null&&x.delete(I.key===null?L:I.key)),m=s(P,m,L),T===null?A=P:T.sibling=P,T=P);return t&&x.forEach(function(N){return e(f,N)}),nt&&_i(f,L),A}function M(f,m,y,_){if(y==null)throw Error(ae(151));for(var A=null,T=null,x=m,L=m=0,P=null,I=y.next();x!==null&&!I.done;L++,I=y.next()){x.index>L?(P=x,x=null):P=x.sibling;var N=c(f,x,I.value,_);if(N===null){x===null&&(x=P);break}t&&x&&N.alternate===null&&e(f,x),m=s(N,m,L),T===null?A=N:T.sibling=N,T=N,x=P}if(I.done)return a(f,x),nt&&_i(f,L),A;if(x===null){for(;!I.done;L++,I=y.next())I=p(f,I.value,_),I!==null&&(m=s(I,m,L),T===null?A=I:T.sibling=I,T=I);return nt&&_i(f,L),A}for(x=n(x);!I.done;L++,I=y.next())I=h(x,f,L,I.value,_),I!==null&&(t&&(P=I.alternate,P!==null&&x.delete(P.key===null?L:P.key)),m=s(I,m,L),T===null?A=I:T.sibling=I,T=I);return t&&x.forEach(function(O){return e(f,O)}),nt&&_i(f,L),A}function g(f,m,y,_){if(typeof y=="object"&&y!==null&&y.type===kr&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case dc:e:{for(var A=y.key;m!==null;){if(m.key===A){if(A=y.type,A===kr){if(m.tag===7){a(f,m.sibling),_=i(m,y.props.children),ji(_,y),_.return=f,f=_;break e}}else if(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===ts&&Xs(A)===m.type){a(f,m.sibling),_=i(m,y.props),ji(_,y),_.return=f,f=_;break e}a(f,m);break}else e(f,m);m=m.sibling}y.type===kr?(_=Qs(y.props.children,f.mode,_,y.key),ji(_,y),_.return=f,f=_):(_=Bc(y.type,y.key,y.props,null,f.mode,_),ji(_,y),_.return=f,f=_)}return r(f);case xl:e:{for(A=y.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){a(f,m.sibling),_=i(m,y.children||[]),_.return=f,f=_;break e}else{a(f,m);break}else e(f,m);m=m.sibling}_=Tp(y,f.mode,_),_.return=f,f=_}return r(f);case ts:return y=Xs(y),g(f,m,y,_)}if(Sl(y))return S(f,m,y,_);if(fl(y)){if(A=fl(y),typeof A!="function")throw Error(ae(150));return y=A.call(y),M(f,m,y,_)}if(typeof y.then=="function")return g(f,m,_c(y),_);if(y.$$typeof===Jn)return g(f,m,yc(f,y),_);Mc(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,m!==null&&m.tag===6?(a(f,m.sibling),_=i(m,y),_.return=f,f=_):(a(f,m),_=Ap(y,f.mode,_),_.return=f,f=_),r(f)):a(f,m)}return function(f,m,y,_){try{Hl=0;var A=g(f,m,y,_);return to=null,A}catch(x){if(x===Lo||x===Of)throw x;var T=Ga(29,x,null,f.mode);return T.lanes=_,T.return=f,T}}}var sr=Yy(!0),Zy=Yy(!1),as=!1;function yg(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ds(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function hs(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(vt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=sf(t),zy(t,null,a),e}return Uf(t,n,e,a),sf(t)}function Al(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,fy(t,a)}}function wp(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var mm=!1;function Tl(){if(mm){var t=eo;if(t!==null)throw t}}function Il(t,e,a,n){mm=!1;var i=t.updateQueue;as=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==r&&(o===null?d.firstBaseUpdate=u:o.next=u,d.lastBaseUpdate=l))}if(s!==null){var p=i.baseState;r=0,d=u=l=null,o=s;do{var c=o.lane&-536870913,h=c!==o.lane;if(h?(ct&c)===c:(n&c)===c){c!==0&&c===ir&&(mm=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var S=t,M=o;c=e;var g=a;switch(M.tag){case 1:if(S=M.payload,typeof S=="function"){p=S.call(g,p,c);break e}p=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=M.payload,c=typeof S=="function"?S.call(g,p,c):S,c==null)break e;p=wt({},p,c);break e;case 2:as=!0}}c=o.callback,c!==null&&(t.flags|=64,h&&(t.flags|=8192),h=i.callbacks,h===null?i.callbacks=[c]:h.push(c))}else h={lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=h,l=p):d=d.next=h,r|=c;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);d===null&&(l=p),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=d,s===null&&(i.shared.lanes=0),Cs|=r,t.lanes=r,t.memoizedState=p}}function Ky(t,e){if(typeof t!="function")throw Error(ae(191,t));t.call(e)}function Jy(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Ky(a[t],e)}var Ms=ni(null),cf=ni(0);function YS(t,e){t=Ei,Ut(cf,t),Ut(Ms,e),Ei=t|e.baseLanes}function gm(){Ut(cf,Ei),Ut(Ms,Ms.current)}function _g(){Ei=cf.current,ga(Ms),ga(cf)}var va=ni(null),ba=null;function ps(t){var e=t.alternate;Ut(xa,xa.current&1),Ut(va,t),ba===null&&(e===null||Ms.current!==null||e.memoizedState!==null)&&(ba=t)}function xm(t){Ut(xa,xa.current),Ut(va,t),ba===null&&(ba=t)}function Qy(t){t.tag===22?(Ut(xa,xa.current),Ut(va,t),ba===null&&(ba=t)):ms()}function ms(){Ut(xa,xa.current),Ut(va,va.current)}function ja(t){ga(va),ba===t&&(ba=null),ga(xa)}var xa=ni(0);function Gl(t,e){Ut(va,va.current),Ut(xa,e)}function Mg(t){ga(xa),ga(va),ba===t&&(ba=null)}function ff(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Qm(a)||Kg(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ti=0,et=null,At=null,Kt=null,df=!1,ao=!1,rr=!1,hf=0,Vl=0,no=null,CT=0;function Vt(){throw Error(ae(321))}function Lg(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!rn(t[a],e[a]))return!1;return!0}function Cg(t,e,a,n,i,s){return Ti=s,et=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ye.H=t===null||t.memoizedState===null?I_:w_,rr=!1,s=a(n,i),rr=!1,ao&&(s=$y(e,a,n,i)),jy(t),s}function jy(t){Ye.H=pf;var e=At!==null&&At.next!==null;if(Ti=0,Kt=At=et=null,df=!1,Vl=0,no=null,e)throw Error(ae(300));t===null||Qt||(t=t.dependencies,t!==null&&lf(t)&&(Qt=!0))}function $y(t,e,a,n){et=t;var i=0;do{if(ao&&(no=null),Vl=0,ao=!1,25<=i)throw Error(ae(301));if(i+=1,Kt=At=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ye.H=DT,s=e(a,n)}while(ao);return s}function bT(){var t=Ye.H,e=t.useState()[0];return e=typeof e.then=="function"?iu(e):e,t=t.useState()[0],(At!==null?At.memoizedState:null)!==t&&(et.flags|=1024),e}function bg(){var t=hf!==0;return hf=0,t}function Ag(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Tg(t){if(df){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}df=!1}Ti=0,Kt=At=et=null,ao=!1,Vl=hf=0,no=null}function Pa(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kt===null?et.memoizedState=Kt=t:Kt=Kt.next=t,Kt}function Yt(){if(At===null){var t=et.alternate;t=t!==null?t.memoizedState:null}else t=At.next;var e=Kt===null?et.memoizedState:Kt.next;if(e!==null)Kt=e,At=t;else{if(t===null)throw et.alternate===null?Error(ae(467)):Error(ae(310));At=t,t={memoizedState:At.memoizedState,baseState:At.baseState,baseQueue:At.baseQueue,queue:At.queue,next:null},Kt===null?et.memoizedState=Kt=t:Kt=Kt.next=t}return Kt}function Bf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function iu(t){var e=Vl;return Vl+=1,no===null&&(no=[]),t=Xy(no,t,e),e=et,(Kt===null?e.memoizedState:Kt.next)===null&&(e=e.alternate,Ye.H=e===null||e.memoizedState===null?I_:w_),t}function Ff(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return iu(t);if(t.$$typeof===rA)return;if(t.$$typeof===Jn)return ma(t)}throw Error(ae(438,String(t)))}function Ig(t){var e=null,a=et.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=et.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Bf(),et.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=sA;return e.index++,a}function Ii(t,e){return typeof e=="function"?e(t):e}function kc(t){var e=Yt();return wg(e,At,t)}function wg(t,e,a){var n=t.queue;if(n===null)throw Error(ae(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,d=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(ct&p)===p:(Ti&p)===p){var c=u.revertLane;if(c===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===ir&&(d=!0);else if((Ti&c)===c){u=u.next,c===ir&&(d=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,et.lanes|=c,Cs|=c;p=u.action,rr&&a(s,p),s=u.hasEagerState?u.eagerState:a(s,p)}else c={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=c,r=s):l=l.next=c,et.lanes|=p,Cs|=p;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!rn(s,t.memoizedState)&&(Qt=!0,d&&(a=eo,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function Ep(t){var e=Yt(),a=e.queue;if(a===null)throw Error(ae(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);rn(s,e.memoizedState)||(Qt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function e_(t,e,a){var n=et,i=Yt(),s=nt;if(s){if(a===void 0)throw Error(ae(407));a=a()}else a=e();var r=!rn((At||i).memoizedState,a);if(r&&(i.memoizedState=a,Qt=!0),i=i.queue,Eg(n_.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||r||Kt!==null&&(Kt.memoizedState.tag&1)!==0,co(t?9:8,{destroy:void 0},a_.bind(null,n,i,a,e),null),t){if(n.flags|=2048,It===null)throw Error(ae(349));s||(Ti&127)!==0||t_(n,e,a)}return a}function t_(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=et.updateQueue,e===null?(e=Bf(),et.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function a_(t,e,a,n){e.value=a,e.getSnapshot=n,i_(e)&&s_(t)}function n_(t,e,a){return a(function(){i_(e)&&s_(t)})}function i_(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!rn(t,a)}catch{return!0}}function s_(t){var e=dr(t,2);e!==null&&Va(e,t,2)}function Sm(t){var e=Pa();if(typeof t=="function"){var a=t;if(t=a(),rr){is(!0);try{a()}finally{is(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:t},e}function r_(t,e,a,n){return t.baseState=a,wg(t,At,typeof n=="function"?n:Ii)}function AT(t,e,a,n,i){if(kf(t))throw Error(ae(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ye.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,o_(e,s)):(s.next=a.next,e.pending=a.next=s)}}function o_(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Ye.T,r={};r.types=s!==null?s.types:null,Ye.T=r;try{var o=a(i,n),l=Ye.S;l!==null&&l(r,o),ZS(t,e,o)}catch(u){vm(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Ye.T=s}}else try{s=a(i,n),ZS(t,e,s)}catch(u){vm(t,e,u)}}function ZS(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){KS(t,e,n)},function(n){return vm(t,e,n)}):KS(t,e,a)}function KS(t,e,a){e.status="fulfilled",e.value=a,l_(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,o_(t,a)))}function vm(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,l_(e),e=e.next;while(e!==n)}t.action=null}function l_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function u_(t,e){return e}function JS(t,e){if(nt){var a=It.formState;if(a!==null){e:{var n=et;if(nt){if(Pt){t:{for(var i=Pt,s=yn;i.nodeType!==8;){if(!s){i=null;break t}if(i=_n(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Pt=_n(i.nextSibling),n=i.data==="F!";break e}}_s(n)}n=!1}n&&(e=a[0])}}return a=Pa(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:u_,lastRenderedState:e},a.queue=n,a=b_.bind(null,et,n),n.dispatch=a,n=Sm(!1),s=Ug.bind(null,et,!1,n.queue),n=Pa(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=AT.bind(null,et,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function QS(t){var e=Yt();return c_(e,At,t)}function c_(t,e,a){if(e=wg(t,e,u_)[0],t=kc(Ii)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=iu(e)}catch(r){throw r===Lo?Of:r}else n=e;e=Yt();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(et.flags|=2048,co(9,{destroy:void 0},TT.bind(null,i,a),null)),[n,s,t]}function TT(t,e){t.action=e}function jS(t){var e=Yt(),a=At;if(a!==null)return c_(e,a,t);Yt(),e=e.memoizedState,a=Yt();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function co(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=et.updateQueue,e===null&&(e=Bf(),et.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function f_(){return Yt().memoizedState}function Hc(t,e,a,n){var i=Pa();et.flags|=t,i.memoizedState=co(1|e,{destroy:void 0},a,n===void 0?null:n)}function zf(t,e,a,n){var i=Yt();n=n===void 0?null:n;var s=i.memoizedState.inst;At!==null&&n!==null&&Lg(n,At.memoizedState.deps)?i.memoizedState=co(e,s,a,n):(et.flags|=t,i.memoizedState=co(1|e,s,a,n))}function $S(t,e){Hc(8390656,8,t,e)}function Eg(t,e){zf(2048,8,t,e)}function IT(t){et.flags|=4;var e=et.updateQueue;if(e===null)e=Bf(),et.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function d_(t){var e=Yt().memoizedState;return IT({ref:e,nextImpl:t}),function(){if((vt&2)!==0)throw Error(ae(440));return e.impl.apply(void 0,arguments)}}function h_(t,e){return zf(4,2,t,e)}function p_(t,e){return zf(4,4,t,e)}function m_(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function g_(t,e,a){a=a!=null?a.concat([t]):null,zf(4,4,m_.bind(null,e,t),a)}function Rg(){}function x_(t,e){var a=Yt();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Lg(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function S_(t,e){var a=Yt();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Lg(e,n[1]))return n[0];if(n=t(),rr){is(!0);try{t()}finally{is(!1)}}return a.memoizedState=[n,e],n}function Dg(t,e,a){return a===void 0||(Ti&1073741824)!==0&&(ct&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=cM(),et.lanes|=t,Cs|=t,a)}function v_(t,e,a,n){return rn(a,e)?a:Ms.current!==null?(t=Dg(t,a,n),rn(t,e)||(Qt=!0),t):(Ti&106)===0||(Ti&1073741824)!==0&&(ct&261930)===0?(Qt=!0,t.memoizedState=a):(t=cM(),et.lanes|=t,Cs|=t,e)}function y_(t,e,a,n,i){var s=yt.p;yt.p=s!==0&&8>s?s:8;var r=Ye.T,o={};o.types=r!==null?r.types:null,Ye.T=o,Ug(t,!1,e,a);try{var l=i(),u=Ye.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=LT(l,n);wl(t,e,d,sn(t))}else wl(t,e,n,sn(t))}catch(p){wl(t,e,{then:function(){},status:"rejected",reason:p},sn())}finally{yt.p=s,r!==null&&o.types!==null&&(r.types=o.types),Ye.T=r}}function wT(){}function ym(t,e,a,n){if(t.tag!==5)throw Error(ae(476));var i=__(t).queue;y_(t,i,e,Js,a===null?wT:function(){return M_(t),a(n)})}function __(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Js,baseState:Js,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:Js},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function M_(t){var e=__(t);e.next===null&&(e=t.alternate.memoizedState),wl(t,e.next.queue,{},sn())}function Pg(){return ma(So)}function L_(){return Yt().memoizedState}function C_(){return Yt().memoizedState}function ET(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=sn();t=ds(a);var n=hs(e,t,a);n!==null&&(Va(n,e,a),Al(n,e,a)),e={cache:xg()},t.payload=e;return}e=e.return}}function RT(t,e,a){var n=sn();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},kf(t)?A_(e,a):(a=pg(t,e,a,n),a!==null&&(Va(a,t,n),T_(a,e,n)))}function b_(t,e,a){var n=sn();wl(t,e,a,n)}function wl(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(kf(t))A_(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,rn(o,r))return Uf(t,e,i,0),It===null&&Pf(),!1}catch{}if(a=pg(t,e,i,n),a!==null)return Va(a,t,n),T_(a,e,n),!0}return!1}function Ug(t,e,a,n){if(n={lane:2,revertLane:Wg(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},kf(t)){if(e)throw Error(ae(479))}else e=pg(t,a,n,2),e!==null&&Va(e,t,2)}function kf(t){var e=t.alternate;return t===et||e!==null&&e===et}function A_(t,e){ao=df=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function T_(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,fy(t,a)}}var pf={readContext:ma,use:Ff,useCallback:Vt,useContext:Vt,useEffect:Vt,useImperativeHandle:Vt,useLayoutEffect:Vt,useInsertionEffect:Vt,useMemo:Vt,useReducer:Vt,useRef:Vt,useState:Vt,useDebugValue:Vt,useDeferredValue:Vt,useTransition:Vt,useSyncExternalStore:Vt,useId:Vt,useHostTransitionStatus:Vt,useFormState:Vt,useActionState:Vt,useOptimistic:Vt,useMemoCache:Vt,useCacheRefresh:Vt,useEffectEvent:Vt},I_={readContext:ma,use:Ff,useCallback:function(t,e){return Pa().memoizedState=[t,e===void 0?null:e],t},useContext:ma,useEffect:$S,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Hc(4194308,4,m_.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Hc(4194308,4,t,e)},useInsertionEffect:function(t,e){Hc(4,2,t,e)},useMemo:function(t,e){var a=Pa();e=e===void 0?null:e;var n=t();if(rr){is(!0);try{t()}finally{is(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Pa();if(a!==void 0){var i=a(e);if(rr){is(!0);try{a(e)}finally{is(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=RT.bind(null,et,t),[n.memoizedState,t]},useRef:function(t){var e=Pa();return t={current:t},e.memoizedState=t},useState:function(t){t=Sm(t);var e=t.queue,a=b_.bind(null,et,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Rg,useDeferredValue:function(t,e){var a=Pa();return Dg(a,t,e)},useTransition:function(){var t=Sm(!1);return t=y_.bind(null,et,t.queue,!0,!1),Pa().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=et,i=Pa();if(nt){if(a===void 0)throw Error(ae(407));a=a()}else{if(a=e(),It===null)throw Error(ae(349));(ct&127)!==0||t_(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,$S(n_.bind(null,n,s,t),[t]),n.flags|=2048,co(9,{destroy:void 0},a_.bind(null,n,s,a,e),null),a},useId:function(){var t=Pa(),e=It.identifierPrefix;if(nt){var a=$n,n=jn;a=(n&~(1<<32-nn(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=hf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=CT++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Pg,useFormState:JS,useActionState:JS,useOptimistic:function(t){var e=Pa();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Ug.bind(null,et,!0,a),a.dispatch=e,[t,e]},useMemoCache:Ig,useCacheRefresh:function(){return Pa().memoizedState=ET.bind(null,et)},useEffectEvent:function(t){var e=Pa(),a={impl:t};return e.memoizedState=a,function(){if((vt&2)!==0)throw Error(ae(440));return a.impl.apply(void 0,arguments)}}},w_={readContext:ma,use:Ff,useCallback:x_,useContext:ma,useEffect:Eg,useImperativeHandle:g_,useInsertionEffect:h_,useLayoutEffect:p_,useMemo:S_,useReducer:kc,useRef:f_,useState:function(){return kc(Ii)},useDebugValue:Rg,useDeferredValue:function(t,e){var a=Yt();return v_(a,At.memoizedState,t,e)},useTransition:function(){var t=kc(Ii)[0],e=Yt().memoizedState;return[typeof t=="boolean"?t:iu(t),e]},useSyncExternalStore:e_,useId:L_,useHostTransitionStatus:Pg,useFormState:QS,useActionState:QS,useOptimistic:function(t,e){var a=Yt();return r_(a,At,t,e)},useMemoCache:Ig,useCacheRefresh:C_,useEffectEvent:d_},DT={readContext:ma,use:Ff,useCallback:x_,useContext:ma,useEffect:Eg,useImperativeHandle:g_,useInsertionEffect:h_,useLayoutEffect:p_,useMemo:S_,useReducer:Ep,useRef:f_,useState:function(){return Ep(Ii)},useDebugValue:Rg,useDeferredValue:function(t,e){var a=Yt();return At===null?Dg(a,t,e):v_(a,At.memoizedState,t,e)},useTransition:function(){var t=Ep(Ii)[0],e=Yt().memoizedState;return[typeof t=="boolean"?t:iu(t),e]},useSyncExternalStore:e_,useId:L_,useHostTransitionStatus:Pg,useFormState:jS,useActionState:jS,useOptimistic:function(t,e){var a=Yt();return At!==null?r_(a,At,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ig,useCacheRefresh:C_,useEffectEvent:d_};function Rp(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:wt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var _m={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=sn(),i=ds(n);i.payload=e,a!=null&&(i.callback=a),e=hs(t,i,n),e!==null&&(Va(e,t,n),Al(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=sn(),i=ds(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=hs(t,i,n),e!==null&&(Va(e,t,n),Al(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=sn(),n=ds(a);n.tag=2,e!=null&&(n.callback=e),e=hs(t,n,a),e!==null&&(Va(e,t,a),Al(e,t,a))}};function ev(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!Fl(a,n)||!Fl(i,s):!0}function tv(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&_m.enqueueReplaceState(e,e.state,null)}function or(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=wt({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function E_(t){nf(t)}function R_(t){console.error(t)}function D_(t){nf(t)}function mf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function av(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Mm(t,e,a){return a=ds(a),a.tag=3,a.payload={element:null},a.callback=function(){mf(t,e)},a}function P_(t){return t=ds(t),t.tag=3,t}function U_(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){av(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){av(e,a,n),typeof i!="function"&&(gs===null?gs=new Set([this]):gs.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function PT(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&ar(e,a,i,!0),a=va.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ba===null?Lf():a.alternate===null&&qt===0&&(qt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===uf?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Fp(t,n,i)),!1;case 22:return a.flags|=65536,n===uf?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Fp(t,n,i)),!1}throw Error(ae(435,a.tag))}return Fp(t,n,i),Lf(),!1}if(nt)return e=va.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==cm&&(t=Error(ae(422),{cause:n}),kl(vn(t,a)))):(n!==cm&&(e=Error(ae(423),{cause:n}),kl(vn(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=vn(n,a),i=Mm(t.stateNode,n,i),wp(t,i),qt!==4&&(qt=2)),!1;var s=Error(ae(520),{cause:n});if(s=vn(s,a),Pl===null?Pl=[s]:Pl.push(s),qt!==4&&(qt=2),e===null)return!0;n=vn(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=Mm(a.stateNode,n,t),wp(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(gs===null||!gs.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=P_(i),U_(i,t,a,n),wp(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Ng=Error(ae(461)),Qt=!1;function ea(t,e,a,n){e.child=t===null?Zy(e,null,a,n):sr(e,t.child,a,n)}function nv(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return nr(e),n=Cg(t,e,a,r,s,i),o=bg(),t!==null&&!Qt?(Ag(t,e,i),wi(t,e,i)):(nt&&o&&Nf(e),e.flags|=1,ea(t,e,n,i),e.child)}function iv(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!mg(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,N_(t,e,s,n,i)):(t=Bc(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Bg(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:Fl,a(r,n)&&t.ref===e.ref)return wi(t,e,i)}return e.flags|=1,t=Li(s,n),t.ref=e.ref,t.return=e,e.child=t}function N_(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(Fl(s,n)&&t.ref===e.ref)if(Qt=!1,e.pendingProps=n=s,Bg(t,i))(t.flags&131072)!==0&&(Qt=!0);else return e.lanes=t.lanes,wi(t,e,i)}return Lm(t,e,a,n,i)}function O_(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return sv(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&zc(e,s!==null?s.cachePool:null),s!==null?YS(e,s):gm(),Qy(e);else return n=e.lanes=536870912,sv(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(zc(e,s.cachePool),YS(e,s),ms(),e.memoizedState=null):(t!==null&&zc(e,null),gm(),ms());return ea(t,e,i,a),e.child}function El(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function sv(t,e,a,n,i){var s=Sg();return s=s===null?null:{parent:Jt._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&zc(e,null),gm(),Qy(e),t!==null&&ar(t,e,n,!0),e.childLanes=i,null}function Gc(t,e){return e=Hf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function rv(t,e,a){return sr(e,t.child,null,a),t=Gc(e,e.pendingProps),t.flags|=2,ja(e),e.memoizedState=null,t}function UT(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(nt){if(n.mode==="hidden")return t=Gc(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},El(null,t);if(xm(e),(t=Pt)?(t=OM(t,yn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ys!==null?{id:jn,overflow:$n}:null,retryLane:536870912,hydrationErrors:null},a=Hy(t),a.return=e,e.child=a,ua=e,Pt=null)):t=null,t===null)throw _s(e);return e.lanes=536870912,null}return Gc(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(xm(e),i)if(e.flags&256)e.flags&=-257,e=rv(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(ae(558));else if(Qt||ar(t,e,a,!1),i=(a&t.childLanes)!==0,Qt||i){if(Ms.current===null){if(n=It,n!==null&&(r=dy(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,dr(t,r),Va(n,t,r),Ng;Lf()}e=rv(t,e,a)}else t=s.treeContext,Pt=_n(r.nextSibling),ua=e,nt=!0,fs=null,yn=!1,t!==null&&Vy(e,t),e=Gc(e,n),e.flags|=134221824;return e}return t=Li(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Or(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(ae(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Lm(t,e,a,n,i){return nr(e),a=Cg(t,e,a,n,void 0,i),n=bg(),t!==null&&!Qt?(Ag(t,e,i),wi(t,e,i)):(nt&&n&&Nf(e),e.flags|=1,ea(t,e,a,i),e.child)}function ov(t,e,a,n,i,s){return nr(e),e.updateQueue=null,a=$y(e,n,a,i),jy(t),n=bg(),t!==null&&!Qt?(Ag(t,e,s),wi(t,e,s)):(nt&&n&&Nf(e),e.flags|=1,ea(t,e,a,s),e.child)}function lv(t,e,a,n,i){if(nr(e),e.stateNode===null){var s=Yr,r=a.contextType;typeof r=="object"&&r!==null&&(s=ma(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=_m,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},yg(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?ma(r):Yr,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Rp(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&_m.enqueueReplaceState(s,s.state,null),Il(e,n,s,i),Tl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=or(a,o);s.props=l;var u=s.context,d=a.contextType;r=Yr,typeof d=="object"&&d!==null&&(r=ma(d));var p=a.getDerivedStateFromProps;d=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&tv(e,s,n,r),as=!1;var c=e.memoizedState;s.state=c,Il(e,n,s,i),Tl(),u=e.memoizedState,o||c!==u||as?(typeof p=="function"&&(Rp(e,a,p,n),u=e.memoizedState),(l=as||ev(e,a,l,n,c,u,r))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,pm(t,e),r=e.memoizedProps,d=or(a,r),s.props=d,p=e.pendingProps,c=s.context,u=a.contextType,l=Yr,typeof u=="object"&&u!==null&&(l=ma(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||c!==l)&&tv(e,s,n,l),as=!1,c=e.memoizedState,s.state=c,Il(e,n,s,i),Tl();var h=e.memoizedState;r!==p||c!==h||as||t!==null&&t.dependencies!==null&&lf(t.dependencies)?(typeof o=="function"&&(Rp(e,a,o,n),h=e.memoizedState),(d=as||ev(e,a,d,n,c,h,l)||t!==null&&t.dependencies!==null&&lf(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=h),s.props=n,s.state=h,s.context=l,n=d):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Or(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=sr(e,t.child,null,i),e.child=sr(e,null,a,i)):ea(t,e,a,i),e.memoizedState=s.state,t=e.child):t=wi(t,e,i),t}function uv(t,e,a,n){return tr(),e.flags|=256,ea(t,e,a,n),e.child}var Cm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bm(t){return{baseLanes:t,cachePool:Wy()}}function Am(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=en),t}function B_(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(xa.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(nt){if(i?ps(e):ms(),(t=Pt)?(t=OM(t,yn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ys!==null?{id:jn,overflow:$n}:null,retryLane:536870912,hydrationErrors:null},a=Hy(t),a.return=e,e.child=a,ua=e,Pt=null)):t=null,t===null)throw _s(e);return Kg(t)?e.lanes=32:e.lanes=536870912,null}return s=n.children,n=n.fallback,i?(ms(),i=e.mode,s=Hf({mode:"hidden",children:s},i),n=Qs(n,i,a,null),s.return=e,n.return=e,s.sibling=n,e.child=s,n=e.child,n.memoizedState=bm(a),n.childLanes=Am(t,r,a),e.memoizedState=Cm,El(null,n)):(ps(e),Og(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return NT(t,e,s,r,n,l,o,a)}return i?(ms(),i=n.fallback,s=e.mode,o=t.child,l=o.sibling,n=Li(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=Li(l,i):(i=Qs(i,s,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,El(null,n),n=e.child,i=t.child.memoizedState,i===null?i=bm(a):(s=i.cachePool,s!==null?(o=Jt._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=Wy(),i={baseLanes:i.baseLanes|a,cachePool:s}),n.memoizedState=i,n.childLanes=Am(t,r,a),e.memoizedState=Cm,El(t.child,n)):(ps(e),a=t.child,t=a.sibling,a=Li(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function Og(t,e){return e=Hf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Hf(t,e){return t=Ga(22,t,null,e),t.lanes=0,t}function Lc(t,e,a){return sr(e,t.child,null,a),t=Og(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function NT(t,e,a,n,i,s,r,o){if(a)return e.flags&256?(ps(e),e.flags&=-257,Lc(t,e,o)):e.memoizedState!==null?(ms(),e.child=t.child,e.flags|=128,null):(ms(),s=i.fallback,r=e.mode,i=Hf({mode:"visible",children:i.children},r),s=Qs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,sr(e,t.child,null,o),i=e.child,i.memoizedState=bm(o),i.childLanes=Am(t,n,o),e.memoizedState=Cm,El(null,i));if(ps(e),Kg(s)){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(ae(419)),i.stack="",i.digest=n,kl({value:i,source:null,stack:null})),Lc(t,e,o)}if(Qt||ar(t,e,o,!1),n=(o&t.childLanes)!==0,Qt||n){if(Ms.current!==null)return Lc(t,e,o);if(n=It,n!==null&&(i=dy(n,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,dr(t,i),Va(n,t,i),Ng;return Qm(s)||Lf(),Lc(t,e,o)}return Qm(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,Pt=_n(s.nextSibling),ua=e,nt=!0,fs=null,yn=!1,t!==null&&Vy(e,t),e=Og(e,i.children),e.flags|=134221824,e)}function cv(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Fc(t.return,e,a)}function fv(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&ff(a)===null&&(e=t),t=t.sibling}return e}function Cc(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function Dp(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function Tm(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=xa.current;if(e.flags&128)return Gl(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Gl(e,r),i==="backwards"&&t!==null?(Dp(t),ea(t,e,n,a),Dp(t)):ea(t,e,n,a),n=nt?zl:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cv(t,a,e);else if(t.tag===19)cv(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=fv(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,Dp(e)),Cc(e,!0,i,null,s,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&ff(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Cc(e,!0,a,null,s,n);break;case"together":Cc(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=fv(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Cc(e,!1,i,a,s,n)}return e.child}function dv(t,e,a){var n=e.pendingProps;return rs(e,e.type,n.value),ea(t,e,n.children,a),e.child}function wi(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Cs|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(ar(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(ae(153));if(e.child!==null){for(t=e.child,a=Li(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Li(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Bg(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&lf(t)))}function OT(t,e,a){switch(e.tag){case 3:$c(e,e.stateNode.containerInfo),rs(e,Jt,t.memoizedState.cache),tr();break;case 27:case 5:em(e);break;case 4:$c(e,e.stateNode.containerInfo);break;case 10:rs(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,xm(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return ps(e),e.flags|=128,null;n=ar(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?B_(t,e,a):(ps(e),t=wi(t,e,a),t!==null?t.sibling:null)}ps(e);break;case 19:if(e.flags&128)return Tm(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(ar(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return Tm(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Gl(e,xa.current),n)break;return null;case 22:return e.lanes=0,O_(t,e,a,e.pendingProps);case 24:rs(e,Jt,t.memoizedState.cache)}return wi(t,e,a)}function F_(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Qt=!0;else{if(!Bg(t,a)&&(e.flags&128)===0)return Qt=!1,OT(t,e,a);Qt=(t.flags&131072)!==0}else Qt=!1,nt&&(e.flags&1048576)!==0&&Gy(e,zl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Xs(e.elementType),e.type=t,typeof t=="function")mg(t)?(n=or(t,n),e.tag=1,e=lv(null,e,t,n,a)):(e.tag=0,e=Lm(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===ag){e.tag=11,e=nv(null,e,t,n,a);break e}else if(i===ng){e.tag=14,e=iv(null,e,t,n,a);break e}else if(i===Jn){e.tag=10,e.type=t,e=dv(null,e,a);break e}}throw e=jp(t)||t,Error(ae(306,e,""))}}return e;case 0:return Lm(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=or(n,e.pendingProps),lv(t,e,n,i,a);case 3:e:{if($c(e,e.stateNode.containerInfo),t===null)throw Error(ae(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,pm(t,e),Il(e,n,null,a);var r=e.memoizedState;if(n=r.cache,rs(e,Jt,n),n!==s.cache&&dm(e,[Jt],a,!0),Tl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=uv(t,e,n,a);break e}else if(n!==i){i=vn(Error(ae(424)),e),kl(i),e=uv(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Pt=_n(t.firstChild),ua=e,nt=!0,fs=null,yn=!0,a=Zy(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(tr(),n===i){e=wi(t,e,a);break e}ea(t,e,n,a)}e=e.child}return e;case 26:return Or(t,e),t===null?(a=zv(e.type,null,e.pendingProps,null))?e.memoizedState=a:nt||(e.stateNode=TM(e.type,e.pendingProps,cs.current,e)):e.memoizedState=zv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return em(e),t===null&&nt&&(n=e.stateNode=BM(e.type,e.pendingProps,cs.current),ua=e,yn=!0,i=Pt,As(e.type)?(jm=i,Pt=_n(n.firstChild)):Pt=i),ea(t,e,e.pendingProps.children,a),Or(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&nt&&((i=n=Pt)&&(n=II(n,e.type,e.pendingProps,yn),n!==null?(e.stateNode=n,ua=e,Pt=_n(n.firstChild),yn=!1,i=!0):i=!1),i||_s(e)),em(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,Zm(i,s)?n=null:r!==null&&Zm(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=Cg(t,e,bT,null,null,a),So._currentValue=i),Or(t,e),ea(t,e,n,a),e.child;case 6:return t===null&&nt&&((t=a=Pt)&&(a=wI(a,e.pendingProps,yn),a!==null?(e.stateNode=a,ua=e,Pt=null,t=!0):t=!1),t||_s(e)),null;case 13:return B_(t,e,a);case 4:return $c(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=sr(e,null,n,a):ea(t,e,n,a),e.child;case 11:return nv(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,Or(t,e),ea(t,e,n,a),e.child;case 8:return ea(t,e,e.pendingProps.children,a),e.child;case 12:return ea(t,e,e.pendingProps.children,a),e.child;case 10:return dv(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,nr(e),i=ma(i),n=n(i),e.flags|=1,ea(t,e,n,a),e.child;case 14:return iv(t,e,e.type,e.pendingProps,a);case 15:return N_(t,e,e.type,e.pendingProps,a);case 19:return Tm(t,e,a);case 31:return UT(t,e,a);case 22:return O_(t,e,a,e.pendingProps);case 24:return nr(e),n=ma(Jt),t===null?(i=Sg(),i===null&&(i=It,s=xg(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},yg(e),rs(e,Jt,i)):((t.lanes&a)!==0&&(pm(t,e),Il(e,null,null,a),Tl()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),rs(e,Jt,n)):(n=s.cache,rs(e,Jt,n),n!==i.cache&&dm(e,[Jt],a,!0))),ea(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:nt&&Nf(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:Or(t,e),ea(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(ae(156,e.tag))}function yi(t){t.flags|=4}function Pp(t,e,a,n,i){var s;if((s=(t.mode&32)!==0)&&(s=a===null?Gv(e,n):Gv(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(hM())t.flags|=8192;else throw $s=uf,vg}else t.flags&=-16777217}function hv(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!HM(e))if(hM())t.flags|=8192;else throw $s=uf,vg}function bc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?uy():536870912,t.lanes|=e,fo|=e)}function hl(t,e){if(!nt)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Dt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function BT(t,e,a){var n=e.pendingProps;switch(gg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dt(e),null;case 1:return Dt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Ci(Jt),oo(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ur(e)?yi(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Ip())),Dt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(yi(e),s!==null?(Dt(e),hv(e,s)):(Dt(e),Pp(e,i,null,n,a))):s?s!==t.memoizedState?(yi(e),Dt(e),hv(e,s)):(Dt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&yi(e),Dt(e),Pp(e,i,t,n,a)),null;case 27:if(ef(e),a=cs.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&yi(e);else{if(!n){if(e.stateNode===null)throw Error(ae(166));return Dt(e),e.subtreeFlags&=-33554433,null}t=ei.current,Ur(e)?kS(e,t):(t=BM(i,n,a),e.stateNode=t,yi(e))}return Dt(e),e.subtreeFlags&=-33554433,null;case 5:if(ef(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&yi(e);else{if(!n){if(e.stateNode===null)throw Error(ae(166));return Dt(e),e.subtreeFlags&=-33554433,null}if(s=ei.current,Ur(e))kS(e,s);else{var r=Xl(cs.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[pa]=e,s[Wa]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(Sa(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&yi(e)}}return Dt(e),e.subtreeFlags&=-33554433,Pp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&yi(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(ae(166));if(t=cs.current,Ur(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=ua,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[pa]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||bM(t.nodeValue,a)),t||_s(e,!0)}else t=Xl(t).createTextNode(n),t[pa]=e,e.stateNode=t}return Dt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Ur(e),a!==null){if(t===null){if(!n)throw Error(ae(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(557));t[pa]=e}else tr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Dt(e),t=!1}else a=Ip(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(ja(e),e):(ja(e),null);if((e.flags&128)!==0)throw Error(ae(558))}return Dt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Ur(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(ae(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(ae(317));i[pa]=e}else tr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Dt(e),i=!1}else i=Ip(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(ja(e),e):(ja(e),null)}return ja(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),bc(e,e.updateQueue),Dt(e),null);case 4:return oo(),t===null&&Xg(e.stateNode.containerInfo),e.flags|=67108864,Dt(e),null;case 10:return Ci(e.type),Dt(e),null;case 19:if(Mg(e),n=e.memoizedState,n===null)return Dt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)hl(n,!1);else{if(qt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=ff(t),s!==null){for(e.flags|=128,hl(n,!1),t=s.updateQueue,e.updateQueue=t,bc(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)ky(a,t),a=a.sibling;return Gl(e,xa.current&1|2),nt&&_i(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&tn()>_f&&(e.flags|=128,i=!0,hl(n,!1),e.lanes=4194304)}else{if(!i)if(t=ff(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,bc(e,t),hl(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!s.alternate&&!nt)return Dt(e),null}else 2*tn()-n.renderingStartTime>_f&&a!==536870912&&(e.flags|=128,i=!0,hl(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=tn(),t.sibling=null,s=xa.current,s=i?s&1|2:s&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||nt?Gl(e,s):(a=s,Ut(va,e),Ut(xa,a),ba===null&&(ba=e)),nt&&_i(e,n.treeForkCount),t}return Dt(e),null;case 22:case 23:return ja(e),_g(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Dt(e),e.subtreeFlags&6&&(e.flags|=8192)):Dt(e),a=e.updateQueue,a!==null&&bc(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&ga(js),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ci(Jt),Dt(e),null;case 25:return null;case 30:return e.flags|=33554432,Dt(e),null}throw Error(ae(156,e.tag))}function FT(t,e){switch(gg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ci(Jt),oo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ef(e),null;case 31:if(e.memoizedState!==null){if(ja(e),e.alternate===null)throw Error(ae(340));tr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ja(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ae(340));tr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Mg(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return oo(),null;case 10:return Ci(e.type),null;case 22:case 23:return ja(e),_g(),t!==null&&ga(js),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ci(Jt),null;case 25:return null;default:return null}}function z_(t,e){switch(gg(e),e.tag){case 3:Ci(Jt),oo();break;case 26:case 27:case 5:ef(e);break;case 4:oo();break;case 31:e.memoizedState!==null&&ja(e);break;case 13:ja(e);break;case 19:Mg(e);break;case 10:Ci(e.type);break;case 22:case 23:ja(e),_g(),t!==null&&ga(js);break;case 24:Ci(Jt)}}function su(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){bt(e,e.return,o)}}function Ls(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(d){bt(i,l,d)}}}n=n.next}while(n!==s)}}catch(d){bt(e,e.return,d)}}function k_(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{Jy(e,a)}catch(n){bt(t,t.return,n)}}}function H_(t,e,a){a.props=or(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){bt(t,e,n)}}function Zn(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,s=Ai(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=RM(s)),n=i.ref;break;case 7:if(t.stateNode===null){var r=new on(t);qa(t.child,!1,AI,r,void 0,void 0),t.stateNode=r}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){bt(t,e,o)}}function ha(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){bt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){bt(t,e,i)}else a.current=null}function gf(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)NM(t.stateNode,e[a])}function pv(t){for(var e=t.return;e!==null&&(zg(e)&&NM(t.stateNode,e.stateNode),!Fg(e));)e=e.return}function Rl(t){for(var e=t.return;e!==null&&(zg(e)&&TI(t.stateNode,e.stateNode),!Fg(e));)e=e.return}function Fg(t){return t.tag===5||t.tag===3||t.tag===27}function zg(t){return t&&t.tag===7&&t.stateNode!==null}function Im(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){bt(t,t.return,i)}}function Up(t,e,a){try{var n=t.stateNode;lI(n,t.type,a,e),n[Wa]=e}catch(i){bt(t,t.return,i)}}function G_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&As(t.type)||t.tag===4}function Np(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||G_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&As(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function wm(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Qn)),gf(t,n),mt=!0;else if(i!==4&&(i===27&&(gf(t,n),n=null,As(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(wm(t,e,a,n),t=t.sibling;t!==null;)wm(t,e,a,n),t=t.sibling}function xf(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),gf(t,n),mt=!0;else if(i!==4&&(i===27&&(gf(t,n),n=null,As(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(xf(t,e,a,n),t=t.sibling;t!==null;)xf(t,e,a,n),t=t.sibling}function V_(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Sa(e,n,a),e[pa]=t,e[Wa]=a}catch(s){bt(t,t.return,s)}}var Sf=!1,$a=null;function mv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Sf=!0)}var Kn=null;function gv(){var t=Kn;return Kn=null,t}var Ha=0;function Co(t,e,a,n,i){return Ha=0,q_(t.child,e,a,n,i)}function q_(t,e,a,n,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(n!==null){var o=Km(r);n.push(o),o.view&&(s=!0)}else s||Km(r).view&&(s=!0);Sf=!0,IM(r,Ha===0?e:e+"_"+Ha,a),Ha++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||q_(t.child,e,a,n,i)&&(s=!0));t=t.sibling}return s}function ai(t,e){for(;t!==null;)t.tag===5?wM(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ai(t.child,e)),t=t.sibling}function Vc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Vc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(ae(544));var a=e.name;e=Di(e.default,e.share),e!=="none"&&(Co(t,a,e,null,!1)||ai(t.child,!1))}t=t.sibling}}function Em(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=Ai(n,a),s=Di(n.default,a.paired?n.share:n.enter);s!=="none"?Co(t,i,s,null,!1)?(Vc(t),a.paired||e||ho(t,n.onEnter)):ai(t.child,!1):Vc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Em(t,e),t=t.sibling;else Vc(t)}function Rm(t){if($a!==null&&$a.size!==0){var e=$a;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var s=Di(a.default,a.share);if(s!=="none"&&(Co(t,n,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,ho(t,a.onShare)):ai(t.child,!1)),e.delete(n),e.size===0)break}}}Rm(t)}t=t.sibling}}}function Dm(t){if(t.tag===30){var e=t.memoizedProps,a=Ai(e,t.stateNode),n=$a!==null?$a.get(a):void 0,i=Di(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(Co(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,$a.delete(a),ho(t,e.onShare)):ho(t,e.onExit):ai(t.child,!1)),$a!==null&&Rm(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Dm(t),t=t.sibling;else $a!==null&&Rm(t)}function W_(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=Ai(e,t.stateNode);e=Di(e.default,e.update),t.flags&=-5,e!=="none"&&Co(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&W_(t);t=t.sibling}}function Pm(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ai(t.child,!1))}Pm(t)}t=t.sibling}}function qc(t){if(t.tag===30)t.stateNode.paired=null,ai(t.child,!1),Pm(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)qc(t),t=t.sibling;else Pm(t)}function X_(t){for(t=t.child;t!==null;)t.tag===30?ai(t.child,!1):(t.subtreeFlags&33554432)!==0&&X_(t),t=t.sibling}function kg(t,e,a,n,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&Ha<s.length){var u=s[Ha],d=Km(l);(u.view||d.view)&&(o=!0);var p;if(p=(t.flags&4)===0)if(d.clip)p=!0;else{p=u.rect;var c=d.rect;p=p.y!==c.y||p.x!==c.x||p.height!==c.height||p.width!==c.width}p&&(t.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&IM(l,Ha===0?a:a+"_"+Ha,i),o&&(t.flags&4)!==0||(Kn===null&&(Kn=[]),Kn.push(l,Ha===0?n:n+"_"+Ha,e.memoizedProps)),Ha++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:kg(t,e.child,a,n,i,s,r)&&(o=!0));e=e.sibling}return o}function Y_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=Ai(a,n),s=Di(a.default,a.update);if(e){n=n.clones;var r=n===null?null:n.map(pI)}else r=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;Ha=0,i=kg(n,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||ho(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&Y_(t,e);t=t.sibling}}var ra=!1,_t=!1,Wn=!1,Op=!1,xv=typeof WeakSet=="function"?WeakSet:Set,oa=null,Xn=!1,_l=!1,vf=!1,Um=!1;function zT(t,e,a){if(t=t.containerInfo,Xm=vo,t=Dy(t),dg(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,d=0,p=0,c=t,h=null;t:for(;;){for(var S;c!==n||s!==0&&c.nodeType!==3||(l=o+s),c!==r||i!==0&&c.nodeType!==3||(u=o+i),c.nodeType===3&&(o+=c.nodeValue.length),(S=c.firstChild)!==null;)h=c,c=S;for(;;){if(c===t)break t;if(h===n&&++d===s&&(l=o),h===r&&++p===i&&(u=o),(S=c.nextSibling)!==null)break;c=h,h=c.parentNode}c=S}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ym={focusedElem:t,selectionRange:n},vo=!1,a=(a&335544064)===a,oa=e,e=a?9270:1024;oa!==null;){if(t=oa,a&&(n=t.deletions,n!==null))for(s=0;s<n.length;s++)a&&Dm(n[s]);if(t.alternate===null&&(t.flags&2)!==0)a&&mv(t),Ac(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Dm(n),Ac(a);continue}else if(n!==null&&n.memoizedState!==null){a&&mv(t),Ac(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,oa=n):(a&&W_(t),Ac(a))}}$a=null}function Ac(t){for(;oa!==null;){var e=oa,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var s=e.stateNode;try{var r=or(e.type,i);a=s.getSnapshotBeforeUpdate(r,n),s.__reactInternalSnapshotBeforeUpdate=a}catch(o){bt(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)Jm(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":Jm(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Ai(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=Di(i.default,i.update),i!=="none"&&Co(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(ae(163))}if(n=e.sibling,n!==null){n.return=e.return,oa=n;break}oa=e.return}}function Z_(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Yn(t,a),n&4&&su(5,a);break;case 1:if(Yn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){bt(a,a.return,r)}else{var i=or(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){bt(a,a.return,r)}}n&64&&k_(a),n&512&&Zn(a,a.return);break;case 3:if(Yn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{Jy(t,e)}catch(r){bt(a,a.return,r)}}break;case 27:e===null&&n&4&&V_(a);case 26:case 5:Yn(t,a),e===null&&n&4&&Im(a),n&512&&Zn(a,a.return);break;case 12:Yn(t,a);break;case 31:Yn(t,a),n&4&&j_(t,a);break;case 13:Yn(t,a),n&4&&$_(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=QT.bind(null,a),EI(t,a))));break;case 22:if(n=a.memoizedState!==null||ra,!n){var s=e!==null&&e.memoizedState!==null||_t;e=ra,i=_t,ra=n,(_t=s)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),In(t,a,n)):Yn(t,a),ra=e,_t=i}break;case 30:Yn(t,a),n&512&&Zn(a,a.return);break;case 7:n&512&&Zn(a,a.return);default:Yn(t,a)}}function Nm(t,e){for(t=t.child;t!==null;)K_(t,e),t=t.sibling}function K_(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){bt(t,t.return,l)}Om(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,mt=!0}catch(l){bt(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?Pv(o,!0):Pv(t.stateNode,!1)}catch(l){bt(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&Nm(t,e);break;default:Nm(t,e)}}function Om(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:K_(a,n);break e;case 22:a.memoizedState===null&&Om(a,n);break e;default:Om(a,n)}}t=t.sibling}}function J_(t){var e=t.alternate;e!==null&&(t.alternate=null,J_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&wf(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ft=null,za=!1;function Tn(t,e,a){for(a=a.child;a!==null;)Q_(t,e,a),a=a.sibling}function Q_(t,e,a){if(an&&typeof an.onCommitFiberUnmount=="function")try{an.onCommitFiberUnmount(jl,a)}catch{}switch(a.tag){case 26:_t||ha(a,e),Tn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!_t&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:_t||ha(a,e),Rl(a);var n=Ft,i=za;As(a.type)&&(Ft=a.stateNode,za=!1),Tn(t,e,a),FM(a.stateNode,a.type,a.memoizedProps),Ft=n,za=i;break;case 5:_t||ha(a,e),Rl(a);case 6:if(a.tag===6&&Rl(a),n=Ft,i=za,Ft=null,Tn(t,e,a),Ft=n,za=i,Ft!==null)if(za)try{(Ft.nodeType===9?Ft.body:Ft.nodeName==="HTML"?Ft.ownerDocument.body:Ft).removeChild(a.stateNode),mt=!0}catch(s){bt(a,e,s)}else try{Ft.removeChild(a.stateNode),mt=!0}catch(s){bt(a,e,s)}break;case 18:Ft!==null&&(za?(t=Ft,Dv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),yo(t)):Dv(Ft,a.stateNode));break;case 4:n=Ft,i=za,Ft=a.stateNode.containerInfo,za=!0,Tn(t,e,a),Ft=n,za=i;break;case 0:case 11:case 14:case 15:Ls(2,a,e),_t||Ls(4,a,e),Tn(t,e,a);break;case 1:_t||(ha(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&H_(a,e,n)),Tn(t,e,a);break;case 21:Tn(t,e,a);break;case 22:_t=(n=_t)||a.memoizedState!==null,Tn(t,e,a),_t=n;break;case 30:ha(a,e),Tn(t,e,a);break;case 7:_t||ha(a,e),Tn(t,e,a);break;default:Tn(t,e,a)}}function j_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{yo(t)}catch(a){bt(e,e.return,a)}}}function $_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{yo(t)}catch(a){bt(e,e.return,a)}}function kT(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new xv),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new xv),e;default:throw Error(ae(435,t.tag))}}function Tc(t,e){var a=kT(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=jT.bind(null,t,n);n.then(i,i)}})}function Ra(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(As(l.type)){Ft=l.stateNode,za=!1;break e}break;case 5:Ft=l.stateNode,za=!1;break e;case 3:case 4:Ft=l.stateNode.containerInfo,za=!0;break e}l=l.return}if(Ft===null)throw Error(ae(160));Q_(r,o,s),Ft=null,za=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)eM(e,t,a),e=e.sibling}var wn=null;function eM(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var s=0;s<n.length;s++){var r=n[s];r.ref.impl=r.nextImpl}Ra(e,t,a),Da(t),i&4&&(Ls(3,t,t.return),su(3,t),Ls(5,t,t.return));break;case 1:Ra(e,t,a),Da(t),i&512&&(_t||n===null||ha(n,n.return)),i&64&&ra&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(s=wn,Ra(e,t,a),Da(t),i&512&&(_t||n===null||ha(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if(ra)t.stateNode=TM(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[tu]||n[pa]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),Sa(n,e,a),n[pa]=t,la(n),e=n;break e;case"link":if(s=Hv("link","href",i).get(e+(a.href||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(r,1);break t}}n=i.createElement(e),Sa(n,e,a),i.head.appendChild(n);break;case"meta":if(s=Hv("meta","content",i).get(e+(a.content||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(r,1);break t}}n=i.createElement(e),Sa(n,e,a),i.head.appendChild(n);break;default:throw Error(ae(468,e))}n[pa]=t,la(n),e=n}t.stateNode=e}else ra||$m(s,t.type,t.stateNode);else t.stateNode=kv(s,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||_t||e.parentNode.removeChild(e)):i.count--,a===null?ra||$m(s,t.type,t.stateNode):kv(s,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Up(t,t.memoizedProps,n.memoizedProps);break;case 27:Ra(e,t,a),Da(t),i&512&&(_t||n===null||ha(n,n.return)),n!==null&&i&4&&Up(t,t.memoizedProps,n.memoizedProps);break;case 5:if(s=Wn,Wn=!1,Ra(e,t,a),Wn=s,Da(t),i&512&&(_t||n===null||ha(n,n.return)),t.flags&32){e=t.stateNode;try{uo(e,""),mt=!0}catch(d){bt(t,t.return,d)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,Up(t,e,n!==null?n.memoizedProps:e)),i&1024&&(Op=!0);break;case 6:if(Ra(e,t,a),Da(t),i&4){if(t.stateNode===null)throw Error(ae(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,mt=!0}catch(d){bt(t,t.return,d)}}break;case 3:if(mt=!1,Zc=null,s=wn,wn=Yl(e.containerInfo),Ra(e,t,a),wn=s,Da(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{yo(e.containerInfo)}catch(d){bt(t,t.return,d)}Op&&(Op=!1,tM(t)),mt=!1;break;case 4:i=Wn,Wn=ra,n=LS(),s=wn,wn=Yl(t.stateNode.containerInfo),Ra(e,t,a),Da(t),wn=s,mt&&_l&&(vf=!0),mt=n,Wn=i;break;case 12:Ra(e,t,a),Da(t);break;case 31:Ra(e,t,a),Da(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Tc(t,e)));break;case 13:Ra(e,t,a),Da(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Gf=tn()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Tc(t,e)));break;case 22:s=t.memoizedState!==null,r=n!==null&&n.memoizedState!==null;var o=ra,l=_t,u=Wn;ra=o||s,Wn=u||s,_t=l||r,Ra(e,t,a),_t=l,Wn=u,ra=o,Da(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||n===null||r||ra||_t||(e=r||_t,a=ra,n=_t,ra=s||ra,_t=e,es(t,2),ra=a,_t=n),!s&&Wn||Nm(t,s)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,Tc(t,a))));break;case 19:Ra(e,t,a),Da(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Tc(t,e)));break;case 30:i&512&&(_t||n===null||ha(n,n.return)),i=LS(),s=_l,r=(a&335544064)===a,o=t.memoizedProps,_l=r&&Di(o.default,o.update)!=="none",Ra(e,t,a),Da(t),r&&n!==null&&mt&&(t.flags|=4),_l=s,mt=i;break;case 21:break;case 7:i&512&&(_t||n===null||ha(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:Ra(e,t,a),Da(t)}}function Da(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(G_(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(zg(i)){var s=i.stateNode;n===null?n=[s]:n.push(s)}if(Fg(i))break;i=i.return}var r=n;if(a==null)throw Error(ae(160));switch(a.tag){case 27:var o=a.stateNode,l=Np(t);xf(t,l,o,r);break;case 5:var u=a.stateNode;a.flags&32&&(uo(u,""),a.flags&=-33);var d=Np(t);xf(t,d,u,r);break;case 3:case 4:var p=a.stateNode.containerInfo,c=Np(t);wm(t,c,p,r);break;default:throw Error(ae(161))}}catch(h){bt(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function tM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;tM(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,vo=!0,e.reset(),vo=!1),t=t.sibling}}function Nr(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)aM(e,t),e=e.sibling;else Y_(e,!1)}function aM(t,e){var a=t.alternate;if(a===null)Em(t,!1);else switch(t.tag){case 3:if(Um=Xn=!1,gv(),Nr(e,t),!Xn&&!vf){if(t=Kn,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];wM(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Um=!0}Kn=null;break;case 5:Nr(e,t);break;case 4:n=Xn,Xn=!1,Nr(e,t),Xn&&(vf=!0),Xn=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Em(t,!1):Nr(e,t));break;case 30:n=Xn,i=gv(),Xn=!1,Nr(e,t),Xn&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=Ai(s,r),r=Ai(a.memoizedProps,r);var o=Di(s.default,s.update);o==="none"?e=!1:(s=a.memoizedState,a.memoizedState=null,a=t.child,Ha=0,e=kg(t,a,e,r,o,s,!0),Ha!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ho(t,t.memoizedProps.onUpdate),Kn=i):i!==null&&(i.push.apply(i,Kn),Kn=i),Xn=(t.flags&32)!==0?!0:n;break;default:Nr(e,t)}}function Yn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Z_(t,e.alternate,e),e=e.sibling}function es(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:Ls(4,a,a.return),es(a,n);break;case 1:ha(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&H_(a,a.return,i),es(a,n);break;case 27:(n&2)!==0&&FM(a.stateNode,a.type,a.memoizedProps);case 5:ha(a,a.return),a.tag!==5&&a.tag!==27||Rl(a),es(a,n);break;case 6:Rl(a);break;case 26:ha(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||_t||i.parentNode.removeChild(i),es(a,n);break;case 22:a.memoizedState===null&&es(a,n);break;case 30:ha(a,a.return),es(a,n);break;case 7:ha(a,a.return);default:es(a,n)}t=t.sibling}}function In(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags,o=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:In(i,s,a),su(4,s);break;case 1:if(In(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(d){bt(n,n.return,d)}if(n=s,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)Ky(u[i],l)}catch(d){bt(n,n.return,d)}}o&&r&64&&k_(s),Zn(s,s.return);break;case 27:(a&2)!==0&&V_(s);case 5:s.tag!==5&&s.tag!==27||pv(s),In(i,s,a),o&&n===null&&r&4&&Im(s),Zn(s,s.return);break;case 6:pv(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||ra||$m(Yl(l.ownerDocument),s.type,l),In(i,s,a),o&&n===null&&r&4&&Im(s),Zn(s,s.return);break;case 12:In(i,s,a);break;case 31:In(i,s,a),o&&r&4&&j_(i,s);break;case 13:In(i,s,a),o&&r&4&&$_(i,s);break;case 22:s.memoizedState===null&&In(i,s,a),Zn(s,s.return);break;case 30:In(i,s,a),Zn(s,s.return);break;case 7:Zn(s,s.return);default:In(i,s,a)}e=e.sibling}}function Hg(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&nu(a))}function Gg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&nu(t))}function pn(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)nM(t,e,a,n),e=e.sibling;else i&&X_(e)}function nM(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&qc(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:pn(t,e,a,n),s&2048&&su(9,e);break;case 1:pn(t,e,a,n);break;case 3:pn(t,e,a,n),i&&Um&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&nu(s)));break;case 12:if(s&2048){pn(t,e,a,n),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){bt(e,e.return,u)}}else pn(t,e,a,n);break;case 31:pn(t,e,a,n);break;case 13:pn(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&qc(o),r._visibility&2?pn(t,e,a,n):Dl(t,e)):(i&&o!==null&&o.memoizedState!==null&&qc(e),r._visibility&2?pn(t,e,a,n):(r._visibility|=2,Br(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),s&2048&&Hg(o,e);break;case 24:pn(t,e,a,n),s&2048&&Gg(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&(ai(s.child,!0),ai(e.child,!0))),pn(t,e,a,n);break;default:pn(t,e,a,n)}}function Br(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:Br(s,r,o,l,i),su(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?Br(s,r,o,l,i):Dl(s,r):(d._visibility|=2,Br(s,r,o,l,i)),i&&u&2048&&Hg(r.alternate,r);break;case 24:Br(s,r,o,l,i),i&&u&2048&&Gg(r.alternate,r);break;default:Br(s,r,o,l,i)}e=e.sibling}}function Dl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Dl(a,n),i&2048&&Hg(n.alternate,n);break;case 24:Dl(a,n),i&2048&&Gg(n.alternate,n);break;default:Dl(a,n)}e=e.sibling}}var Ys=8192;function qs(t,e,a){if(t.subtreeFlags&Ys)for(t=t.child;t!==null;)iM(t,e,a),t=t.sibling}function iM(t,e,a){switch(t.tag){case 26:qs(t,e,a),t.flags&Ys&&(t.memoizedState!==null?qI(a,wn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Vv(a,t)));break;case 5:qs(t,e,a),t.flags&Ys&&(t=t.stateNode,(e&335544128)===e&&Vv(a,t));break;case 3:case 4:var n=wn;wn=Yl(t.stateNode.containerInfo),qs(t,e,a),wn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Ys,Ys=16777216,qs(t,e,a),Ys=n):qs(t,e,a));break;case 30:if((t.flags&Ys)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,$a===null&&($a=new Map),$a.set(n,i)}qs(t,e,a);break;default:qs(t,e,a)}}function sM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function pl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];oa=n,oM(n,t)}sM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)rM(t),t=t.sibling}function rM(t){switch(t.tag){case 0:case 11:case 15:pl(t),t.flags&2048&&Ls(9,t,t.return);break;case 3:pl(t);break;case 12:pl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Wc(t)):pl(t);break;default:pl(t)}}function Wc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];oa=n,oM(n,t)}sM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ls(8,e,e.return),Wc(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Wc(e));break;default:Wc(e)}t=t.sibling}}function oM(t,e){for(;oa!==null;){var a=oa;switch(a.tag){case 0:case 11:case 15:Ls(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:nu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,oa=n;else e:for(a=t;oa!==null;){n=oa;var i=n.sibling,s=n.return;if(J_(n),n===a){oa=null;break e}if(i!==null){i.return=s,oa=i;break e}oa=s}}}var HT={getCacheForType:function(t){var e=ma(Jt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return ma(Jt).controller.signal}},GT=typeof WeakMap=="function"?WeakMap:Map,vt=0,It=null,rt=null,ct=0,Lt=0,Ja=null,os=!1,bo=!1,Vg=!1,Ei=0,qt=0,Cs=0,er=0,yf=0,en=0,fo=0,Pl=null,ka=null,Bm=!1,Gf=0,lM=0,_f=1/0,Mf=null,gs=null,Ht=0,Rn=null,lr=null,ti=0,Fm=0,zm=null,uM=null,io=null,so=null,ro=null,Ul=0,Xc=null;function sn(){return(vt&2)!==0&&ct!==0?ct&-ct:Ye.T!==null?Wg():hy()}function cM(){if(en===0)if((ct&536870912)===0||nt){var t=pc;pc<<=1,(pc&3932160)===0&&(pc=262144),en=t}else en=536870912;return t=va.current,t!==null&&(t.flags|=32),en}function ho(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=RM(Ai(t.memoizedProps,a))),so===null&&(so=[]),so.push(e.bind(null,n))}}function Va(t,e,a){(t===It&&(Lt===2||Lt===9)||t.cancelPendingCommit!==null)&&(po(t,0),ls(t,ct,en,!1)),eu(t,a),((vt&2)===0||t!==It)&&(t===It&&((vt&2)===0&&(er|=a),qt===4&&ls(t,ct,en,!1)),ii(t))}function fM(t,e,a){if((vt&6)!==0)throw Error(ae(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||$l(t,e),i=n?WT(t,e):Bp(t,e,!0),s=n;do{if(i===0){bo&&!n&&ls(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!VT(a)){i=Bp(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=Pl;var l=o.current.memoizedState.isDehydrated;if(l&&(po(o,r).flags|=256),r=Bp(o,r,!1),r!==2&&r!==6){if(Vg&&!l){o.errorRecoveryDisabledLanes|=s,er|=s,i=4;break e}s=ka,ka=i,s!==null&&(ka===null?ka=s:ka.push.apply(ka,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){po(t,0),ls(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(ae(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:ls(n,e,en,!os);break e;case 2:ka=null;break;case 3:case 5:break;default:throw Error(ae(329))}if((e&62914560)===e&&(i=Gf+300-tn(),10<i)){if(ls(n,e,en,!os),If(n,0,!0)!==0)break e;ti=e,n.timeoutHandle=Yg(Sv.bind(null,n,a,ka,Mf,Bm,e,en,er,fo,os,s,"Throttled",-0,0),i);break e}Sv(n,a,ka,Mf,Bm,e,en,er,fo,os,s,null,-0,0)}}break}while(!0);ii(t)}function Sv(t,e,a,n,i,s,r,o,l,u,d,p,c,h){t.timeoutHandle=-1;var S=e.subtreeFlags,M=(s&335544064)===s;if(p=null,(M||S&8192||(S&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qn},$a=null,iM(e,s,p),M&&(S=p,M=t.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(S.count++,S.waitingForViewTransition=!0,S=Zl.bind(S),M.finished.then(S,S))),S=(s&62914560)===s?Gf-tn():(s&4194048)===s?lM-tn():0,S=WI(p,S),S!==null)){ti=s,t.cancelPendingCommit=S(yv.bind(null,t,e,s,a,n,i,r,o,l,u,d,p,null,c,h)),ls(t,s,r,!u);return}yv(t,e,s,a,n,i,r,o,l,u,d,p)}function VT(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!rn(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ls(t,e,a,n){e=ly(t,e),e&=~yf,e&=~er,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-nn(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&cy(t,a,e)}function Vf(){return(vt&6)===0?(ru(0,!1),!1):!0}function qg(){if(rt!==null){if(Lt===0)var t=rt.return;else t=rt,Mi=hr=null,Tg(t),to=null,Hl=0,t=rt;for(;t!==null;)z_(t.alternate,t),t=t.return;rt=null}}function po(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,fI(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ti=0,qg(),It=t,rt=a=Li(t.current,null),ct=e,Lt=0,Ja=null,os=!1,bo=$l(t,e),Vg=!1,fo=en=yf=er=Cs=qt=0,ka=Pl=null,Bm=!1,Ei=ly(t,e),Pf(),a}function dM(t,e){et=null,Ye.H=pf,e===Lo||e===Of?(e=WS(),Lt=3):e===vg?(e=WS(),Lt=4):Lt=e===Ng?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ja=e,rt===null&&(qt=1,mf(t,vn(e,t.current)))}function hM(){var t=va.current;return t===null?!0:(ct&4194048)===ct?ba===null:(ct&62914560)===ct||(ct&536870912)!==0?t===ba:!1}function pM(){var t=Ye.H;return Ye.H=pf,t===null?pf:t}function mM(){var t=Ye.A;return Ye.A=HT,t}function Lf(){qt=4,os||(ct&4194048)!==ct&&va.current!==null||(bo=!0),(Cs&134217727)===0&&(er&134217727)===0||It===null||ls(It,ct,en,!1)}function Bp(t,e,a){var n=vt;vt|=2;var i=pM(),s=mM();(It!==t||ct!==e)&&(Mf=null,po(t,e)),e=!1;var r=qt;e:do try{if(Lt!==0&&rt!==null){var o=rt,l=Ja;switch(Lt){case 8:qg(),r=6;break e;case 3:case 2:case 9:case 6:va.current===null&&(e=!0);var u=Lt;if(Lt=0,Ja=null,Jr(t,o,l,u),a&&bo){r=0;break e}break;default:u=Lt,Lt=0,Ja=null,Jr(t,o,l,u)}}qT(),r=qt;break}catch(d){dM(t,d)}while(!0);return e&&t.shellSuspendCounter++,Mi=hr=null,vt=n,Ye.H=i,Ye.A=s,rt===null&&(It=null,ct=0,Pf()),r}function qT(){for(;rt!==null;)gM(rt)}function WT(t,e){var a=vt;vt|=2;var n=pM(),i=mM();It!==t||ct!==e?(Mf=null,_f=tn()+500,po(t,e)):bo=$l(t,e);e:do try{if(Lt!==0&&rt!==null){e=rt;var s=Ja;t:switch(Lt){case 1:Lt=0,Ja=null,Jr(t,e,s,1);break;case 2:case 9:if(qS(s)){Lt=0,Ja=null,vv(e);break}e=function(){Lt!==2&&Lt!==9||It!==t||(Lt=7),ii(t)},s.then(e,e);break e;case 3:Lt=7;break e;case 4:Lt=5;break e;case 7:qS(s)?(Lt=0,Ja=null,vv(e)):(Lt=0,Ja=null,Jr(t,e,s,7));break;case 5:var r=null;switch(rt.tag){case 26:r=rt.memoizedState;case 5:case 27:var o=rt;if(r?HM(r):o.stateNode.complete){Lt=0,Ja=null;var l=o.sibling;if(l!==null)rt=l;else{var u=o.return;u!==null?(rt=u,qf(u)):rt=null}break t}}Lt=0,Ja=null,Jr(t,e,s,5);break;case 6:Lt=0,Ja=null,Jr(t,e,s,6);break;case 8:qg(),qt=6;break e;default:throw Error(ae(462))}}XT();break}catch(d){dM(t,d)}while(!0);return Mi=hr=null,Ye.H=n,Ye.A=i,vt=a,rt!==null?0:(It=null,ct=0,Pf(),qt)}function XT(){for(;rt!==null&&!uA();)gM(rt)}function gM(t){var e=F_(t.alternate,t,Ei);t.memoizedProps=t.pendingProps,e===null?qf(t):rt=e}function vv(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=ov(a,e,e.pendingProps,e.type,void 0,ct);break;case 11:e=ov(a,e,e.pendingProps,e.type.render,e.ref,ct);break;case 5:Tg(e);var n=e;n===ua&&(nt?(of(n),n.tag===5&&n.stateNode!=null&&(Pt=n.stateNode)):(of(n),nt=!0));default:z_(a,e),e=rt=ky(e,Ei),e=F_(a,e,Ei)}t.memoizedProps=t.pendingProps,e===null?qf(t):rt=e}function Jr(t,e,a,n){Mi=hr=null,Tg(e),to=null,Hl=0;var i=e.return;try{if(PT(t,i,e,a,ct)){qt=1,mf(t,vn(a,t.current)),rt=null;return}}catch(s){if(i!==null)throw rt=i,s;qt=1,mf(t,vn(a,t.current)),rt=null;return}e.flags&32768?(nt||n===1?t=!0:bo||(ct&536870912)!==0?t=!1:(os=t=!0,(n===2||n===9||n===3||n===6)&&(n=va.current,n!==null&&n.tag===13&&(n.flags|=16384))),xM(e,t)):qf(e)}function qf(t){var e=t;do{if((e.flags&32768)!==0){xM(e,os);return}t=e.return;var a=BT(e.alternate,e,Ei);if(a!==null){rt=a;return}if(e=e.sibling,e!==null){rt=e;return}rt=e=t}while(e!==null);qt===0&&(qt=5)}function xM(t,e){do{var a=FT(t.alternate,t);if(a!==null){a.flags&=32767,rt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){rt=t;return}rt=t=a}while(t!==null);qt=6,rt=null}function yv(t,e,a,n,i,s,r,o,l,u,d,p){t.cancelPendingCommit=null;do Wf();while(Ht!==0);if((vt&6)!==0)throw Error(ae(327));if(e!==null){if(e===t.current)throw Error(ae(177));t===It&&(rt=It=null,ct=0),lr=e,Rn=t,ti=a,zm=i,uM=n,YT(t,e,a,r,o,l,p)}}function YT(t,e,a,n,i,s,r){var o=e.lanes|e.childLanes;if(Fm=o,o|=hg,vA(t,a,o,n,i,s),so=null,(a&335544064)===a?(ro=_T(t),n=10262):(ro=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,$T(tf,function(){return Vm(),null})):(t.callbackNode=null,t.callbackPriority=0),Sf=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Ye.T,Ye.T=null,i=yt.p,yt.p=2,s=vt,vt|=4;try{zT(t,e,a)}finally{vt=s,yt.p=i,Ye.T=n}}Ht=1,Sf?io=xI(r,t.containerInfo,ro,km,Hm,KT,Gm,Vm,ZT,null,null):(km(),Hm(),Gm())}function ZT(t){if(Ht!==0){var e=Rn.onRecoverableError;e(t,{componentStack:null})}}function KT(){Ht===3&&(Ht=0,aM(lr,Rn),Ht=4)}function km(){if(Ht===1){Ht=0;var t=Rn,e=lr,a=ti,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Ye.T,Ye.T=null;var i=yt.p;yt.p=2;var s=vt;vt|=4;try{_l=vf=!1,eM(e,t,a),a=Ym;var r=Dy(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&Ry(o.ownerDocument.documentElement,o)){if(l!==null&&dg(o)){var u=l.start,d=l.end;if(d===void 0&&(d=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(d,o.value.length);else{var p=o.ownerDocument||document,c=p&&p.defaultView||window;if(c.getSelection){var h=c.getSelection(),S=o.textContent.length,M=Math.min(l.start,S),g=l.end===void 0?M:Math.min(l.end,S);!h.extend&&M>g&&(r=g,g=M,M=r);var f=OS(o,M),m=OS(o,g);if(f&&m&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var y=p.createRange();y.setStart(f.node,f.offset),h.removeAllRanges(),M>g?(h.addRange(y),h.extend(m.node,m.offset)):(y.setEnd(m.node,m.offset),h.addRange(y))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var _=p[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}vo=!!Xm,Ym=Xm=null}finally{vt=s,yt.p=i,Ye.T=n}}t.current=e,Ht=2}}function Hm(){if(Ht===2){Ht=0;var t=Rn,e=lr,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Ye.T,Ye.T=null;var n=yt.p;yt.p=2;var i=vt;vt|=4;try{Z_(t,e.alternate,e)}finally{vt=i,yt.p=n,Ye.T=a}}Ht=3}}function Gm(){if(Ht===4||Ht===3){Ht=0;var t=io;io=null,cA();var e=Rn,a=lr,n=ti,i=uM,s=(n&335544064)===n?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?Ht=5:(Ht=0,lr=Rn=null,SM(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(gs=null),rg(n),a=a.stateNode,an&&typeof an.onCommitFiberRoot=="function")try{an.onCommitFiberRoot(jl,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Ye.T,s=yt.p,yt.p=2,Ye.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{Ye.T=a,yt.p=s}}if(i=so,r=ro,ro=null,i!==null&&(so=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(r),a!==void 0&&t.finished.finally(a);(ti&3)!==0&&Wf(),ii(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===Xc?Ul++:(Ul=0,Xc=e):(Ul=0,Xc=null),ru(0,!1)}}function SM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,nu(e)))}function Wf(){return io!==null&&(io.skipTransition(),io=null),km(),Hm(),Gm(),Vm()}function Vm(){if(Ht!==5)return!1;var t=Rn,e=Fm;Fm=0;var a=rg(ti),n=Ye.T,i=yt.p;try{yt.p=32>a?32:a,Ye.T=null,a=zm,zm=null;var s=Rn,r=ti;if(Ht=0,lr=Rn=null,ti=0,(vt&6)!==0)throw Error(ae(331));var o=vt;if(vt|=4,rM(s.current),nM(s,s.current,r,a),vt=o,ru(0,!1),an&&typeof an.onPostCommitFiberRoot=="function")try{an.onPostCommitFiberRoot(jl,s)}catch{}return!0}finally{yt.p=i,Ye.T=n,SM(t,e)}}function _v(t,e,a){e=vn(a,e),e=Mm(t.stateNode,e,2),t=hs(t,e,2),t!==null&&(eu(t,2),ii(t))}function bt(t,e,a){if(t.tag===3)_v(t,t,a);else for(;e!==null;){if(e.tag===3){_v(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(gs===null||!gs.has(n))){t=vn(a,t),a=P_(2),n=hs(e,a,2),n!==null&&(U_(a,n,e,t),eu(n,2),ii(n));break}}e=e.return}}function Fp(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new GT;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Vg=!0,i.add(a),t=JT.bind(null,t,e,a),e.then(t,t))}function JT(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,It===t&&(ct&a)===a&&((qt===4||qt===3&&(ct&62914560)===ct&&300>tn()-Gf)&&(vt&2)===0?po(t,0):yf|=a,fo===ct&&(fo=0)),ii(t)}function vM(t,e){e===0&&(e=uy()),t=dr(t,e),t!==null&&(eu(t,e),ii(t))}function QT(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),vM(t,a)}function jT(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(ae(314))}n!==null&&n.delete(e),vM(t,a)}function $T(t,e){return ig(t,e)}var mo=null,Fr=null,qm=!1,Cf=!1,zp=!1,us=0;function ii(t){t!==Fr&&t.next===null&&(Fr===null?mo=Fr=t:Fr=Fr.next=t),Cf=!0,qm||(qm=!0,tI())}function ru(t,e){if(!zp&&Cf){zp=!0;do for(var a=!1,n=mo;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-nn(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,Mv(n,s))}else s=ct,s=If(n,n===It?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||$l(n,s)||(a=!0,Mv(n,s));n=n.next}while(a);zp=!1}}function eI(){yM()}function yM(){Cf=qm=!1;var t=0;us!==0&&cI()&&(t=us);for(var e=tn(),a=null,n=mo;n!==null;){var i=n.next,s=_M(n,e);s===0?(n.next=null,a===null?mo=i:a.next=i,i===null&&(Fr=a)):(a=n,(t!==0||(s&3)!==0)&&(Cf=!0)),n=i}Ht!==0&&Ht!==5||ru(t,!1),us!==0&&(us=0)}function _M(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-nn(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=SA(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=It,a=ct,a=If(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(Lt===2||Lt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&xp(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||$l(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&xp(n),rg(a)){case 2:case 8:a=ry;break;case 32:a=tf;break;case 268435456:a=oy;break;default:a=tf}return n=MM.bind(null,t),a=ig(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&xp(n),t.callbackPriority=2,t.callbackNode=null,2}function MM(t,e){if(Ht!==0&&Ht!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Wf()&&t.callbackNode!==a)return null;var n=ct;return n=If(t,t===It?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(fM(t,n,e),_M(t,tn()),t.callbackNode!=null&&t.callbackNode===a?MM.bind(null,t):null)}function Mv(t,e){if(Wf())return null;fM(t,e,!0)}function tI(){dI(function(){(vt&6)!==0?ig(sy,eI):yM()})}function Wg(){if(us===0){var t=ir;t===0&&(t=hc,hc<<=1,(hc&261888)===0&&(hc=256)),us=t}return us}function Lv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Uc(t)}function aI(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=Lv((i[Wa]||null).action),r=n.submitter;r&&(e=(e=r[Wa]||null)?Lv(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new Ef("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(us!==0){var l=new FormData(i,r);ym(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),ym(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(Ic=0;Ic<um.length;Ic++)wc=um[Ic],Cv=wc.toLowerCase(),bv=wc[0].toUpperCase()+wc.slice(1),Dn(Cv,"on"+bv);var wc,Cv,bv,Ic;Dn(Uy,"onAnimationEnd");Dn(Ny,"onAnimationIteration");Dn(Oy,"onAnimationStart");Dn("dblclick","onDoubleClick");Dn("focusin","onFocus");Dn("focusout","onBlur");Dn(hT,"onTransitionRun");Dn(pT,"onTransitionStart");Dn(mT,"onTransitionCancel");Dn(By,"onTransitionEnd");lo("onMouseEnter",["mouseout","mouseover"]);lo("onMouseLeave",["mouseout","mouseover"]);lo("onPointerEnter",["pointerout","pointerover"]);lo("onPointerLeave",["pointerout","pointerover"]);cr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));cr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));cr("onBeforeInput",["compositionend","keypress","textInput","paste"]);cr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));cr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));cr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ql="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nI=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ql));function LM(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(d){nf(d)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(d){nf(d)}i.currentTarget=null,s=l}}}}function st(t,e){var a=e[vS];a===void 0&&(a=e[vS]=new Set);var n=t+"__bubble";a.has(n)||(CM(e,t,2,!1),a.add(n))}function kp(t,e,a){var n=0;e&&(n|=4),CM(a,t,n,e)}var Ec="_reactListening"+Math.random().toString(36).slice(2);function Xg(t){if(!t[Ec]){t[Ec]=!0,my.forEach(function(a){a!=="selectionchange"&&(nI.has(a)||kp(a,!1,t),kp(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ec]||(e[Ec]=!0,kp("selectionchange",!1,e))}}function CM(t,e,a,n){switch(ZM(e)){case 2:var i=KI;break;case 8:i=JI;break;default:i=$g}a=i.bind(null,e,a,t),i=void 0,!sm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Hp(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Zs(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}Ly(function(){var u=s,d=lg(a),p=[];e:{var c=Fy.get(t);if(c!==void 0){var h=Ef,S=t;switch(t){case"keypress":if(Oc(a)===0)break e;case"keydown":case"keyup":h=VA;break;case"focusin":S="focus",h=Lp;break;case"focusout":S="blur",h=Lp;break;case"beforeblur":case"afterblur":h=Lp;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=TS;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=RA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=ZA;break;case Uy:case Ny:case Oy:h=UA;break;case By:h=JA;break;case"scroll":case"scrollend":h=wA;break;case"wheel":h=jA;break;case"copy":case"cut":case"paste":h=OA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=wS;break;case"submit":h=XA;break;case"toggle":case"beforetoggle":h=eT}var M=(e&4)!==0,g=!M&&(t==="scroll"||t==="scrollend"),f=M?c!==null?c+"Capture":null:c;M=[];for(var m=u,y;m!==null;){var _=m;if(y=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||y===null||f===null||(_=Ol(m,f),_!=null&&M.push(Wl(m,_,y))),g)break;m=m.return}0<M.length&&(c=new h(c,S,null,a,d),p.push({event:c,listeners:M}))}}if((e&7)===0){e:{if(h=t==="mouseover"||t==="pointerover",c=t==="mouseout"||t==="pointerout",h&&a!==im&&(S=a.relatedTarget||a.fromElement)&&(Zs(S)||S[_o]))break e;(c||h)&&(S=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,c?(h=a.relatedTarget||a.toElement,c=u,h=h?Zs(h):null,h!==null&&(g=Ql(h),M=h.tag,h!==g||M!==5&&M!==27&&M!==6)&&(h=null)):(c=null,h=u),c!==h&&(M=TS,_="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(M=wS,_="onPointerLeave",f="onPointerEnter",m="pointer"),g=c==null?S:vl(c),y=h==null?S:vl(h),S=new M(_,m+"leave",c,a,d),S.target=g,S.relatedTarget=y,_=null,Zs(d)===u&&(M=new M(f,m+"enter",h,a,d),M.target=y,M.relatedTarget=g,_=M),g=_,M=c&&h?Xp(c,h,iI):null,c!==null&&Av(p,S,c,M,!1),h!==null&&g!==null&&Av(p,g,h,M,!0)))}e:{if(c=u?vl(u):window,h=c.nodeName&&c.nodeName.toLowerCase(),h==="select"||h==="input"&&c.type==="file")var A=PS;else if(DS(c))if(wy)A=cT;else{A=lT;var T=oT}else h=c.nodeName,!h||h.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?u&&og(u.elementType)&&(A=PS):A=uT;if(A&&(A=A(t,u))){Iy(p,A,a,d);break e}T&&T(t,c,u)}switch(T=u?vl(u):window,t){case"focusin":(DS(T)||T.contentEditable==="true")&&(qr=T,om=u,Cl=null);break;case"focusout":Cl=om=qr=null;break;case"mousedown":lm=!0;break;case"contextmenu":case"mouseup":case"dragend":lm=!1,BS(p,a,d);break;case"selectionchange":if(dT)break;case"keydown":case"keyup":BS(p,a,d)}var x;if(fg)e:{switch(t){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Vr?Ay(t,a)&&(L="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(L="onCompositionStart");L&&(by&&a.locale!=="ko"&&(Vr||L!=="onCompositionStart"?L==="onCompositionEnd"&&Vr&&(x=Cy()):(ss=d,ug="value"in ss?ss.value:ss.textContent,Vr=!0)),T=bf(u,L),0<T.length&&(L=new IS(L,t,null,a,d),p.push({event:L,listeners:T}),x?L.data=x:(x=Ty(a),x!==null&&(L.data=x)))),(x=aT?nT(t,a):iT(t,a))&&(L=bf(u,"onBeforeInput"),0<L.length&&(T=new IS("onBeforeInput","beforeinput",null,a,d),p.push({event:T,listeners:L}),T.data=x)),aI(p,t,u,a,d)}LM(p,e)})}function Wl(t,e,a){return{instance:t,listener:e,currentTarget:a}}function bf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Ol(t,a),i!=null&&n.unshift(Wl(t,i,s)),i=Ol(t,e),i!=null&&n.push(Wl(t,i,s))),t.tag===3)return n;t=t.return}return[]}function iI(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Av(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Ol(a,s),u!=null&&r.unshift(Wl(a,u,l))):i||(u=Ol(a,s),u!=null&&r.push(Wl(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var sI=/\r\n?/g,rI=/\u0000|\uFFFD/g;function Tv(t){return(typeof t=="string"?t:""+t).replace(sI,`
`).replace(rI,"")}function bM(t,e){return e=Tv(e),Tv(t)===e}function Ct(t,e,a,n,i,s){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||uo(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&uo(t,""+n);else return;break;case"className":gc(t,"class",n);break;case"tabIndex":gc(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":gc(t,a,n);break;case"style":My(t,n,s);return;case"data":if(e!=="object"){gc(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Uc(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&Ct(t,e,"name",i.name,i,null),Ct(t,e,"formEncType",i.formEncType,i,null),Ct(t,e,"formMethod",i.formMethod,i,null),Ct(t,e,"formTarget",i.formTarget,i,null)):(Ct(t,e,"encType",i.encType,i,null),Ct(t,e,"method",i.method,i,null),Ct(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Uc(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=Qn);return;case"onScroll":n!=null&&st("scroll",t);return;case"onScrollEnd":n!=null&&st("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(ae(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(ae(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=Uc(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":st("beforetoggle",t),st("toggle",t),Pc(t,"popover",n);break;case"xlinkActuate":vi(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":vi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":vi(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":vi(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":vi(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":vi(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":vi(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":vi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":vi(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Pc(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=TA.get(a)||a,Pc(t,a,n);else return}mt=!0}function Wm(t,e,a,n,i,s){switch(a){case"style":My(t,n,s);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(ae(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(ae(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")uo(t,n);else if(typeof n=="number"||typeof n=="bigint")uo(t,""+n);else return;break;case"onScroll":n!=null&&st("scroll",t);return;case"onScrollEnd":n!=null&&st("scrollend",t);return;case"onClick":n!=null&&(t.onclick=Qn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!gy.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),s=a.slice(2,i?a.length-7:void 0),e=t[Wa]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(s,n,i);break e}mt=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):Pc(t,a,n)}return}mt=!0}function Sa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":st("error",t),st("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ae(137,e));default:Ct(t,e,s,r,a,null)}}i&&Ct(t,e,"srcSet",a.srcSet,a,null),n&&Ct(t,e,"src",a.src,a,null);return;case"input":st("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var d=a[n];if(d!=null)switch(n){case"name":i=d;break;case"type":r=d;break;case"checked":l=d;break;case"defaultChecked":u=d;break;case"value":s=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(ae(137,e));break;default:Ct(t,e,n,d,a,null)}}vy(t,s,o,l,u,r,i,!1);return;case"select":st("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:Ct(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?jr(t,!!n,e,!1):a!=null&&jr(t,!!n,a,!0);return;case"textarea":st("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ae(91));break;default:Ct(t,e,r,o,a,null)}_y(t,n,i,s);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":Ct(t,e,l,n,a,null));return;case"dialog":st("beforetoggle",t),st("toggle",t),st("cancel",t),st("close",t);break;case"iframe":case"object":st("load",t);break;case"video":case"audio":for(n=0;n<ql.length;n++)st(ql[n],t);break;case"image":st("error",t),st("load",t);break;case"details":st("toggle",t);break;case"embed":case"source":case"link":st("error",t),st("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(ae(137,e));default:Ct(t,e,u,n,a,null)}return;default:if(og(e)){for(d in a)a.hasOwnProperty(d)&&(n=a[d],n!==void 0&&Wm(t,e,d,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&Ct(t,e,o,n,a,null))}var oI={};function lI(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,d=null;for(h in a){var p=a[h];if(a.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:n.hasOwnProperty(h)||Ct(t,e,h,null,n,p)}}for(var c in n){var h=n[c];if(p=a[c],n.hasOwnProperty(c)&&(h!=null||p!=null))switch(c){case"type":h!==p&&(mt=!0),s=h;break;case"name":h!==p&&(mt=!0),i=h;break;case"checked":h!==p&&(mt=!0),u=h;break;case"defaultChecked":h!==p&&(mt=!0),d=h;break;case"value":h!==p&&(mt=!0),r=h;break;case"defaultValue":h!==p&&(mt=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ae(137,e));break;default:h!==p&&Ct(t,e,c,h,n,p)}}nm(t,r,o,l,u,d,s,i);return;case"select":h=r=o=c=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:n.hasOwnProperty(s)||Ct(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&(mt=!0),c=s;break;case"defaultValue":s!==l&&(mt=!0),o=s;break;case"multiple":s!==l&&(mt=!0),r=s;default:s!==l&&Ct(t,e,i,s,n,l)}e=o,a=r,n=h,c!=null?jr(t,!!a,c,!1):!!n!=!!a&&(e!=null?jr(t,!!a,e,!0):jr(t,!!a,a?[]:"",!1));return;case"textarea":h=c=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ct(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(mt=!0),c=i;break;case"defaultValue":i!==s&&(mt=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(ae(91));break;default:i!==s&&Ct(t,e,r,i,n,s)}yy(t,c,h);return;case"option":for(var S in a)c=a[S],a.hasOwnProperty(S)&&c!=null&&!n.hasOwnProperty(S)&&(S==="selected"?t.selected=!1:Ct(t,e,S,null,n,c));for(l in n)c=n[l],h=a[l],n.hasOwnProperty(l)&&c!==h&&(c!=null||h!=null)&&(l==="selected"?(c!==h&&(mt=!0),t.selected=c&&typeof c!="function"&&typeof c!="symbol"):Ct(t,e,l,c,n,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in a)c=a[M],a.hasOwnProperty(M)&&c!=null&&!n.hasOwnProperty(M)&&Ct(t,e,M,null,n,c);for(u in n)if(c=n[u],h=a[u],n.hasOwnProperty(u)&&c!==h&&(c!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(ae(137,e));break;default:Ct(t,e,u,c,n,h)}return;default:if(og(e)){for(var g in a)c=a[g],a.hasOwnProperty(g)&&c!==void 0&&!n.hasOwnProperty(g)&&Wm(t,e,g,void 0,n,c);for(d in n)c=n[d],h=a[d],!n.hasOwnProperty(d)||c===h||c===void 0&&h===void 0||Wm(t,e,d,c,n,h);return}}for(var f in a)c=a[f],a.hasOwnProperty(f)&&c!=null&&!n.hasOwnProperty(f)&&Ct(t,e,f,null,n,c);for(p in n)c=n[p],h=a[p],!n.hasOwnProperty(p)||c===h||c==null&&h==null||Ct(t,e,p,c,n,h)}function Iv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function uI(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&Iv(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var d=l.transferSize,p=l.initiatorType;d&&Iv(p)&&(l=l.responseEnd,r+=d*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xm=null,Ym=null;function Xl(t){return t.nodeType===9?t:t.ownerDocument}function wv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function AM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function TM(t,e,a,n){return a=Xl(a).createElement(t),a[pa]=n,a[Wa]=e,Sa(a,t,e),la(a),a}function Zm(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Gp=null;function cI(){var t=window.event;return t&&t.type==="popstate"?t===Gp?!1:(Gp=t,!0):(Gp=null,!1)}var Yg=typeof setTimeout=="function"?setTimeout:void 0,fI=typeof clearTimeout=="function"?clearTimeout:void 0,Ev=typeof Promise=="function"?Promise:void 0,Rv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Yg,dI=typeof queueMicrotask=="function"?queueMicrotask:typeof Ev<"u"?function(t){return Ev.resolve(null).then(t).catch(hI)}:Yg;function hI(t){setTimeout(function(){throw t})}function As(t){return t==="head"}function Dv(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),yo(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")qp(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,qp(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[tu]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&qp(t.ownerDocument.body);a=i}while(a);yo(e)}function Pv(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function IM(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function wM(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function EM(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Km(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return EM(e,a,t)}function pI(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return EM(e,a,t)}function mI(t){return t.documentElement.clientHeight}function gI(t){this.addEventListener("load",t),this.addEventListener("error",t)}function xI(t,e,a,n,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var d=u.startViewTransition({update:function(){var c=u.defaultView,h=c.navigation&&c.navigation.transition,S=u.fonts.status;n();var M=[];if(S==="loaded"&&(mI(u),u.fonts.status==="loading"&&M.push(u.fonts.ready)),S=M.length,t!==null)for(var g=t.suspenseyImages,f=0,m=0;m<g.length;m++){var y=g[m];if(!y.complete){var _=y.getBoundingClientRect();if(0<_.bottom&&0<_.right&&_.top<c.innerHeight&&_.left<c.innerWidth){if(f+=GM(y),f>Kc){M.length=S;break}y=new Promise(gI.bind(y)),M.push(y)}}}if(0<M.length)return c=Promise.race([Promise.all(M),new Promise(function(A){return setTimeout(A,500)})]).then(i,i),(h?Promise.allSettled([h.finished,c]):c).then(s,s);if(i(),h)return h.finished.then(s,s);s()},types:a});u.__reactViewTransition=d;var p=[];return d.ready.then(function(){for(var c=u.documentElement.getAnimations({subtree:!0}),h=0;h<c.length;h++){var S=c[h],M=S.effect,g=M.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(S),S=M.getKeyframes();for(var f=g=void 0,m=!0,y=0;y<S.length;y++){var _=S[y],A=_.width;if(g===void 0)g=A;else if(g!==A){m=!1;break}if(A=_.height,f===void 0)f=A;else if(f!==A){m=!1;break}delete _.width,delete _.height,_.transform==="none"&&delete _.transform}m&&g!==void 0&&f!==void 0&&(M.setKeyframes(S),m=getComputedStyle(M.target,M.pseudoElement),m.width!==g||m.height!==f)&&(m=S[0],m.width=g,m.height=f,m=S[S.length-1],m.width=g,m.height=f,M.setKeyframes(S))}}r()},function(c){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{typeof c=="object"&&c!==null&&c.name==="InvalidStateError"&&(c.message==="View transition was skipped because document visibility state is hidden."||c.message==="Skipping view transition because document visibility state has become hidden."||c.message==="Skipping view transition because viewport size changed."||c.message==="Transition was aborted because of invalid state")&&(c=null),c!==null&&l(c)}finally{n(),i(),r()}}),d.finished.finally(function(){for(var c=0;c<p.length;c++)p[c].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),o()}),d}catch{return n(),i(),r(),null}}function Ks(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Ks.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:wt({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Ks.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var s=a[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&n.push(a[i])}return n};Ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function RM(t){return{name:t,group:new Ks("group",t),imagePair:new Ks("image-pair",t),old:new Ks("old",t),new:new Ks("new",t)}}function on(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}on.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(DM(s,t,e,a)===-1){var r=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){r.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=r.removeEventListener.bind(r,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=go(a),s.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),qa(this._fragmentFiber.child,!1,SI,t,o,n)}this._eventListeners=s}};function SI(t,e,a,n){return ta(t).addEventListener(e,a,n),!1}on.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=DM(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var s=i.cleanup;i=go(i.optionsOrUseCapture),qa(this._fragmentFiber.child,!1,vI,t,a,i),n.splice(e,1),s!==null&&s()}};function vI(t,e,a,n){return ta(t).removeEventListener(e,a,n),!1}function go(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Uv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function DM(t,e,a,n){if(t.length===0)return-1;n=Uv(n);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===a&&Uv(s.optionsOrUseCapture)===n)return i}return-1}on.prototype.dispatchEvent=function(t){var e=ur(this._fragmentFiber);if(e===null)return!0;e=ta(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var s=a[i];n.addEventListener(s.type,s.attachedListener,go(s.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)s=a[i],n.removeEventListener(s.type,s.attachedListener,go(s.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};on.prototype.focus=function(t){qa(this._fragmentFiber.child,!0,PM,t,void 0,void 0)};function PM(t,e){return t.tag===6?!1:(t=ta(t),RI(t,e))}on.prototype.focusLast=function(t){var e=[];qa(this._fragmentFiber.child,!0,Zg,e,void 0,void 0);for(var a=e.length-1;0<=a&&!PM(e[a],t);a--);};function Zg(t,e){return e.push(t),!1}on.prototype.blur=function(){var t=ur(this._fragmentFiber);t!==null&&(t=ta(t),t=Xl(t).activeElement,t!==null&&qa(this._fragmentFiber.child,!1,yI,t,void 0,void 0))};function yI(t,e){return t.tag===6?!1:(t=ta(t),t===e||t.contains(e)?(e.blur(),!0):!1)}on.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),qa(this._fragmentFiber.child,!1,_I,t,void 0,void 0)};function _I(t,e){return t.tag===6||(t=ta(t),e.observe(t)),!1}on.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),qa(this._fragmentFiber.child,!1,MI,t,void 0,void 0);for(var a=e=0;a<En.length;a++){var n=En[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):En[e++]=n}En.length=e}};function MI(t,e){return t.tag===6||(t=ta(t),e.unobserve(t)),!1}var En=[],Vp=!1;function LI(t,e,a){En.push({fragmentInstance:t,observer:e,instance:a}),Vp||(Vp=!0,DI(function(){Vp=!1;var n=En;En=[];for(var i=0;i<n.length;i++){var s=n[i];s.observer.unobserve(s.instance)}}))}on.prototype.getClientRects=function(){var t=[];return qa(this._fragmentFiber.child,!1,CI,t,void 0,void 0),t};function CI(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=ta(t),e.push.apply(e,t.getClientRects());return!1}on.prototype.getRootNode=function(t){var e=ur(this._fragmentFiber);return e===null?this:ta(e).getRootNode(t)};on.prototype.compareDocumentPosition=function(t){var e=ur(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];qa(this._fragmentFiber.child,!1,Zg,a,void 0,void 0);var n=ta(e);if(a.length===0){if(a=n,hS(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=ty(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=ta(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=ta(a[0]),i=ta(a[a.length-1]);var s=hS(this._fragmentFiber)?e.parentElement:n;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||bI(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function bI(t,e,a,n,i){var s=Zs(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){a=!0;break e}s=s.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=ur(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===a)&&(e=Xp(a,s,pS),e===null?e=!1:(qa(e,!0,tA,s,a),s=zr,zr=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===n)&&(e=Xp(n,s,pS),e===null?e=!1:(qa(e,!0,aA,s,n),s=zr,Wp=zr=null,e=s!==null)),e):!1}function Nv(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}on.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(ae(566));var e=[];qa(this._fragmentFiber.child,!1,Zg,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=ty(this._fragmentFiber);if(n=a?n[1]||n[0]||ur(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=ta(n),Nv(t,a);return}if(n=ta(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=ta(i),Nv(i,a)):ta(i).scrollIntoView(t),n+=a?-1:1}};function AI(t,e){return t=ta(t),UM(t,e),!1}function UM(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function NM(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,go(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){for(var r=0,o=0;o<En.length;o++){var l=En[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(En[r++]=l)}En.length=r,s.observe(t)}),UM(t,e))}function TI(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,go(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?LI(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Jm(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Jm(a),wf(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function II(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[tu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=_n(t.nextSibling),t===null)break}return null}function wI(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=_n(t.nextSibling),t===null))return null;return t}function OM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=_n(t.nextSibling),t===null))return null;return t}function Qm(t){return t.data==="$?"||t.data==="$~"}function Kg(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function EI(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function _n(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var jm=null;function Ov(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return _n(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Bv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function RI(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function DI(t){Rv(function(){Rv(function(e){return t(e)})})}function BM(t,e,a){switch(e=Xl(a),t){case"html":if(t=e.documentElement,!t)throw Error(ae(452));return t;case"head":if(t=e.head,!t)throw Error(ae(453));return t;case"body":if(t=e.body,!t)throw Error(ae(454));return t;default:throw Error(ae(451))}}function FM(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&Ct(t,e,n,null,oI,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qn&&(t.onclick=null),wf(t)}function qp(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);wf(t)}var Mn=new Map,Fv=new Set;function Yl(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Pi=yt.d;yt.d={f:PI,r:UI,D:NI,C:OI,L:BI,m:FI,X:kI,S:zI,M:HI};function PI(){var t=Pi.f(),e=Vf();return t||e}function UI(t){var e=Mo(t);e!==null&&e.tag===5&&e.type==="form"?M_(e):Pi.r(t)}var Ao=typeof document>"u"?null:document;function zM(t,e,a){var n=Ao;if(n&&typeof e=="string"&&e){var i=Sn(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Fv.has(i)||(Fv.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),Sa(e,"link",t),la(e),n.head.appendChild(e)))}}function NI(t){Pi.D(t),zM("dns-prefetch",t,null)}function OI(t,e){Pi.C(t,e),zM("preconnect",t,e)}function BI(t,e,a){Pi.L(t,e,a);var n=Ao;if(n&&t&&e){var i='link[rel="preload"][as="'+Sn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Sn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Sn(a.imageSizes)+'"]')):i+='[href="'+Sn(t)+'"]';var s=i;switch(e){case"style":s=xo(t);break;case"script":s=To(t)}if(!(Mn.has(s)||(t=wt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Mn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(ou(s))||e==="script"&&n.querySelector(lu(s))))){var r=n.createElement("link");Sa(r,"link",t),e==="style"&&(r[af]=!0,r.onload=r.onerror=function(){py(r)}),la(r),n.head.appendChild(r)}}}function FI(t,e){Pi.m(t,e);var a=Ao;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Sn(n)+'"][href="'+Sn(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=To(t)}if(!Mn.has(s)&&(t=wt({rel:"modulepreload",href:t},e),Mn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(lu(s)))return}n=a.createElement("link"),Sa(n,"link",t),la(n),a.head.appendChild(n)}}}function zI(t,e,a){Pi.S(t,e,a);var n=Ao;if(n&&t){var i=Qr(n).hoistableStyles,s=xo(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(ou(s)))o.loading=5;else{t=wt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Mn.get(s))&&Jg(t,a);var l=r=n.createElement("link");la(l),Sa(l,"link",t),l._p=new Promise(function(u,d){l.onload=u,l.onerror=d}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Yc(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function kI(t,e){Pi.X(t,e);var a=Ao;if(a&&t){var n=Qr(a).hoistableScripts,i=To(t),s=n.get(i);s||(s=a.querySelector(lu(i)),s||(t=wt({src:t,async:!0},e),(e=Mn.get(i))&&Qg(t,e),s=a.createElement("script"),la(s),Sa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function HI(t,e){Pi.M(t,e);var a=Ao;if(a&&t){var n=Qr(a).hoistableScripts,i=To(t),s=n.get(i);s||(s=a.querySelector(lu(i)),s||(t=wt({src:t,async:!0,type:"module"},e),(e=Mn.get(i))&&Qg(t,e),s=a.createElement("script"),la(s),Sa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function zv(t,e,a,n){var i=(i=cs.current)?Yl(i):null;if(!i)throw Error(ae(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=xo(a.href),e=Qr(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=xo(a.href);var s=Qr(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(ou(t)))?s._p||(r.instance=s,r.state.loading=5):(s=Mn.get(t),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mn.set(t,s)),GI(i,t,s,r.state))),e&&n===null)throw Error(ae(528,""));return r}if(e&&n!==null)throw Error(ae(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=To(a),e=Qr(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(ae(444,t))}}function xo(t){return'href="'+Sn(t)+'"'}function ou(t){return'link[rel="stylesheet"]['+t+"]"}function kM(t){return wt({},t,{"data-precedence":t.precedence,precedence:null})}function GI(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[af]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[af]=!0,e.onload=e.onerror=py.bind(null,e),Sa(e,"link",a),la(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function To(t){return'[src="'+Sn(t)+'"]'}function lu(t){return"script[async]"+t}function kv(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Sn(a.href)+'"]');if(n)return e.instance=n,la(n),n;var i=wt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),la(n),Sa(n,"style",i),Yc(n,a.precedence,t),e.instance=n;case"stylesheet":i=xo(a.href);var s=t.querySelector(ou(i));if(s)return e.state.loading|=4,e.instance=s,la(s),s;n=kM(a),(i=Mn.get(i))&&Jg(n,i),s=(t.ownerDocument||t).createElement("link"),la(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Sa(s,"link",n),e.state.loading|=4,Yc(s,a.precedence,t),e.instance=s;case"script":return s=To(a.src),(i=t.querySelector(lu(s)))?(e.instance=i,la(i),i):(n=a,(i=Mn.get(s))&&(n=wt({},a),Qg(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),la(i),Sa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(ae(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Yc(n,a.precedence,t));return e.instance}function Yc(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Jg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Qg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Zc=null;function Hv(t,e,a){if(Zc===null){var n=new Map,i=Zc=new Map;i.set(a,n)}else i=Zc,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[tu]||s[pa]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function $m(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function VI(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Gv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function HM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function GM(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Vv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=GM(e),t.suspenseyImages.push(e)),t=XI.bind(t),e.decode().then(t,t))}function qI(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=xo(n.href),s=e.querySelector(ou(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Zl.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,la(s);return}s=e.ownerDocument||e,n=kM(n),(i=Mn.get(i))&&Jg(n,i),s=s.createElement("link"),la(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Sa(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Zl.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Kc=0;function WI(t,e){return t.stylesheets&&t.count===0&&Jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Jc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Kc===0&&(Kc=62500*uI());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Jc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Kc?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function VM(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Jc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Zl(){this.count--,VM(this)}function XI(){this.imgCount--,VM(this)}var Af=null;function Jc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Af=new Map,e.forEach(YI,t),Af=null,Zl.call(t))}function YI(t,e){if(!(e.state.loading&4)){var a=Af.get(t);if(a)var n=a.get(null);else{a=new Map,Af.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=Zl.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var So={$$typeof:Jn,Provider:null,Consumer:null,_currentValue:Js,_currentValue2:Js,_threadCount:0};function ZI(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sp(0),this.hiddenUpdates=Sp(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function qM(t,e,a,n,i,s,r,o,l,u,d,p){return t=new ZI(t,e,a,r,l,u,d,p,o),e=1,s===!0&&(e|=24),s=Ga(3,null,null,e),t.current=s,s.stateNode=t,e=xg(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},yg(s),t}function WM(t){return t?(t=Yr,t):Yr}function XM(t,e,a,n,i,s){i=WM(i),n.context===null?n.context=i:n.pendingContext=i,n=ds(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=hs(t,n,e),a!==null&&(Va(a,t,e),Al(a,t,e))}function qv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function jg(t,e){qv(t,e),(t=t.alternate)&&qv(t,e)}function YM(t){if(t.tag===13||t.tag===31){var e=dr(t,67108864);e!==null&&Va(e,t,67108864),jg(t,67108864)}}function Wv(t){if(t.tag===13||t.tag===31){var e=sn();e=sg(e);var a=dr(t,e);a!==null&&Va(a,t,e),jg(t,e)}}var vo=!0;function KI(t,e,a,n){var i=Ye.T;Ye.T=null;var s=yt.p;try{yt.p=2,$g(t,e,a,n)}finally{yt.p=s,Ye.T=i}}function JI(t,e,a,n){var i=Ye.T;Ye.T=null;var s=yt.p;try{yt.p=8,$g(t,e,a,n)}finally{yt.p=s,Ye.T=i}}function $g(t,e,a,n){if(vo){var i=eg(n);if(i===null)Hp(t,e,n,Tf,a),Xv(t,n);else if(jI(i,t,e,a,n))n.stopPropagation();else if(Xv(t,n),e&4&&-1<QI.indexOf(t)){for(;i!==null;){var s=Mo(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Ws(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-nn(r);o.entanglements[1]|=l,r&=~l}ii(s),(vt&6)===0&&(_f=tn()+500,ru(0,!1))}}break;case 31:case 13:o=dr(s,2),o!==null&&Va(o,s,2),Vf(),jg(s,2)}if(s=eg(n),s===null&&Hp(t,e,n,Tf,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else Hp(t,e,n,null,a)}}function eg(t){return t=lg(t),ex(t)}var Tf=null;function ex(t){if(Tf=null,t=Zs(t),t!==null){var e=Ql(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=jv(e),t!==null)return t;t=null}else if(a===31){if(t=$v(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Tf=t,null}function ZM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(fA()){case sy:return 2;case ry:return 8;case tf:case dA:return 32;case oy:return 268435456;default:return 32}default:return 32}}var tg=!1,xs=null,Ss=null,vs=null,Kl=new Map,Jl=new Map,ns=[],QI="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Xv(t,e){switch(t){case"focusin":case"focusout":xs=null;break;case"dragenter":case"dragleave":Ss=null;break;case"mouseover":case"mouseout":vs=null;break;case"pointerover":case"pointerout":Kl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jl.delete(e.pointerId)}}function ml(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Mo(e),e!==null&&YM(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function jI(t,e,a,n,i){switch(e){case"focusin":return xs=ml(xs,t,e,a,n,i),!0;case"dragenter":return Ss=ml(Ss,t,e,a,n,i),!0;case"mouseover":return vs=ml(vs,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return Kl.set(s,ml(Kl.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Jl.set(s,ml(Jl.get(s)||null,t,e,a,n,i)),!0}return!1}function KM(t){var e=Zs(t.target);if(e!==null){var a=Ql(e);if(a!==null){if(e=a.tag,e===13){if(e=jv(a),e!==null){t.blockedOn=e,SS(t.priority,function(){Wv(a)});return}}else if(e===31){if(e=$v(a),e!==null){t.blockedOn=e,SS(t.priority,function(){Wv(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=eg(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);im=n,a.target.dispatchEvent(n),im=null}else return e=Mo(a),e!==null&&YM(e),t.blockedOn=a,!1;e.shift()}return!0}function Yv(t,e,a){Qc(t)&&a.delete(e)}function $I(){tg=!1,xs!==null&&Qc(xs)&&(xs=null),Ss!==null&&Qc(Ss)&&(Ss=null),vs!==null&&Qc(vs)&&(vs=null),Kl.forEach(Yv),Jl.forEach(Yv)}function Rc(t,e){t.blockedOn===e&&(t.blockedOn=null,tg||(tg=!0,aa.unstable_scheduleCallback(aa.unstable_NormalPriority,$I)))}var Dc=null;function Zv(t){Dc!==t&&(Dc=t,aa.unstable_scheduleCallback(aa.unstable_NormalPriority,function(){Dc===t&&(Dc=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(ex(n||a)===null)continue;break}var s=Mo(a);s!==null&&(t.splice(e,3),e-=3,ym(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function yo(t){function e(l){return Rc(l,t)}xs!==null&&Rc(xs,t),Ss!==null&&Rc(Ss,t),vs!==null&&Rc(vs,t),Kl.forEach(e),Jl.forEach(e);for(var a=0;a<ns.length;a++){var n=ns[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<ns.length&&(a=ns[0],a.blockedOn===null);)KM(a),a.blockedOn===null&&ns.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Wa]||null;if(typeof s=="function")r||Zv(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Wa]||null)o=r.formAction;else if(ex(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Zv(a)}}}function JM(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function tx(t){this._internalRoot=t}Xf.prototype.render=tx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ae(409));var a=e.current,n=sn();XM(a,n,t,e,null,null)};Xf.prototype.unmount=tx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;XM(t.current,2,null,t,null,null),Vf(),e[_o]=null}};function Xf(t){this._internalRoot=t}Xf.prototype.unstable_scheduleHydration=function(t){if(t){var e=hy();t={blockedOn:null,target:t,priority:e};for(var a=0;a<ns.length&&e!==0&&e<ns[a].priority;a++);ns.splice(a,0,t),a===0&&KM(t)}};var Kv=Jv.version;if(Kv!=="19.3.1")throw Error(ae(527,Kv,"19.3.1"));yt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ae(188)):(t=Object.keys(t).join(","),Error(ae(268,t)));return t=eA(e),t=t!==null?ey(t):null,t=t===null?null:t.stateNode,t};var ew={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ye,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(gl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!gl.isDisabled&&gl.supportsFiber))try{jl=gl.inject(ew),an=gl}catch{}var gl;Yf.createRoot=function(t,e){if(!Qv(t))throw Error(ae(299));var a=!1,n="",i=E_,s=R_,r=D_;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=qM(t,1,!1,null,null,a,n,null,i,s,r,JM),t[_o]=e.current,Xg(t),new tx(e)};Yf.hydrateRoot=function(t,e,a){if(!Qv(t))throw Error(ae(299));var n=!1,i="",s=E_,r=R_,o=D_,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=qM(t,1,!0,e,a??null,n,i,l,s,r,o,JM),e.context=WM(null),a=e.current,n=sn(),n=sg(n),i=ds(n),i.callback=null,hs(a,i,n),a=n,e.current.lanes=a,eu(e,a),ii(e),t[_o]=e.current,Xg(t),new Xf(e)};Yf.version="19.3.1"});var eL=Vn((z2,$M)=>{"use strict";function jM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(jM)}catch(t){console.error(t)}}jM(),$M.exports=QM()});var gL=Vn(Kf=>{"use strict";var aw=Symbol.for("react.transitional.element"),nw=Symbol.for("react.fragment");function mL(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:aw,type:t,key:n,ref:e!==void 0?e:null,props:a}}Kf.Fragment=nw;Kf.jsx=mL;Kf.jsxs=mL});var mr=Vn((TP,xL)=>{"use strict";xL.exports=gL()});function iw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function sw(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Cu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function bC(){let t=Cu("canvas");return t.style.display="block",t}function i0(...t){let e="THREE."+t.shift();Xo?Xo("log",e,...t):console.log(e,...t)}function AC(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let a=t[1];a&&a.isStackTrace?t[0]+=" "+a.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ve(...t){t=AC(t);let e="THREE."+t.shift();if(Xo)Xo("warn",e,...t);else{let a=t[0];a&&a.isStackTrace?console.warn(a.getError(e)):console.warn(e,...t)}}function Ke(...t){t=AC(t);let e="THREE."+t.shift();if(Xo)Xo("error",e,...t);else{let a=t[0];a&&a.isStackTrace?console.error(a.getError(e)):console.error(e,...t)}}function yu(...t){let e=t.join(" ");e in SL||(SL[e]=!0,Ve(...t))}function TC(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}function Ju(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Aa[t&255]+Aa[t>>8&255]+Aa[t>>16&255]+Aa[t>>24&255]+"-"+Aa[e&255]+Aa[e>>8&255]+"-"+Aa[e>>16&15|64]+Aa[e>>24&255]+"-"+Aa[a&63|128]+Aa[a>>8&255]+"-"+Aa[a>>16&255]+Aa[a>>24&255]+Aa[n&255]+Aa[n>>8&255]+Aa[n>>16&255]+Aa[n>>24&255]).toLowerCase()}function dt(t,e,a){return Math.max(e,Math.min(a,t))}function rw(t,e){return(t%e+e)%e}function ix(t,e,a){return(1-a)*t+a*e}function wC(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function s0(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ow(t,e){if(e.constructor===Float32Array)return t;let a=s0(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/a,-1)}function lw(t,e){if(e.constructor===Float32Array)return t;let a=s0(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*a)}function uw(){let t={enabled:!0,workingColorSpace:Mu,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Mt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Mt&&(i.r=Vo(i.r),i.g=Vo(i.g),i.b=Vo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?Lu:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[Mu]:{primaries:e,whitePoint:n,transfer:Lu,toXYZ:yL,fromXYZ:_L,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Na},outputColorSpaceConfig:{drawingBufferColorSpace:Na}},[Na]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:yL,fromXYZ:_L,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Na}}}),t}function ki(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Vo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function ox(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Rd.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}function cx(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}function Sx(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){xr.fromArray(t,s);let o=i.x*Math.abs(xr.x)+i.y*Math.abs(xr.y)+i.z*Math.abs(xr.z),l=e.dot(xr),u=a.dot(xr),d=n.dot(xr);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>o)return!1}return!0}function bw(t,e,a,n,i,s,r,o){let l;if(e.side===Ba?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Bs,o),l===null)return null;cd.copy(o),cd.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(cd);return u<a.near||u>a.far?null:{distance:u,point:cd.clone(),object:t}}function fd(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,rd),t.getVertexPosition(l,od),t.getVertexPosition(u,ld);let d=bw(t,e,a,n,rd,od,ld,DL);if(d){let p=new B;Ds.getBarycoord(DL,rd,od,ld,p),i&&(d.uv=Ds.getInterpolatedAttribute(i,o,l,u,p,new qe)),s&&(d.uv1=Ds.getInterpolatedAttribute(s,o,l,u,p,new qe)),r&&(d.normal=Ds.getInterpolatedAttribute(r,o,l,u,p,new B),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let c={a:o,b:l,c:u,normal:new B,materialIndex:0};Ds.getNormal(rd,od,ld,c.normal),d.face=c,d.barycoord=p}return d}function pd(t,e,a,n,i,s,r){let o=t.geometry.attributes.position;if(Bd.fromBufferAttribute(o,i),Fd.fromBufferAttribute(o,s),a.distanceSqToSegment(Bd,Fd,Cx,NL)>n)return;Cx.applyMatrix4(t.matrixWorld);let u=e.ray.origin.distanceTo(Cx);if(!(u<e.near||u>e.far))return{distance:u,point:NL.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}function Ir(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];if(FL(i))i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone();else if(Array.isArray(i))if(FL(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[a][n]=s}else e[a][n]=i.slice();else e[a][n]=i}}return e}function Ia(t){let e={};for(let a=0;a<t.length;a++){let n=Ir(t[a]);for(let i in n)e[i]=n[i]}return e}function FL(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Tw(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function r0(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function ko(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function md(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function DC(t,e,a,n,i){let s=1-t;return s*s*s*e+3*s*s*t*a+3*s*t*t*n+t*t*t*i}function Ew(t,e,a,n,i){let s=1-t;return 3*s*s*(a-e)+6*s*t*(n-a)+3*t*t*(i-n)}function Rw(t,e,a,n,i){let s=(t-e)/(i-e);for(let r=0;r<8;r++){let o=DC(s,e,a,n,i)-t;if(Math.abs(o)<1e-10)break;let l=Ew(s,e,a,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function zL(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]+=e}function kL(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]*=e}function u0(t,e,a,n){let i=kw(n);switch(a){case Qx:return t*e;case $x:return t*e/i.components*i.byteLength;case lh:return t*e/i.components*i.byteLength;case Fs:return t*e*2/i.components*i.byteLength;case uh:return t*e*2/i.components*i.byteLength;case jx:return t*e*3/i.components*i.byteLength;case Hn:return t*e*4/i.components*i.byteLength;case ch:return t*e*4/i.components*i.byteLength;case qu:case Wu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Xu:case Yu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dh:case ph:return Math.max(t,16)*Math.max(e,8)/4;case fh:case hh:return Math.max(t,8)*Math.max(e,8)/2;case mh:case gh:case Sh:case vh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case xh:case Zu:case yh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case wh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Nh:case Oh:case Bh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Fh:case zh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ku:case kh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function kw(t){switch(t){case Ka:case Yx:return{byteLength:1,components:1};case al:case Zx:case kn:return{byteLength:2,components:1};case rh:case oh:return{byteLength:2,components:4};case Fn:case sh:case zn:return{byteLength:4,components:1};case Kx:case Jx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}var XL,Px,YL,Gu,ZL,$o,Bs,Ba,Fa,Cr,el,Ux,Nx,Ox,KL,br,JL,QL,jL,$L,eC,tC,aC,nC,Bx,Fx,iC,sC,rC,oC,lC,uC,cC,fC,dC,yd,_d,Md,qo,Ld,Cd,bd,Ad,th,hC,pC,hi,zx,kx,Hx,Gx,Vx,qx,Wx,Xx,Ar,tl,ah,nh,Td,oi,Id,fa,mC,Vu,Oa,ih,Wi,Ka,Yx,Zx,al,sh,Fn,zn,kn,rh,oh,Tr,Kx,Jx,Qx,jx,Hn,Hi,Xi,$x,lh,Fs,uh,ch,qu,Wu,Xu,Yu,fh,dh,hh,ph,mh,gh,xh,Sh,vh,Zu,yh,_h,Mh,Lh,Ch,bh,Ah,Th,Ih,wh,Eh,Rh,Dh,Ph,Uh,Nh,Oh,Bh,Fh,zh,Ku,kh,_u,wd,Sd,Ax,Tx,Ix,wx,gC,Hh,xC,Yi,Na,Mu,Lu,Mt,vd,SC,vC,yC,_C,e0,MC,LC,t0,a0,CC,n0,Cn,Wo,SL,Xo,IC,ui,Aa,nx,Ed,qe,ci,B,sx,vL,We,rx,yL,_L,ft,Eo,Rd,cw,Yo,fw,lx,Xa,xt,Dd,fn,bu,Pd,gt,Ro,Pn,dw,hw,Ts,Jf,ln,ML,LL,Gi,Au,pw,CL,Do,Ui,Qf,mu,mw,gw,bL,AL,TL,IL,xw,Po,ux,ya,zi,Sw,Zo,EC,Is,jf,Xe,Ta,Tu,Un,Ni,fx,Oi,Uo,No,wL,dx,hx,px,mx,gx,xx,Ds,Bn,Bi,Nn,$f,Oo,Bo,Fo,ws,Es,gr,gu,ed,td,xr,jt,ad,vw,li,Iu,wu,Wt,yw,xu,vx,yr,_w,Ln,yx,zo,un,Su,ca,Ya,_x,Mw,Lw,On,Cw,Vi,Fi,Mx,nd,id,Eu,Ud,EL,Sr,sd,RL,rd,od,ld,Lx,ud,DL,cd,Za,Nd,vr,Aw,dd,fi,PL,Od,_r,Bd,Fd,UL,vu,hd,Cx,NL,Ko,OL,BL,zd,Ru,qi,Du,Pu,Ps,Uu,Nu,Ou,RC,Iw,ww,di,kd,Bu,Hd,Gd,Us,Vd,qd,Wd,Xd,dn,Ns,Yd,Zd,Kd,Fu,Os,Jd,Qd,PC,jd,zu,bx,HL,GL,$d,gd,xd,ri,Mr,Rs,VL,qL,cn,Lr,Ex,Jo,ku,Ho,Go,Qo,eh,o0,Dw,l0,Pw,Uw,Nw,Ow,Bw,Fw,zw,Rx,Ot,IP,Dx,WL,jo,Hu,c0=rl(()=>{XL=0,Px=1,YL=2,Gu=1,ZL=2,$o=3,Bs=0,Ba=1,Fa=2,Cr=0,el=1,Ux=2,Nx=3,Ox=4,KL=5,br=100,JL=101,QL=102,jL=103,$L=104,eC=200,tC=201,aC=202,nC=203,Bx=204,Fx=205,iC=206,sC=207,rC=208,oC=209,lC=210,uC=211,cC=212,fC=213,dC=214,yd=0,_d=1,Md=2,qo=3,Ld=4,Cd=5,bd=6,Ad=7,th=0,hC=1,pC=2,hi=0,zx=1,kx=2,Hx=3,Gx=4,Vx=5,qx=6,Wx=7,Xx=300,Ar=301,tl=302,ah=303,nh=304,Td=1e3,oi=1001,Id=1002,fa=1003,mC=1004,Vu=1005,Oa=1006,ih=1007,Wi=1008,Ka=1009,Yx=1010,Zx=1011,al=1012,sh=1013,Fn=1014,zn=1015,kn=1016,rh=1017,oh=1018,Tr=1020,Kx=35902,Jx=35899,Qx=1021,jx=1022,Hn=1023,Hi=1026,Xi=1027,$x=1028,lh=1029,Fs=1030,uh=1031,ch=1033,qu=33776,Wu=33777,Xu=33778,Yu=33779,fh=35840,dh=35841,hh=35842,ph=35843,mh=36196,gh=37492,xh=37496,Sh=37488,vh=37489,Zu=37490,yh=37491,_h=37808,Mh=37809,Lh=37810,Ch=37811,bh=37812,Ah=37813,Th=37814,Ih=37815,wh=37816,Eh=37817,Rh=37818,Dh=37819,Ph=37820,Uh=37821,Nh=36492,Oh=36494,Bh=36495,Fh=36283,zh=36284,Ku=36285,kh=36286,_u=2300,wd=2301,Sd=2302,Ax=2303,Tx=2400,Ix=2401,wx=2402,gC=3200,Hh=0,xC=1,Yi="",Na="srgb",Mu="srgb-linear",Lu="linear",Mt="srgb",vd=7680,SC=519,vC=512,yC=513,_C=514,e0=515,MC=516,LC=517,t0=518,a0=519,CC=35044,n0="300 es",Cn=2e3,Wo=2001;SL={},Xo=null;IC={[yd]:yd,[Md]:bd,[Ld]:Ld,[qo]:Cd,[_d]:_d,[bd]:Md,[Ad]:Ad,[Cd]:qo},ui=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Aa=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nx=Math.PI/180,Ed=180/Math.PI;qe=class{static{this.prototype.isVector2=!0}constructor(e=0,a=0){this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=dt(this.x,e.x,a.x),this.y=dt(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=dt(this.x,e,a),this.y=dt(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],d=n[i+2],p=n[i+3],c=s[r+0],h=s[r+1],S=s[r+2],M=s[r+3];if(p!==M||l!==c||u!==h||d!==S){let g=l*c+u*h+d*S+p*M;g<0&&(c=-c,h=-h,S=-S,M=-M,g=-g);let f=1-o;if(g<.9995){let m=Math.acos(g),y=Math.sin(m);f=Math.sin(f*m)/y,o=Math.sin(o*m)/y,l=l*f+c*o,u=u*f+h*o,d=d*f+S*o,p=p*f+M*o}else{l=l*f+c*o,u=u*f+h*o,d=d*f+S*o,p=p*f+M*o;let m=1/Math.sqrt(l*l+u*u+d*d+p*p);l*=m,u*=m,d*=m,p*=m}}e[a]=l,e[a+1]=u,e[a+2]=d,e[a+3]=p}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],d=n[i+3],p=s[r],c=s[r+1],h=s[r+2],S=s[r+3];return e[a]=o*S+d*p+l*h-u*c,e[a+1]=l*S+d*c+u*p-o*h,e[a+2]=u*S+d*h+o*c-l*p,e[a+3]=d*S-o*p-l*c-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),d=o(i/2),p=o(s/2),c=l(n/2),h=l(i/2),S=l(s/2);switch(r){case"XYZ":this._x=c*d*p+u*h*S,this._y=u*h*p-c*d*S,this._z=u*d*S+c*h*p,this._w=u*d*p-c*h*S;break;case"YXZ":this._x=c*d*p+u*h*S,this._y=u*h*p-c*d*S,this._z=u*d*S-c*h*p,this._w=u*d*p+c*h*S;break;case"ZXY":this._x=c*d*p-u*h*S,this._y=u*h*p+c*d*S,this._z=u*d*S+c*h*p,this._w=u*d*p-c*h*S;break;case"ZYX":this._x=c*d*p-u*h*S,this._y=u*h*p+c*d*S,this._z=u*d*S-c*h*p,this._w=u*d*p+c*h*S;break;case"YZX":this._x=c*d*p+u*h*S,this._y=u*h*p+c*d*S,this._z=u*d*S-c*h*p,this._w=u*d*p-c*h*S;break;case"XZY":this._x=c*d*p-u*h*S,this._y=u*h*p-c*d*S,this._z=u*d*S+c*h*p,this._w=u*d*p+c*h*S;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],d=a[6],p=a[10],c=n+o+p;if(c>0){let h=.5/Math.sqrt(c+1);this._w=.25/h,this._x=(d-l)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(d-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+d)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,d=a._w;return this._x=n*d+r*o+i*u-s*l,this._y=i*d+r*l+s*o-n*u,this._z=s*d+r*u+n*l-i*o,this._w=r*d-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-a;if(o<.9995){let u=Math.acos(o),d=Math.sin(u);l=Math.sin(l*u)/d,a=Math.sin(a*u)/d,this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this._onChangeCallback()}else this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this.normalize();return this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,a=0,n=0){this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(vL.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(vL.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),d=2*(o*a-s*i),p=2*(s*n-r*a);return this.x=a+l*u+r*p-o*d,this.y=n+l*d+o*u-s*p,this.z=i+l*p+s*d-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=dt(this.x,e.x,a.x),this.y=dt(this.y,e.y,a.y),this.z=dt(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=dt(this.x,e,a),this.y=dt(this.y,e,a),this.z=dt(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sx.copy(this).projectOnVector(e),this.sub(sx)}reflect(e){return this.sub(sx.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sx=new B,vL=new ci,We=class{static{this.prototype.isMatrix3=!0}constructor(e,a,n,i,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=a,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],d=n[4],p=n[7],c=n[2],h=n[5],S=n[8],M=i[0],g=i[3],f=i[6],m=i[1],y=i[4],_=i[7],A=i[2],T=i[5],x=i[8];return s[0]=r*M+o*m+l*A,s[3]=r*g+o*y+l*T,s[6]=r*f+o*_+l*x,s[1]=u*M+d*m+p*A,s[4]=u*g+d*y+p*T,s[7]=u*f+d*_+p*x,s[2]=c*M+h*m+S*A,s[5]=c*g+h*y+S*T,s[8]=c*f+h*_+S*x,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8];return a*r*d-a*o*u-n*s*d+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8],p=d*r-o*u,c=o*l-d*s,h=u*s-r*l,S=a*p+n*c+i*h;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/S;return e[0]=p*M,e[1]=(i*u-d*n)*M,e[2]=(o*n-i*r)*M,e[3]=c*M,e[4]=(d*a-i*l)*M,e[5]=(i*s-o*a)*M,e[6]=h*M,e[7]=(n*l-u*a)*M,e[8]=(r*a-n*s)*M,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return yu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rx.makeScale(e,a)),this}rotate(e){return yu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rx.makeRotation(-e)),this}translate(e,a){return yu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rx.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rx=new We,yL=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_L=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=uw();Rd=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Eo===void 0&&(Eo=Cu("canvas")),Eo.width=e.width,Eo.height=e.height;let i=Eo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Eo}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Cu("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ki(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(ki(a[n]/255)*255):a[n]=ki(a[n]);return{data:a,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cw=0,Yo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cw++}),this.uuid=Ju(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):typeof VideoFrame<"u"&&a instanceof VideoFrame?e.set(a.displayWidth,a.displayHeight,0):a!==null?e.set(a.width||0,a.height||0,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(ox(i[r].image)):s.push(ox(i[r]))}else s=ox(i);n.url=s}return a||(e.images[this.uuid]=n),n}};fw=0,lx=new B,Xa=class t extends ui{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=oi,i=oi,s=Oa,r=Wi,o=Hn,l=Ka,u=t.DEFAULT_ANISOTROPY,d=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fw++}),this.uuid=Ju(),this.name="",this.source=new Yo(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lx).x}get height(){return this.source.getSize(lx).y}get depth(){return this.source.getSize(lx).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){Ve(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){Ve(`Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Td:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Id:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Td:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Id:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xa.DEFAULT_IMAGE=null;Xa.DEFAULT_MAPPING=Xx;Xa.DEFAULT_ANISOTROPY=1;xt=class{static{this.prototype.isVector4=!0}constructor(e=0,a=0,n=0,i=1){this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],d=l[4],p=l[8],c=l[1],h=l[5],S=l[9],M=l[2],g=l[6],f=l[10];if(Math.abs(d-c)<.01&&Math.abs(p-M)<.01&&Math.abs(S-g)<.01){if(Math.abs(d+c)<.1&&Math.abs(p+M)<.1&&Math.abs(S+g)<.1&&Math.abs(u+h+f-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let y=(u+1)/2,_=(h+1)/2,A=(f+1)/2,T=(d+c)/4,x=(p+M)/4,L=(S+g)/4;return y>_&&y>A?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=x/n):_>A?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=L/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=x/s,i=L/s),this.set(n,i,s,a),this}let m=Math.sqrt((g-S)*(g-S)+(p-M)*(p-M)+(c-d)*(c-d));return Math.abs(m)<.001&&(m=1),this.x=(g-S)/m,this.y=(p-M)/m,this.z=(c-d)/m,this.w=Math.acos((u+h+f-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=dt(this.x,e.x,a.x),this.y=dt(this.y,e.y,a.y),this.z=dt(this.z,e.z,a.z),this.w=dt(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=dt(this.x,e,a),this.y=dt(this.y,e,a),this.z=dt(this.z,e,a),this.w=dt(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dd=class extends ui{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oa,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new xt(0,0,e,a),this.scissorTest=!1,this.viewport=new xt(0,0,e,a),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Xa({width:e,height:a,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let a={minFilter:Oa,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(a.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new Yo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let a=e.depthTexture.clone();a.renderTarget=null,this.depthTexture=a}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Dd{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},bu=class extends Xa{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=fa,this.minFilter=fa,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pd=class extends Xa{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=fa,this.minFilter=fa,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gt=class t{static{this.prototype.isMatrix4=!0}constructor(e,a,n,i,s,r,o,l,u,d,p,c,h,S,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,d,p,c,h,S,M,g)}set(e,a,n,i,s,r,o,l,u,d,p,c,h,S,M,g){let f=this.elements;return f[0]=e,f[4]=a,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=u,f[6]=d,f[10]=p,f[14]=c,f[3]=h,f[7]=S,f[11]=M,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return this.determinantAffine()===0?(e.set(1,0,0),a.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let a=this.elements,n=e.elements,i=1/Ro.setFromMatrixColumn(e,0).length(),s=1/Ro.setFromMatrixColumn(e,1).length(),r=1/Ro.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let c=r*d,h=r*p,S=o*d,M=o*p;a[0]=l*d,a[4]=-l*p,a[8]=u,a[1]=h+S*u,a[5]=c-M*u,a[9]=-o*l,a[2]=M-c*u,a[6]=S+h*u,a[10]=r*l}else if(e.order==="YXZ"){let c=l*d,h=l*p,S=u*d,M=u*p;a[0]=c+M*o,a[4]=S*o-h,a[8]=r*u,a[1]=r*p,a[5]=r*d,a[9]=-o,a[2]=h*o-S,a[6]=M+c*o,a[10]=r*l}else if(e.order==="ZXY"){let c=l*d,h=l*p,S=u*d,M=u*p;a[0]=c-M*o,a[4]=-r*p,a[8]=S+h*o,a[1]=h+S*o,a[5]=r*d,a[9]=M-c*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let c=r*d,h=r*p,S=o*d,M=o*p;a[0]=l*d,a[4]=S*u-h,a[8]=c*u+M,a[1]=l*p,a[5]=M*u+c,a[9]=h*u-S,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let c=r*l,h=r*u,S=o*l,M=o*u;a[0]=l*d,a[4]=M-c*p,a[8]=S*p+h,a[1]=p,a[5]=r*d,a[9]=-o*d,a[2]=-u*d,a[6]=h*p+S,a[10]=c-M*p}else if(e.order==="XZY"){let c=r*l,h=r*u,S=o*l,M=o*u;a[0]=l*d,a[4]=-p,a[8]=u*d,a[1]=c*p+M,a[5]=r*d,a[9]=h*p-S,a[2]=S*p-h,a[6]=o*d,a[10]=M*p+c}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dw,e,hw)}lookAt(e,a,n){let i=this.elements;return ln.subVectors(e,a),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Ts.crossVectors(n,ln),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Ts.crossVectors(n,ln)),Ts.normalize(),Jf.crossVectors(ln,Ts),i[0]=Ts.x,i[4]=Jf.x,i[8]=ln.x,i[1]=Ts.y,i[5]=Jf.y,i[9]=ln.y,i[2]=Ts.z,i[6]=Jf.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],d=n[1],p=n[5],c=n[9],h=n[13],S=n[2],M=n[6],g=n[10],f=n[14],m=n[3],y=n[7],_=n[11],A=n[15],T=i[0],x=i[4],L=i[8],P=i[12],I=i[1],N=i[5],O=i[9],X=i[13],R=i[2],H=i[6],Z=i[10],V=i[14],oe=i[3],q=i[7],te=i[11],ne=i[15];return s[0]=r*T+o*I+l*R+u*oe,s[4]=r*x+o*N+l*H+u*q,s[8]=r*L+o*O+l*Z+u*te,s[12]=r*P+o*X+l*V+u*ne,s[1]=d*T+p*I+c*R+h*oe,s[5]=d*x+p*N+c*H+h*q,s[9]=d*L+p*O+c*Z+h*te,s[13]=d*P+p*X+c*V+h*ne,s[2]=S*T+M*I+g*R+f*oe,s[6]=S*x+M*N+g*H+f*q,s[10]=S*L+M*O+g*Z+f*te,s[14]=S*P+M*X+g*V+f*ne,s[3]=m*T+y*I+_*R+A*oe,s[7]=m*x+y*N+_*H+A*q,s[11]=m*L+y*O+_*Z+A*te,s[15]=m*P+y*X+_*V+A*ne,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],d=e[2],p=e[6],c=e[10],h=e[14],S=e[3],M=e[7],g=e[11],f=e[15],m=l*h-u*c,y=o*h-u*p,_=o*c-l*p,A=r*h-u*d,T=r*c-l*d,x=r*p-o*d;return a*(M*m-g*y+f*_)-n*(S*m-g*A+f*T)+i*(S*y-M*A+f*x)-s*(S*_-M*T+g*x)}determinantAffine(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],l=e[2],u=e[6],d=e[10];return a*(r*d-o*u)-n*(s*d-o*l)+i*(s*u-r*l)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8],p=e[9],c=e[10],h=e[11],S=e[12],M=e[13],g=e[14],f=e[15],m=a*o-n*r,y=a*l-i*r,_=a*u-s*r,A=n*l-i*o,T=n*u-s*o,x=i*u-s*l,L=d*M-p*S,P=d*g-c*S,I=d*f-h*S,N=p*g-c*M,O=p*f-h*M,X=c*f-h*g,R=m*X-y*O+_*N+A*I-T*P+x*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return e[0]=(o*X-l*O+u*N)*H,e[1]=(i*O-n*X-s*N)*H,e[2]=(M*x-g*T+f*A)*H,e[3]=(c*T-p*x-h*A)*H,e[4]=(l*I-r*X-u*P)*H,e[5]=(a*X-i*I+s*P)*H,e[6]=(g*_-S*x-f*y)*H,e[7]=(d*x-c*_+h*y)*H,e[8]=(r*O-o*I+u*L)*H,e[9]=(n*I-a*O-s*L)*H,e[10]=(S*T-M*_+f*m)*H,e[11]=(p*_-d*T-h*m)*H,e[12]=(o*P-r*N-l*L)*H,e[13]=(a*N-n*P+i*L)*H,e[14]=(M*y-S*A-g*m)*H,e[15]=(d*A-p*y+c*m)*H,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,d=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,d*o+n,d*l-i*r,0,u*l-i*o,d*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,d=r+r,p=o+o,c=s*u,h=s*d,S=s*p,M=r*d,g=r*p,f=o*p,m=l*u,y=l*d,_=l*p,A=n.x,T=n.y,x=n.z;return i[0]=(1-(M+f))*A,i[1]=(h+_)*A,i[2]=(S-y)*A,i[3]=0,i[4]=(h-_)*T,i[5]=(1-(c+f))*T,i[6]=(g+m)*T,i[7]=0,i[8]=(S+y)*x,i[9]=(g-m)*x,i[10]=(1-(c+M))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),a.identity(),this;let r=Ro.set(i[0],i[1],i[2]).length(),o=Ro.set(i[4],i[5],i[6]).length(),l=Ro.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Pn.copy(this);let u=1/r,d=1/o,p=1/l;return Pn.elements[0]*=u,Pn.elements[1]*=u,Pn.elements[2]*=u,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=p,Pn.elements[9]*=p,Pn.elements[10]*=p,a.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,a,n,i,s,r,o=Cn,l=!1){let u=this.elements,d=2*s/(a-e),p=2*s/(n-i),c=(a+e)/(a-e),h=(n+i)/(n-i),S,M;if(l)S=s/(r-s),M=r*s/(r-s);else if(o===Cn)S=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===Wo)S=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=S,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=Cn,l=!1){let u=this.elements,d=2/(a-e),p=2/(n-i),c=-(a+e)/(a-e),h=-(n+i)/(n-i),S,M;if(l)S=1/(r-s),M=r/(r-s);else if(o===Cn)S=-2/(r-s),M=-(r+s)/(r-s);else if(o===Wo)S=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=S,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},Ro=new B,Pn=new gt,dw=new B(0,0,0),hw=new B(1,1,1),Ts=new B,Jf=new B,ln=new B,ML=new gt,LL=new ci,Gi=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],d=i[9],p=i[2],c=i[6],h=i[10];switch(a){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(c,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-dt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return ML.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ML,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return LL.setFromEuler(this),this.setFromQuaternion(LL,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";Au=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pw=0,CL=new B,Do=new ci,Ui=new gt,Qf=new B,mu=new B,mw=new B,gw=new ci,bL=new B(1,0,0),AL=new B(0,1,0),TL=new B(0,0,1),IL={type:"added"},xw={type:"removed"},Po={type:"childadded",child:null},ux={type:"childremoved",child:null},ya=class t extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pw++}),this.uuid=Ju(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new B,a=new Gi,n=new ci,i=new B(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new We}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Do.setFromAxisAngle(e,a),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,a){return Do.setFromAxisAngle(e,a),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(bL,e)}rotateY(e){return this.rotateOnAxis(AL,e)}rotateZ(e){return this.rotateOnAxis(TL,e)}translateOnAxis(e,a){return CL.copy(e).applyQuaternion(this.quaternion),this.position.add(CL.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(bL,e)}translateY(e){return this.translateOnAxis(AL,e)}translateZ(e){return this.translateOnAxis(TL,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Qf.copy(e):Qf.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(mu,Qf,this.up):Ui.lookAt(Qf,mu,this.up),this.quaternion.setFromRotationMatrix(Ui),i&&(Ui.extractRotation(i.matrixWorld),Do.setFromRotationMatrix(Ui),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(IL),Po.child=e,this.dispatchEvent(Po),Po.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(xw),ux.child=e,this.dispatchEvent(ux),ux.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(IL),Po.child=e,this.dispatchEvent(Po),Po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,e,mw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,gw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let a=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=a-s[0]*a-s[4]*n-s[8]*i,s[13]+=n-s[1]*a-s[5]*n-s[9]*i,s[14]+=i-s[2]*a-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),a===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){let p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),d=r(e.images),p=r(e.shapes),c=r(e.skeletons),h=r(e.animations),S=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),c.length>0&&(n.skeletons=c),h.length>0&&(n.animations=h),S.length>0&&(n.nodes=S)}return n.object=i,n;function r(o){let l=[];for(let u in o){let d=o[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ya.DEFAULT_UP=new B(0,1,0);ya.DEFAULT_MATRIX_AUTO_UPDATE=!0;ya.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;zi=class extends ya{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sw={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let M of e.hand.values()){let g=a.getJointPose(M,n),f=this._getHandJoint(u,M);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],c=d.position.distanceTo(p.position),h=.02,S=.005;u.inputState.pinching&&c>h+S?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=h-S&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sw)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new zi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}},EC={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},jf={h:0,s:0,l:0};Xe=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Na){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=ft.workingColorSpace){return this.r=e,this.g=a,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=ft.workingColorSpace){if(e=rw(e,1),a=dt(a,0,1),n=dt(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=cx(r,s,e+1/3),this.g=cx(r,s,e),this.b=cx(r,s,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,a=Na){function n(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,a);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Na){let n=EC[e.toLowerCase()];return n!==void 0?this.setHex(n,a):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Vo(e.r),this.g=Vo(e.g),this.b=Vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Na){return ft.workingToColorSpace(Ta.copy(this),e),Math.round(dt(Ta.r*255,0,255))*65536+Math.round(dt(Ta.g*255,0,255))*256+Math.round(dt(Ta.b*255,0,255))}getHexString(e=Na){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=ft.workingColorSpace){ft.workingToColorSpace(Ta.copy(this),a);let n=Ta.r,i=Ta.g,s=Ta.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,d=(o+r)/2;if(o===r)l=0,u=0;else{let p=r-o;switch(u=d<=.5?p/(r+o):p/(2-r-o),r){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,a=ft.workingColorSpace){return ft.workingToColorSpace(Ta.copy(this),a),e.r=Ta.r,e.g=Ta.g,e.b=Ta.b,e}getStyle(e=Na){ft.workingToColorSpace(Ta.copy(this),e);let a=Ta.r,n=Ta.g,i=Ta.b;return e!==Na?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+a,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(Is),e.getHSL(jf);let n=ix(Is.h,jf.h,a),i=ix(Is.s,jf.s,a),s=ix(Is.l,jf.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ta=new Xe;Xe.NAMES=EC;Tu=class extends ya{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),a.object.backgroundBlurriness=this.backgroundBlurriness,a.object.backgroundIntensity=this.backgroundIntensity,a.object.backgroundRotation=this.backgroundRotation.toArray(),a.object.environmentIntensity=this.environmentIntensity,a.object.environmentRotation=this.environmentRotation.toArray(),a}},Un=new B,Ni=new B,fx=new B,Oi=new B,Uo=new B,No=new B,wL=new B,dx=new B,hx=new B,px=new B,mx=new xt,gx=new xt,xx=new xt,Ds=class t{constructor(e=new B,a=new B,n=new B){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),Un.subVectors(e,a),i.cross(Un);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){Un.subVectors(i,a),Ni.subVectors(n,a),fx.subVectors(e,a);let r=Un.dot(Un),o=Un.dot(Ni),l=Un.dot(fx),u=Ni.dot(Ni),d=Ni.dot(fx),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;let c=1/p,h=(u*l-o*d)*c,S=(r*d-o*l)*c;return s.set(1-h-S,S,h)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(r,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return mx.setScalar(0),gx.setScalar(0),xx.setScalar(0),mx.fromBufferAttribute(e,a),gx.fromBufferAttribute(e,n),xx.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(mx,s.x),r.addScaledVector(gx,s.y),r.addScaledVector(xx,s.z),r}static isFrontFacing(e,a,n,i){return Un.subVectors(n,a),Ni.subVectors(e,a),Un.cross(Ni).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),Un.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;Uo.subVectors(i,n),No.subVectors(s,n),dx.subVectors(e,n);let l=Uo.dot(dx),u=No.dot(dx);if(l<=0&&u<=0)return a.copy(n);hx.subVectors(e,i);let d=Uo.dot(hx),p=No.dot(hx);if(d>=0&&p<=d)return a.copy(i);let c=l*p-d*u;if(c<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),a.copy(n).addScaledVector(Uo,r);px.subVectors(e,s);let h=Uo.dot(px),S=No.dot(px);if(S>=0&&h<=S)return a.copy(s);let M=h*u-l*S;if(M<=0&&u>=0&&S<=0)return o=u/(u-S),a.copy(n).addScaledVector(No,o);let g=d*S-h*p;if(g<=0&&p-d>=0&&h-S>=0)return wL.subVectors(s,i),o=(p-d)/(p-d+(h-S)),a.copy(i).addScaledVector(wL,o);let f=1/(g+M+c);return r=M*f,o=c*f,a.copy(n).addScaledVector(Uo,r).addScaledVector(No,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new B(1/0,1/0,1/0),a=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(Nn.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(Nn.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=Nn.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Nn):Nn.fromBufferAttribute(s,r),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$f.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$f.copy(n.boundingBox)),$f.applyMatrix4(e.matrixWorld),this.union($f)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gu),ed.subVectors(this.max,gu),Oo.subVectors(e.a,gu),Bo.subVectors(e.b,gu),Fo.subVectors(e.c,gu),ws.subVectors(Bo,Oo),Es.subVectors(Fo,Bo),gr.subVectors(Oo,Fo);let a=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-gr.z,gr.y,ws.z,0,-ws.x,Es.z,0,-Es.x,gr.z,0,-gr.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-gr.y,gr.x,0];return!Sx(a,Oo,Bo,Fo,ed)||(a=[1,0,0,0,1,0,0,0,1],!Sx(a,Oo,Bo,Fo,ed))?!1:(td.crossVectors(ws,Es),a=[td.x,td.y,td.z],Sx(a,Oo,Bo,Fo,ed))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new B,new B,new B,new B,new B,new B,new B,new B],Nn=new B,$f=new Bn,Oo=new B,Bo=new B,Fo=new B,ws=new B,Es=new B,gr=new B,gu=new B,ed=new B,td=new B,xr=new B;jt=new B,ad=new qe,vw=0,li=class extends ui{constructor(e,a,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vw++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=CC,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?s0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)ad.fromBufferAttribute(this,a),ad.applyMatrix3(e),this.setXY(a,ad.x,ad.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)jt.fromBufferAttribute(this,a),jt.applyMatrix3(e),this.setXYZ(a,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)jt.fromBufferAttribute(this,a),jt.applyMatrix4(e),this.setXYZ(a,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)jt.fromBufferAttribute(this,a),jt.applyNormalMatrix(e),this.setXYZ(a,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)jt.fromBufferAttribute(this,a),jt.transformDirection(e),this.setXYZ(a,jt.x,jt.y,jt.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=this._denormalize(a)),a}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=this._denormalize(a)),a}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=this._denormalize(a)),a}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=this._denormalize(a)),a}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):ow(e,this.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):lw(e,this.array)}},Iu=class extends li{constructor(e,a,n){super(new Uint16Array(e),a,n)}},wu=class extends li{constructor(e,a,n){super(new Uint32Array(e),a,n)}},Wt=class extends li{constructor(e,a,n){super(new Float32Array(e),a,n)}},yw=new Bn,xu=new B,vx=new B,yr=class{constructor(e=new B,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):yw.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xu.subVectors(e,this.center);let a=xu.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(xu,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vx.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xu.copy(e.center).add(vx)),this.expandByPoint(xu.copy(e.center).sub(vx))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_w=0,Ln=new gt,yx=new ya,zo=new B,un=new Bn,Su=new Bn,ca=new B,Ya=class t extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=Ju(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iw(e)?wu:Iu)(e,1):this.index=e,this}setIndirect(e,a=0){return this.indirect=e,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,a,n){return Ln.makeTranslation(e,a,n),this.applyMatrix4(Ln),this}scale(e,a,n){return Ln.makeScale(e,a,n),this.applyMatrix4(Ln),this}lookAt(e){return yx.lookAt(e),yx.updateMatrix(),this.applyMatrix4(yx.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(ca.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(ca),ca.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Su.setFromBufferAttribute(o),this.morphTargetsRelative?(ca.addVectors(un.min,Su.min),un.expandByPoint(ca),ca.addVectors(un.max,Su.max),un.expandByPoint(ca)):(un.expandByPoint(Su.min),un.expandByPoint(Su.max))}un.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ca.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ca));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)ca.fromBufferAttribute(o,u),l&&(zo.fromBufferAttribute(e,u),ca.add(zo)),i=Math.max(i,n.distanceToSquared(ca))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new li(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new B,l[P]=new B;let d=new B,p=new B,c=new B,h=new qe,S=new qe,M=new qe,g=new B,f=new B;function m(P,I,N){u[P]=u[I]=u[N]=1,d.fromBufferAttribute(n,P),p.fromBufferAttribute(n,I),c.fromBufferAttribute(n,N),h.fromBufferAttribute(s,P),S.fromBufferAttribute(s,I),M.fromBufferAttribute(s,N),p.sub(d),c.sub(d),S.sub(h),M.sub(h);let O=1/(S.x*M.y-M.x*S.y);isFinite(O)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(c,-S.y).multiplyScalar(O),f.copy(c).multiplyScalar(S.x).addScaledVector(p,-M.x).multiplyScalar(O),o[P].add(g),o[I].add(g),o[N].add(g),l[P].add(f),l[I].add(f),l[N].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,I=y.length;P<I;++P){let N=y[P],O=N.start,X=N.count;for(let R=O,H=O+X;R<H;R+=3)m(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new B,A=new B,T=new B,x=new B;function L(P){T.fromBufferAttribute(i,P),x.copy(T);let I=o[P];_.copy(I),_.sub(T.multiplyScalar(T.dot(I))).normalize(),A.crossVectors(x,I);let O=A.dot(l[P])<0?-1:1;r.setXYZW(P,_.x,_.y,_.z,O)}for(let P=0,I=n.count;P<I;++P)u[P]&&L(P);this._transformed=!0}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==a.count)n=new li(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let c=0,h=n.count;c<h;c++)n.setXYZ(c,0,0,0);let i=new B,s=new B,r=new B,o=new B,l=new B,u=new B,d=new B,p=new B;if(e)for(let c=0,h=e.count;c<h;c+=3){let S=e.getX(c+0),M=e.getX(c+1),g=e.getX(c+2);i.fromBufferAttribute(a,S),s.fromBufferAttribute(a,M),r.fromBufferAttribute(a,g),d.subVectors(r,s),p.subVectors(i,s),d.cross(p),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,g),o.add(d),l.add(d),u.add(d),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,h=a.count;c<h;c+=3)i.fromBufferAttribute(a,c+0),s.fromBufferAttribute(a,c+1),r.fromBufferAttribute(a,c+2),d.subVectors(r,s),p.subVectors(i,s),d.cross(p),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)ca.fromBufferAttribute(e,a),ca.normalize(),e.setXYZ(a,ca.x,ca.y,ca.z)}toNonIndexed(){function e(o,l){let u=o.array,d=o.itemSize,p=o.normalized,c=new u.constructor(l.length*d),h=0,S=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?h=l[M]*o.data.stride+o.offset:h=l[M]*d;for(let f=0;f<d;f++)c[S++]=u[h++]}return new li(c,d,p)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let d=0,p=u.length;d<p;d++){let c=u[d],h=e(c,n);l.push(h)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],d=[];for(let p=0,c=u.length;p<c;p++){let h=u[p];d.push(h.toJSON(e.data))}d.length>0&&(i[l]=d,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let d=i[u];this.setAttribute(u,d.clone(a))}let s=e.morphAttributes;for(let u in s){let d=[],p=s[u];for(let c=0,h=p.length;c<h;c++)d.push(p[c].clone(a));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,d=r.length;u<d;u++){let p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_x=new B,Mw=new B,Lw=new We,On=class{constructor(e=new B(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=_x.subVectors(n,a).cross(Mw.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a,n=!0){let i=e.delta(_x),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:a.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||Lw.getNormalMatrix(e),i=this.coplanarPoint(_x).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cw=0,Vi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cw++}),this.uuid=Ju(),this.name="",this.type="Material",this.blending=el,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bx,this.blendDst=Fx,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=SC,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vd,this.stencilZFail=vd,this.stencilZPass=vd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){Ve(`Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){Ve(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,a){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=a[e.map]||null),e.matcap!==void 0&&(this.matcap=a[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=a[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=a[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=a[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=a[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=a[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=a[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=a[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=a[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=a[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=a[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=a[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=a[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=a[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=a[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=a[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=a[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=a[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=a[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=a[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=a[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=a[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=a[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=a[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=a[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=a[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fi=new B,Mx=new B,nd=new B,id=new B,Eu=class{constructor(e=new B,a=new B(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=Fi.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,a),Fi.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Mx.copy(e).add(a).multiplyScalar(.5),nd.copy(a).sub(e).normalize(),id.copy(this.origin).sub(Mx);let s=e.distanceTo(a)*.5,r=-this.direction.dot(nd),o=id.dot(this.direction),l=-id.dot(nd),u=id.lengthSq(),d=Math.abs(1-r*r),p,c,h,S;if(d>0)if(p=r*l-o,c=r*o-l,S=s*d,p>=0)if(c>=-S)if(c<=S){let M=1/d;p*=M,c*=M,h=p*(p+r*c+2*o)+c*(r*p+c+2*l)+u}else c=s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;else c=-s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;else c<=-S?(p=Math.max(0,-(-r*s+o)),c=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+c*(c+2*l)+u):c<=S?(p=0,c=Math.min(Math.max(-s,-l),s),h=c*(c+2*l)+u):(p=Math.max(0,-(r*s+o)),c=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+c*(c+2*l)+u);else c=r>0?-s:s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Mx).addScaledVector(nd,c),h}intersectSphere(e,a){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,c=this.origin;return u>=0?(n=(e.min.x-c.x)*u,i=(e.max.x-c.x)*u):(n=(e.max.x-c.x)*u,i=(e.min.x-c.x)*u),d>=0?(s=(e.min.y-c.y)*d,r=(e.max.y-c.y)*d):(s=(e.max.y-c.y)*d,r=(e.min.y-c.y)*d),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-c.z)*p,l=(e.max.z-c.z)*p):(o=(e.max.z-c.z)*p,l=(e.min.z-c.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,a,n,i,s){let r=this.origin,o=this.direction,l=o.x,u=o.y,d=o.z,p=e.x-r.x,c=e.y-r.y,h=e.z-r.z,S=a.x-r.x,M=a.y-r.y,g=a.z-r.z,f=n.x-r.x,m=n.y-r.y,y=n.z-r.z,_=Math.abs(l),A=Math.abs(u),T=Math.abs(d),x,L,P,I,N,O,X,R,H,Z,V,oe;if(_>=A&&_>=T?(P=l,O=p,H=S,oe=f,l>=0?(x=u,L=d,I=c,N=h,X=M,R=g,Z=m,V=y):(x=d,L=u,I=h,N=c,X=g,R=M,Z=y,V=m)):A>=T?(P=u,O=c,H=M,oe=m,u>=0?(x=d,L=l,I=h,N=p,X=g,R=S,Z=y,V=f):(x=l,L=d,I=p,N=h,X=S,R=g,Z=f,V=y)):(P=d,O=h,H=g,oe=y,d>=0?(x=l,L=u,I=p,N=c,X=S,R=M,Z=f,V=m):(x=u,L=l,I=c,N=p,X=M,R=S,Z=m,V=f)),P===0)return null;let q=x/P,te=L/P,ne=1/P,Ae=I-q*O,Te=N-te*O,ee=X-q*H,de=R-te*H,Q=Z-q*oe,ye=V-te*oe,ie=Q*de-ye*ee,Ie=Ae*ye-Te*Q,ht=ee*Te-de*Ae;if(i){if(ie<0||Ie<0||ht<0)return null}else if((ie<0||Ie<0||ht<0)&&(ie>0||Ie>0||ht>0))return null;let Re=ie+Ie+ht;if(Re===0)return null;let Qe=ne*(ie*O+Ie*H+ht*oe);return(Re>0?Qe<0:Qe>0)?null:this.at(Qe/Re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ud=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},EL=new gt,Sr=new Eu,sd=new yr,RL=new B,rd=new B,od=new B,ld=new B,Lx=new B,ud=new B,DL=new B,cd=new B,Za=class extends ya{constructor(e=new Ya,a=new Ud){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ud.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let d=o[l],p=s[l];d!==0&&(Lx.fromBufferAttribute(p,e),r?ud.addScaledVector(Lx,d):ud.addScaledVector(Lx.sub(a),d))}a.add(ud)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sd.copy(n.boundingSphere),sd.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!(sd.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(sd,RL)===null||Sr.origin.distanceToSquared(RL)>(e.far-e.near)**2))&&(EL.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(EL),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,Sr)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,c=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let S=0,M=c.length;S<M;S++){let g=c[S],f=r[g.materialIndex],m=Math.max(g.start,h.start),y=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let _=m,A=y;_<A;_+=3){let T=o.getX(_),x=o.getX(_+1),L=o.getX(_+2);i=fd(this,f,e,n,u,d,p,T,x,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let S=Math.max(0,h.start),M=Math.min(o.count,h.start+h.count);for(let g=S,f=M;g<f;g+=3){let m=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);i=fd(this,r,e,n,u,d,p,m,y,_),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let S=0,M=c.length;S<M;S++){let g=c[S],f=r[g.materialIndex],m=Math.max(g.start,h.start),y=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=m,A=y;_<A;_+=3){let T=_,x=_+1,L=_+2;i=fd(this,f,e,n,u,d,p,T,x,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let S=Math.max(0,h.start),M=Math.min(l.count,h.start+h.count);for(let g=S,f=M;g<f;g+=3){let m=g,y=g+1,_=g+2;i=fd(this,r,e,n,u,d,p,m,y,_),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}}};Nd=class extends Xa{constructor(e=null,a=1,n=1,i,s,r,o,l,u=fa,d=fa,p,c){super(null,r,o,l,u,d,i,s,p,c),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vr=new yr,Aw=new qe(.5,.5),dd=new B,fi=class{constructor(e=new On,a=new On,n=new On,i=new On,s=new On,r=new On){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=Cn,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],d=s[4],p=s[5],c=s[6],h=s[7],S=s[8],M=s[9],g=s[10],f=s[11],m=s[12],y=s[13],_=s[14],A=s[15];if(i[0].setComponents(u-r,h-d,f-S,A-m).normalize(),i[1].setComponents(u+r,h+d,f+S,A+m).normalize(),i[2].setComponents(u+o,h+p,f+M,A+y).normalize(),i[3].setComponents(u-o,h-p,f-M,A-y).normalize(),n)i[4].setComponents(l,c,g,_).normalize(),i[5].setComponents(u-l,h-c,f-g,A-_).normalize();else if(i[4].setComponents(u-l,h-c,f-g,A-_).normalize(),a===Cn)i[5].setComponents(u+l,h+c,f+g,A+_).normalize();else if(a===Wo)i[5].setComponents(l,c,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),vr.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let a=Aw.distanceTo(e.center);return vr.radius=.7071067811865476+a,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(dd.x=i.normal.x>0?e.max.x:e.min.x,dd.y=i.normal.y>0?e.max.y:e.min.y,dd.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(dd)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},PL=new gt,Od=class t{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let a=e.cameras,n=this._frustums;for(let i=0;i<a.length;i++){let s=a[i];PL.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new fi),n[i].setFromProjectionMatrix(PL,s.coordinateSystem,s.reversedDepth)}return this._count=a.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsBox(e))return!0;return!1}containsPoint(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let a=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)a[i]===void 0&&(a[i]=new fi),a[i].copy(n[i]);return this._count=e._count,this}clone(){return new t().copy(this)}},_r=class extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bd=new B,Fd=new B,UL=new gt,vu=new Eu,hd=new yr,Cx=new B,NL=new B,Ko=class extends ya{constructor(e=new Ya,a=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let a=e.attributes.position,n=[0];for(let i=1,s=a.count;i<s;i++)Bd.fromBufferAttribute(a,i-1),Fd.fromBufferAttribute(a,i),n[i]=n[i-1],n[i]+=Bd.distanceTo(Fd);e.setAttribute("lineDistance",new Wt(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hd.copy(n.boundingSphere),hd.applyMatrix4(i),hd.radius+=s,e.ray.intersectsSphere(hd)===!1)return;UL.copy(i).invert(),vu.copy(e.ray).applyMatrix4(UL);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){let h=Math.max(0,r.start),S=Math.min(d.count,r.start+r.count);for(let M=h,g=S-1;M<g;M+=u){let f=d.getX(M),m=d.getX(M+1),y=pd(this,e,vu,l,f,m,M);y&&a.push(y)}if(this.isLineLoop){let M=d.getX(S-1),g=d.getX(h),f=pd(this,e,vu,l,M,g,S-1);f&&a.push(f)}}else{let h=Math.max(0,r.start),S=Math.min(c.count,r.start+r.count);for(let M=h,g=S-1;M<g;M+=u){let f=pd(this,e,vu,l,M,M+1,M);f&&a.push(f)}if(this.isLineLoop){let M=pd(this,e,vu,l,S-1,h,S-1);M&&a.push(M)}}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};OL=new B,BL=new B,zd=class extends Ko{constructor(e,a){super(e,a),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let a=e.attributes.position,n=[];for(let i=0,s=a.count;i<s;i+=2)OL.fromBufferAttribute(a,i),BL.fromBufferAttribute(a,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+OL.distanceTo(BL);e.setAttribute("lineDistance",new Wt(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ru=class extends Xa{constructor(e=[],a=Ar,n,i,s,r,o,l,u,d){super(e,a,n,i,s,r,o,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends Xa{constructor(e,a,n=Fn,i,s,r,o=fa,l=fa,u,d=Hi,p=1){if(d!==Hi&&d!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:a,depth:p};super(c,i,s,r,o,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return a.compareFunction=this.compareFunction,a}},Du=class extends qi{constructor(e,a=Fn,n=Ar,i,s,r=fa,o=fa,l,u=Hi){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,a,n,i,s,r,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pu=class extends Xa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ps=class t extends Ya{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],d=[],p=[],c=0,h=0;S("z","y","x",-1,-1,n,a,e,r,s,0),S("z","y","x",1,-1,n,a,-e,r,s,1),S("x","z","y",1,1,e,n,a,i,r,2),S("x","z","y",1,-1,e,n,-a,i,r,3),S("x","y","z",1,-1,e,a,n,i,s,4),S("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(p,2));function S(M,g,f,m,y,_,A,T,x,L,P){let I=_/x,N=A/L,O=_/2,X=A/2,R=T/2,H=x+1,Z=L+1,V=0,oe=0,q=new B;for(let te=0;te<Z;te++){let ne=te*N-X;for(let Ae=0;Ae<H;Ae++){let Te=Ae*I-O;q[M]=Te*m,q[g]=ne*y,q[f]=R,u.push(q.x,q.y,q.z),q[M]=0,q[g]=0,q[f]=T>0?1:-1,d.push(q.x,q.y,q.z),p.push(Ae/x),p.push(1-te/L),V+=1}}for(let te=0;te<L;te++)for(let ne=0;ne<x;ne++){let Ae=c+ne+H*te,Te=c+ne+H*(te+1),ee=c+(ne+1)+H*(te+1),de=c+(ne+1)+H*te;l.push(Ae,Te,de),l.push(Te,ee,de),oe+=6}o.addGroup(h,oe,P),h+=oe,c+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Uu=class t extends Ya{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let d=[],p=[],c=[],h=[],S=0,M=[],g=n/2,f=0;m(),r===!1&&(e>0&&y(!0),a>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2));function m(){let _=new B,A=new B,T=0,x=(a-e)/n;for(let L=0;L<=s;L++){let P=[],I=L/s,N=I*(a-e)+e;for(let O=0;O<=i;O++){let X=O/i,R=X*l+o,H=Math.sin(R),Z=Math.cos(R);A.x=N*H,A.y=-I*n+g,A.z=N*Z,p.push(A.x,A.y,A.z),_.set(H,x,Z).normalize(),c.push(_.x,_.y,_.z),h.push(X,1-I),P.push(S++)}M.push(P)}for(let L=0;L<i;L++)for(let P=0;P<s;P++){let I=M[P][L],N=M[P+1][L],O=M[P+1][L+1],X=M[P][L+1];(e>0||P!==0)&&(d.push(I,N,X),T+=3),(a>0||P!==s-1)&&(d.push(N,O,X),T+=3)}u.addGroup(f,T,0),f+=T}function y(_){let A=S,T=new qe,x=new B,L=0,P=_===!0?e:a,I=_===!0?1:-1;for(let O=1;O<=i;O++)p.push(0,g*I,0),c.push(0,I,0),h.push(.5,.5),S++;let N=S;for(let O=0;O<=i;O++){let R=O/i*l+o,H=Math.cos(R),Z=Math.sin(R);x.x=P*Z,x.y=g*I,x.z=P*H,p.push(x.x,x.y,x.z),c.push(0,I,0),T.x=H*.5+.5,T.y=Z*.5*I+.5,h.push(T.x,T.y),S++}for(let O=0;O<i;O++){let X=A+O,R=N+O;_===!0?d.push(R,R+1,X):d.push(R+1,R,X),L+=3}u.addGroup(f,L,_===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nu=class t extends Ya{constructor(e=[new qe(0,-.5),new qe(.5,0),new qe(0,.5)],a=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:a,phiStart:n,phiLength:i},a=Math.floor(a),i=dt(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],u=[],d=1/a,p=new B,c=new qe,h=new B,S=new B,M=new B,g=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:g=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,h.x=f*1,h.y=-g,h.z=f*0,M.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:g=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,h.x=f*1,h.y=-g,h.z=f*0,S.copy(h),h.x+=M.x,h.y+=M.y,h.z+=M.z,h.normalize(),l.push(h.x,h.y,h.z),M.copy(S)}for(let m=0;m<=a;m++){let y=n+m*d*i,_=Math.sin(y),A=Math.cos(y);for(let T=0;T<=e.length-1;T++){p.x=e[T].x*_,p.y=e[T].y,p.z=e[T].x*A,r.push(p.x,p.y,p.z),c.x=m/a,c.y=T/(e.length-1),o.push(c.x,c.y);let x=l[3*T+0]*_,L=l[3*T+1],P=l[3*T+0]*A;u.push(x,L,P)}}for(let m=0;m<a;m++)for(let y=0;y<e.length-1;y++){let _=y+m*e.length,A=_,T=_+e.length,x=_+e.length+1,L=_+1;s.push(A,T,L),s.push(x,L,T)}this.setIndex(s),this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}},Ou=class t extends Ya{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,d=l+1,p=e/o,c=a/l,h=[],S=[],M=[],g=[];for(let f=0;f<d;f++){let m=f*c-r;for(let y=0;y<u;y++){let _=y*p-s;S.push(_,-m,0),M.push(0,0,1),g.push(y/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){let y=m+u*f,_=m+u*(f+1),A=m+1+u*(f+1),T=m+1+u*f;h.push(y,_,T),h.push(_,A,T)}this.setIndex(h),this.setAttribute("position",new Wt(S,3)),this.setAttribute("normal",new Wt(M,3)),this.setAttribute("uv",new Wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};RC={clone:Ir,merge:Ia},Iw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ww=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iw,this.fragmentShader=ww,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Tw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}fromJSON(e,a){if(super.fromJSON(e,a),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=a[i.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new We().fromArray(i.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},kd=class extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bu=class extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hd=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gd=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Us=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vd=class extends Us{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tx,endingEnd:Tx}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ix:s=e,o=2*a-n;break;case wx:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ix:r=e,l=2*n-a;break;case wx:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,d=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*d,this._offsetNext=r*d}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=this._offsetPrev,p=this._offsetNext,c=this._weightPrev,h=this._weightNext,S=(n-a)/(i-a),M=S*S,g=M*S,f=-c*g+2*c*M-c*S,m=(1+c)*g+(-1.5-2*c)*M+(-.5+c)*S+1,y=(-1-h)*g+(1.5+h)*M+.5*S,_=h*g-h*M;for(let A=0;A!==o;++A)s[A]=f*r[d+A]+m*r[u+A]+y*r[l+A]+_*r[p+A];return s}},qd=class extends Us{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=(n-a)/(i-a),p=1-d;for(let c=0;c!==o;++c)s[c]=r[u+c]*p+r[l+c]*d;return s}},Wd=class extends Us{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Xd=class extends Us{interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let S=(n-a)/(i-a),M=1-S;for(let g=0;g!==o;++g)s[g]=r[u+g]*M+r[l+g]*S;return s}let c=o*2,h=e-1;for(let S=0;S!==o;++S){let M=r[u+S],g=r[l+S],f=h*c+S*2,m=p[f],y=p[f+1],_=e*c+S*2,A=d[_],T=d[_+1],x=Rw(n,a,m,A,i);s[S]=DC(x,M,y,T,g)}return s}};dn=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(a,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),md(e.settings)&&(n.settings={inTangents:ko(e.settings.inTangents,Array),outTangents:ko(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let a=new Xd(this.times,this.values,this.getValueSize(),e);return this.settings&&(a.inTangents=this.settings.inTangents,a.outTangents=this.settings.outTangents),a}setInterpolation(e){let a;switch(e){case _u:a=this.InterpolantFactoryMethodDiscrete;break;case wd:a=this.InterpolantFactoryMethodLinear;break;case Sd:a=this.InterpolantFactoryMethodSmooth;break;case Ax:a=this.InterpolantFactoryMethodBezier;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _u;case this.InterpolantFactoryMethodLinear:return wd;case this.InterpolantFactoryMethodSmooth:return Sd;case this.InterpolantFactoryMethodBezier:return Ax}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e;md(this.settings)&&(zL(this.settings.inTangents,e),zL(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e;md(this.settings)&&(kL(this.settings.inTangents,e),kL(this.settings.outTangents,e))}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&sw(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){Ke("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sd,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],d=e[o+1];if(u!==d&&(o!==1||u!==e[0]))if(i)l=!0;else{let p=o*n,c=p-n,h=p+n;for(let S=0;S!==n;++S){let M=a[p+S];if(M!==a[c+S]||M!==a[h+S]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,c=r*n;for(let h=0;h!==n;++h)a[c+h]=a[p+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,md(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=wd;Ns=class extends dn{constructor(e,a,n){super(e,a,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=_u;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;Yd=class extends dn{constructor(e,a,n,i){super(e,a,n,i)}};Yd.prototype.ValueTypeName="color";Zd=class extends dn{constructor(e,a,n,i){super(e,a,n,i)}};Zd.prototype.ValueTypeName="number";Kd=class extends Us{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let d=u+o;u!==d;u+=4)ci.slerpFlat(s,0,r,u-o,r,u,l);return s}},Fu=class extends dn{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Kd(this.times,this.values,this.getValueSize(),e)}};Fu.prototype.ValueTypeName="quaternion";Fu.prototype.InterpolantFactoryMethodSmooth=void 0;Os=class extends dn{constructor(e,a,n){super(e,a,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=_u;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;Jd=class extends dn{constructor(e,a,n,i){super(e,a,n,i)}};Jd.prototype.ValueTypeName="vector";Qd=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,s===!1&&i.onStart!==void 0&&i.onStart(d,r,o),s=!0},this.itemEnd=function(d){r++,i.onProgress!==void 0&&i.onProgress(d,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);return p!==-1&&u.splice(p,2),this},this.getHandler=function(d){for(let p=0,c=u.length;p<c;p+=2){let h=u[p],S=u[p+1];if(h.global&&(h.lastIndex=0),h.test(d))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},PC=new Qd,jd=class{constructor(e){this.manager=e!==void 0?e:PC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jd.DEFAULT_MATERIAL_NAME="__DEFAULT";zu=class extends ya{static registerNode(e){this.prototype._lightNode=e}constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=a}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,a}},bx=new gt,HL=new B,GL=new B,$d=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Ka,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera;HL.setFromMatrixPosition(e.matrixWorld),a.position.copy(HL),GL.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(GL),a.updateMatrixWorld(),this._updateMatrix(a,this.matrix,this._frustum)}_updateMatrix(e,a,n,i){bx.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bx,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===Wo||e.reversedDepth?a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),a.multiply(bx)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gd=new B,xd=new ci,ri=new B,Mr=class extends ya{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gd,xd,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gd,xd,ri.set(1,1,1)).invert()}updateWorldMatrix(e,a,n=!1){super.updateWorldMatrix(e,a,n),this.matrixWorld.decompose(gd,xd,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gd,xd,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new B,VL=new qe,qL=new qe,cn=class extends Mr{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=Ed*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nx*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ed*2*Math.atan(Math.tan(nx*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,a){return this.getViewBounds(e,VL,qL),a.subVectors(qL,VL)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(nx*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},Lr=class extends Mr{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},Ex=class extends $d{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jo=class extends zu{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ya.DEFAULT_UP),this.updateMatrix(),this.target=new ya,this.shadow=new Ex}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.shadow=this.shadow.toJSON(),a.object.target=this.target.uuid,a}},ku=class extends zu{constructor(e,a){super(e,a),this.isAmbientLight=!0,this.type="AmbientLight"}},Ho=-90,Go=1,Qo=class extends ya{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(Ho,Go,e,a);i.layers=this.layers,this.add(i);let s=new cn(Ho,Go,e,a);s.layers=this.layers,this.add(s);let r=new cn(Ho,Go,e,a);r.layers=this.layers,this.add(r);let o=new cn(Ho,Go,e,a);o.layers=this.layers,this.add(o);let l=new cn(Ho,Go,e,a);l.layers=this.layers,this.add(l);let u=new cn(Ho,Go,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,d]=this.children,p=e.getRenderTarget(),c=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,r),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,u),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,d),e.setRenderTarget(p,c,h),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},eh=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},o0="\\[\\]\\.:\\/",Dw=new RegExp("["+o0+"]","g"),l0="[^"+o0+"]",Pw="[^"+o0.replace("\\.","")+"]",Uw=/((?:WC+[\/:])*)/.source.replace("WC",l0),Nw=/(WCOD+)?/.source.replace("WCOD",Pw),Ow=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",l0),Bw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",l0),Fw=new RegExp("^"+Uw+Nw+Ow+Bw+"$"),zw=["material","materials","bones","map"],Rx=class{constructor(e,a,n){let i=n||Ot.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Ot=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dw,"")}static parseTrackName(e){let a=Fw.exec(e);if(a===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);zw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;Ke("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Rx;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];IP=new Float32Array(1),Dx=class{static{this.prototype.isMatrix2=!0}constructor(e,a,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,a,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,a=0){for(let n=0;n<4;n++)this.elements[n]=e[n+a];return this}set(e,a,n,i){let s=this.elements;return s[0]=e,s[2]=a,s[1]=n,s[3]=i,this}},WL=new qe,jo=class{constructor(e=new qe(1/0,1/0),a=new qe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=WL.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,WL).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hu=class extends zd{constructor(e=10,a=10,n=4473924,i=8947848){n=new Xe(n),i=new Xe(i);let s=a/2,r=e/a,o=e/2,l=[],u=[];for(let c=0,h=0,S=-o;c<=a;c++,S+=r){l.push(-o,0,S,o,0,S),l.push(S,0,-o,S,0,o);let M=c===s?n:i;M.toArray(u,h),h+=3,M.toArray(u,h),h+=3,M.toArray(u,h),h+=3,M.toArray(u,h),h+=3}let d=new Ya;d.setAttribute("position",new Wt(l,3)),d.setAttribute("color",new Wt(u,3));let p=new _r({vertexColors:!0,toneMapped:!1});super(d,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function tb(){let t=null,e=!1,a=null,n=null;function i(s,r){n=t.requestAnimationFrame(i),a(s,r)}return{start:function(){e!==!0&&a!==null&&t!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function Gw(t){let e=new WeakMap;function a(o,l){let u=o.array,d=o.usage,p=u.byteLength,c=t.createBuffer();t.bindBuffer(l,c),t.bufferData(l,u,d),o.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let d=l.array,p=l.updateRanges;if(t.bindBuffer(u,o),p.length===0)t.bufferSubData(u,0,d);else{p.sort((h,S)=>h.start-S.start);let c=0;for(let h=1;h<p.length;h++){let S=p[c],M=p[h];M.start<=S.start+S.count+1?S.count=Math.max(S.count,M.start+M.count-S.start):(++c,p[c]=M)}p.length=c+1;for(let h=0,S=p.length;h<S;h++){let M=p[h];t.bufferSubData(u,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}function LR(t,e,a,n,i,s){let r=new Xe(0),o=i===!0?0:1,l,u,d=null,p=0,c=null;function h(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){let _=m.backgroundBlurriness>0;y=e.get(y,_)}return y}function S(m){let y=!1,_=h(m);_===null?g(r,o):_&&_.isColor&&(g(_,1),y=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?a.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(m,y){let _=h(y);_&&_.isCubeTexture?(u===void 0&&(u=new Za(new Ps(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Ir(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(MR.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ab),u.material.toneMapped=ft.getTransfer(_.colorSpace)!==Mt,(d!==_||p!==_.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,d=_,p=_.version,c=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Za(new Ou(2,2),new di({name:"BackgroundMaterial",uniforms:Ir(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||p!==_.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,d=_,p=_.version,c=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,y){m.getRGB(Gh,r0(t)),a.buffers.color.setClear(Gh.r,Gh.g,Gh.b,y,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,y=1){r.set(m),o=y,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:S,addToRenderList:M,dispose:f}}function CR(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,r=!1;function o(N,O,X,R,H){let Z=!1,V=p(N,R,X,O);s!==V&&(s=V,u(s.object)),Z=h(N,R,X,H),Z&&S(N,R,X,H),H!==null&&e.update(H,t.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,_(N,O,X,R),H!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return t.createVertexArray()}function u(N){return t.bindVertexArray(N)}function d(N){return t.deleteVertexArray(N)}function p(N,O,X,R){let H=R.wireframe===!0,Z=n[O.id];Z===void 0&&(Z={},n[O.id]=Z);let V=N.isInstancedMesh===!0?N.id:0,oe=Z[V];oe===void 0&&(oe={},Z[V]=oe);let q=oe[X.id];q===void 0&&(q={},oe[X.id]=q);let te=q[H];return te===void 0&&(te=c(l()),q[H]=te),te}function c(N){let O=[],X=[],R=[];for(let H=0;H<a;H++)O[H]=0,X[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:R,object:N,attributes:{},index:null}}function h(N,O,X,R){let H=s.attributes,Z=O.attributes,V=0,oe=X.getAttributes();for(let q in oe)if(oe[q].location>=0){let ne=H[q],Ae=Z[q];if(Ae===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),ne===void 0||ne.attribute!==Ae||Ae&&ne.data!==Ae.data)return!0;V++}return s.attributesNum!==V||s.index!==R}function S(N,O,X,R){let H={},Z=O.attributes,V=0,oe=X.getAttributes();for(let q in oe)if(oe[q].location>=0){let ne=Z[q];ne===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor));let Ae={};Ae.attribute=ne,ne&&ne.data&&(Ae.data=ne.data),H[q]=Ae,V++}s.attributes=H,s.attributesNum=V,s.index=R}function M(){let N=s.newAttributes;for(let O=0,X=N.length;O<X;O++)N[O]=0}function g(N){f(N,0)}function f(N,O){let X=s.newAttributes,R=s.enabledAttributes,H=s.attributeDivisors;X[N]=1,R[N]===0&&(t.enableVertexAttribArray(N),R[N]=1),H[N]!==O&&(t.vertexAttribDivisor(N,O),H[N]=O)}function m(){let N=s.newAttributes,O=s.enabledAttributes;for(let X=0,R=O.length;X<R;X++)O[X]!==N[X]&&(t.disableVertexAttribArray(X),O[X]=0)}function y(N,O,X,R,H,Z,V){V===!0?t.vertexAttribIPointer(N,O,X,H,Z):t.vertexAttribPointer(N,O,X,R,H,Z)}function _(N,O,X,R){M();let H=R.attributes,Z=X.getAttributes(),V=O.defaultAttributeValues;for(let oe in Z){let q=Z[oe];if(q.location>=0){let te=H[oe];if(te===void 0&&(oe==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),oe==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),te!==void 0){let ne=te.normalized,Ae=te.itemSize,Te=e.get(te);if(Te===void 0)continue;let ee=Te.buffer,de=Te.type,Q=Te.bytesPerElement,ye=de===t.INT||de===t.UNSIGNED_INT||te.gpuType===sh;if(te.isInterleavedBufferAttribute){let ie=te.data,Ie=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ht=te.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Re=0;Re<q.locationSize;Re++)f(q.location+Re,ie.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<q.locationSize;Re++)g(q.location+Re);t.bindBuffer(t.ARRAY_BUFFER,ee);for(let Re=0;Re<q.locationSize;Re++)y(q.location+Re,Ae/q.locationSize,de,ne,Ie*Q,(ht+Ae/q.locationSize*Re)*Q,ye)}else{if(te.isInstancedBufferAttribute){for(let ie=0;ie<q.locationSize;ie++)f(q.location+ie,te.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ie=0;ie<q.locationSize;ie++)g(q.location+ie);t.bindBuffer(t.ARRAY_BUFFER,ee);for(let ie=0;ie<q.locationSize;ie++)y(q.location+ie,Ae/q.locationSize,de,ne,Ae*Q,Ae/q.locationSize*ie*Q,ye)}}else if(V!==void 0){let ne=V[oe];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(q.location,ne);break;case 3:t.vertexAttrib3fv(q.location,ne);break;case 4:t.vertexAttrib4fv(q.location,ne);break;default:t.vertexAttrib1fv(q.location,ne)}}}}m()}function A(){P();for(let N in n){let O=n[N];for(let X in O){let R=O[X];for(let H in R){let Z=R[H];for(let V in Z)d(Z[V].object),delete Z[V];delete R[H]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let X in O){let R=O[X];for(let H in R){let Z=R[H];for(let V in Z)d(Z[V].object),delete Z[V];delete R[H]}}delete n[N.id]}function x(N){for(let O in n){let X=n[O];for(let R in X){let H=X[R];if(H[N.id]===void 0)continue;let Z=H[N.id];for(let V in Z)d(Z[V].object),delete Z[V];delete H[N.id]}}}function L(N){for(let O in n){let X=n[O],R=N.isInstancedMesh===!0?N.id:0,H=X[R];if(H!==void 0){for(let Z in H){let V=H[Z];for(let oe in V)d(V[oe].object),delete V[oe];delete H[Z]}delete X[R],Object.keys(X).length===0&&delete n[O]}}}function P(){I(),r=!0,s!==i&&(s=i,u(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:L,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function bR(t,e,a){let n;function i(l){n=l}function s(l,u){t.drawArrays(n,l,u),a.update(u,n,1)}function r(l,u,d){d!==0&&(t.drawArraysInstanced(n,l,u,d),a.update(u,n,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let c=0;for(let h=0;h<d;h++)c+=u[h];a.update(c,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function AR(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(x){return!(x!==Hn&&n.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let L=x===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ka&&x!==zn&&!L&&n.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",d=l(u);d!==u&&(Ve("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let p=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=a.logarithmicDepthBuffer===!0&&p===!1;a.reversedDepthBuffer===!0&&p===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&p===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:S,maxTextureSize:M,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:_,maxSamples:A,samples:T}}function TR(t){let e=this,a=null,n=0,i=!1,s=!1,r=new On,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){let h=p.length!==0||c||n!==0||i;return i=c,n=p.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,c){a=d(p,c,0)},this.setState=function(p,c,h){let S=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,f=t.get(p);if(!i||S===null||S.length===0||s&&!g)s?d(null):u();else{let m=s?0:n,y=m*4,_=f.clippingState||null;l.value=_,_=d(S,c,y,h);for(let A=0;A!==y;++A)_[A]=a[A];f.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,c,h,S){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,S!==!0||g===null){let f=h+M*4,m=c.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,_=h;y!==M;++y,_+=4)r.copy(p[y]).applyMatrix4(m,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function NC(t,e,a){return new $u(t,{minFilter:Wi,generateMipmaps:e,type:kn,colorSpace:Mu,depthBuffer:a})}function tc(t,e,a){return new di({name:t,uniforms:e,vertexShader:at.cube_vert,fragmentShader:a,side:Ba,blending:Cr,depthTest:!1,depthWrite:!1})}function PR(){return tc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nb}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function UR(){return tc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ib}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function NR(){return tc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wR}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function OC(){return tc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function BC(){return tc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function OR(t){let e=new WeakMap,a=new WeakMap,n=null;function i(c,h=!1){return c==null?null:h?r(c):s(c)}function s(c){if(c&&c.isTexture){let h=c.mapping;if(h===ah||h===nh)if(e.has(c)){let S=e.get(c).texture;return o(S,c.mapping)}else{let S=c.image;if(S&&S.height>0){let M=new $u(S.height);return M.fromEquirectangularTexture(t,c),e.set(c,M),c.addEventListener("dispose",u),o(M.texture,c.mapping)}else return null}}return c}function r(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,S=h===ah||h===nh,M=h===Ar||h===tl;if(S||M){let g=a.get(c),f=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new qh(t)),g=S?n.fromEquirectangular(c,g):n.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,a.set(c,g),g.texture;if(g!==void 0)return g.texture;{let m=c.image;return S&&m&&m.height>0||M&&m&&l(m)?(n===null&&(n=new qh(t)),g=S?n.fromEquirectangular(c):n.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,a.set(c,g),c.addEventListener("dispose",d),g.texture):null}}}return c}function o(c,h){return h===ah?c.mapping=Ar:h===nh&&(c.mapping=tl),c}function l(c){let h=0,S=6;for(let M=0;M<S;M++)c[M]!==void 0&&h++;return h===S}function u(c){let h=c.target;h.removeEventListener("dispose",u);let S=e.get(h);S!==void 0&&(e.delete(h),S.dispose())}function d(c){let h=c.target;h.removeEventListener("dispose",d);let S=a.get(h);S!==void 0&&(a.delete(h),S.dispose())}function p(){e=new WeakMap,a=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function BR(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i=t.getExtension(n);return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&yu("WebGLRenderer: "+n+" extension not supported."),i}}}function FR(t,e,a,n){let i={},s=new WeakMap,r=new FinalizationRegistry(S=>delete i[S]);function o(S){l(S.target)}function l(S){S.index!==null&&e.remove(S.index);for(let g in S.attributes)e.remove(S.attributes[g]);S.removeEventListener("dispose",o),delete i[S.id],r.unregister(S);let M=s.get(S);M&&(e.remove(M),s.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,a.memory.geometries--}function u(S,M){return i[M.id]!==void 0||(M.addEventListener("dispose",o),i[M.id]=new WeakRef(M),r.register(M,M.id,M),a.memory.geometries++),M}function d(S){let M=S.attributes;for(let g in M)e.update(M[g],t.ARRAY_BUFFER)}function p(S){let M=S.index,g=S.attributes.position,f=0;if(g===void 0)return;let m=M!==null?M.array.length:g.array.length/3-1,y=g.count>=65535?wu:Iu,_=new y(Math.ceil(m/3)*6,1),A=_.array;if(M!==null){let x=M.array;f=M.version;for(let L=0,P=0;L<m;L+=3){let I=x[L+0],N=x[L+1],O=x[L+2];A[P++]=I,A[P++]=N,A[P++]=N,A[P++]=O,A[P++]=O,A[P++]=I}}else{f=g.version;for(let x=0,L=0;x<m;x+=3){let P=x+0,I=x+1,N=x+2;A[L++]=P,A[L++]=I,A[L++]=I,A[L++]=N,A[L++]=N,A[L++]=P}}_.version=f;let T=s.get(S);T&&e.remove(T),s.set(S,_)}function c(S){let M=s.get(S);if(M){let g=S.index;g!==null&&M.version<g.version&&p(S)}else p(S);return s.get(S)}function h(){for(let S in i){let M=i[S].deref();M!==void 0&&l(M)}}return{get:u,update:d,getWireframeAttribute:c,dispose:h}}function zR(t,e,a){let n;function i(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,c){t.drawElements(n,c,s,p*r),a.update(c,n,1)}function u(p,c,h){h!==0&&(t.drawElementsInstanced(n,c,s,p*r,h),a.update(c,n,h))}function d(p,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,s,p,0,h);let M=0;for(let g=0;g<h;g++)M+=c[g];a.update(M,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function kR(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:Ke("WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function HR(t,e,a){let n=new WeakMap,i=new xt;function s(r,o,l){let u=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,c=n.get(o);if(c===void 0||c.count!==p){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};c!==void 0&&c.texture.dispose();let h=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],y=0;h===!0&&(y=1),S===!0&&(y=2),M===!0&&(y=3);let _=o.attributes.position.count*y,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*A*4*p),x=new bu(T,_,A,p);x.type=zn,x.needsUpdate=!0;let L=y*4;for(let I=0;I<p;I++){let N=g[I],O=f[I],X=m[I],R=_*A*4*I;for(let H=0;H<N.count;H++){let Z=H*L;h===!0&&(i.fromBufferAttribute(N,H),T[R+Z+0]=i.x,T[R+Z+1]=i.y,T[R+Z+2]=i.z,T[R+Z+3]=0),S===!0&&(i.fromBufferAttribute(O,H),T[R+Z+4]=i.x,T[R+Z+5]=i.y,T[R+Z+6]=i.z,T[R+Z+7]=0),M===!0&&(i.fromBufferAttribute(X,H),T[R+Z+8]=i.x,T[R+Z+9]=i.y,T[R+Z+10]=i.z,T[R+Z+11]=X.itemSize===4?i.w:1)}}c={count:p,texture:x,size:new qe(_,A)},n.set(o,c),o.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let h=0;for(let M=0;M<u.length;M++)h+=u[M];let S=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",S),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function GR(t,e,a,n,i){let s=new WeakMap;function r(u){let d=i.render.frame,p=u.geometry,c=e.get(u,p);if(s.get(c)!==d&&(e.update(c),s.set(c,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==d&&(a.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&a.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){let h=u.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return c}function o(){s=new WeakMap}function l(u){let d=u.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),a.remove(d.instanceMatrix),d.instanceColor!==null&&a.remove(d.instanceColor)}return{update:r,dispose:o}}function qR(t,e,a,n,i,s){let r=new fn(e,a,{type:t,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,d=new Ya;d.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let p=new kd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Za(d,p),h=new Lr(-1,1,1,-1,0,1),S=null,M=null,g=!1,f,m=null,y=[],_=!1;this.setSize=function(A,T){r.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<y.length;x++){let L=y[x];L.setSize&&L.setSize(A,T)}},this.setEffects=function(A){y=A,_=y.length>0&&y[0].isRenderPass===!0;let T=r.width,x=r.height;y.length>0&&o===null&&(o=new fn(T,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(T,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&y.some(P=>P.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&u===null&&(u=new qi(T,x),s===!0&&(u.format=Xi,u.type=Tr)),r.dispose(),r.depthTexture=L?u:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let P=0;P<y.length;P++){let I=y[P];I.setSize&&I.setSize(T,x),L&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(u)}},this.begin=function(A,T){if(g||A.toneMapping===hi&&y.length===0)return!1;if(m=T,T!==null){let x=T.width,L=T.height;(r.width!==x||r.height!==L)&&this.setSize(x,L)}return _===!1&&A.setRenderTarget(r),f=A.toneMapping,A.toneMapping=hi,!0},this.hasRenderPass=function(){return _},this.end=function(A,T){A.toneMapping=f,g=!0;let x=r,L=o;for(let P=0;P<y.length;P++){let I=y[P];I.enabled!==!1&&(I.render(A,L,x,T),I.needsSwap!==!1&&(x=L,L=L===o?l:o))}if(S!==A.outputColorSpace||M!==A.toneMapping){S=A.outputColorSpace,M=A.toneMapping,p.defines={},ft.getTransfer(S)===Mt&&(p.defines.SRGB_TRANSFER="");let P=VR[M];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(m),A.render(c,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}function il(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=FC[i];if(s===void 0&&(s=new Float32Array(i),FC[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function na(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function ia(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Wh(t,e){let a=zC[e];a===void 0&&(a=new Int32Array(e),zC[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function WR(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function XR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(na(a,e))return;t.uniform2fv(this.addr,e),ia(a,e)}}function YR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(na(a,e))return;t.uniform3fv(this.addr,e),ia(a,e)}}function ZR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(na(a,e))return;t.uniform4fv(this.addr,e),ia(a,e)}}function KR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(na(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),ia(a,e)}else{if(na(a,n))return;GC.set(n),t.uniformMatrix2fv(this.addr,!1,GC),ia(a,n)}}function JR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(na(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),ia(a,e)}else{if(na(a,n))return;HC.set(n),t.uniformMatrix3fv(this.addr,!1,HC),ia(a,n)}}function QR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(na(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),ia(a,e)}else{if(na(a,n))return;kC.set(n),t.uniformMatrix4fv(this.addr,!1,kC),ia(a,n)}}function jR(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function $R(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(na(a,e))return;t.uniform2iv(this.addr,e),ia(a,e)}}function eD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(na(a,e))return;t.uniform3iv(this.addr,e),ia(a,e)}}function tD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(na(a,e))return;t.uniform4iv(this.addr,e),ia(a,e)}}function aD(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function nD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(na(a,e))return;t.uniform2uiv(this.addr,e),ia(a,e)}}function iD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(na(a,e))return;t.uniform3uiv(this.addr,e),ia(a,e)}}function sD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(na(a,e))return;t.uniform4uiv(this.addr,e),ia(a,e)}}function Xh(t){return t.version===0&&(t.compareFunction=a0,t.needsUpdate=!0),t}function rD(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?s=Xh(rb):s=sb,a.setTexture2D(e||s,i)}function oD(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||ub,i)}function lD(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Xh(ob):s=cb,a.setTextureCube(e||s,i)}function uD(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||lb,i)}function cD(t){switch(t){case 5126:return WR;case 35664:return XR;case 35665:return YR;case 35666:return ZR;case 35674:return KR;case 35675:return JR;case 35676:return QR;case 5124:case 35670:return jR;case 35667:case 35671:return $R;case 35668:case 35672:return eD;case 35669:case 35673:return tD;case 5125:return aD;case 36294:return nD;case 36295:return iD;case 36296:return sD;case 35678:case 36198:case 36298:case 36306:case 35682:return rD;case 35679:case 36299:case 36307:return oD;case 35680:case 36300:case 36308:case 36293:return lD;case 36289:case 36303:case 36311:case 36292:return uD}}function fD(t,e){t.uniform1fv(this.addr,e)}function dD(t,e){let a=il(e,this.size,2);t.uniform2fv(this.addr,a)}function hD(t,e){let a=il(e,this.size,3);t.uniform3fv(this.addr,a)}function pD(t,e){let a=il(e,this.size,4);t.uniform4fv(this.addr,a)}function mD(t,e){let a=il(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function gD(t,e){let a=il(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function xD(t,e){let a=il(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function SD(t,e){t.uniform1iv(this.addr,e)}function vD(t,e){t.uniform2iv(this.addr,e)}function yD(t,e){t.uniform3iv(this.addr,e)}function _D(t,e){t.uniform4iv(this.addr,e)}function MD(t,e){t.uniform1uiv(this.addr,e)}function LD(t,e){t.uniform2uiv(this.addr,e)}function CD(t,e){t.uniform3uiv(this.addr,e)}function bD(t,e){t.uniform4uiv(this.addr,e)}function AD(t,e,a){let n=this.cache,i=e.length,s=Wh(a,i);na(n,s)||(t.uniform1iv(this.addr,s),ia(n,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=Xh(rb):r=sb;for(let o=0;o!==i;++o)a.setTexture2D(e[o]||r,s[o])}function TD(t,e,a){let n=this.cache,i=e.length,s=Wh(a,i);na(n,s)||(t.uniform1iv(this.addr,s),ia(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||ub,s[r])}function ID(t,e,a){let n=this.cache,i=e.length,s=Wh(a,i);na(n,s)||(t.uniform1iv(this.addr,s),ia(n,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Xh(ob):r=cb;for(let o=0;o!==i;++o)a.setTextureCube(e[o]||r,s[o])}function wD(t,e,a){let n=this.cache,i=e.length,s=Wh(a,i);na(n,s)||(t.uniform1iv(this.addr,s),ia(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||lb,s[r])}function ED(t){switch(t){case 5126:return fD;case 35664:return dD;case 35665:return hD;case 35666:return pD;case 35674:return mD;case 35675:return gD;case 35676:return xD;case 5124:case 35670:return SD;case 35667:case 35671:return vD;case 35668:case 35672:return yD;case 35669:case 35673:return _D;case 5125:return MD;case 36294:return LD;case 36295:return CD;case 36296:return bD;case 35678:case 36198:case 36298:case 36306:case 35682:return AD;case 35679:case 36299:case 36307:return TD;case 35680:case 36300:case 36308:case 36293:return ID;case 36289:case 36303:case 36311:case 36292:return wD}}function VC(t,e){t.seq.push(e),t.map[e.id]=e}function RD(t,e,a){let n=t.name,i=n.length;for(f0.lastIndex=0;;){let s=f0.exec(n),r=f0.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){VC(a,u===void 0?new h0(o,t,e):new p0(o,t,e));break}else{let p=a.map[o];p===void 0&&(p=new m0(o),VC(a,p)),a=p}}}function qC(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}function UD(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}function ND(t){ft._getMatrix(WC,ft.workingColorSpace,t);let e=`mat3( ${WC.elements.map(a=>a.toFixed(4))} )`;switch(ft.getTransfer(t)){case Lu:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function XC(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+UD(t.getShaderSource(e),o)}else return s}function OD(t,e){let a=ND(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function FD(t,e){let a=BD[e];return a===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}function zD(){ft.getLuminanceCoefficients(Vh);let t=Vh.x.toFixed(4),e=Vh.y.toFixed(4),a=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kD(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ju).join(`
`)}function HD(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function GD(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function ju(t){return t!==""}function YC(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ZC(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function g0(t){return t.replace(VD,qD)}function qD(t,e){let a=at[e];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return g0(a)}function KC(t){return t.replace(WD,XD)}function XD(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function JC(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ZD(t){return YD[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function JD(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":KD[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}function jD(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":QD[t.combine]||"ENVMAP_BLENDING_NONE"}function $D(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=ZD(a),u=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=JD(a),p=jD(a),c=kD(a),h=HD(s),S=i.createProgram(),M,g,f=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(M=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(ju).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(ju).join(`
`),g.length>0&&(g+=`
`)):(M=[JC(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+d:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ju).join(`
`),g=[JC(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+d:"",a.envMap?"#define "+p:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==hi?"#define TONE_MAPPING":"",a.toneMapping!==hi?at.tonemapping_pars_fragment:"",a.toneMapping!==hi?FD("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,OD("linearToOutputTexel",a.outputColorSpace),zD(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ju).join(`
`)),r=g0(r),r=YC(r,a),r=ZC(r,a),o=g0(o),o=YC(o,a),o=ZC(o,a),r=KC(r),o=KC(o),a.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",a.glslVersion===n0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===n0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=f+M+r,y=f+g+o,_=qC(i,i.VERTEX_SHADER,m),A=qC(i,i.FRAGMENT_SHADER,y);i.attachShader(S,_),i.attachShader(S,A),a.index0AttributeName!==void 0?i.bindAttribLocation(S,0,a.index0AttributeName):a.hasPositionAttribute===!0&&i.bindAttribLocation(S,0,"position"),i.linkProgram(S);function T(I){if(t.debug.checkShaderErrors){let N=i.getProgramInfoLog(S)||"",O=i.getShaderInfoLog(_)||"",X=i.getShaderInfoLog(A)||"",R=N.trim(),H=O.trim(),Z=X.trim(),V=!0,oe=!0;if(i.getProgramParameter(S,i.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,S,_,A);else{let q=XC(i,_,"vertex"),te=XC(i,A,"fragment");Ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(S,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+q+`
`+te)}else R!==""?Ve("WebGLProgram: Program Info Log:",R):(H===""||Z==="")&&(oe=!1);oe&&(I.diagnostics={runnable:V,programLog:R,vertexShader:{log:H,prefix:M},fragmentShader:{log:Z,prefix:g}})}i.deleteShader(_),i.deleteShader(A),x=new nl(i,S),L=GD(i,S)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let L;this.getAttributes=function(){return L===void 0&&T(this),L};let P=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(S,DD)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(S),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=PD++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=_,this.fragmentShader=A,this}function t2(t){return t===Fs||t===Zu||t===Ku}function a2(t,e,a,n,i,s){let r=new Au,o=new x0,l=new Set,u=[],d=new Map,p=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function S(x,L,P,I,N,O){let X=I.fog,R=N.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,Z),oe=c[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let te=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ne=te!==void 0?te.length:0,Ae=0;R.morphAttributes.position!==void 0&&(Ae=1),R.morphAttributes.normal!==void 0&&(Ae=2),R.morphAttributes.color!==void 0&&(Ae=3);let Te,ee,de,Q;if(oe){let _e=mi[oe];Te=_e.vertexShader,ee=_e.fragmentShader}else{Te=x.vertexShader,ee=x.fragmentShader;let _e=o.getVertexShaderStage(x),ot=o.getFragmentShaderStage(x);o.update(x,_e,ot),de=_e.id,Q=ot.id}let ye=t.getRenderTarget(),ie=t.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,Re=!!x.map,Qe=!!x.matcap,it=!!V,Ge=it&&V.isPMREMTexture===!0,Gt=!!x.aoMap,zt=!!x.lightMap,$t=!!x.bumpMap&&x.wireframe===!1,k=!!x.normalMap,re=!!x.displacementMap,ge=!!x.emissiveMap,pe=!!x.metalnessMap,fe=!!x.roughnessMap,ze=x.anisotropy>0,w=x.clearcoat>0,ke=x.diffuseRoughness>0,Ze=x.dispersion>0,De=x.retroreflectivity>0,ue=x.iridescence>0,Fe=x.sheen>0,Se=x.transmission>0,we=ze&&!!x.anisotropyMap,b=w&&!!x.clearcoatMap,v=w&&!!x.clearcoatNormalMap,U=w&&!!x.clearcoatRoughnessMap,j=ke&&!!x.diffuseRoughnessMap,G=ue&&!!x.iridescenceMap,le=ue&&!!x.iridescenceThicknessMap,ce=Fe&&!!x.sheenColorMap,Y=Fe&&!!x.sheenRoughnessMap,K=!!x.specularMap,he=!!x.specularColorMap,E=!!x.specularIntensityMap,$=Se&&!!x.transmissionMap,J=Se&&!!x.thicknessMap,ve=!!x.gradientMap,me=!!x.alphaMap,xe=x.alphaTest>0,Oe=!!x.alphaHash,je=!!x.extensions,se=hi;x.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(se=t.toneMapping);let Ee=Ge?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,He={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:ee,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:ye===null?t.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:Qe,envMap:it,envMapMode:it&&V.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Ee.length-1:null,envMapSize:Ge?Ee[0].width:null,aoMap:Gt,lightMap:zt,bumpMap:$t,normalMap:k,displacementMap:re,emissiveMap:ge,normalMapObjectSpace:k&&x.normalMapType===xC,normalMapTangentSpace:k&&x.normalMapType===Hh,packedNormalMap:k&&x.normalMapType===Hh&&t2(x.normalMap.format),metalnessMap:pe,roughnessMap:fe,anisotropy:ze,anisotropyMap:we,clearcoat:w,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:U,diffuseRoughness:ke,diffuseRoughnessMap:j,dispersion:Ze,retroreflection:De,iridescence:ue,iridescenceMap:G,iridescenceThicknessMap:le,sheen:Fe,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:K,specularColorMap:he,specularIntensityMap:E,transmission:Se,transmissionMap:$,thicknessMap:J,gradientMap:ve,opaque:x.transparent===!1&&x.blending===el&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:xe,alphaHash:Oe,combine:x.combine,mapUv:Re&&h(x.map.channel),aoMapUv:Gt&&h(x.aoMap.channel),lightMapUv:zt&&h(x.lightMap.channel),bumpMapUv:$t&&h(x.bumpMap.channel),normalMapUv:k&&h(x.normalMap.channel),displacementMapUv:re&&h(x.displacementMap.channel),emissiveMapUv:ge&&h(x.emissiveMap.channel),metalnessMapUv:pe&&h(x.metalnessMap.channel),roughnessMapUv:fe&&h(x.roughnessMap.channel),anisotropyMapUv:we&&h(x.anisotropyMap.channel),clearcoatMapUv:b&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:G&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&h(x.sheenRoughnessMap.channel),specularMapUv:K&&h(x.specularMap.channel),specularColorMapUv:he&&h(x.specularColorMap.channel),specularIntensityMapUv:E&&h(x.specularIntensityMap.channel),transmissionMapUv:$&&h(x.transmissionMap.channel),thicknessMapUv:J&&h(x.thicknessMap.channel),alphaMapUv:me&&h(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(k||ze),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Re||me),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&k===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ae,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:O.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:se,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:ge&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fa,flipSided:x.side===Ba,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||ht)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function M(x){let L=[];if(x.shaderID?L.push(x.shaderID):(L.push(x.customVertexShaderID),L.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)L.push(P),L.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(L,x),f(L,x),L.push(t.outputColorSpace)),L.push(x.customProgramCacheKey),L.join()}function g(x,L){x.push(L.precision),x.push(L.outputColorSpace),x.push(L.envMapMode),x.push(L.envMapPMREM),x.push(L.envMapMaxLod),x.push(L.envMapSize),x.push(L.mapUv),x.push(L.alphaMapUv),x.push(L.lightMapUv),x.push(L.aoMapUv),x.push(L.bumpMapUv),x.push(L.normalMapUv),x.push(L.displacementMapUv),x.push(L.emissiveMapUv),x.push(L.metalnessMapUv),x.push(L.roughnessMapUv),x.push(L.anisotropyMapUv),x.push(L.clearcoatMapUv),x.push(L.clearcoatNormalMapUv),x.push(L.clearcoatRoughnessMapUv),x.push(L.diffuseRoughnessMapUv),x.push(L.iridescenceMapUv),x.push(L.iridescenceThicknessMapUv),x.push(L.sheenColorMapUv),x.push(L.sheenRoughnessMapUv),x.push(L.specularMapUv),x.push(L.specularColorMapUv),x.push(L.specularIntensityMapUv),x.push(L.transmissionMapUv),x.push(L.thicknessMapUv),x.push(L.combine),x.push(L.fogExp2),x.push(L.sizeAttenuation),x.push(L.morphTargetsCount),x.push(L.numSunLights),x.push(L.numDirLights),x.push(L.numPointLights),x.push(L.numSpotLights),x.push(L.numSpotLightMaps),x.push(L.numHemiLights),x.push(L.numRectAreaLights),x.push(L.numSunLightShadows),x.push(L.numDirLightShadows),x.push(L.numPointLightShadows),x.push(L.numSpotLightShadows),x.push(L.numSpotLightShadowsWithMaps),x.push(L.numLightProbes),x.push(L.numLightProbeGrids),x.push(L.shadowMapType),x.push(L.toneMapping),x.push(L.numClippingPlanes),x.push(L.numClipIntersection),x.push(L.depthPacking)}function f(x,L){r.disableAll(),L.instancing&&r.enable(0),L.instancingColor&&r.enable(1),L.instancingMorph&&r.enable(2),L.matcap&&r.enable(3),L.envMap&&r.enable(4),L.normalMapObjectSpace&&r.enable(5),L.normalMapTangentSpace&&r.enable(6),L.clearcoat&&r.enable(7),L.iridescence&&r.enable(8),L.alphaTest&&r.enable(9),L.vertexColors&&r.enable(10),L.vertexAlphas&&r.enable(11),L.vertexUv1s&&r.enable(12),L.vertexUv2s&&r.enable(13),L.vertexUv3s&&r.enable(14),L.vertexTangents&&r.enable(15),L.anisotropy&&r.enable(16),L.alphaHash&&r.enable(17),L.batching&&r.enable(18),L.dispersion&&r.enable(19),L.retroreflection&&r.enable(24),L.diffuseRoughness&&r.enable(25),L.batchingColor&&r.enable(20),L.gradientMap&&r.enable(21),L.packedNormalMap&&r.enable(22),L.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),L.fog&&r.enable(0),L.useFog&&r.enable(1),L.flatShading&&r.enable(2),L.logarithmicDepthBuffer&&r.enable(3),L.reversedDepthBuffer&&r.enable(4),L.skinning&&r.enable(5),L.morphTargets&&r.enable(6),L.morphNormals&&r.enable(7),L.morphColors&&r.enable(8),L.premultipliedAlpha&&r.enable(9),L.shadowMapEnabled&&r.enable(10),L.doubleSided&&r.enable(11),L.flipSided&&r.enable(12),L.useDepthPacking&&r.enable(13),L.dithering&&r.enable(14),L.transmission&&r.enable(15),L.sheen&&r.enable(16),L.opaque&&r.enable(17),L.pointsUvs&&r.enable(18),L.decodeVideoTexture&&r.enable(19),L.decodeVideoTextureEmissive&&r.enable(20),L.alphaToCoverage&&r.enable(21),L.numLightProbeGrids>0&&r.enable(22),L.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function m(x){let L=c[x.type],P;if(L){let I=mi[L];P=RC.clone(I.uniforms)}else P=x.uniforms;return P}function y(x,L){let P=d.get(L);return P!==void 0?++P.usedTimes:(P=new $D(t,L,x,i),u.push(P),d.set(L,P)),P}function _(x){if(--x.usedTimes===0){let L=u.indexOf(x);u[L]=u[u.length-1],u.pop(),d.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:S,getProgramCacheKey:M,getUniforms:m,acquireProgram:y,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:T}}function n2(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function i2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function QC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function jC(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(c){let h=0;return c.isInstancedMesh&&(h+=2),c.isSkinnedMesh&&(h+=1),h}function o(c,h,S,M,g,f){let m=t[e];return m===void 0?(m={id:c.id,object:c,geometry:h,material:S,materialVariant:r(c),groupOrder:M,renderOrder:c.renderOrder,z:g,group:f},t[e]=m):(m.id=c.id,m.object=c,m.geometry=h,m.material=S,m.materialVariant=r(c),m.groupOrder=M,m.renderOrder=c.renderOrder,m.z=g,m.group=f),e++,m}function l(c,h,S,M,g,f,m){m.reversedDepth===!0&&(g=-g);let y=o(c,h,S,M,g,f);S.transmission>0?n.push(y):S.transparent===!0?i.push(y):a.push(y)}function u(c,h,S,M,g,f){let m=o(c,h,S,M,g,f);S.transmission>0?n.unshift(m):S.transparent===!0?i.unshift(m):a.unshift(m)}function d(c,h){a.length>1&&a.sort(c||i2),n.length>1&&n.sort(h||QC),i.length>1&&i.sort(h||QC)}function p(){for(let c=e,h=t.length;c<h;c++){let S=t[c];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:p,sort:d}}function s2(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new jC,t.set(n,[r])):i>=s.length?(r=new jC,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function r2(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={direction:new B,color:new Xe};break;case"SpotLight":a={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":a={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":a={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return t[e.id]=a,a}}}function o2(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}function u2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function c2(t){let e=new r2,a=o2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new B);let i=new B,s=new gt,r=new gt;function o(u){let d=0,p=0,c=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let h=0,S=0,M=0,g=0,f=0,m=0,y=0,_=0,A=0,T=0,x=0,L=0,P=0,I=0;u.sort(u2);for(let O=0,X=u.length;O<X;O++){let R=u[O],H=R.color,Z=R.intensity,V=R.distance,oe=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Fs?oe=R.shadow.map.texture:oe=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)d+=H.r*Z,p+=H.g*Z,c+=H.b*Z;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],Z);I++}else if(R.isSunLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,ne=a.get(R);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[S]=ne,n.sunShadowMap[S]=oe;let Ae=te.getViewportCount();for(let Te=0;Te<Ae;Te++)n.sunShadowMatrix[M+Te]=te.getMatrix(Te),n.sunShadowCascade[M+Te]=te._cascadeData[Te];M+=Ae,S++}n.sun[h]=q,h++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,ne=a.get(R);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=oe,n.directionalShadowMatrix[g]=R.shadow.matrix,A++}n.directional[g]=q,g++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(H).multiplyScalar(Z),q.distance=V,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[m]=q;let te=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,te.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[m]=te.matrix,R.castShadow){let ne=a.get(R);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,n.spotShadow[m]=ne,n.spotShadowMap[m]=oe,x++}m++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(H).multiplyScalar(Z),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=q,y++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let te=R.shadow,ne=a.get(R);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,n.pointShadow[f]=ne,n.pointShadowMap[f]=oe,n.pointShadowMatrix[f]=R.shadow.matrix,T++}n.point[f]=q,f++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(Z),q.groundColor.copy(R.groundColor).multiplyScalar(Z),n.hemi[_]=q,_++}}y>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=c;let N=n.hash;(N.sunLength!==h||N.directionalLength!==g||N.pointLength!==f||N.spotLength!==m||N.rectAreaLength!==y||N.hemiLength!==_||N.numSunShadows!==S||N.numDirectionalShadows!==A||N.numPointShadows!==T||N.numSpotShadows!==x||N.numSpotMaps!==L||N.numLightProbes!==I)&&(n.sun.length=h,n.directional.length=g,n.spot.length=m,n.rectArea.length=y,n.point.length=f,n.hemi.length=_,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,N.sunLength=h,N.directionalLength=g,N.pointLength=f,N.spotLength=m,N.rectAreaLength=y,N.hemiLength=_,N.numSunShadows=S,N.numDirectionalShadows=A,N.numPointShadows=T,N.numSpotShadows=x,N.numSpotMaps=L,N.numLightProbes=I,n.version=l2++)}function l(u,d){let p=0,c=0,h=0,S=0,M=0,g=0,f=d.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){let _=u[m];if(_.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(f),p++}else if(_.isDirectionalLight){let A=n.directional[c];A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(f),c++}else if(_.isSpotLight){let A=n.spot[S];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(f),S++}else if(_.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(f),r.identity(),s.copy(_.matrixWorld),s.premultiply(f),r.extractRotation(s),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),M++}else if(_.isPointLight){let A=n.point[h];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(f),h++}else if(_.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:n}}function $C(t){let e=new c2(t),a=[],n=[],i=[];function s(p){d.camera=p,a.length=0,n.length=0,i.length=0}function r(p){p.isLightProbeGrid?i.push(p):a.push(p)}function o(p){n.push(p)}function l(){e.setup(a),i.sort((p,c)=>p.priority-c.priority||p.id-c.id)}function u(p){e.setupView(a,p)}let d={lightsArray:a,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function f2(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new $C(t),e.set(i,[o])):s>=r.length?(o=new $C(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}function g2(t,e,a){let n=new fi,i=new qe,s=new qe,r=new xt,o=new Hd,l=new Gd,u={},d=a.maxTextureSize,p={[Bs]:Ba,[Ba]:Bs,[Fa]:Fa},c=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:d2,fragmentShader:h2}),h=c.clone();h.defines.HORIZONTAL_PASS=1;let S=new Ya;S.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Za(S,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let f=this.type;this.render=function(T,x,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===ZL&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gu);let P=t.getRenderTarget(),I=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Cr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=f!==this.type;X&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=T.length;R<H;R++){let Z=T[R],V=Z.shadow;if(V===void 0){Ve("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let oe=V.getFrameExtents();i.multiply(oe),s.copy(V.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/oe.x),i.x=s.x*oe.x,V.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/oe.y),i.y=s.y*oe.y,V.mapSize.y=s.y));let q=t.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===$o){if(Z.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new fn(i.x,i.y,{format:Fs,type:kn,minFilter:Oa,magFilter:Oa,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new qi(i.x,i.y,zn),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=Hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=fa,V.map.depthTexture.magFilter=fa}else Z.isPointLight?(V.map=new $u(i.x),V.map.depthTexture=new Du(i.x,Fn)):(V.map=new fn(i.x,i.y),V.map.depthTexture=new qi(i.x,i.y,Fn)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=Hi,this.type===Gu?(V.map.depthTexture.compareFunction=q?t0:e0,V.map.depthTexture.minFilter=Oa,V.map.depthTexture.magFilter=Oa):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=fa,V.map.depthTexture.magFilter=fa);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,L);let ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:L.layers;for(let Ae=0;Ae<te;Ae++){let Te=V.getCamera(Ae);if(Z.isPointLight){let ee=V.camera,de=V.matrix,Q=Z.distance||ee.far;Q!==ee.far&&(ee.far=Q,ee.updateProjectionMatrix()),Qu.setFromMatrixPosition(Z.matrixWorld),ee.position.copy(Qu),d0.copy(ee.position),d0.add(p2[Ae]),ee.up.copy(m2[Ae]),ee.lookAt(d0),ee.updateMatrixWorld(),de.makeTranslation(-Qu.x,-Qu.y,-Qu.z),eb.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),V._frustum.setFromProjectionMatrix(eb,ee.coordinateSystem,ee.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)t.setRenderTarget(V.map,Ae),t.clear();else{Ae===0&&(t.setRenderTarget(V.map),t.clear());let ee=V.getViewport(Ae);r.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),O.viewport(r)}n=V.getFrustum(Ae),_(x,L,Te,Z,ne,this.type)}V.isPointLightShadow!==!0&&this.type===$o&&m(V,L),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(P,I,N)};function m(T,x){let L=e.update(M);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new fn(i.x,i.y,{format:Fs,type:kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),c.uniforms.shadow_pass.value=T.map.depthTexture,c.uniforms.resolution.value.set(T.map.width,T.map.height),c.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(x,null,L,c,M,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(x,null,L,h,M,null)}function y(T,x,L,P){let I=null,N=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)I=N;else if(I=L.isPointLight===!0?l:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=I.uuid,X=x.uuid,R=u[O];R===void 0&&(R={},u[O]=R);let H=R[X];H===void 0&&(H=I.clone(),R[X]=H,x.addEventListener("dispose",A)),I=H}if(I.visible=x.visible,I.wireframe=x.wireframe,P===$o?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:p[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,L.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=t.properties.get(I);O.light=L}return I}function _(T,x,L,P,I,N){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===$o)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let R=e.update(T),H=T.material;if(Array.isArray(H)){let Z=R.groups;for(let V=0,oe=Z.length;V<oe;V++){let q=Z[V],te=H[q.materialIndex];if(te&&te.visible){let ne=y(T,te,P,N);T.onBeforeShadow(t,T,x,L,R,ne,q),t.renderBufferDirect(L,null,R,ne,T,q),T.onAfterShadow(t,T,x,L,R,ne,q)}}}else if(H.visible){let Z=y(T,H,P,N);T.onBeforeShadow(t,T,x,L,R,Z,null),t.renderBufferDirect(L,null,R,Z,T,null),T.onAfterShadow(t,T,x,L,R,Z,null)}}let X=T.children;for(let R=0,H=X.length;R<H;R++)_(X[R],x,L,P,I,N)}function A(T){T.target.removeEventListener("dispose",A);for(let L in u){let P=u[L],I=T.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function x2(t,e){function a(){let E=!1,$=new xt,J=null,ve=new xt(0,0,0,0);return{setMask:function(me){J!==me&&!E&&(t.colorMask(me,me,me,me),J=me)},setLocked:function(me){E=me},setClear:function(me,xe,Oe,je,se){se===!0&&(me*=je,xe*=je,Oe*=je),$.set(me,xe,Oe,je),ve.equals($)===!1&&(t.clearColor(me,xe,Oe,je),ve.copy($))},reset:function(){E=!1,J=null,ve.set(-1,0,0,0)}}}function n(){let E=!1,$=!1,J=null,ve=null,me=null;return{setReversed:function(xe){if($!==xe){let Oe=e.get("EXT_clip_control");xe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),$=xe;let je=me;me=null,this.setClear(je)}},getReversed:function(){return $},setTest:function(xe){xe?ie(t.DEPTH_TEST):Ie(t.DEPTH_TEST)},setMask:function(xe){J!==xe&&!E&&(t.depthMask(xe),J=xe)},setFunc:function(xe){if($&&(xe=IC[xe]),ve!==xe){switch(xe){case yd:t.depthFunc(t.NEVER);break;case _d:t.depthFunc(t.ALWAYS);break;case Md:t.depthFunc(t.LESS);break;case qo:t.depthFunc(t.LEQUAL);break;case Ld:t.depthFunc(t.EQUAL);break;case Cd:t.depthFunc(t.GEQUAL);break;case bd:t.depthFunc(t.GREATER);break;case Ad:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ve=xe}},setLocked:function(xe){E=xe},setClear:function(xe){me!==xe&&(me=xe,$&&(xe=1-xe),t.clearDepth(xe))},reset:function(){E=!1,J=null,ve=null,me=null,$=!1}}}function i(){let E=!1,$=null,J=null,ve=null,me=null,xe=null,Oe=null,je=null,se=null;return{setTest:function(Ee){E||(Ee?ie(t.STENCIL_TEST):Ie(t.STENCIL_TEST))},setMask:function(Ee){$!==Ee&&!E&&(t.stencilMask(Ee),$=Ee)},setFunc:function(Ee,He,_e){(J!==Ee||ve!==He||me!==_e)&&(t.stencilFunc(Ee,He,_e),J=Ee,ve=He,me=_e)},setOp:function(Ee,He,_e){(xe!==Ee||Oe!==He||je!==_e)&&(t.stencilOp(Ee,He,_e),xe=Ee,Oe=He,je=_e)},setLocked:function(Ee){E=Ee},setClear:function(Ee){se!==Ee&&(t.clearStencil(Ee),se=Ee)},reset:function(){E=!1,$=null,J=null,ve=null,me=null,xe=null,Oe=null,je=null,se=null}}}let s=new a,r=new n,o=new i,l={},u=new WeakMap,d={},p={},c={},h=new WeakMap,S=[],M=null,g=!1,f=null,m=null,y=null,_=null,A=null,T=null,x=null,L=new Xe(0,0,0),P=0,I=!1,N=null,O=null,X=null,R=null,H=null,Z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,oe=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=oe>=1):q.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=oe>=2);let te=null,ne={},Ae=t.getParameter(t.SCISSOR_BOX),Te=t.getParameter(t.VIEWPORT),ee=new xt().fromArray(Ae),de=new xt().fromArray(Te);function Q(E,$,J,ve){let me=new Uint8Array(4),xe=t.createTexture();t.bindTexture(E,xe),t.texParameteri(E,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(E,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Oe=0;Oe<J;Oe++)E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY?t.texImage3D($,0,t.RGBA,1,1,ve,0,t.RGBA,t.UNSIGNED_BYTE,me):t.texImage2D($+Oe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,me);return xe}let ye={};ye[t.TEXTURE_2D]=Q(t.TEXTURE_2D,t.TEXTURE_2D,1),ye[t.TEXTURE_CUBE_MAP]=Q(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[t.TEXTURE_2D_ARRAY]=Q(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ye[t.TEXTURE_3D]=Q(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ie(t.DEPTH_TEST),r.setFunc(qo),$t(!1),k(Px),ie(t.CULL_FACE),Gt(Cr);function ie(E){d[E]!==!0&&(t.enable(E),d[E]=!0)}function Ie(E){d[E]!==!1&&(t.disable(E),d[E]=!1)}function ht(E,$){return c[E]!==$?(t.bindFramebuffer(E,$),c[E]=$,E===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=$),E===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=$),!0):!1}function Re(E,$){let J=S,ve=!1;if(E){J=h.get($),J===void 0&&(J=[],h.set($,J));let me=E.textures;if(J.length!==me.length||J[0]!==t.COLOR_ATTACHMENT0){for(let xe=0,Oe=me.length;xe<Oe;xe++)J[xe]=t.COLOR_ATTACHMENT0+xe;J.length=me.length,ve=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,ve=!0);ve&&t.drawBuffers(J)}function Qe(E){return M!==E?(t.useProgram(E),M=E,!0):!1}let it={[br]:t.FUNC_ADD,[JL]:t.FUNC_SUBTRACT,[QL]:t.FUNC_REVERSE_SUBTRACT};it[jL]=t.MIN,it[$L]=t.MAX;let Ge={[eC]:t.ZERO,[tC]:t.ONE,[aC]:t.SRC_COLOR,[Bx]:t.SRC_ALPHA,[lC]:t.SRC_ALPHA_SATURATE,[rC]:t.DST_COLOR,[iC]:t.DST_ALPHA,[nC]:t.ONE_MINUS_SRC_COLOR,[Fx]:t.ONE_MINUS_SRC_ALPHA,[oC]:t.ONE_MINUS_DST_COLOR,[sC]:t.ONE_MINUS_DST_ALPHA,[uC]:t.CONSTANT_COLOR,[cC]:t.ONE_MINUS_CONSTANT_COLOR,[fC]:t.CONSTANT_ALPHA,[dC]:t.ONE_MINUS_CONSTANT_ALPHA};function Gt(E,$,J,ve,me,xe,Oe,je,se,Ee){if(E===Cr){g===!0&&(Ie(t.BLEND),g=!1);return}if(g===!1&&(ie(t.BLEND),g=!0),E!==KL){if(E!==f||Ee!==I){if((m!==br||A!==br)&&(t.blendEquation(t.FUNC_ADD),m=br,A=br),Ee)switch(E){case el:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ux:t.blendFunc(t.ONE,t.ONE);break;case Nx:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ox:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ke("WebGLState: Invalid blending: ",E);break}else switch(E){case el:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ux:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Nx:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ox:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",E);break}y=null,_=null,T=null,x=null,L.set(0,0,0),P=0,f=E,I=Ee}return}me=me||$,xe=xe||J,Oe=Oe||ve,($!==m||me!==A)&&(t.blendEquationSeparate(it[$],it[me]),m=$,A=me),(J!==y||ve!==_||xe!==T||Oe!==x)&&(t.blendFuncSeparate(Ge[J],Ge[ve],Ge[xe],Ge[Oe]),y=J,_=ve,T=xe,x=Oe),(je.equals(L)===!1||se!==P)&&(t.blendColor(je.r,je.g,je.b,se),L.copy(je),P=se),f=E,I=!1}function zt(E,$){E.side===Fa?Ie(t.CULL_FACE):ie(t.CULL_FACE);let J=E.side===Ba;$&&(J=!J),$t(J),E.blending===el&&E.transparent===!1?Gt(Cr):Gt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),r.setFunc(E.depthFunc),r.setTest(E.depthTest),r.setMask(E.depthWrite),s.setMask(E.colorWrite);let ve=E.stencilWrite;o.setTest(ve),ve&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),ge(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):Ie(t.SAMPLE_ALPHA_TO_COVERAGE)}function $t(E){N!==E&&(E?t.frontFace(t.CW):t.frontFace(t.CCW),N=E)}function k(E){E!==XL?(ie(t.CULL_FACE),E!==O&&(E===Px?t.cullFace(t.BACK):E===YL?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ie(t.CULL_FACE),O=E}function re(E){E!==X&&(V&&t.lineWidth(E),X=E)}function ge(E,$,J){E?(ie(t.POLYGON_OFFSET_FILL),(R!==$||H!==J)&&(R=$,H=J,r.getReversed()&&($=-$,J=-J),t.polygonOffset($,J))):Ie(t.POLYGON_OFFSET_FILL)}function pe(E){E?ie(t.SCISSOR_TEST):Ie(t.SCISSOR_TEST)}function fe(E){E===void 0&&(E=t.TEXTURE0+Z-1),te!==E&&(t.activeTexture(E),te=E)}function ze(E,$,J){J===void 0&&(te===null?J=t.TEXTURE0+Z-1:J=te);let ve=ne[J];ve===void 0&&(ve={type:void 0,texture:void 0},ne[J]=ve),(ve.type!==E||ve.texture!==$)&&(te!==J&&(t.activeTexture(J),te=J),t.bindTexture(E,$||ye[E]),ve.type=E,ve.texture=$)}function w(){let E=ne[te];E!==void 0&&E.type!==void 0&&(t.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function ke(){try{t.compressedTexImage2D(...arguments)}catch(E){Ke("WebGLState:",E)}}function Ze(){try{t.compressedTexImage3D(...arguments)}catch(E){Ke("WebGLState:",E)}}function De(){try{t.texSubImage2D(...arguments)}catch(E){Ke("WebGLState:",E)}}function ue(){try{t.texSubImage3D(...arguments)}catch(E){Ke("WebGLState:",E)}}function Fe(){try{t.compressedTexSubImage2D(...arguments)}catch(E){Ke("WebGLState:",E)}}function Se(){try{t.compressedTexSubImage3D(...arguments)}catch(E){Ke("WebGLState:",E)}}function we(){try{t.texStorage2D(...arguments)}catch(E){Ke("WebGLState:",E)}}function b(){try{t.texStorage3D(...arguments)}catch(E){Ke("WebGLState:",E)}}function v(){try{t.texImage2D(...arguments)}catch(E){Ke("WebGLState:",E)}}function U(){try{t.texImage3D(...arguments)}catch(E){Ke("WebGLState:",E)}}function j(E){return p[E]!==void 0?p[E]:t.getParameter(E)}function G(E,$){p[E]!==$&&(t.pixelStorei(E,$),p[E]=$)}function le(E){ee.equals(E)===!1&&(t.scissor(E.x,E.y,E.z,E.w),ee.copy(E))}function ce(E){de.equals(E)===!1&&(t.viewport(E.x,E.y,E.z,E.w),de.copy(E))}function Y(E,$){let J=u.get($);J===void 0&&(J=new WeakMap,u.set($,J));let ve=J.get(E);ve===void 0&&(ve=t.getUniformBlockIndex($,E.name),t.uniformBlockBinding($,ve,ve),J.set(E,ve))}function K(E,$,J){let me=u.get($).get(E);l[me]!==J&&(t.bindBufferBase(t.UNIFORM_BUFFER,me,J),l[me]=J)}function he(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},p={},te=null,ne={},c={},l={},h=new WeakMap,S=[],M=null,g=!1,f=null,m=null,y=null,_=null,A=null,T=null,x=null,L=new Xe(0,0,0),P=0,I=!1,N=null,O=null,X=null,R=null,H=null,ee.set(0,0,t.canvas.width,t.canvas.height),de.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ie,disable:Ie,bindFramebuffer:ht,drawBuffers:Re,useProgram:Qe,setBlending:Gt,setMaterial:zt,setFlipSided:$t,setCullFace:k,setLineWidth:re,setPolygonOffset:ge,setScissorTest:pe,activeTexture:fe,bindTexture:ze,unbindTexture:w,compressedTexImage2D:ke,compressedTexImage3D:Ze,texImage2D:v,texImage3D:U,pixelStorei:G,getParameter:j,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:we,texStorage3D:b,texSubImage2D:De,texSubImage3D:ue,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Se,scissor:le,viewport:ce,reset:he}}function S2(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qe,d=new WeakMap,p=new Set,c,h=new WeakMap,S=new Set,M=new FinalizationRegistry(b=>S.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,v){return g?new OffscreenCanvas(b,v):Cu("canvas")}function m(b,v,U){let j=1,G=we(b);if((G.width>U||G.height>U)&&(j=U/Math.max(G.width,G.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let le=Math.floor(j*G.width),ce=Math.floor(j*G.height);c===void 0&&(c=f(le,ce));let Y=v?f(le,ce):c;return Y.width=le,Y.height=ce,Y.getContext("2d").drawImage(b,0,0,le,ce),Ve("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+le+"x"+ce+")."),Y}else return"data"in b&&Ve("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),b;return b}function y(b){return b.generateMipmaps}function _(b){t.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?t.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(b,v,U,j,G,le=!1){if(b!==null){if(t[b]!==void 0)return t[b];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ce;j&&(ce=e.get("EXT_texture_norm16"),ce||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===t.RED&&(U===t.FLOAT&&(Y=t.R32F),U===t.HALF_FLOAT&&(Y=t.R16F),U===t.UNSIGNED_BYTE&&(Y=t.R8),U===t.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),U===t.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),v===t.RED_INTEGER&&(U===t.UNSIGNED_BYTE&&(Y=t.R8UI),U===t.UNSIGNED_SHORT&&(Y=t.R16UI),U===t.UNSIGNED_INT&&(Y=t.R32UI),U===t.BYTE&&(Y=t.R8I),U===t.SHORT&&(Y=t.R16I),U===t.INT&&(Y=t.R32I)),v===t.RG&&(U===t.FLOAT&&(Y=t.RG32F),U===t.HALF_FLOAT&&(Y=t.RG16F),U===t.UNSIGNED_BYTE&&(Y=t.RG8),U===t.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),U===t.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(U===t.UNSIGNED_BYTE&&(Y=t.RG8UI),U===t.UNSIGNED_SHORT&&(Y=t.RG16UI),U===t.UNSIGNED_INT&&(Y=t.RG32UI),U===t.BYTE&&(Y=t.RG8I),U===t.SHORT&&(Y=t.RG16I),U===t.INT&&(Y=t.RG32I)),v===t.RGB_INTEGER&&(U===t.UNSIGNED_BYTE&&(Y=t.RGB8UI),U===t.UNSIGNED_SHORT&&(Y=t.RGB16UI),U===t.UNSIGNED_INT&&(Y=t.RGB32UI),U===t.BYTE&&(Y=t.RGB8I),U===t.SHORT&&(Y=t.RGB16I),U===t.INT&&(Y=t.RGB32I)),v===t.RGBA_INTEGER&&(U===t.UNSIGNED_BYTE&&(Y=t.RGBA8UI),U===t.UNSIGNED_SHORT&&(Y=t.RGBA16UI),U===t.UNSIGNED_INT&&(Y=t.RGBA32UI),U===t.BYTE&&(Y=t.RGBA8I),U===t.SHORT&&(Y=t.RGBA16I),U===t.INT&&(Y=t.RGBA32I)),v===t.RGB&&(U===t.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),U===t.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),U===t.UNSIGNED_INT_5_9_9_9_REV&&(Y=t.RGB9_E5),U===t.UNSIGNED_INT_10F_11F_11F_REV&&(Y=t.R11F_G11F_B10F)),v===t.RGBA){let K=le?Lu:ft.getTransfer(G);U===t.FLOAT&&(Y=t.RGBA32F),U===t.HALF_FLOAT&&(Y=t.RGBA16F),U===t.UNSIGNED_BYTE&&(Y=K===Mt?t.SRGB8_ALPHA8:t.RGBA8),U===t.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),U===t.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),U===t.UNSIGNED_SHORT_4_4_4_4&&(Y=t.RGBA4),U===t.UNSIGNED_SHORT_5_5_5_1&&(Y=t.RGB5_A1)}return(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(b,v){let U;return b?v===null||v===Fn||v===Tr?U=t.DEPTH24_STENCIL8:v===zn?U=t.DEPTH32F_STENCIL8:v===al&&(U=t.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fn||v===Tr?U=t.DEPTH_COMPONENT24:v===zn?U=t.DEPTH_COMPONENT32F:v===al&&(U=t.DEPTH_COMPONENT16),U}function L(b,v){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==fa&&b.minFilter!==Oa?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function P(b){let v=new WeakRef(b);n.get(b).__ref=v,S.add(v),M.register(b,v,v)}function I(b){let v=n.get(b).__ref;v!==void 0&&(S.delete(v),M.unregister(v))}function N(b){X(b.target)}function O(b){R(b.target)}function X(b){b.removeEventListener("dispose",N),I(b),Z(b),b.isVideoTexture&&d.delete(b),b.isHTMLTexture&&p.delete(b)}function R(b){b.removeEventListener("dispose",O),I(b),oe(b)}function H(){for(let b of S){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):X(v))}S.clear(),p.clear()}function Z(b){let v=n.get(b);if(v.__webglInit===void 0)return;let U=b.source,j=h.get(U);if(j){let G=j[v.__cacheKey];G.usedTimes--,G.usedTimes===0&&V(b),Object.keys(j).length===0&&h.delete(U)}n.remove(b)}function V(b){let v=n.get(b);t.deleteTexture(v.__webglTexture);let U=b.source,j=h.get(U);delete j[v.__cacheKey],r.memory.textures--}function oe(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&X(U),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(v.__webglFramebuffer[G]))for(let le=0;le<v.__webglFramebuffer[G].length;le++)t.deleteFramebuffer(v.__webglFramebuffer[G][le]);else t.deleteFramebuffer(v.__webglFramebuffer[G]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[G])}else{if(Array.isArray(v.__webglFramebuffer))for(let G=0;G<v.__webglFramebuffer.length;G++)t.deleteFramebuffer(v.__webglFramebuffer[G]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let G=0;G<v.__webglColorRenderbuffer.length;G++)v.__webglColorRenderbuffer[G]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[G]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let j=b.textures;for(let G=0,le=j.length;G<le;G++){let ce=n.get(j[G]);ce.__webglTexture&&(t.deleteTexture(ce.__webglTexture),r.memory.textures--),n.remove(j[G])}n.remove(b)}let q=0;function te(){q=0}function ne(){return q}function Ae(b){q=b}function Te(){let b=q;return b>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,b}function ee(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function de(b,v){let U=n.get(b);if(b.isVideoTexture&&Fe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let j=b.image;if(j===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(U,b,v);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,U.__webglTexture,t.TEXTURE0+v)}function Q(b,v){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){zt(U,b,v);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);a.bindTexture(t.TEXTURE_2D_ARRAY,U.__webglTexture,t.TEXTURE0+v)}function ye(b,v){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){zt(U,b,v);return}a.bindTexture(t.TEXTURE_3D,U.__webglTexture,t.TEXTURE0+v)}function ie(b,v){let U=n.get(b);if(b.version>0&&U.__version!==b.version){$t(U,b,v);return}a.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+v)}let Ie={[Td]:t.REPEAT,[oi]:t.CLAMP_TO_EDGE,[Id]:t.MIRRORED_REPEAT},ht={[fa]:t.NEAREST,[mC]:t.NEAREST_MIPMAP_NEAREST,[Vu]:t.NEAREST_MIPMAP_LINEAR,[Oa]:t.LINEAR,[ih]:t.LINEAR_MIPMAP_NEAREST,[Wi]:t.LINEAR_MIPMAP_LINEAR},Re={[vC]:t.NEVER,[a0]:t.ALWAYS,[yC]:t.LESS,[e0]:t.LEQUAL,[_C]:t.EQUAL,[t0]:t.GEQUAL,[MC]:t.GREATER,[LC]:t.NOTEQUAL};function Qe(b,v){if(v.type===zn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Oa||v.magFilter===ih||v.magFilter===Vu||v.magFilter===Wi||v.minFilter===Oa||v.minFilter===ih||v.minFilter===Vu||v.minFilter===Wi)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(b,t.TEXTURE_WRAP_S,Ie[v.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,Ie[v.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,Ie[v.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,ht[v.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,ht[v.minFilter]),v.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,Re[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===fa||v.minFilter!==Vu&&v.minFilter!==Wi||v.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");t.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function it(b,v){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",N),P(v));let j=v.source,G=h.get(j);G===void 0&&(G={},h.set(j,G));let le=ee(v);if(le!==b.__cacheKey){G[le]===void 0&&(G[le]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,U=!0),G[le].usedTimes++;let ce=G[b.__cacheKey];ce!==void 0&&(G[b.__cacheKey].usedTimes--,ce.usedTimes===0&&V(v)),b.__cacheKey=le,b.__webglTexture=G[le].texture}return U}function Ge(b,v,U){return Math.floor(Math.floor(b/U)/v)}function Gt(b,v,U,j){let le=b.updateRanges;if(le.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,U,j,v.data);else{le.sort((E,$)=>E.start-$.start);let ce=0;for(let E=1;E<le.length;E++){let $=le[ce],J=le[E],ve=$.start+$.count,me=Ge(J.start,v.width,4),xe=Ge($.start,v.width,4);J.start<=ve+1&&me===xe&&Ge(J.start+J.count-1,v.width,4)===me?$.count=Math.max($.count,J.start+J.count-$.start):(++ce,le[ce]=J)}le.length=ce+1;let Y=a.getParameter(t.UNPACK_ROW_LENGTH),K=a.getParameter(t.UNPACK_SKIP_PIXELS),he=a.getParameter(t.UNPACK_SKIP_ROWS);a.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let E=0,$=le.length;E<$;E++){let J=le[E],ve=Math.floor(J.start/4),me=Math.ceil(J.count/4),xe=ve%v.width,Oe=Math.floor(ve/v.width),je=me,se=1;a.pixelStorei(t.UNPACK_SKIP_PIXELS,xe),a.pixelStorei(t.UNPACK_SKIP_ROWS,Oe),a.texSubImage2D(t.TEXTURE_2D,0,xe,Oe,je,se,U,j,v.data)}b.clearUpdateRanges(),a.pixelStorei(t.UNPACK_ROW_LENGTH,Y),a.pixelStorei(t.UNPACK_SKIP_PIXELS,K),a.pixelStorei(t.UNPACK_SKIP_ROWS,he)}}function zt(b,v,U){let j=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=t.TEXTURE_3D);let G=it(b,v),le=v.source;a.bindTexture(j,b.__webglTexture,t.TEXTURE0+U);let ce=n.get(le);if(le.version!==ce.__version||G===!0){if(a.activeTexture(t.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let se=ft.getPrimaries(ft.workingColorSpace),Ee=v.colorSpace===Yi?null:ft.getPrimaries(v.colorSpace),He=v.colorSpace===Yi||se===Ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}a.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let K=m(v.image,!1,i.maxTextureSize);K=Se(v,K);let he=s.convert(v.format,v.colorSpace),E=s.convert(v.type),$=T(v.internalFormat,he,E,v.normalized,v.colorSpace,v.isVideoTexture);Qe(j,v);let J,ve=v.mipmaps,me=v.isVideoTexture!==!0,xe=ce.__version===void 0||G===!0,Oe=le.dataReady,je=L(v,K);if(v.isDepthTexture)$=x(v.format===Xi,v.type),xe&&(me?a.texStorage2D(t.TEXTURE_2D,1,$,K.width,K.height):a.texImage2D(t.TEXTURE_2D,0,$,K.width,K.height,0,he,E,null));else if(v.isDataTexture)if(ve.length>0){me&&xe&&a.texStorage2D(t.TEXTURE_2D,je,$,ve[0].width,ve[0].height);for(let se=0,Ee=ve.length;se<Ee;se++)J=ve[se],me?Oe&&a.texSubImage2D(t.TEXTURE_2D,se,0,0,J.width,J.height,he,E,J.data):a.texImage2D(t.TEXTURE_2D,se,$,J.width,J.height,0,he,E,J.data);v.generateMipmaps=!1}else me?(xe&&a.texStorage2D(t.TEXTURE_2D,je,$,K.width,K.height),Oe&&Gt(v,K,he,E)):a.texImage2D(t.TEXTURE_2D,0,$,K.width,K.height,0,he,E,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){me&&xe&&a.texStorage3D(t.TEXTURE_2D_ARRAY,je,$,ve[0].width,ve[0].height,K.depth);for(let se=0,Ee=ve.length;se<Ee;se++)if(J=ve[se],v.format!==Hn)if(he!==null)if(me){if(Oe)if(v.layerUpdates.size>0){let He=u0(J.width,J.height,v.format,v.type);for(let _e of v.layerUpdates){let ot=J.data.subarray(_e*He/J.data.BYTES_PER_ELEMENT,(_e+1)*He/J.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,_e,J.width,J.height,1,he,ot)}}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,K.depth,he,J.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,$,J.width,J.height,K.depth,0,J.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Oe&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,K.depth,he,E,J.data):a.texImage3D(t.TEXTURE_2D_ARRAY,se,$,J.width,J.height,K.depth,0,he,E,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{me&&xe&&a.texStorage2D(t.TEXTURE_2D,je,$,ve[0].width,ve[0].height);for(let se=0,Ee=ve.length;se<Ee;se++)J=ve[se],v.format!==Hn?he!==null?me?Oe&&a.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,J.width,J.height,he,J.data):a.compressedTexImage2D(t.TEXTURE_2D,se,$,J.width,J.height,0,J.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Oe&&a.texSubImage2D(t.TEXTURE_2D,se,0,0,J.width,J.height,he,E,J.data):a.texImage2D(t.TEXTURE_2D,se,$,J.width,J.height,0,he,E,J.data)}else if(v.isDataArrayTexture)if(me){if(xe&&a.texStorage3D(t.TEXTURE_2D_ARRAY,je,$,K.width,K.height,K.depth),Oe)if(v.layerUpdates.size>0){let se=u0(K.width,K.height,v.format,v.type);for(let Ee of v.layerUpdates){let He=K.data.subarray(Ee*se/K.data.BYTES_PER_ELEMENT,(Ee+1)*se/K.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ee,K.width,K.height,1,he,E,He)}v.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,he,E,K.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,$,K.width,K.height,K.depth,0,he,E,K.data);else if(v.isData3DTexture)me?(xe&&a.texStorage3D(t.TEXTURE_3D,je,$,K.width,K.height,K.depth),Oe&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,he,E,K.data)):a.texImage3D(t.TEXTURE_3D,0,$,K.width,K.height,K.depth,0,he,E,K.data);else if(v.isFramebufferTexture){if(xe)if(me)a.texStorage2D(t.TEXTURE_2D,je,$,K.width,K.height);else{let se=K.width,Ee=K.height;for(let He=0;He<je;He++)a.texImage2D(t.TEXTURE_2D,He,$,se,Ee,0,he,E,null),se>>=1,Ee>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in t){let se=t.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),K.parentNode!==se){se.appendChild(K),p.add(v),se.onpaint=Ee=>{let He=Ee.changedElements;for(let _e of p)He.includes(_e.image)&&(_e.needsUpdate=!0)},se.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,K);else{let He=t.RGBA,_e=t.RGBA,ot=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,He,_e,ot,K)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ve.length>0){if(me&&xe){let se=we(ve[0]);a.texStorage2D(t.TEXTURE_2D,je,$,se.width,se.height)}for(let se=0,Ee=ve.length;se<Ee;se++)J=ve[se],me?Oe&&a.texSubImage2D(t.TEXTURE_2D,se,0,0,he,E,J):a.texImage2D(t.TEXTURE_2D,se,$,he,E,J);v.generateMipmaps=!1}else if(me){if(xe){let se=we(K);a.texStorage2D(t.TEXTURE_2D,je,$,se.width,se.height)}Oe&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,he,E,K)}else a.texImage2D(t.TEXTURE_2D,0,$,he,E,K);y(v)&&v.mipmapsAutoUpdate===!0&&_(j),ce.__version=le.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function $t(b,v,U){if(v.image.length!==6)return;let j=it(b,v),G=v.source;a.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+U);let le=n.get(G);if(G.version!==le.__version||j===!0){a.activeTexture(t.TEXTURE0+U);let ce=ft.getPrimaries(ft.workingColorSpace),Y=v.colorSpace===Yi?null:ft.getPrimaries(v.colorSpace),K=v.colorSpace===Yi||ce===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),a.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let he=v.isCompressedTexture||v.image[0].isCompressedTexture,E=v.image[0]&&v.image[0].isDataTexture,$=[];for(let _e=0;_e<6;_e++)!he&&!E?$[_e]=m(v.image[_e],!0,i.maxCubemapSize):$[_e]=E?v.image[_e].image:v.image[_e],$[_e]=Se(v,$[_e]);let J=$[0],ve=s.convert(v.format,v.colorSpace),me=s.convert(v.type),xe=T(v.internalFormat,ve,me,v.normalized,v.colorSpace),Oe=v.isVideoTexture!==!0,je=le.__version===void 0||j===!0,se=G.dataReady,Ee=L(v,J);Qe(t.TEXTURE_CUBE_MAP,v);let He;if(v.isDepthTexture){if(xe=x(v.format===Xi,v.type),je)if(Oe)a.texStorage2D(t.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let _e=0;_e<6;_e++)a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,J.width,J.height,0,ve,me,null)}else if(he){Oe&&je&&a.texStorage2D(t.TEXTURE_CUBE_MAP,Ee,xe,J.width,J.height);for(let _e=0;_e<6;_e++){He=$[_e].mipmaps;for(let ot=0;ot<He.length;ot++){let Xt=He[ot];v.format!==Hn?ve!==null?Oe?se&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,0,0,Xt.width,Xt.height,ve,Xt.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,xe,Xt.width,Xt.height,0,Xt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?se&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,0,0,Xt.width,Xt.height,ve,me,Xt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,xe,Xt.width,Xt.height,0,ve,me,Xt.data)}}}else{if(He=v.mipmaps,Oe&&je){He.length>0&&Ee++;let _e=we($[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,Ee,xe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(E){Oe?se&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,$[_e].width,$[_e].height,ve,me,$[_e].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,$[_e].width,$[_e].height,0,ve,me,$[_e].data);for(let ot=0;ot<He.length;ot++){let gi=He[ot].image[_e].image;Oe?se&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,0,0,gi.width,gi.height,ve,me,gi.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,xe,gi.width,gi.height,0,ve,me,gi.data)}}else{Oe?se&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ve,me,$[_e]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,ve,me,$[_e]);for(let ot=0;ot<He.length;ot++){let Xt=He[ot];Oe?se&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,0,0,ve,me,Xt.image[_e]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,xe,ve,me,Xt.image[_e])}}}y(v)&&v.mipmapsAutoUpdate===!0&&_(t.TEXTURE_CUBE_MAP),le.__version=G.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function k(b,v,U,j,G,le){let ce=s.convert(U.format,U.colorSpace),Y=s.convert(U.type),K=T(U.internalFormat,ce,Y,U.normalized,U.colorSpace),he=n.get(v),E=n.get(U);if(E.__renderTarget=v,!he.__hasExternalTextures){let $=Math.max(1,v.width>>le),J=Math.max(1,v.height>>le);G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?a.texImage3D(G,le,K,$,J,v.depth,0,ce,Y,null):a.texImage2D(G,le,K,$,J,0,ce,Y,null)}a.bindFramebuffer(t.FRAMEBUFFER,b),ue(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,j,G,E.__webglTexture,0,De(v)):(G===t.TEXTURE_2D||G>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,j,G,E.__webglTexture,le),a.bindFramebuffer(t.FRAMEBUFFER,null)}function re(b,v,U){if(t.bindRenderbuffer(t.RENDERBUFFER,b),v.depthBuffer){let j=v.depthTexture,G=j&&j.isDepthTexture?j.type:null,le=x(v.stencilBuffer,G),ce=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ue(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,De(v),le,v.width,v.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,De(v),le,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,le,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,b)}else{let j=v.textures;for(let G=0;G<j.length;G++){let le=j[G],ce=s.convert(le.format,le.colorSpace),Y=s.convert(le.type),K=T(le.internalFormat,ce,Y,le.normalized,le.colorSpace);ue(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,De(v),K,v.width,v.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,De(v),K,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,K,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ge(b,v,U){let j=v.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(t.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(v.depthTexture);G.__renderTarget=v;let le=j?v.depthTexture.image[0]:v.depthTexture.image;(!G.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),j?ie(v.depthTexture,0):de(v.depthTexture,0);let ce=G.__webglTexture,Y=De(v),K=j?t.TEXTURE_CUBE_MAP_POSITIVE_X+U:t.TEXTURE_2D,he=v.depthTexture.format===Xi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Hi)ue(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,K,ce,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,he,K,ce,0);else if(v.depthTexture.format===Xi)ue(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,K,ce,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,he,K,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(b){let v=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let j=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let G=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",G)};j.addEventListener("dispose",G),v.__depthDisposeCallback=G}v.__boundDepthTexture=j}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let j=0;j<6;j++)ge(v.__webglFramebuffer[j],b,j);else b.texture.mipmaps.length>0?ge(v.__webglFramebuffer[0],b,0):ge(v.__webglFramebuffer,b,0);else if(U){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(a.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=t.createRenderbuffer(),re(v.__webglDepthbuffer[j],b,!1);else{let G=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[j];t.bindRenderbuffer(t.RENDERBUFFER,le),t.framebufferRenderbuffer(t.FRAMEBUFFER,G,t.RENDERBUFFER,le)}}else if(b.texture.mipmaps.length>0?a.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),re(v.__webglDepthbuffer,b,!1);else{let G=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,le),t.framebufferRenderbuffer(t.FRAMEBUFFER,G,t.RENDERBUFFER,le)}a.bindFramebuffer(t.FRAMEBUFFER,null)}function fe(b,v,U){let j=n.get(b);v!==void 0&&k(j.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),U!==void 0&&pe(b)}function ze(b){let v=b.texture,U=n.get(b),j=n.get(v);b.addEventListener("dispose",O),P(b);let G=b.textures,le=b.isWebGLCubeRenderTarget===!0,ce=G.length>1;if(ce||(j.__webglTexture===void 0&&(j.__webglTexture=t.createTexture()),j.__version=v.version,r.memory.textures++),le){U.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){U.__webglFramebuffer[Y]=[];for(let K=0;K<v.mipmaps.length;K++)U.__webglFramebuffer[Y][K]=t.createFramebuffer()}else U.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(v.mipmaps.length>0){U.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)U.__webglFramebuffer[Y]=t.createFramebuffer()}else U.__webglFramebuffer=t.createFramebuffer();if(ce)for(let Y=0,K=G.length;Y<K;Y++){let he=n.get(G[Y]);he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture(),r.memory.textures++)}if(b.samples>0&&ue(b)===!1){U.__webglMultisampledFramebuffer=t.createFramebuffer(),U.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Y=0;Y<G.length;Y++){let K=G[Y];U.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let he=s.convert(K.format,K.colorSpace),E=s.convert(K.type),$=T(K.internalFormat,he,E,K.normalized,K.colorSpace,b.isXRRenderTarget===!0),J=De(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,$,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,U.__webglColorRenderbuffer[Y])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=t.createRenderbuffer(),re(U.__webglDepthRenderbuffer,b,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(le){a.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture),Qe(t.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)k(U.__webglFramebuffer[Y][K],b,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else k(U.__webglFramebuffer[Y],b,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(v)?_(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),a.unbindTexture()}else if(ce){for(let Y=0,K=G.length;Y<K;Y++){let he=G[Y],E=n.get(he),$=t.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&($=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture($,E.__webglTexture),Qe($,he),k(U.__webglFramebuffer,b,he,t.COLOR_ATTACHMENT0+Y,$,0),y(he)&&_($)}a.unbindTexture()}else{let Y=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(Y,j.__webglTexture),Qe(Y,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)k(U.__webglFramebuffer[K],b,v,t.COLOR_ATTACHMENT0,Y,K);else k(U.__webglFramebuffer,b,v,t.COLOR_ATTACHMENT0,Y,0);y(v)?_(Y):v.mipmaps.length>0&&t.texParameteri(Y,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),a.unbindTexture()}b.depthBuffer&&pe(b)}function w(b){let v=b.textures;for(let U=0,j=v.length;U<j;U++){let G=v[U];if(y(G)&&G.mipmapsAutoUpdate===!0){let le=A(b),ce=n.get(G).__webglTexture;a.bindTexture(le,ce),_(le),a.unbindTexture()}}}let ke=[];function Ze(b){if(b.samples>0){if(ue(b)===!1){let v=b.textures,U=b.width,j=b.height,G=t.COLOR_BUFFER_BIT,le=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=n.get(b),Y=v.length>1;if(Y)for(let he=0;he<v.length;he++)a.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let he=0;he<v.length;he++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(G|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(G|=t.STENCIL_BUFFER_BIT)),Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ce.__webglColorRenderbuffer[he]);let E=n.get(v[he]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,E,0)}t.blitFramebuffer(0,0,U,j,0,0,U,j,G,t.NEAREST),l===!0&&(ke.length=0,ke.push(t.COLOR_ATTACHMENT0+he),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&ke.push(le),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ke))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let he=0;he<v.length;he++){a.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,ce.__webglColorRenderbuffer[he]);let E=n.get(v[he]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,E,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function De(b){return Math.min(i.maxSamples,b.samples)}function ue(b){let v=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Fe(b){let v=r.render.frame;d.get(b)!==v&&(d.set(b,v),b.update())}function Se(b,v){let U=b.colorSpace,j=b.format,G=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Mu&&U!==Yi&&(ft.getTransfer(U)===Mt?(j!==Hn||G!==Ka)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",U)),v}function we(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=Te,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=Ae,this.setTexture2D=de,this.setTexture2DArray=Q,this.setTexture3D=ye,this.setTextureCube=ie,this.rebindTextures=fe,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=k,this.useMultisampledRTT=ue,this.dispose=H}function v2(t,e){function a(n,i=Yi){let s,r=ft.getTransfer(i);if(n===Ka)return t.UNSIGNED_BYTE;if(n===rh)return t.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Kx)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===Jx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yx)return t.BYTE;if(n===Zx)return t.SHORT;if(n===al)return t.UNSIGNED_SHORT;if(n===sh)return t.INT;if(n===Fn)return t.UNSIGNED_INT;if(n===zn)return t.FLOAT;if(n===kn)return t.HALF_FLOAT;if(n===Qx)return t.ALPHA;if(n===jx)return t.RGB;if(n===Hn)return t.RGBA;if(n===Hi)return t.DEPTH_COMPONENT;if(n===Xi)return t.DEPTH_STENCIL;if(n===$x)return t.RED;if(n===lh)return t.RED_INTEGER;if(n===Fs)return t.RG;if(n===uh)return t.RG_INTEGER;if(n===ch)return t.RGBA_INTEGER;if(n===qu||n===Wu||n===Xu||n===Yu)if(r===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fh||n===dh||n===hh||n===ph)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ph)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mh||n===gh||n===xh||n===Sh||n===vh||n===Zu||n===yh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===mh||n===gh)return r===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sh)return s.COMPRESSED_R11_EAC;if(n===vh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Zu)return s.COMPRESSED_RG11_EAC;if(n===yh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_h||n===Mh||n===Lh||n===Ch||n===bh||n===Ah||n===Th||n===Ih||n===wh||n===Eh||n===Rh||n===Dh||n===Ph||n===Uh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_h)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Th)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ih)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ph)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uh)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nh||n===Oh||n===Bh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Nh)return r===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===zh||n===Ku||n===kh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ku)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}function L2(t,e){function a(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,r0(t)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,m,y,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),p(g,f)):f.isMeshPhongMaterial?(s(g,f),d(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),c(g,f),f.isMeshPhysicalMaterial&&h(g,f,_)):f.isMeshMatcapMaterial?(s(g,f),S(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),M(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,m,y):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,a(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,a(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ba&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,a(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ba&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,a(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,a(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,a(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let m=e.get(f),y=m.envMap,_=m.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(M2.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fb),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,a(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,a(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,a(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=y*.5,f.map&&(g.map.value=f.map,a(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,a(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function c(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,a(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,a(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function h(g,f,m){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,a(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,a(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,a(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,a(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,a(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,a(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ba&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,a(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,a(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,a(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,a(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,a(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,a(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,a(f.specularIntensityMap,g.specularIntensityMapTransform))}function S(g,f){f.matcap&&(g.matcap.value=f.matcap)}function M(g,f){let m=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function C2(t,e,a,n){let i={},s={};function r(m,y){let _=y.program;n.uniformBlockBinding(m,_,i[m.id])}function o(m,y){let _=i[m.id];_===void 0&&(S(m),_=l(m),i[m.id]=_,m.addEventListener("dispose",g));let A=y.program;n.updateUBOMapping(m,A);let T=e.render.frame;s[m.id]!==T&&(u(m),s[m.id]=T)}function l(m){let y=t.createBuffer(),_=m.__size,A=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,_,A),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function u(m){let y=i[m.id],_=m.uniforms,A=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let T=0,x=_.length;T<x;T++){let L=_[T];if(Array.isArray(L))for(let P=0,I=L.length;P<I;P++)d(L[P],T,P,A);else d(L,T,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(m,y,_,A){if(c(m,y,_,A)===!0){let T=m.__offset,x=m.value;if(Array.isArray(x)){let L=0;for(let P=0;P<x.length;P++){let I=x[P],N=M(I,!0);p(I,m.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,m.__data)}}function p(m,y,_){typeof m=="number"||typeof m=="boolean"?y[_]=m:m.isMatrix3?(y[_]=m.elements[0],y[_+1]=m.elements[1],y[_+2]=m.elements[2],y[_+3]=0,y[_+4]=m.elements[3],y[_+5]=m.elements[4],y[_+6]=m.elements[5],y[_+7]=0,y[_+8]=m.elements[6],y[_+9]=m.elements[7],y[_+10]=m.elements[8],y[_+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-_),_):m.toArray(y,_)}function c(m,y,_,A){let T=m.value,x=y+"_"+_;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let L=A[x],P=!1;for(let I=0;I<T.length;I++)h(T[I],L,I)===!0&&(P=!0);return P}return h(T,A,x)}function h(m,y,_){if(y[_]===void 0)return typeof m=="number"||typeof m=="boolean"?y[_]=m:ArrayBuffer.isView(m)?y[_]=m.slice():y[_]=m.clone(),!0;{let A=y[_];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return y[_]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(A.equals(m)===!1)return A.copy(m),!0}}return!1}function S(m){let y=m.uniforms,_=0,A=16;for(let x=0,L=y.length;x<L;x++){let P=Array.isArray(y[x])?y[x]:[y[x]];for(let I=0,N=P.length;I<N;I++){let O=P[I],X=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(y[x])||Array.isArray(O.value),H=_;for(let V=0,oe=X.length;V<oe;V++){let q=X[V],te=M(q,R),ne=_%A,Ae=ne%te.boundary,Te=ne+Ae;_+=Ae,Te!==0&&A-Te<te.storage&&(_+=A-Te),V===0&&(H=_),_+=te.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((_-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let T=_%A;return T>0&&(_+=A-T),m.__size=_,m.__cache={},this}function M(m,y){let _={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(_.boundary=4,_.storage=4):m.isVector2?(_.boundary=8,_.storage=8):m.isVector3||m.isColor?(_.boundary=16,_.storage=12):m.isVector4?(_.boundary=16,_.storage=16):m.isMatrix3?(_.boundary=16,_.storage=48):m.isMatrix4?(_.boundary=16,_.storage=64):m.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(_.boundary=16,_.storage=m.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(m){let y=m.target;y.removeEventListener("dispose",g),t.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function f(){for(let m in i)t.deleteBuffer(i[m]);i={},s={}}return{bind:r,update:o,dispose:f}}function A2(){return pi===null&&(pi=new Nd(b2,16,16,Fs,kn),pi.name="DFG_LUT",pi.minFilter=Oa,pi.magFilter=Oa,pi.wrapS=oi,pi.wrapT=oi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Vw,qw,Ww,Xw,Yw,Zw,Kw,Jw,Qw,jw,$w,e1,t1,a1,n1,i1,s1,r1,o1,l1,u1,c1,f1,d1,h1,p1,m1,g1,x1,S1,v1,y1,_1,M1,L1,C1,b1,A1,T1,I1,w1,E1,R1,D1,P1,U1,N1,O1,B1,F1,z1,k1,H1,G1,V1,q1,W1,X1,Y1,Z1,K1,J1,Q1,j1,$1,eE,tE,aE,nE,iE,sE,rE,oE,lE,uE,cE,fE,dE,hE,pE,mE,gE,xE,SE,vE,yE,_E,ME,LE,CE,bE,AE,TE,IE,wE,EE,RE,DE,PE,UE,NE,OE,BE,FE,zE,kE,HE,GE,VE,qE,WE,XE,YE,ZE,KE,JE,QE,jE,$E,eR,tR,aR,nR,iR,sR,rR,oR,lR,uR,cR,fR,dR,hR,pR,mR,gR,xR,SR,vR,yR,_R,at,Ce,mi,Gh,MR,ab,$u,UC,IR,wR,nb,ib,ER,RR,DR,qh,VR,sb,rb,ob,lb,ub,cb,FC,zC,kC,HC,GC,h0,p0,m0,f0,nl,DD,PD,WC,BD,Vh,VD,WD,YD,KD,QD,e2,x0,S0,l2,d2,h2,p2,m2,eb,Qu,d0,y2,_2,v0,y0,M2,fb,b2,pi,ec,Yh=rl(()=>{c0();c0();Vw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qw=`#ifdef USE_ALPHAHASH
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
#endif`,Ww=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kw=`#ifdef USE_AOMAP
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
#endif`,Jw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qw=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$w=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,b1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w1=`#ifdef USE_GRADIENTMAP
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
}`,E1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,U1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,k1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,H1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iE=`#ifdef USE_MORPHTARGETS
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
#endif`,sE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,oE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fE=`#ifdef USE_NORMALMAP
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
#endif`,dE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,SE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_E=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ME=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,AE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,TE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,IE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wE=`#ifdef USE_SKINNING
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
#endif`,EE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RE=`#ifdef USE_SKINNING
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
#endif`,DE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,UE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OE=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,BE=`#ifdef USE_TRANSMISSION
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
#endif`,FE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,zE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,HE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,GE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VE=`uniform sampler2D t2D;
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
}`,qE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZE=`#include <common>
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
}`,KE=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,JE=`#define DISTANCE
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
}`,QE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$E=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eR=`uniform float scale;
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
}`,tR=`uniform vec3 diffuse;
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
}`,aR=`#include <common>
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
}`,nR=`uniform vec3 diffuse;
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
}`,iR=`#define LAMBERT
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
}`,sR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rR=`#define MATCAP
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
}`,oR=`#define MATCAP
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
}`,lR=`#define NORMAL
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
}`,uR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cR=`#define PHONG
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
}`,fR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,dR=`#define STANDARD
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
}`,hR=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,pR=`#define TOON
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
}`,mR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,gR=`uniform float size;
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
}`,xR=`uniform vec3 diffuse;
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
}`,SR=`#include <common>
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
}`,vR=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,yR=`uniform float rotation;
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
}`,_R=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Vw,alphahash_pars_fragment:qw,alphamap_fragment:Ww,alphamap_pars_fragment:Xw,alphatest_fragment:Yw,alphatest_pars_fragment:Zw,aomap_fragment:Kw,aomap_pars_fragment:Jw,batching_pars_vertex:Qw,batching_vertex:jw,begin_vertex:$w,beginnormal_vertex:e1,bsdfs:t1,iridescence_fragment:a1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:o1,color_fragment:l1,color_pars_fragment:u1,color_pars_vertex:c1,color_vertex:f1,common:d1,defaultnormal_vertex:h1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:x1,colorspace_fragment:S1,colorspace_pars_fragment:v1,envmap_fragment:y1,envmap_common_pars_fragment:_1,envmap_pars_fragment:M1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:U1,envmap_vertex:C1,fog_vertex:b1,fog_pars_vertex:A1,fog_fragment:T1,fog_pars_fragment:I1,gradientmap_pars_fragment:w1,lightmap_pars_fragment:E1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:D1,lights_pars_begin:P1,lights_toon_fragment:N1,lights_toon_pars_fragment:O1,lights_phong_fragment:B1,lights_phong_pars_fragment:F1,lights_physical_fragment:z1,lights_physical_pars_fragment:k1,lights_fragment_begin:H1,lights_fragment_maps:G1,lights_fragment_end:V1,lightprobes_pars_fragment:q1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:X1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:K1,map_pars_fragment:J1,map_particle_fragment:Q1,map_particle_pars_fragment:j1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:eE,morphinstance_vertex:tE,morphcolor_vertex:aE,morphnormal_vertex:nE,morphtarget_pars_vertex:iE,morphtarget_vertex:sE,normal_fragment_begin:rE,normal_fragment_maps:oE,normal_pars_fragment:lE,normal_pars_vertex:uE,normal_vertex:cE,normalmap_pars_fragment:fE,clearcoat_normal_fragment_begin:dE,clearcoat_normal_fragment_maps:hE,clearcoat_pars_fragment:pE,iridescence_pars_fragment:mE,opaque_fragment:gE,packing:xE,premultiplied_alpha_fragment:SE,project_vertex:vE,dithering_fragment:yE,dithering_pars_fragment:_E,roughnessmap_fragment:ME,roughnessmap_pars_fragment:LE,shadowmap_pars_fragment:CE,shadowmap_pars_vertex:bE,shadowmap_vertex:AE,shadowmask_pars_fragment:TE,skinbase_vertex:IE,skinning_pars_vertex:wE,skinning_vertex:EE,skinnormal_vertex:RE,specularmap_fragment:DE,specularmap_pars_fragment:PE,tonemapping_fragment:UE,tonemapping_pars_fragment:NE,transmission_fragment:OE,transmission_pars_fragment:BE,uv_pars_fragment:FE,uv_pars_vertex:zE,uv_vertex:kE,worldpos_vertex:HE,background_vert:GE,background_frag:VE,backgroundCube_vert:qE,backgroundCube_frag:WE,cube_vert:XE,cube_frag:YE,depth_vert:ZE,depth_frag:KE,distance_vert:JE,distance_frag:QE,equirect_vert:jE,equirect_frag:$E,linedashed_vert:eR,linedashed_frag:tR,meshbasic_vert:aR,meshbasic_frag:nR,meshlambert_vert:iR,meshlambert_frag:sR,meshmatcap_vert:rR,meshmatcap_frag:oR,meshnormal_vert:lR,meshnormal_frag:uR,meshphong_vert:cR,meshphong_frag:fR,meshphysical_vert:dR,meshphysical_frag:hR,meshtoon_vert:pR,meshtoon_frag:mR,points_vert:gR,points_frag:xR,shadow_vert:SR,shadow_frag:vR,sprite_vert:yR,sprite_frag:_R},Ce={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},mi={basic:{uniforms:Ia([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Ia([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Ia([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Ia([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Ia([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Ia([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Ia([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Ia([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Ia([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Ia([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Ia([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Ia([Ce.common,Ce.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Ia([Ce.lights,Ce.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};mi.physical={uniforms:Ia([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};Gh={r:0,b:0,g:0},MR=new gt,ab=new We;ab.set(-1,0,0,0,1,0,0,0,1);$u=class extends fn{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ru(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ps(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ba,blending:Cr});s.uniforms.tEquirect.value=a;let r=new Za(i,s),o=a.minFilter;return a.minFilter===Wi&&(a.minFilter=Oa),new Qo(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},UC=256,IR=3,wR=20,nb=256,ib=16,ER=3,RR=new B,DR=new Xe,qh=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qo(1,10,null),this._boxMesh=new Za(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=RR}=s,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),d=this._getSourceTarget(!0);a>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,c=l.autoClearColor,h=l.autoClearDepth,S=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(DR));let g=new Qo(n,i,d);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=c,l.autoClearDepth=h,l.autoClearStencil=S,e.background=M,a>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,a)),this._applyPMREM(u),u}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=BC(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=OC(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,a){return a>0?1-Math.sqrt(1-e/a):0}_setSize(e){this._cubeSize=Math.max(UC,wC(e))}_fromTexture(e,a){e.mapping===Ar||e.mapping===tl?this._setSize(e.image.length===0?UC:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=a||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,a=NC(e,!1,!1),n=Math.log2(e)-IR;for(let i=0;i<=n;i++)a.texture.mipmaps.push({width:e>>i,height:e>>i});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(e=!1){let a=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==a||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=NC(a,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,a,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=a;let r=e.width>>a;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let a;e.mapping===Ar||e.mapping===tl?(this._cubemapMaterial===null&&(this._cubemapMaterial=BC()),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=OC()),a=this._equirectMaterial),a.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,a)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PR(),this._integrationMaterial=UR());let a=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(a/ib);for(let r=0;r<=n;r++){let o=t.lodToRoughness(r,n);if(r>n-ER)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(a)+.5*Math.log2(6/(nb*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,a){this._blurMaterial===null&&(this._blurMaterial=NR());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};VR={[zx]:"LINEAR_TONE_MAPPING",[kx]:"REINHARD_TONE_MAPPING",[Hx]:"CINEON_TONE_MAPPING",[Gx]:"ACES_FILMIC_TONE_MAPPING",[qx]:"AGX_TONE_MAPPING",[Wx]:"NEUTRAL_TONE_MAPPING",[Vx]:"CUSTOM_TONE_MAPPING"};sb=new Xa,rb=new qi(1,1),ob=new Du(1),lb=new bu,ub=new Pd,cb=new Ru,FC=[],zC=[],kC=new Float32Array(16),HC=new Float32Array(9),GC=new Float32Array(4);h0=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=cD(a.type)}},p0=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=ED(a.type)}},m0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},f0=/(\w+)(\])?(\[|\.)?/g;nl=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(a,r),l=e.getUniformLocation(a,o.name);RD(o,l,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};DD=37297,PD=0;WC=new We;BD={[zx]:"Linear",[kx]:"Reinhard",[Hx]:"Cineon",[Gx]:"ACESFilmic",[qx]:"AgX",[Wx]:"Neutral",[Vx]:"Custom"};Vh=new B;VD=/^[ \t]*#include +<([\w\d./]+)>/gm;WD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;YD={[Gu]:"SHADOWMAP_TYPE_PCF",[$o]:"SHADOWMAP_TYPE_VSM"};KD={[tl]:"ENVMAP_MODE_REFRACTION"};QD={[th]:"ENVMAP_BLENDING_MULTIPLY",[hC]:"ENVMAP_BLENDING_MIX",[pC]:"ENVMAP_BLENDING_ADD"};e2=0,x0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,a,n){let i=this._getShaderCacheForMaterial(e);return i.has(a)===!1&&(i.add(a),a.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new S0(e),a.set(e,n)),n}},S0=class{constructor(e){this.id=e2++,this.code=e,this.usedTimes=0}};l2=0;d2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p2=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],m2=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],eb=new gt,Qu=new B,d0=new B;y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_2=`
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

}`,v0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new Pu(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new di({vertexShader:y2,fragmentShader:_2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Za(new Ou(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},y0=class extends ui{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,d=null,p=null,c=null,h=null,S=null,M=typeof XRWebGLBinding<"u",g=new v0,f={},m=a.getContextAttributes(),y=null,_=null,A=[],T=[],x=new qe,L=null,P=null,I=new cn;I.viewport=new xt;let N=new cn;N.viewport=new xt;let O=[I,N],X=new eh,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let de=A[ee];return de===void 0&&(de=new Zo,A[ee]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ee){let de=A[ee];return de===void 0&&(de=new Zo,A[ee]=de),de.getGripSpace()},this.getHand=function(ee){let de=A[ee];return de===void 0&&(de=new Zo,A[ee]=de),de.getHandSpace()};function Z(ee){let de=T.indexOf(ee.inputSource);if(de===-1)return;let Q=A[de];Q!==void 0&&(Q.update(ee.inputSource,ee.frame,u||r),Q.dispatchEvent({type:ee.type,data:ee.inputSource}))}function V(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",oe);for(let ee=0;ee<A.length;ee++){let de=T[ee];de!==null&&(T[ee]=null,A[ee].disconnect(de))}R=null,H=null,g.reset();for(let ee in f)delete f[ee];if(e.setRenderTarget(y),h=null,c=null,p=null,i=null,_=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(x.width,x.height,!1),P!==null){let ee=P.camera;ee.fov=P.fov,ee.zoom=P.zoom,ee.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(ee){u=ee},this.getBaseLayer=function(){return c!==null?c:h},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(i,a)),p},this.getFrame=function(){return S},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",oe),m.xrCompatible!==!0&&await a.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ye=null,ie=null;m.depth&&(ie=m.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Q=m.stencil?Xi:Hi,ye=m.stencil?Tr:Fn);let Ie={colorFormat:a.RGBA8,depthFormat:ie,scaleFactor:s};p=this.getBinding(),c=p.createProjectionLayer(Ie),i.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),_=new fn(c.textureWidth,c.textureHeight,{format:Hn,type:Ka,depthTexture:new qi(c.textureWidth,c.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,a,Q),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new fn(h.framebufferWidth,h.framebufferHeight,{format:Hn,type:Ka,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(ee){for(let de=0;de<ee.removed.length;de++){let Q=ee.removed[de],ye=T.indexOf(Q);ye>=0&&(T[ye]=null,A[ye].disconnect(Q))}for(let de=0;de<ee.added.length;de++){let Q=ee.added[de],ye=T.indexOf(Q);if(ye===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=T.length){T.push(Q),ye=Ie;break}else if(T[Ie]===null){T[Ie]=Q,ye=Ie;break}if(ye===-1)break}let ie=A[ye];ie&&ie.connect(Q)}}function q(ee,de){de===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(de.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let de=ee.near,Q=ee.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),X.near=N.near=I.near=de,X.far=N.far=I.far=Q,(R!==X.near||H!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),R=X.near,H=X.far),X.layers.mask=ee.layers.mask|6,I.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let ye=ee.parent,ie=X.cameras;q(X,ye);for(let Ie=0;Ie<ie.length;Ie++)q(ie[Ie],ye);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&ee.isPerspectiveCamera&&(P={camera:ee,fov:ee.fov,zoom:ee.zoom}),te(ee,X,ye)};function te(ee,de,Q){Q===null?ee.matrix.copy(de.matrixWorld):(ee.matrix.copy(Q.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(de.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(de.projectionMatrix),ee.projectionMatrixInverse.copy(de.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ed*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(c===null&&h===null))return l},this.setFoveation=function(ee){l=ee,c!==null&&(c.fixedFoveation=ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(ee){return f[ee]};let ne=null;function Ae(ee,de){if(d=de.getViewerPose(u||r),S=de,d!==null){let Q=d.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let ye=!1;Q.length!==X.cameras.length&&(X.cameras.length=0,ye=!0);for(let Re=0;Re<Q.length;Re++){let Qe=Q[Re],it=null;if(h!==null)it=h.getViewport(Qe);else{let Gt=p.getViewSubImage(c,Qe);it=Gt.viewport,Re===0&&(e.setRenderTargetTextures(_,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(_))}let Ge=O[Re];Ge===void 0&&(Ge=new cn,Ge.layers.enable(Re),Ge.viewport=new xt,O[Re]=Ge),Ge.matrix.fromArray(Qe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Qe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(it.x,it.y,it.width,it.height),Re===0&&(X.matrix.copy(Ge.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ye===!0&&X.cameras.push(Ge)}let ie=i.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let Re=p.getDepthInformation(Q[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,i.renderState)}if(ie&&ie.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let Re=0;Re<Q.length;Re++){let Qe=Q[Re].camera;if(Qe){let it=f[Qe];it||(it=new Pu,f[Qe]=it);let Ge=p.getCameraImage(Qe);it.sourceTexture=Ge}}}}for(let Q=0;Q<A.length;Q++){let ye=T[Q],ie=A[Q];ye!==null&&ie!==void 0&&ie.update(ye,de,u||r)}ne&&ne(ee,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),S=null}let Te=new tb;Te.setAnimationLoop(Ae),this.setAnimationLoop=function(ee){ne=ee},this.dispose=function(){}}},M2=new gt,fb=new We;fb.set(-1,0,0,0,1,0,0,0,1);b2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;ec=class{constructor(e={}){let{canvas:a=bC(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:c=!1,outputBufferType:h=Ka}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=r;let M=h,g=new Set([ch,uh,lh]),f=new Set([Ka,Fn,al,Tr,rh,oh]),m=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],L=[],P=null;this.domElement=a,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,O=null,X=null,R=null,H=null;this._outputColorSpace=Na;let Z=0,V=0,oe=null,q=-1,te=null,ne=new xt,Ae=new xt,Te=null,ee=new Xe(0),de=0,Q=a.width,ye=a.height,ie=1,Ie=null,ht=null,Re=new xt(0,0,Q,ye),Qe=new xt(0,0,Q,ye),it=!1,Ge=new fi,Gt=new Od,zt=!1,$t=!1,k=new gt,re=new B,ge=new xt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ze(){return oe===null?ie:1}let w=n;function ke(C,D){return a.getContext(C,D)}let Ze,De,ue,Fe,Se,we,b,v,U,j,G,le,ce,Y,K,he,E,$,J,ve,me,xe,Oe;try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"187"}`),a.addEventListener("webglcontextlost",Ee,!1),a.addEventListener("webglcontextrestored",He,!1),a.addEventListener("webglcontextcreationerror",_e,!1),w===null){let D="webgl2";if(w=ke(D,C),w===null)throw ke(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(C){throw a.removeEventListener("webglcontextlost",Ee,!1),a.removeEventListener("webglcontextrestored",He,!1),a.removeEventListener("webglcontextcreationerror",_e,!1),Ke("WebGLRenderer: "+C.message),C}function je(){Ze=new BR(w),Ze.init(),me=new v2(w,Ze),De=new AR(w,Ze,e,me),ue=new x2(w,Ze),De.reversedDepthBuffer&&c&&ue.buffers.depth.setReversed(!0),X=w.createFramebuffer(),R=w.createFramebuffer(),H=w.createFramebuffer(),Fe=new kR(w),Se=new n2,we=new S2(w,Ze,ue,Se,De,me,Fe),b=new OR(I),v=new Gw(w),xe=new CR(w,v),U=new FR(w,v,Fe,xe),j=new GR(w,U,v,xe,Fe),$=new HR(w,De,we),K=new TR(Se),G=new a2(I,b,Ze,De,xe,K),le=new L2(I,Se),ce=new s2,Y=new f2(Ze),E=new LR(I,b,ue,j,S,l),he=new g2(I,j,De),Oe=new C2(w,Fe,De,ue),J=new bR(w,Ze,Fe),ve=new zR(w,Ze,Fe),Fe.programs=G.programs,I.capabilities=De,I.extensions=Ze,I.properties=Se,I.renderLists=ce,I.shadowMap=he,I.state=ue,I.info=Fe}M!==Ka&&(P=new qR(M,a.width,a.height,o,i,s));let se=new y0(I,w);this.xr=se,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let C=Ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(C){C!==void 0&&(ie=C,this.setSize(Q,ye,!1))},this.getSize=function(C){return C.set(Q,ye)},this.setSize=function(C,D,W=!0){if(se.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,ye=D,a.width=Math.floor(C*ie),a.height=Math.floor(D*ie),W===!0&&(a.style.width=C+"px",a.style.height=D+"px"),P!==null&&P.setSize(a.width,a.height),this.setViewport(0,0,C,D)},this.getDrawingBufferSize=function(C){return C.set(Q*ie,ye*ie).floor()},this.setDrawingBufferSize=function(C,D,W){Q=C,ye=D,ie=W,a.width=Math.floor(C*W),a.height=Math.floor(D*W),this.setViewport(0,0,C,D)},this.setEffects=function(C){if(M===Ka){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let D=0;D<C.length;D++)if(C[D].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(Re)},this.setViewport=function(C,D,W,F){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,D,W,F),ue.viewport(ne.copy(Re).multiplyScalar(ze()).round())},this.getScissor=function(C){return C.copy(Qe)},this.setScissor=function(C,D,W,F){C.isVector4?Qe.set(C.x,C.y,C.z,C.w):Qe.set(C,D,W,F),ue.scissor(Ae.copy(Qe).multiplyScalar(ze()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(C){ue.setScissorTest(it=C)},this.setOpaqueSort=function(C){Ie=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(C=!0,D=!0,W=!0){let F=0;if(C){let z=!1;if(oe!==null){let Le=oe.texture.format;z=g.has(Le)}if(z){let Le=oe.texture.type,Pe=f.has(Le),Me=E.getClearColor(),be=E.getClearAlpha(),Be=Me.r,$e=Me.g,lt=Me.b;Pe?(m[0]=Be,m[1]=$e,m[2]=lt,m[3]=be,w.clearBufferuiv(w.COLOR,0,m)):(y[0]=Be,y[1]=$e,y[2]=lt,y[3]=be,w.clearBufferiv(w.COLOR,0,y))}else F|=w.COLOR_BUFFER_BIT}D&&(F|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&w.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){a.removeEventListener("webglcontextlost",Ee,!1),a.removeEventListener("webglcontextrestored",He,!1),a.removeEventListener("webglcontextcreationerror",_e,!1),E.dispose(),ce.dispose(),Y.dispose(),we.dispose(),Se.dispose(),b.dispose(),j.dispose(),U.dispose(),xe.dispose(),Oe.dispose(),G.dispose(),se.dispose(),se.removeEventListener("sessionstart",C0),se.removeEventListener("sessionend",b0),zs.stop()};function Ee(C){C.preventDefault(),i0("WebGLRenderer: Context Lost."),N=!0}function He(){i0("WebGLRenderer: Context Restored."),N=!1;let C=Fe.autoReset,D=he.enabled,W=he.autoUpdate,F=he.needsUpdate,z=he.type;je(),Fe.autoReset=C,he.enabled=D,he.autoUpdate=W,he.needsUpdate=F,he.type=z}function _e(C){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){let D=C.target;D.removeEventListener("dispose",ot),Xt(D)}function Xt(C){gi(C),Se.remove(C)}function gi(C){let D=Se.get(C).programs;D!==void 0&&(D.forEach(function(W){G.releaseProgram(W)}),C.isShaderMaterial&&G.releaseShaderCache(C))}this.renderBufferDirect=function(C,D,W,F,z,Le){D===null&&(D=pe);let Pe=z.isMesh&&z.matrixWorld.determinantAffine()<0,Me=_b(C,D,W,F,z);ue.setMaterial(F,Pe);let be=W.index,Be=1;if(F.wireframe===!0){if(be=U.getWireframeAttribute(W),be===void 0)return;Be=2}let $e=W.drawRange,lt=W.attributes.position,Ue=$e.start*Be,ut=($e.start+$e.count)*Be;Le!==null&&(Ue=Math.max(Ue,Le.start*Be),ut=Math.min(ut,(Le.start+Le.count)*Be)),be!==null?(Ue=Math.max(Ue,0),ut=Math.min(ut,be.count)):lt!=null&&(Ue=Math.max(Ue,0),ut=Math.min(ut,lt.count));let Zt=ut-Ue;if(Zt<0||Zt===1/0)return;xe.setup(z,F,Me,W,be);let Et,Tt=J;if(be!==null&&(Et=v.get(be),Tt=ve,Tt.setIndex(Et)),z.isMesh)F.wireframe===!0?(ue.setLineWidth(F.wireframeLinewidth*ze()),Tt.setMode(w.LINES)):Tt.setMode(w.TRIANGLES);else if(z.isLine){let _a=F.linewidth;_a===void 0&&(_a=1),ue.setLineWidth(_a*ze()),z.isLineSegments?Tt.setMode(w.LINES):z.isLineLoop?Tt.setMode(w.LINE_LOOP):Tt.setMode(w.LINE_STRIP)}else z.isPoints?Tt.setMode(w.POINTS):z.isSprite&&Tt.setMode(w.TRIANGLES);if(z.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Tt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let _a=z._multiDrawStarts,Ne=z._multiDrawCounts,wa=z._multiDrawCount,St=be?v.get(be).bytesPerElement:1,ks=Se.get(F).currentProgram.getUniforms();for(let Ma=0;Ma<wa;Ma++)ks.setValue(w,"_gl_DrawID",Ma),Tt.render(_a[Ma]/St,Ne[Ma])}else if(z.isInstancedMesh)Tt.renderInstances(Ue,Zt,z.count);else if(W.isInstancedBufferGeometry){let _a=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ne=Math.min(W.instanceCount,_a);Tt.renderInstances(Ue,Zt,Ne)}else Tt.render(Ue,Zt)};function L0(C,D,W,F){O!==null&&C.isNodeMaterial&&O.setObject(F,C),zt===!0&&K.setState(C,W,!1),C.transparent===!0&&C.side===Fa&&C.forceSinglePass===!1?(C.side=Ba,C.needsUpdate=!0,sl(C,D,F),C.side=Bs,C.needsUpdate=!0,sl(C,D,F),C.side=Fa):sl(C,D,F)}this.compile=function(C,D,W=null){W===null&&(W=C),O!==null&&O.renderStart(C,D,W),T=Y.get(W),T.init(D),L.push(T),W.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),C!==W&&C.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),$t=this.localClippingEnabled,zt=K.init(this.clippingPlanes,$t),zt===!0&&K.setGlobalState(this.clippingPlanes,D),O!==null&&he.render(T.state.shadowsArray,W,D);let F=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let Le=z.material;if(Le)if(Array.isArray(Le))for(let Pe=0;Pe<Le.length;Pe++){let Me=Le[Pe];L0(Me,W,D,z),F.add(Me)}else L0(Le,W,D,z),F.add(Le)}),T=L.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(C,D,W=null){let F=this.compile(C,D,W);return new Promise(z=>{function Le(){if(F.forEach(function(Pe){let be=Se.get(Pe).currentProgram;(be===void 0||be.isReady())&&F.delete(Pe)}),F.size===0){z(C);return}setTimeout(Le,10)}Ze.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Jh=null;function vb(C){Jh&&Jh(C)}function C0(){zs.stop()}function b0(){zs.start()}let zs=new tb;zs.setAnimationLoop(vb),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(C){Jh=C,se.setAnimationLoop(C),C===null?zs.stop():zs.start()},se.addEventListener("sessionstart",C0),se.addEventListener("sessionend",b0),this.render=function(C,D){if(D!==void 0&&D.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(C,D);let W=se.enabled===!0&&se.isPresenting===!0,F=P!==null&&(oe===null||W)&&P.begin(I,oe);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(D),D=se.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,D,oe),T=Y.get(C,L.length),T.init(D),T.state.textureUnits=we.getTextureUnits(),L.push(T),k.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Gt.setFromArrayCamera(D):Ge.setFromProjectionMatrix(k,Cn,D.reversedDepth),$t=this.localClippingEnabled,zt=K.init(this.clippingPlanes,$t),A=ce.get(C,x.length),A.init(),x.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Pe=I.xr.getDepthSensingMesh();Pe!==null&&Qh(Pe,D,-1/0,I.sortObjects)}Qh(C,D,0,I.sortObjects),A.finish(),O!==null&&O.updateLights(T.state.lightsArray),I.sortObjects===!0&&A.sort(Ie,ht),fe=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,fe&&E.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),zt===!0&&K.beginShadows();let z=T.state.shadowsArray;if(he.render(z,C,D),zt===!0&&K.endShadows(),(F&&P.hasRenderPass())===!1){let Pe=A.opaque,Me=A.transmissive;if(T.setupLights(),D.isArrayCamera){let be=D.cameras;if(Me.length>0)for(let Be=0,$e=be.length;Be<$e;Be++){let lt=be[Be];T0(Pe,Me,C,lt)}fe&&E.render(C);for(let Be=0,$e=be.length;Be<$e;Be++){let lt=be[Be];A0(A,C,lt,lt.viewport)}}else Me.length>0&&T0(Pe,Me,C,D),fe&&E.render(C),A0(A,C,D)}oe!==null&&V===0&&(we.updateMultisampleRenderTarget(oe),we.updateRenderTargetMipmap(oe)),F&&P.end(I),C.isScene===!0&&C.onAfterRender(I,C,D),xe.resetDefaultState(),q=-1,te=null,L.pop(),L.length>0?(T=L[L.length-1],we.setTextureUnits(T.state.textureUnits),zt===!0&&K.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function Qh(C,D,W,F){if(C.visible===!1)return;if(C.layers.test(D.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(D);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let Pe=D.isArrayCamera?Gt:Ge;if(!C.frustumCulled||C.intersectsFrustum(Pe)){F&&ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(k);let Me=j.update(C),be=C.material;be.visible&&A.push(C,Me,be,W,ge.z,null,D)}}else if(C.isMesh||C.isLine||C.isPoints){let Pe=D.isArrayCamera?Gt:Ge;if(!C.frustumCulled||C.intersectsFrustum(Pe)){let Me=j.update(C),be=C.material;if(F&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ge.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ge.copy(Me.boundingSphere.center)),ge.applyMatrix4(C.matrixWorld).applyMatrix4(k)),Array.isArray(be)){let Be=Me.groups;for(let $e=0,lt=Be.length;$e<lt;$e++){let Ue=Be[$e],ut=be[Ue.materialIndex];ut&&ut.visible&&A.push(C,Me,ut,W,ge.z,Ue,D)}}else be.visible&&A.push(C,Me,be,W,ge.z,null,D)}}}let Le=C.children;for(let Pe=0,Me=Le.length;Pe<Me;Pe++)Qh(Le[Pe],D,W,F)}function A0(C,D,W,F){let{opaque:z,transmissive:Le,transparent:Pe}=C;T.setupLightsView(W),zt===!0&&K.setGlobalState(I.clippingPlanes,W),F&&ue.viewport(ne.copy(F)),z.length>0&&sc(z,D,W),Le.length>0&&sc(Le,D,W),Pe.length>0&&sc(Pe,D,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function T0(C,D,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let Ue=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new fn(1,1,{generateMipmaps:!0,type:Ue?kn:Ka,minFilter:Wi,samples:Math.max(4,De.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Le=T.state.transmissionRenderTarget[F.id],Pe=F.viewport||ne;Le.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);let Me=I.getRenderTarget(),be=I.getActiveCubeFace(),Be=I.getActiveMipmapLevel();I.setRenderTarget(Le),I.getClearColor(ee),de=I.getClearAlpha(),de<1&&I.setClearColor(16777215,.5),I.clear(),fe&&E.render(W);let $e=I.toneMapping;I.toneMapping=hi;let lt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),T.setupLightsView(F),zt===!0&&K.setGlobalState(I.clippingPlanes,F),sc(C,W,F),we.updateMultisampleRenderTarget(Le),we.updateRenderTargetMipmap(Le),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ut=0,Zt=D.length;ut<Zt;ut++){let Et=D[ut],{object:Tt,geometry:_a,material:Ne,group:wa}=Et;if(Ne.side===Fa&&Tt.layers.test(F.layers)){let St=Ne.side;Ne.side=Ba,Ne.needsUpdate=!0,I0(Tt,W,F,_a,Ne,wa),Ne.side=St,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(we.updateMultisampleRenderTarget(Le),we.updateRenderTargetMipmap(Le))}I.setRenderTarget(Me,be,Be),I.setClearColor(ee,de),lt!==void 0&&(F.viewport=lt),I.toneMapping=$e}function sc(C,D,W){let F=D.isScene===!0?D.overrideMaterial:null;for(let z=0,Le=C.length;z<Le;z++){let Pe=C[z],{object:Me,geometry:be,group:Be}=Pe,$e=Pe.material;$e.allowOverride===!0&&F!==null&&($e=F),Me.layers.test(W.layers)&&I0(Me,D,W,be,$e,Be)}}function I0(C,D,W,F,z,Le){O!==null&&z.isNodeMaterial&&O.setObject(C,z),C.onBeforeRender(I,D,W,F,z,Le),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(I,D,W,F,C,Le),z.transparent===!0&&z.side===Fa&&z.forceSinglePass===!1?(z.side=Ba,z.needsUpdate=!0,I.renderBufferDirect(W,D,F,z,C,Le),z.side=Bs,z.needsUpdate=!0,I.renderBufferDirect(W,D,F,z,C,Le),z.side=Fa):I.renderBufferDirect(W,D,F,z,C,Le),C.onAfterRender(I,D,W,F,z,Le)}function w0(C){let D=0;for(let W of C)W.texture!==null&&D++;return D}function sl(C,D,W){D.isScene!==!0&&(D=pe);let F=Se.get(C),z=T.state.lights,Le=T.state.shadowsArray,Pe=z.state.version,Me=G.getParameters(C,z.state,Le,D,W,T.state.lightProbeGridArray),be=G.getProgramCacheKey(Me),Be=F.programs;F.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?D.environment:null,F.fog=D.fog;let $e=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;F.envMap=b.get(C.envMap||F.environment,$e),F.envMapRotation=F.environment!==null&&C.envMap===null?D.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",ot),Be=new Map,F.programs=Be,F.programVariants=new Map);let lt=Be.get(be);if(lt!==void 0){if(F.currentProgram===lt&&F.lightsStateVersion===Pe)return R0(C,Me),lt}else Me.uniforms=G.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,W,Me),C.onBeforeCompile(Me,I),lt=G.acquireProgram(Me,be),Be.set(be,lt),F.uniforms=Me.uniforms;let Ue=F.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=K.uniform),R0(C,Me),F.needsLights=Lb(C),F.lightsStateVersion=Pe,F.needsLights&&(Ue.ambientLightColor.value=z.state.ambient,Ue.lightProbe.value=z.state.probe,Ue.sunLights.value=z.state.sun,Ue.sunLightShadows.value=z.state.sunShadow,Ue.directionalLights.value=z.state.directional,Ue.directionalLightShadows.value=z.state.directionalShadow,Ue.spotLights.value=z.state.spot,Ue.spotLightShadows.value=z.state.spotShadow,Ue.rectAreaLights.value=z.state.rectArea,Ue.ltc_1.value=z.state.rectAreaLTC1,Ue.ltc_2.value=z.state.rectAreaLTC2,Ue.pointLights.value=z.state.point,Ue.pointLightShadows.value=z.state.pointShadow,Ue.hemisphereLights.value=z.state.hemi,Ue.sunShadowMatrix.value=z.state.sunShadowMatrix,Ue.sunShadowCascade.value=z.state.sunShadowCascade,Ue.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ue.spotLightMatrix.value=z.state.spotLightMatrix,Ue.spotLightMap.value=z.state.spotLightMap,Ue.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=w0(T.state.lightProbeGridArray),F.currentProgram=lt,F.uniformsList=null,lt}function yb(C,D,W,F,z){let Le=Se.get(C),Pe=Le.currentProgram.id+","+F+","+z,Me=Le.programVariants.get(Pe);return Me===void 0?(Me=sl(C,D,W),Le.programVariants.set(Pe,Me)):(Le.currentProgram=Me,Le.uniformsList=null,Le.outputColorSpace=F,Le.toneMapping=z),Me}function E0(C){if(C.uniformsList===null){let D=C.currentProgram.getUniforms();C.uniformsList=nl.seqWithValue(D.seq,C.uniforms)}return C.uniformsList}function R0(C,D){let W=Se.get(C);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function _b(C,D,W,F,z){D.isScene!==!0&&(D=pe),we.resetTextureUnits();let Le=D.fog,Pe=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?D.environment:null,Me=oe===null?I.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ft.workingColorSpace,be=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Be=b.get(F.envMap||Pe,be),$e=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,lt=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ue=!!W.morphAttributes.position,ut=!!W.morphAttributes.normal,Zt=!!W.morphAttributes.color,Et=hi;F.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Et=I.toneMapping);let Tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_a=Tt!==void 0?Tt.length:0,Ne=Se.get(F),wa=T.state.lights;if(zt===!0&&($t===!0||C!==te)){let kt=C===te&&F.id===q;K.setState(F,C,kt)}let St=!1,ks=!1;F.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==wa.state.version||z.isBatchedMesh&&Ne.batching===!1||!z.isBatchedMesh&&Ne.batching===!0||z.isBatchedMesh&&Ne.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ne.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ne.instancing===!1||!z.isInstancedMesh&&Ne.instancing===!0||z.isSkinnedMesh&&Ne.skinning===!1||!z.isSkinnedMesh&&Ne.skinning===!0||z.isInstancedMesh&&Ne.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ne.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ne.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ne.instancingMorph===!1&&z.morphTexture!==null||Ne.envMap!==Be||F.fog===!0&&Ne.fog!==Le||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==K.numPlanes||Ne.numIntersection!==K.numIntersection)||Ne.vertexAlphas!==$e||Ne.vertexTangents!==lt||Ne.morphTargets!==Ue||Ne.morphNormals!==ut||Ne.morphColors!==Zt||Ne.morphTargetsCount!==_a||Ne.numLightProbeGrids!==w0(T.state.lightProbeGridArray)?St=!0:(Ne.outputColorSpace!==Me||Ne.toneMapping!==Et)&&(ks=!0):(St=!0,Ne.__version=F.version);let Ma=Ne.currentProgram;(St===!0||ks===!0)&&(Ma=ks===!0?yb(F,D,z,Me,Et):sl(F,D,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,Ma,Ne));let rc=!1,Ki=!1,Hs=!1,pt=Ma.getUniforms(),da=Ne.uniforms;if(ue.useProgram(Ma.program)&&(rc=!0,Ki=!0,Hs=!0),F.id!==q&&(q=F.id,Ki=!0),rc||te!==C){ue.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pt.setValue(w,"projectionMatrix",C.projectionMatrix),pt.setValue(w,"viewMatrix",C.matrixWorldInverse);let sa=pt.map.cameraPosition;sa!==void 0&&sa.setValue(w,re.setFromMatrixPosition(C.matrixWorld)),De.logarithmicDepthBuffer&&pt.setValue(w,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&pt.setValue(w,"isOrthographic",C.isOrthographicCamera===!0),te!==C&&(te=C,Ki=!0,Hs=!0)}if(Ne.needsLights&&(wa.state.sunShadowMap.length>0&&pt.setValue(w,"sunShadowMap",wa.state.sunShadowMap,we),wa.state.directionalShadowMap.length>0&&pt.setValue(w,"directionalShadowMap",wa.state.directionalShadowMap,we),wa.state.spotShadowMap.length>0&&pt.setValue(w,"spotShadowMap",wa.state.spotShadowMap,we),wa.state.pointShadowMap.length>0&&pt.setValue(w,"pointShadowMap",wa.state.pointShadowMap,we)),z.isSkinnedMesh){pt.setOptional(w,z,"bindMatrix"),pt.setOptional(w,z,"bindMatrixInverse");let kt=z.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),pt.setValue(w,"boneTexture",kt.boneTexture,we))}z.isBatchedMesh&&(pt.setOptional(w,z,"batchingTexture"),pt.setValue(w,"batchingTexture",z._matricesTexture,we),pt.setOptional(w,z,"batchingIdTexture"),pt.setValue(w,"batchingIdTexture",z._indirectTexture,we),pt.setOptional(w,z,"batchingColorTexture"),z._colorsTexture!==null&&pt.setValue(w,"batchingColorTexture",z._colorsTexture,we));let bn=W.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&$.update(z,W,Ma),(Ki||Ne.receiveShadow!==z.receiveShadow)&&(Ne.receiveShadow=z.receiveShadow,pt.setValue(w,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&D.environment!==null&&(da.envMapIntensity.value=D.environmentIntensity),da.dfgLUT!==void 0&&(da.dfgLUT.value=A2()),Ki){if(pt.setValue(w,"toneMappingExposure",I.toneMappingExposure),Ne.needsLights&&Mb(da,Hs),Le&&F.fog===!0&&le.refreshFogUniforms(da,Le),le.refreshMaterialUniforms(da,F,ie,ye,T.state.transmissionRenderTarget[C.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let kt=_,sa=0;for(let xi of T.state.lightProbeGridArray)xi.texture!==null&&(kt.textures[sa]=xi.texture,kt.min[sa]=xi.boundingBox.min,kt.max[sa]=xi.boundingBox.max,kt.resolution[sa]=xi.resolution,sa++);for(let xi in kt)kt[xi].length=sa;da.probesSH.value=kt.textures,da.probesMin.value=kt.min,da.probesMax.value=kt.max,da.probesResolution.value=kt.resolution}nl.upload(w,E0(Ne),da,we)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(nl.upload(w,E0(Ne),da,we),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&pt.setValue(w,"center",z.center),pt.setValue(w,"modelViewMatrix",z.modelViewMatrix),pt.setValue(w,"normalMatrix",z.normalMatrix),pt.setValue(w,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let kt=F.uniformsGroups;for(let sa=0,xi=kt.length;sa<xi;sa++){let P0=kt[sa];Oe.update(P0,Ma),Oe.bind(P0,Ma)}}return Ma}function Mb(C,D){C.ambientLightColor.needsUpdate=D,C.lightProbe.needsUpdate=D,C.sunLights.needsUpdate=D,C.sunLightShadows.needsUpdate=D,C.directionalLights.needsUpdate=D,C.directionalLightShadows.needsUpdate=D,C.pointLights.needsUpdate=D,C.pointLightShadows.needsUpdate=D,C.spotLights.needsUpdate=D,C.spotLightShadows.needsUpdate=D,C.rectAreaLights.needsUpdate=D,C.hemisphereLights.needsUpdate=D}function Lb(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(C,D,W){let F=Se.get(C);F.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Se.get(C.texture).__webglTexture=D,Se.get(C.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,D){let W=Se.get(C);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(C,D=0,W=0){oe=C,Z=D,V=W;let F=null,z=!1,Le=!1;if(C){let Me=Se.get(C);if(Me.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(w.FRAMEBUFFER,Me.__webglFramebuffer),ne.copy(C.viewport),Ae.copy(C.scissor),Te=C.scissorTest,ue.viewport(ne),ue.scissor(Ae),ue.setScissorTest(Te),q=-1;return}else if(Me.__webglFramebuffer===void 0)we.setupRenderTarget(C);else if(Me.__hasExternalTextures)we.rebindTextures(C,Se.get(C.texture).__webglTexture,Se.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $e=C.depthTexture;if(Me.__boundDepthTexture!==$e){if($e!==null&&Se.has($e)&&(C.width!==$e.image.width||C.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(C)}}let be=C.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Le=!0);let Be=Se.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Be[D])?F=Be[D][W]:F=Be[D],z=!0):C.samples>0&&we.useMultisampledRTT(C)===!1?F=Se.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[W]:F=Be,ne.copy(C.viewport),Ae.copy(C.scissor),Te=C.scissorTest}else ne.copy(Re).multiplyScalar(ie).floor(),Ae.copy(Qe).multiplyScalar(ie).floor(),Te=it;if(W!==0&&(F=X),ue.bindFramebuffer(w.FRAMEBUFFER,F)&&ue.drawBuffers(C,F),ue.viewport(ne),ue.scissor(Ae),ue.setScissorTest(Te),z){let Me=Se.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me.__webglTexture,W)}else if(Le){let Me=D;for(let be=0;be<C.textures.length;be++){let Be=Se.get(C.textures[be]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+be,Be.__webglTexture,W,Me)}}else if(C!==null&&W!==0){let Me=Se.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Me.__webglTexture,W)}q=-1};function D0(C){let D=Se.get(C);return(D.__readFormat!==C.format||D.__readType!==C.type)&&(D.__readFormat=C.format,D.__readType=C.type,D.__formatReadable=De.textureFormatReadable(C.format),D.__typeReadable=De.textureTypeReadable(C.type)),D}this.readRenderTargetPixels=function(C,D,W,F,z,Le,Pe,Me=0){if(!(C&&C.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe],Array.isArray(be)&&(be=be[0])),be){ue.bindFramebuffer(w.FRAMEBUFFER,be);try{let Be=C.textures[Me],$e=Be.format,lt=Be.type;C.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Me);let Ue=D0(Be);if(Ue.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=C.width-F&&W>=0&&W<=C.height-z&&w.readPixels(D,W,F,z,me.convert($e),me.convert(lt),Le)}finally{let Be=oe!==null?Se.get(oe).__webglFramebuffer:null;ue.bindFramebuffer(w.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,D,W,F,z,Le,Pe,Me=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe],Array.isArray(be)&&(be=be[0])),be)if(D>=0&&D<=C.width-F&&W>=0&&W<=C.height-z){ue.bindFramebuffer(w.FRAMEBUFFER,be);let Be=C.textures[Me],$e=Be.format,lt=Be.type;C.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Me);let Ue=D0(Be);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ut),w.bufferData(w.PIXEL_PACK_BUFFER,Le.byteLength,w.STREAM_READ),w.readPixels(D,W,F,z,me.convert($e),me.convert(lt),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);let Zt=oe!==null?Se.get(oe).__webglFramebuffer:null;ue.bindFramebuffer(w.FRAMEBUFFER,Zt);let Et=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await TC(w,Et,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,ut),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Le),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(ut),w.deleteSync(Et),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,D=null,W=0){let F=Math.pow(2,-W),z=Math.floor(C.image.width*F),Le=Math.floor(C.image.height*F),Pe=D!==null?D.x:0,Me=D!==null?D.y:0;we.setTexture2D(C,0),w.copyTexSubImage2D(w.TEXTURE_2D,W,0,0,Pe,Me,z,Le),ue.unbindTexture()},this.copyTextureToTexture=function(C,D,W=null,F=null,z=0,Le=0){let Pe,Me,be,Be,$e,lt,Ue,ut,Zt,Et=C.isCompressedTexture?C.mipmaps[Le]:C.image;if(W!==null)Pe=W.max.x-W.min.x,Me=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,$e=W.min.y,lt=W.isBox3?W.min.z:0;else{let pt=Math.pow(2,-z);Pe=Math.floor(Et.width*pt),Me=Math.floor(Et.height*pt),C.isDataArrayTexture?be=Et.depth:C.isData3DTexture?be=Math.floor(Et.depth*pt):be=1,Be=0,$e=0,lt=0}F!==null?(Ue=F.x,ut=F.y,Zt=F.z):(Ue=0,ut=0,Zt=0);let Tt=me.convert(D.format),_a=me.convert(D.type),Ne;D.isData3DTexture?(we.setTexture3D(D,0),Ne=w.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(we.setTexture2DArray(D,0),Ne=w.TEXTURE_2D_ARRAY):(we.setTexture2D(D,0),Ne=w.TEXTURE_2D),ue.activeTexture(w.TEXTURE0),ue.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,D.flipY),ue.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ue.pixelStorei(w.UNPACK_ALIGNMENT,D.unpackAlignment);let wa=ue.getParameter(w.UNPACK_ROW_LENGTH),St=ue.getParameter(w.UNPACK_IMAGE_HEIGHT),ks=ue.getParameter(w.UNPACK_SKIP_PIXELS),Ma=ue.getParameter(w.UNPACK_SKIP_ROWS),rc=ue.getParameter(w.UNPACK_SKIP_IMAGES);ue.pixelStorei(w.UNPACK_ROW_LENGTH,Et.width),ue.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Et.height),ue.pixelStorei(w.UNPACK_SKIP_PIXELS,Be),ue.pixelStorei(w.UNPACK_SKIP_ROWS,$e),ue.pixelStorei(w.UNPACK_SKIP_IMAGES,lt);let Ki=C.isDataArrayTexture||C.isData3DTexture,Hs=D.isDataArrayTexture||D.isData3DTexture;if(C.isDepthTexture){let pt=Se.get(C),da=Se.get(D),bn=Se.get(pt.__renderTarget),kt=Se.get(da.__renderTarget);ue.bindFramebuffer(w.READ_FRAMEBUFFER,bn.__webglFramebuffer),ue.bindFramebuffer(w.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let sa=0;sa<be;sa++)Ki&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Se.get(C).__webglTexture,z,lt+sa),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Se.get(D).__webglTexture,Le,Zt+sa)),w.blitFramebuffer(Be,$e,Be+Pe,$e+Me,Ue,ut,Ue+Pe,ut+Me,w.DEPTH_BUFFER_BIT,w.NEAREST);ue.bindFramebuffer(w.READ_FRAMEBUFFER,null),ue.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(z!==0||C.isRenderTargetTexture||Se.has(C)){let pt=Se.get(C),da=Se.get(D);ue.bindFramebuffer(w.READ_FRAMEBUFFER,R),ue.bindFramebuffer(w.DRAW_FRAMEBUFFER,H);for(let bn=0;bn<be;bn++)Ki?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pt.__webglTexture,z,lt+bn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,pt.__webglTexture,z),Hs?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,da.__webglTexture,Le,Zt+bn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,da.__webglTexture,Le),z!==0?w.blitFramebuffer(Be,$e,Be+Pe,$e+Me,Ue,ut,Ue+Pe,ut+Me,w.COLOR_BUFFER_BIT,w.NEAREST):Hs?w.copyTexSubImage3D(Ne,Le,Ue,ut,Zt+bn,Be,$e,Pe,Me):w.copyTexSubImage2D(Ne,Le,Ue,ut,Be,$e,Pe,Me);ue.bindFramebuffer(w.READ_FRAMEBUFFER,null),ue.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Hs?C.isDataTexture||C.isData3DTexture?w.texSubImage3D(Ne,Le,Ue,ut,Zt,Pe,Me,be,Tt,_a,Et.data):D.isCompressedArrayTexture?w.compressedTexSubImage3D(Ne,Le,Ue,ut,Zt,Pe,Me,be,Tt,Et.data):w.texSubImage3D(Ne,Le,Ue,ut,Zt,Pe,Me,be,Tt,_a,Et):C.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Le,Ue,ut,Pe,Me,Tt,_a,Et.data):C.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Le,Ue,ut,Et.width,Et.height,Tt,Et.data):w.texSubImage2D(w.TEXTURE_2D,Le,Ue,ut,Pe,Me,Tt,_a,Et);ue.pixelStorei(w.UNPACK_ROW_LENGTH,wa),ue.pixelStorei(w.UNPACK_IMAGE_HEIGHT,St),ue.pixelStorei(w.UNPACK_SKIP_PIXELS,ks),ue.pixelStorei(w.UNPACK_SKIP_ROWS,Ma),ue.pixelStorei(w.UNPACK_SKIP_IMAGES,rc),Le===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&w.generateMipmap(Ne),ue.unbindTexture()},this.initRenderTarget=function(C){Se.get(C).__webglFramebuffer===void 0&&we.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?we.setTextureCube(C,0):C.isData3DTexture?we.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?we.setTexture2DArray(C,0):we.setTexture2D(C,0),ue.unbindTexture()},this.resetState=function(){Z=0,V=0,oe=null,ue.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),a.unpackColorSpace=ft._getUnpackColorSpace()}}});var _0,ac,Zi,nc,ic,Zh,db=rl(()=>{Yh();_0=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},ac=class{constructor(){this.id=0,this.v1=new Zi,this.v2=new Zi,this.v3=new Zi,this.normalModel=new B,this.vertexNormalsModel=[new B,new B,new B],this.vertexNormalsLength=0,this.color=new Xe,this.material=null,this.uvs=[new qe,new qe,new qe],this.z=0,this.renderOrder=0}},Zi=class{constructor(){this.position=new B,this.positionWorld=new B,this.positionScreen=new xt,this.visible=!0}copy(e){this.positionWorld.copy(e.positionWorld),this.positionScreen.copy(e.positionScreen)}},nc=class{constructor(){this.id=0,this.v1=new Zi,this.v2=new Zi,this.vertexColors=[new Xe,new Xe],this.material=null,this.z=0,this.renderOrder=0}},ic=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new qe,this.material=null,this.renderOrder=0}},Zh=class{constructor(){let e,a,n=0,i,s,r=0,o,l,u=0,d,p,c=0,h,S,M=0,g,f=[],m=[],y={objects:[],lights:[],elements:[]},_=new B,A=new xt,T=new Bn(new B(-1,-1,-1),new B(1,1,1)),x=new Bn,L=new Array(3),P=new gt,I=new gt,N=new gt,O=new fi,X=[],R=[],H=[],Z=[],V=[],oe=[],q=new xt,te=new xt,ne=new xt,Ae=[],Te=[null,null,null],ee=[{sign:1},{sign:-1}];function de(){let k=[],re=[],ge=[],pe=null,fe=new We;function ze(v){pe=v,fe.getNormalMatrix(pe.matrixWorld),k.length=0,re.length=0,ge.length=0}function w(v){let U=v.position,j=v.positionWorld,G=v.positionScreen;j.copy(U).applyMatrix4(g),G.copy(j).applyMatrix4(I);let le=1/G.w;G.x*=le,G.y*=le,G.z*=le,v.visible=G.x>=-1&&G.x<=1&&G.y>=-1&&G.y<=1&&G.z>=-1&&G.z<=1}function ke(v,U,j){i=Re(),i.position.set(v,U,j),w(i)}function Ze(v,U,j){k.push(v,U,j)}function De(v,U,j){re.push(v,U,j)}function ue(v,U){ge.push(v,U)}function Fe(v,U,j){return v.visible===!0||U.visible===!0||j.visible===!0?!0:(L[0]=v.positionScreen,L[1]=U.positionScreen,L[2]=j.positionScreen,T.intersectsBox(x.setFromPoints(L)))}function Se(v,U,j){return(j.positionScreen.x-v.positionScreen.x)*(U.positionScreen.y-v.positionScreen.y)-(j.positionScreen.y-v.positionScreen.y)*(U.positionScreen.x-v.positionScreen.x)<0}function we(v,U){let j=R[v],G=R[U];j.positionScreen.copy(j.position).applyMatrix4(N),G.positionScreen.copy(G.position).applyMatrix4(N),$t(j.positionScreen,G.positionScreen)===!0&&(j.positionScreen.multiplyScalar(1/j.positionScreen.w),G.positionScreen.multiplyScalar(1/G.positionScreen.w),d=it(),d.id=pe.id,d.v1.copy(j),d.v2.copy(G),d.z=Math.max(j.positionScreen.z,G.positionScreen.z),d.renderOrder=pe.renderOrder,d.material=pe.material,pe.material.vertexColors&&(d.vertexColors[0].fromArray(re,v*3),d.vertexColors[1].fromArray(re,U*3)),y.elements.push(d))}function b(v,U,j,G){let le=R[v],ce=R[U],Y=R[j],K=le.positionScreen.w,he=ce.positionScreen.w,E=Y.positionScreen.w,$=K*(le.positionScreen.z+1),J=he*(ce.positionScreen.z+1),ve=E*(Y.positionScreen.z+1),me=K*(1-le.positionScreen.z),xe=he*(1-ce.positionScreen.z),Oe=E*(1-Y.positionScreen.z);if($<0&&J<0&&ve<0||me<0&&xe<0&&Oe<0)return;if($>=0&&J>=0&&ve>=0&&me>=0&&xe>=0&&Oe>=0){if(Fe(le,ce,Y)===!1)return;if(G.side===Fa||Se(le,ce,Y)===!0){o=Qe(),o.id=pe.id,o.v1.copy(le),o.v2.copy(ce),o.v3.copy(Y),o.z=(le.positionScreen.z+ce.positionScreen.z+Y.positionScreen.z)/3,o.renderOrder=pe.renderOrder,_.subVectors(Y.position,ce.position),A.subVectors(le.position,ce.position),_.cross(A),o.normalModel.copy(_),o.normalModel.applyMatrix3(fe).normalize();for(let se=0;se<3;se++){let Ee=o.vertexNormalsModel[se];Ee.fromArray(k,arguments[se]*3),Ee.applyMatrix3(fe).normalize(),o.uvs[se].fromArray(ge,arguments[se]*2)}o.vertexNormalsLength=3,o.material=G,G.vertexColors&&o.color.fromArray(re,v*3),y.elements.push(o)}return}q.set(le.positionScreen.x*K,le.positionScreen.y*K,le.positionScreen.z*K,K),te.set(ce.positionScreen.x*he,ce.positionScreen.y*he,ce.positionScreen.z*he,he),ne.set(Y.positionScreen.x*E,Y.positionScreen.y*E,Y.positionScreen.z*E,E),Te[0]=q,Te[1]=te,Te[2]=ne;let je=zt(Te);if(!(je<3)){for(let se=0;se<je;se++){let Ee=f[se],He=Ae[se];He||(He=new Zi,Ae[se]=He);let _e=1/Ee.w;He.positionScreen.set(Ee.x*_e,Ee.y*_e,Ee.z*_e,1),He.positionWorld.copy(le.positionWorld),He.visible=!0}for(let se=1;se<je-1;se++){let Ee=Ae[0],He=Ae[se],_e=Ae[se+1];if(G.side===Fa||Se(Ee,He,_e)===!0){o=Qe(),o.id=pe.id,o.v1.copy(Ee),o.v2.copy(He),o.v3.copy(_e),o.z=(Ee.positionScreen.z+He.positionScreen.z+_e.positionScreen.z)/3,o.renderOrder=pe.renderOrder,_.subVectors(Y.position,ce.position),A.subVectors(le.position,ce.position),_.cross(A),o.normalModel.copy(_),o.normalModel.applyMatrix3(fe).normalize();for(let ot=0;ot<3;ot++){let Xt=o.vertexNormalsModel[ot];Xt.fromArray(k,arguments[ot]*3),Xt.applyMatrix3(fe).normalize(),o.uvs[ot].fromArray(ge,arguments[ot]*2)}o.vertexNormalsLength=3,o.material=G,G.vertexColors&&o.color.fromArray(re,v*3),y.elements.push(o)}}}}return{setObject:ze,projectVertex:w,checkTriangleVisibility:Fe,checkBackfaceCulling:Se,pushVertex:ke,pushNormal:Ze,pushColor:De,pushUv:ue,pushLine:we,pushTriangle:b}}let Q=new de;function ye(k){if(k.visible===!1)return;if(k.isLight)y.lights.push(k);else if(k.isMesh||k.isLine||k.isPoints){if(k.material.visible===!1||k.frustumCulled===!0&&O.intersectsObject(k)===!1)return;ie(k)}else if(k.isSprite){if(k.material.visible===!1||k.frustumCulled===!0&&O.intersectsSprite(k)===!1)return;ie(k)}let re=k.children;for(let ge=0,pe=re.length;ge<pe;ge++)ye(re[ge])}function ie(k){e=ht(),e.id=k.id,e.object=k,_.setFromMatrixPosition(k.matrixWorld),_.applyMatrix4(I),e.z=_.z,e.renderOrder=k.renderOrder,y.objects.push(e)}this.projectScene=function(k,re,ge,pe){l=0,p=0,S=0,y.elements.length=0,k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),P.copy(re.matrixWorldInverse),I.multiplyMatrices(re.projectionMatrix,P),O.setFromProjectionMatrix(I),a=0,y.objects.length=0,y.lights.length=0,ye(k),ge===!0&&y.objects.sort(Gt);let fe=y.objects;for(let ze=0,w=fe.length;ze<w;ze++){let ke=fe[ze].object,Ze=ke.geometry;if(Q.setObject(ke),g=ke.matrixWorld,s=0,ke.isMesh){let De=ke.material,ue=Array.isArray(De),Fe=Ze.attributes,Se=Ze.groups;if(Fe.position===void 0)continue;let we=Fe.position.array;for(let b=0,v=we.length;b<v;b+=3){let U=we[b],j=we[b+1],G=we[b+2],le=Ze.morphAttributes.position;if(le!==void 0){let ce=Ze.morphTargetsRelative,Y=ke.morphTargetInfluences;for(let K=0,he=le.length;K<he;K++){let E=Y[K];if(E===0)continue;let $=le[K];ce?(U+=$.getX(b/3)*E,j+=$.getY(b/3)*E,G+=$.getZ(b/3)*E):(U+=($.getX(b/3)-we[b])*E,j+=($.getY(b/3)-we[b+1])*E,G+=($.getZ(b/3)-we[b+2])*E)}}Q.pushVertex(U,j,G)}if(Fe.normal!==void 0){let b=Fe.normal.array;for(let v=0,U=b.length;v<U;v+=3)Q.pushNormal(b[v],b[v+1],b[v+2])}if(Fe.color!==void 0){let b=Fe.color.array;for(let v=0,U=b.length;v<U;v+=3)Q.pushColor(b[v],b[v+1],b[v+2])}if(Fe.uv!==void 0){let b=Fe.uv.array;for(let v=0,U=b.length;v<U;v+=2)Q.pushUv(b[v],b[v+1])}if(Ze.index!==null){let b=Ze.index.array;if(Se.length>0)for(let v=0;v<Se.length;v++){let U=Se[v];if(De=ue===!0?ke.material[U.materialIndex]:ke.material,De!==void 0)for(let j=U.start,G=U.start+U.count;j<G;j+=3)Q.pushTriangle(b[j],b[j+1],b[j+2],De)}else for(let v=0,U=b.length;v<U;v+=3)Q.pushTriangle(b[v],b[v+1],b[v+2],De)}else if(Se.length>0)for(let b=0;b<Se.length;b++){let v=Se[b];if(De=ue===!0?ke.material[v.materialIndex]:ke.material,De!==void 0)for(let U=v.start,j=v.start+v.count;U<j;U+=3)Q.pushTriangle(U,U+1,U+2,De)}else for(let b=0,v=we.length/3;b<v;b+=3)Q.pushTriangle(b,b+1,b+2,De)}else if(ke.isLine){N.multiplyMatrices(I,g);let De=Ze.attributes;if(De.position!==void 0){let ue=De.position.array;for(let Fe=0,Se=ue.length;Fe<Se;Fe+=3)Q.pushVertex(ue[Fe],ue[Fe+1],ue[Fe+2]);if(De.color!==void 0){let Fe=De.color.array;for(let Se=0,we=Fe.length;Se<we;Se+=3)Q.pushColor(Fe[Se],Fe[Se+1],Fe[Se+2])}if(Ze.index!==null){let Fe=Ze.index.array;for(let Se=0,we=Fe.length;Se<we;Se+=2)Q.pushLine(Fe[Se],Fe[Se+1])}else{let Fe=ke.isLineSegments?2:1;for(let Se=0,we=ue.length/3-1;Se<we;Se+=Fe)Q.pushLine(Se,Se+1)}}}else if(ke.isPoints){N.multiplyMatrices(I,g);let De=Ze.attributes;if(De.position!==void 0){let ue=De.position.array;for(let Fe=0,Se=ue.length;Fe<Se;Fe+=3)A.set(ue[Fe],ue[Fe+1],ue[Fe+2],1),A.applyMatrix4(N),Ie(A,ke,re)}}else ke.isSprite&&(ke.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,ke.matrixWorld),A.set(g.elements[12],g.elements[13],g.elements[14],1),A.applyMatrix4(I),Ie(A,ke,re))}return pe===!0&&y.elements.sort(Gt),y};function Ie(k,re,ge){let pe=1/k.w;k.z*=pe,k.z>=-1&&k.z<=1&&(h=Ge(),h.id=re.id,h.x=k.x*pe,h.y=k.y*pe,h.z=k.z,h.renderOrder=re.renderOrder,h.object=re,h.rotation=re.rotation,h.scale.x=re.scale.x*Math.abs(h.x-(k.x+ge.projectionMatrix.elements[0])/(k.w+ge.projectionMatrix.elements[12])),h.scale.y=re.scale.y*Math.abs(h.y-(k.y+ge.projectionMatrix.elements[5])/(k.w+ge.projectionMatrix.elements[13])),h.material=re.material,y.elements.push(h))}function ht(){if(a===n){let k=new _0;return X.push(k),n++,a++,k}return X[a++]}function Re(){if(s===r){let k=new Zi;return R.push(k),r++,s++,k}return R[s++]}function Qe(){if(l===u){let k=new ac;return H.push(k),u++,l++,k}return H[l++]}function it(){if(p===c){let k=new nc;return Z.push(k),c++,p++,k}return Z[p++]}function Ge(){if(S===M){let k=new ic;return V.push(k),M++,S++,k}return V[S++]}function Gt(k,re){return k.renderOrder!==re.renderOrder?k.renderOrder-re.renderOrder:k.z!==re.z?re.z-k.z:k.id!==re.id?k.id-re.id:0}function zt(k){f[0]=k[0],f[1]=k[1],f[2]=k[2];let re=3,ge=0;for(let pe=0;pe<ee.length;pe++){let fe=ee[pe];if(ge=0,re===0)break;for(let w=0;w<re;w++){let ke=f[w],Ze=f[(w+1)%re],De=fe.sign*ke.z+ke.w,ue=fe.sign*Ze.z+Ze.w,Fe=De>=0,Se=ue>=0;if(Fe&&Se)m[ge++]=ke;else if(Fe&&!Se){m[ge++]=ke;let we=De/(De-ue),b=oe[ge];b||(b=new xt,oe[ge]=b),b.lerpVectors(ke,Ze,we),m[ge++]=b}else if(!Fe&&Se){let we=De/(De-ue),b=oe[ge];b||(b=new xt,oe[ge]=b),b.lerpVectors(ke,Ze,we),m[ge++]=b}}let ze=f;f=m,m=ze,re=ge}return re}function $t(k,re){let ge=0,pe=1,fe=k.z+k.w,ze=re.z+re.w,w=-k.z+k.w,ke=-re.z+re.w;return fe>=0&&ze>=0&&w>=0&&ke>=0?!0:fe<0&&ze<0||w<0&&ke<0?!1:(fe<0?ge=Math.max(ge,fe/(fe-ze)):ze<0&&(pe=Math.min(pe,fe/(fe-ze))),w<0?ge=Math.max(ge,w/(w-ke)):ke<0&&(pe=Math.min(pe,w/(w-ke))),pe<ge?!1:(k.lerp(re,ge),re.lerp(k,1-pe),!0))}}}});var Kh,hb=rl(()=>{Yh();db();Kh=class{constructor(){let e,a,n,i,s,r,o,l,u,d,p,c=0,h=0,S=0,M=null,g=1,f,m,y=this,_=new jo,A=new jo,T=new Xe,x=new Xe,L=new Xe,P=new Xe,I=new Xe,N=new Xe,O=new B,X=new B,R=new B,H=new B,Z=new We,V=new gt,oe=new gt,q=[],te=[],ne=[],Ae=new Zh,Te=document.createElementNS("http://www.w3.org/2000/svg","svg");this.domElement=Te,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=Na,this.info={render:{vertices:0,faces:0}},this.setQuality=function(k){switch(k){case"high":g=1;break;case"low":g=0;break}},this.setClearColor=function(k){N.set(k)},this.setPixelRatio=function(){},this.setSize=function(k,re){i=k,s=re,r=i/2,o=s/2,Te.setAttribute("viewBox",-r+" "+-o+" "+i+" "+s),Te.setAttribute("width",i),Te.setAttribute("height",s),_.min.set(-r,-o),_.max.set(r,o)},this.getSize=function(){return{width:i,height:s}},this.setPrecision=function(k){M=k};function ee(){for(c=0;Te.childNodes.length>0;)Te.removeChild(Te.childNodes[0])}function de(k){return M!==null?k.toFixed(M):k}function Q(k,re){let ge=k.data.renderOrder!==void 0?k.data.renderOrder:0,pe=re.data.renderOrder!==void 0?re.data.renderOrder:0;if(ge!==pe)return ge-pe;{let fe=k.data.z!==void 0?k.data.z:0;return(re.data.z!==void 0?re.data.z:0)-fe}}this.clear=function(){ee(),Te.style.backgroundColor=N.getStyle(y.outputColorSpace)},this.render=function(k,re){if(!(re instanceof Mr)){console.error("THREE.SVGRenderer.render: camera is not an instance of Camera.");return}let ge=k.background;ge&&ge.isColor?(ee(),Te.style.backgroundColor=ge.getStyle(y.outputColorSpace)):this.autoClear===!0&&this.clear(),y.info.render.vertices=0,y.info.render.faces=0,V.copy(re.matrixWorldInverse),oe.multiplyMatrices(re.projectionMatrix,V),e=Ae.projectScene(k,re,this.sortObjects,this.sortElements),a=e.elements,n=e.lights,Z.getNormalMatrix(re.matrixWorldInverse),ye(n),S=0;for(let pe=0,fe=a.length;pe<fe;pe++){let ze=a[pe],w=ze.material;w===void 0||w.opacity===0||$t(S++,"element",ze,w)}h=0,k.traverseVisible(function(pe){if(pe.isSVGObject){if(O.setFromMatrixPosition(pe.matrixWorld),O.applyMatrix4(oe),O.z<-1||O.z>1)return;let fe=O.x*r,ze=-O.y*o,w=zt(h++);w.node=pe.node,w.x=fe,w.y=ze,w.z=O.z,w.renderOrder=pe.renderOrder,$t(S++,"svgObject",w,null)}}),ne.length=S,this.sortElements&&h>0&&ne.sort(Q),f="",m="";for(let pe=0;pe<S;pe++){let fe=ne[pe];if(fe.type==="svgObject"){Ge();let ze=fe.data,w=ze.node;w.setAttribute("transform","translate("+ze.x+","+ze.y+")"),Te.appendChild(w)}else{let ze=fe.data,w=fe.material;A.makeEmpty(),ze instanceof ic?(l=ze,l.x*=r,l.y*=-o,Ie(l,ze,w)):ze instanceof nc?(l=ze.v1,u=ze.v2,l.positionScreen.x*=r,l.positionScreen.y*=-o,u.positionScreen.x*=r,u.positionScreen.y*=-o,A.setFromPoints([l.positionScreen,u.positionScreen]),_.intersectsBox(A)===!0&&ht(l,u,w)):ze instanceof ac&&(l=ze.v1,u=ze.v2,d=ze.v3,l.positionScreen.x*=r,l.positionScreen.y*=-o,u.positionScreen.x*=r,u.positionScreen.y*=-o,d.positionScreen.x*=r,d.positionScreen.y*=-o,this.overdraw>0&&(Qe(l.positionScreen,u.positionScreen,this.overdraw),Qe(u.positionScreen,d.positionScreen,this.overdraw),Qe(d.positionScreen,l.positionScreen,this.overdraw)),A.setFromPoints([l.positionScreen,u.positionScreen,d.positionScreen]),_.intersectsBox(A)===!0&&Re(l,u,d,ze,w))}}Ge()};function ye(k){L.setRGB(0,0,0),P.setRGB(0,0,0),I.setRGB(0,0,0);for(let re=0,ge=k.length;re<ge;re++){let pe=k[re],fe=pe.color;pe.isAmbientLight?(L.r+=fe.r,L.g+=fe.g,L.b+=fe.b):pe.isDirectionalLight?(P.r+=fe.r,P.g+=fe.g,P.b+=fe.b):pe.isPointLight&&(I.r+=fe.r,I.g+=fe.g,I.b+=fe.b)}}function ie(k,re,ge,pe){for(let fe=0,ze=k.length;fe<ze;fe++){let w=k[fe],ke=w.color;if(w.isDirectionalLight){let Ze=O.setFromMatrixPosition(w.matrixWorld).sub(X.setFromMatrixPosition(w.target.matrixWorld)).normalize(),De=ge.dot(Ze);if(De<=0)continue;De*=w.intensity,pe.r+=ke.r*De,pe.g+=ke.g*De,pe.b+=ke.b*De}else if(w.isPointLight){let Ze=O.setFromMatrixPosition(w.matrixWorld),De=ge.dot(O.subVectors(Ze,re).normalize());if(De<=0||(De*=w.distance==0?1:1-Math.min(re.distanceTo(Ze)/w.distance,1),De==0))continue;De*=w.intensity,pe.r+=ke.r*De,pe.g+=ke.g*De,pe.b+=ke.b*De}}}function Ie(k,re,ge){let pe=re.scale.x*r,fe=re.scale.y*o;ge.isPointsMaterial&&(pe*=ge.size,fe*=ge.size);let ze="M"+de(k.x-pe*.5)+","+de(k.y-fe*.5)+"h"+de(pe)+"v"+de(fe)+"h"+de(-pe)+"z",w="";(ge.isSpriteMaterial||ge.isPointsMaterial)&&(w="fill:"+ge.color.getStyle(y.outputColorSpace)+";fill-opacity:"+ge.opacity),it(w,ze)}function ht(k,re,ge){let pe="M"+de(k.positionScreen.x)+","+de(k.positionScreen.y)+"L"+de(re.positionScreen.x)+","+de(re.positionScreen.y);if(ge.isLineBasicMaterial){let fe="fill:none;stroke:"+ge.color.getStyle(y.outputColorSpace)+";stroke-opacity:"+ge.opacity+";stroke-width:"+ge.linewidth+";stroke-linecap:"+ge.linecap;ge.isLineDashedMaterial&&(fe=fe+";stroke-dasharray:"+ge.dashSize+","+ge.gapSize),it(fe,pe)}}function Re(k,re,ge,pe,fe){y.info.render.vertices+=3,y.info.render.faces++;let ze="M"+de(k.positionScreen.x)+","+de(k.positionScreen.y)+"L"+de(re.positionScreen.x)+","+de(re.positionScreen.y)+"L"+de(ge.positionScreen.x)+","+de(ge.positionScreen.y)+"z",w="";fe.isMeshBasicMaterial?(T.copy(fe.color),fe.vertexColors&&T.multiply(pe.color)):fe.isMeshLambertMaterial||fe.isMeshPhongMaterial||fe.isMeshStandardMaterial?(x.copy(fe.color),fe.vertexColors&&x.multiply(pe.color),T.copy(L),R.copy(k.positionWorld).add(re.positionWorld).add(ge.positionWorld).divideScalar(3),ie(n,R,pe.normalModel,T),T.multiply(x).add(fe.emissive)):fe.isMeshNormalMaterial&&(H.copy(pe.normalModel).applyMatrix3(Z).normalize(),T.setRGB(H.x,H.y,H.z).multiplyScalar(.5).addScalar(.5)),fe.wireframe?w="fill:none;stroke:"+T.getStyle(y.outputColorSpace)+";stroke-opacity:"+fe.opacity+";stroke-width:"+fe.wireframeLinewidth+";stroke-linecap:"+fe.wireframeLinecap+";stroke-linejoin:"+fe.wireframeLinejoin:w="fill:"+T.getStyle(y.outputColorSpace)+";fill-opacity:"+fe.opacity,it(w,ze)}function Qe(k,re,ge){let pe=re.x-k.x,fe=re.y-k.y,ze=pe*pe+fe*fe;if(ze===0)return;let w=ge/Math.sqrt(ze);pe*=w,fe*=w,re.x+=pe,re.y+=fe,k.x-=pe,k.y-=fe}function it(k,re){m===k?f+=re:(Ge(),m=k,f=re)}function Ge(){f&&(p=Gt(c++),p.setAttribute("d",f),p.setAttribute("style",m),Te.appendChild(p)),f="",m=""}function Gt(k){let re=q[k];return re===void 0&&(re=document.createElementNS("http://www.w3.org/2000/svg","path"),g==0&&re.setAttribute("shape-rendering","crispEdges"),q[k]=re),re}function zt(k){let re=te[k];return re===void 0&&(re={node:null,x:0,y:0,z:0,renderOrder:0},te[k]=re),re}function $t(k,re,ge,pe){let fe=ne[k];return fe===void 0?(fe={type:re,data:ge,material:pe},ne[k]=fe,fe):(fe.type=re,fe.data=ge,fe.material=pe,fe)}}}});var pb={};wb(pb,{mountTower:()=>I2});function I2(t,e){let a=new Tu,n=new Lr(-7,7,6,-6,.1,100),i=new B(0,4.35,0),s;try{let Q=new ec({alpha:!0,antialias:!0,powerPreference:"low-power"});Q.setPixelRatio(Math.min(window.devicePixelRatio,1.65)),Q.setClearColor(2242927,0),s=Q}catch{s=new Kh,s.setQuality("low")}let r=s.domElement;r.setAttribute("aria-hidden","true"),t.appendChild(r),a.add(new ku(16576976,1.7));let o=new Jo(16576976,3.1);o.position.set(-5,12,8),a.add(o);let l=new Jo(2242927,1.6);l.position.set(7,6,-3),a.add(l);let u=Q=>new Bu({color:Q}),d=u(11060936),p=u(6130836),c=u(13212005),h=u(13953247),S=u(7507591),M=u(1522761),g=u(8707267),f=new Set,m=new Set([d,p,c,h,S,M,g]),y=new Ps(1,1,1);f.add(y);let _=new Uu(1,1,1,6);f.add(_);function A(Q,ye,ie,Ie,ht,Re,Qe,it=0){let Ge=new Za(y,Qe);return Ge.position.set(Q,ye,ie),Ge.scale.set(Ie,ht,Re),Ge.rotation.y=it,a.add(Ge),Ge}function T(Q,ye,ie,Ie){let ht=ye.clone().sub(Q),Re=new Za(_,Ie);Re.position.copy(Q).lerp(ye,.5),Re.scale.set(ie,ht.length(),ie),Re.quaternion.setFromUnitVectors(new B(0,1,0),ht.normalize()),a.add(Re)}let x=(Q,ye,ie)=>new B(Q,ye,ie);A(0,-.28,0,6.5,.22,5.4,M),A(0,-.13,0,6.2,.1,5.1,p),A(0,-.05,0,6.05,.14,4.95,S);let L=new Hu(24,32,2242927,2242927);L.position.y=-.41,L.material.transparent=!0,L.material.opacity=.58,a.add(L),f.add(L.geometry),m.add(L.material);function P(Q,ye){let ie=1.4-.13*Q,Ie=ye*Math.PI/2+Math.PI/4;return x(Math.cos(Ie)*ie,Q*1.02+.12,Math.sin(Ie)*ie)}for(let Q=0;Q<4;Q++){let ye=P(0,Q);A(ye.x,.08,ye.z,.49,.2,.49,h);for(let ie=0;ie<8;ie++){let Ie=(Q+1)%4,ht=P(ie,Q),Re=P(ie+1,Q),Qe=P(ie,Ie),it=P(ie+1,Ie),Ge=ie>=6?c:d;T(ht,Re,.047,Ge),T(ht,Qe,.032,Ge),T(ht,it,.023,ie%3===1?c:p),T(Qe,Re,.023,p)}T(P(8,Q),P(8,(Q+1)%4),.045,c)}for(let Q=0;Q<3;Q++){let ye=2*Math.PI*Q/3,ie=Math.sin(ye),Ie=Math.cos(ye);T(x(0,7.7,0),x(.8*ie,7.7,.8*Ie),.052,d),A(.86*ie,7.95,.86*Ie,.43,1.44,.18,h,ye),A(.96*ie,7.45,.96*Ie,.27,.07,.045,g,ye),T(x(.6*ie,8.42,.6*Ie),x(.6*ie,8.95,.6*Ie),.025,d)}T(x(0,7.5,0),x(0,9.45,0),.047,d),A(0,9.48,0,.12,.12,.12,c);let I=new Nu(Array.from({length:8},(Q,ye)=>new qe(ye*.068,(ye/7)**2*.18)),20);f.add(I);let N=u(16576976);N.side=Fa,m.add(N);let O=new Za(I,N);O.position.set(.74,6.15,.22),O.rotation.z=-1.23,a.add(O),T(x(0,6.15,0),O.position,.08,M),A(-1.82,.48,-.5,1.25,.9,1.65,h),A(-1.82,.97,-.5,1.39,.12,1.79,M);for(let Q=0;Q<6;Q++)A(-1.82,.3+Q*.075,.34,.77,.025,.04,p);A(1.76,.34,-1.08,.85,.64,1.25,p),A(1.76,.69,-1.08,.94,.09,1.34,h);let X=new _r({color:16576976,transparent:!0,opacity:.7});m.add(X);let R=new zi;R.position.y=7.94;for(let Q=0;Q<3;Q++)for(let ye of[1.42,1.78]){let ie=Array.from({length:17},(ht,Re)=>{let Qe=Q*2*Math.PI/3+(Re/16-.5)*.9;return x(Math.sin(Qe)*ye,0,Math.cos(Qe)*ye)}),Ie=new Ya().setFromPoints(ie);f.add(Ie),R.add(new Ko(Ie,X))}a.add(R);let H=.63,Z=e,V=!0,oe=0,q=0,te=!1;function ne(){n.position.set(14*Math.sin(H),9.4,14*Math.cos(H)),n.lookAt(i),s.render(a,n)}function Ae(Q){oe=0,!(te||!Z||!V||document.hidden)&&((!q||Q-q>=42)&&(q&&(H+=Math.min(Q-q,100)*13e-5),q=Q,ne()),oe=requestAnimationFrame(Ae))}function Te(){cancelAnimationFrame(oe),oe=0,q=0,Z&&V&&!document.hidden&&(oe=requestAnimationFrame(Ae))}let ee=new ResizeObserver(()=>{let Q=t.clientWidth,ye=t.clientHeight;if(!Q||!ye)return;let ie=Math.max(5.6,4.4*ye/Q);n.left=-ie*Q/ye,n.right=ie*Q/ye,n.top=ie,n.bottom=-ie,n.updateProjectionMatrix(),s.setSize(Q,ye),ne()});ee.observe(t);let de=new IntersectionObserver(Q=>{V=Q[0].isIntersecting,Te()});return de.observe(t),document.addEventListener("visibilitychange",Te),Te(),{motion(Q){Z=Q,Te()},rotate(){H+=Math.PI/6,ne()},dispose(){te=!0,cancelAnimationFrame(oe),de.disconnect(),ee.disconnect(),document.removeEventListener("visibilitychange",Te);for(let Q of f)Q.dispose();for(let Q of m)Q.dispose();s instanceof ec&&s.dispose(),r.remove()}}}var mb=rl(()=>{"use strict";Yh();hb()});var xb=An(eL(),1);var Gn=An(Gs(),1);var Zf=An(Gs(),1);var tL=t=>(t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function aL(t,e,a=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:tL(t),size:24,node:e,...a.length>0?{aliases:a}:{}}}var nL=t=>{let e="",a=!1;for(let n of t){if(n==="-"||n==="_"||n<=" "){a=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=a?n.toUpperCase():n,a=!1}return e};var iL=t=>{let e=nL(t);return e.charAt(0).toUpperCase()+e.slice(1)};var cu=An(Gs(),1);var uu=(...t)=>{let e=new Set;for(let a of t)if(typeof a=="string")for(let n of a.split(/\s+/))n&&e.add(n);return[...e].join(" ")};var pr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function ax(t){return t!=null}function sL(t,e={}){let a=e.attributeNames??{},n=c=>a[c]??c,i=t.size??t.width??pr.width,s=t.size??t.height??pr.height,r=t.aliases?.filter(c=>typeof c=="string"&&c.trim()!=="").map(c=>`lucide-${c}`)??[],o=[...t.name?[`lucide-${t.name}`]:[],...r],l=e.className?.split(" ").filter(Boolean)??[],u=e.includeDefaultClasses===!1?uu(...l):uu("lucide",...o,...l),d=e.strokeWidth??pr["stroke-width"];if(e.absoluteStrokeWidth){let c=Number(d)*Number(t.size??t.width??pr.width)/Number(e.size??e.width??pr.width);Number.isFinite(c)&&(d=c)}return["svg",{...Object.entries(pr).reduce((c,[h,S])=>(c[n(h)]=S,c),{}),..."color"in e&&e.color&&{[n("stroke")]:e.color},..."size"in e&&ax(e.size)&&{[n("width")]:e.size,[n("height")]:e.size},..."width"in e&&ax(e.width)&&{[n("width")]:e.width},..."height"in e&&ax(e.height)&&{[n("height")]:e.height},[n("stroke-width")]:d,...u&&{[n("class")]:u},[n("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(c=>{let[h,S,M]=c,g=e.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...S}:S;return M?[h,g,M]:[h,g]})]}function rL(t,e={}){return sL(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var oL=t=>{if(t==null||typeof t!="object")return!1;for(let e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1};var Io=An(Gs(),1),tw=(0,Io.createContext)({});var lL=()=>(0,Io.useContext)(tw);var uL=(0,cu.forwardRef)(({color:t,size:e,width:a,height:n,strokeWidth:i,absoluteStrokeWidth:s,nonScalingStroke:r,className:o="",children:l,iconNode:u=[],icon:d={node:u,aliases:[],size:24},...p},c)=>{let{size:h=24,strokeWidth:S=2,absoluteStrokeWidth:M=!1,nonScalingStroke:g=!1,color:f="currentColor",className:m=""}=lL()??{},y=oL(p),[_,A,T=[]]=rL(d,{color:t??f,width:a??e??h,height:n??e??h,strokeWidth:i??S,absoluteStrokeWidth:s??M,nonScalingStroke:r??g,className:uu(m,o),hasA11yProp:y,attributes:p});return(0,cu.createElement)(_,{ref:c,...A},[...T.map(([x,L])=>(0,cu.createElement)(x,L)),...Array.isArray(l)?l:[l]])});function si(t,e=[],a=[]){let n=typeof t=="string"?aL(t,e,a):t,i=(0,Zf.forwardRef)(({className:s,...r},o)=>(0,Zf.createElement)(uL,{ref:o,icon:n,className:s,...r}));return n.name&&(i.displayName=iL(n.name)),i}var cL={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};cL.node;var wo=si(cL);var fL={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};fL.node;var fu=si(fL);var dL={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};dL.node;var du=si(dL);var hL={name:"radio-tower",size:24,node:[["path",{d:"M4.9 16.1C1 12.2 1 5.8 4.9 1.9",key:"s0qx1y"}],["path",{d:"M7.8 4.7a6.14 6.14 0 0 0-.8 7.5",key:"1idnkw"}],["circle",{cx:"12",cy:"9",r:"2",key:"1092wv"}],["path",{d:"M16.2 4.8c2 2 2.26 5.11.8 7.47",key:"ojru2q"}],["path",{d:"M19.1 1.9a9.96 9.96 0 0 1 0 14.1",key:"rhi7fg"}],["path",{d:"M9.5 18h5",key:"mfy3pd"}],["path",{d:"m8 22 4-11 4 11",key:"25yftu"}]]};hL.node;var hu=si(hL);var pL={name:"rotate-cw",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]};pL.node;var pu=si(pL);var tt=An(mr(),1);function M0(){let t=(0,Gn.useRef)(null),e=(0,Gn.useRef)(null),[a,n]=(0,Gn.useState)(!1),[i,s]=(0,Gn.useState)(!1),[r,o]=(0,Gn.useState)(72),[l,u]=(0,Gn.useState)(4),[d,p]=(0,Gn.useState)(!1);(0,Gn.useEffect)(()=>{let M=!1,g=window.matchMedia("(prefers-reduced-motion: reduce)");function f(){n(!g.matches),e.current?.motion(!g.matches)}return f(),g.addEventListener("change",f),Promise.resolve().then(()=>(mb(),pb)).then(({mountTower:m})=>{!M&&t.current&&(e.current=m(t.current,!g.matches),s(!0))}).catch(()=>{M||s(!1)}),()=>{M=!0,g.removeEventListener("change",f),e.current?.dispose(),e.current=null}},[]);let c=r>=90?0:l===0?null:Math.ceil(Math.log(90/r)/Math.log1p(l/100)),h=Array.from({length:13},(M,g)=>r*(1+l/100)**g),S=Math.max(100,Math.ceil(h[12]/10)*10);return(0,tt.jsxs)("div",{className:"site-study",children:[(0,tt.jsxs)("div",{className:"site-stage",children:[(0,tt.jsx)("div",{ref:t,className:"tower-viewport "+(i?"":"static-mast"),role:"img","aria-label":"Three-dimensional sector antenna mast, lattice structure and equipment shelter"}),(0,tt.jsxs)("div",{className:"study-label",children:[(0,tt.jsx)("span",{className:"status-lamp"})," SITE PLANNING STUDY"]}),(0,tt.jsxs)("div",{className:"camera-tools",children:[(0,tt.jsx)("button",{type:"button",disabled:!i,"aria-label":"Rotate site model by 30 degrees",onClick:()=>e.current?.rotate(),children:(0,tt.jsx)(pu,{size:15})}),(0,tt.jsx)("button",{type:"button",disabled:!i,"aria-label":a?"Pause model rotation":"Play model rotation","aria-pressed":a,onClick:()=>{e.current?.motion(!a),n(!a)},children:a?(0,tt.jsx)(fu,{size:15}):(0,tt.jsx)(du,{size:15})})]})]}),(0,tt.jsxs)("div",{className:"study-readings",children:[(0,tt.jsxs)("div",{children:[(0,tt.jsx)("small",{children:"Assumed load"}),(0,tt.jsxs)("b",{children:[r,"%"]})]}),(0,tt.jsxs)("div",{children:[(0,tt.jsx)("small",{children:"Monthly growth"}),(0,tt.jsxs)("b",{children:[l,"%"]})]}),(0,tt.jsxs)("div",{children:[(0,tt.jsx)("small",{children:"Runway to 90%"}),(0,tt.jsx)("b",{children:c===null?"Unreached":c===0?"Reached":c+" mo"})]})]}),(0,tt.jsx)("button",{type:"button",className:"study-adjust","aria-expanded":d,onClick:()=>p(!d),children:d?"Close assumptions":"Adjust planning assumptions"}),d&&(0,tt.jsxs)("div",{className:"study-controls",children:[(0,tt.jsxs)("label",{children:["Current load (%)",(0,tt.jsx)("input",{"aria-label":"Current load (%)",type:"range",min:"20",max:"100",value:r,onChange:M=>o(Number(M.target.value))})]}),(0,tt.jsxs)("label",{children:["Monthly demand growth (%)",(0,tt.jsx)("input",{"aria-label":"Monthly demand growth (%)",type:"range",min:"0",max:"12",value:l,onChange:M=>u(Number(M.target.value))})]}),(0,tt.jsxs)("figure",{className:"load-projection",children:[(0,tt.jsxs)("figcaption",{children:[(0,tt.jsx)("span",{children:"Demand / installed capacity"}),(0,tt.jsxs)("strong",{children:["Month 12 \xB7 ",h[12].toFixed(1),"%"]})]}),(0,tt.jsxs)("div",{className:"load-plot",role:"img","aria-label":`Projected demand as a share of capacity changes from ${r}% today to ${h[12].toFixed(1)}% in month 12. Planning threshold 90%.`,children:[h.map((M,g)=>(0,tt.jsx)("i",{className:M>=90?"crossed":"",style:{height:100*M/S+"%"},title:`Month ${g} \xB7 ${M.toFixed(1)}%`},g)),(0,tt.jsx)("span",{className:"load-threshold",style:{bottom:9e3/S+"%"},children:(0,tt.jsx)("b",{children:"90%"})})]}),(0,tt.jsxs)("div",{className:"load-axis","aria-hidden":"true",children:[(0,tt.jsx)("span",{children:"Now"}),(0,tt.jsx)("span",{children:"6 months"}),(0,tt.jsx)("span",{children:"12 months"})]})]}),(0,tt.jsx)("p",{children:"Illustrative constant-capacity scenario. Runway is the first whole month when compounded load reaches 90%."})]})]})}var Nt=An(mr(),1);function w2(){return(0,Nt.jsxs)("span",{className:"brand-mark",children:[(0,Nt.jsx)("i",{}),(0,Nt.jsx)("i",{}),(0,Nt.jsx)("i",{})]})}function E2(){return(0,Nt.jsxs)("span",{className:"brand",children:[(0,Nt.jsx)(w2,{}),"Teletics"]})}function gb(){return(0,Nt.jsxs)("div",{className:"login-art",children:[(0,Nt.jsxs)("div",{className:"landing-brand-row",children:[(0,Nt.jsx)(E2,{}),(0,Nt.jsxs)("div",{className:"landing-links",children:[(0,Nt.jsxs)("a",{className:"files-jump",href:"#analysis-files",children:["Choose files ",(0,Nt.jsx)(wo,{size:14,"aria-hidden":"true"})]}),(0,Nt.jsxs)("a",{className:"demo-jump",href:"#demo-role",children:["Demo accounts ",(0,Nt.jsx)(wo,{size:14,"aria-hidden":"true"})]})]})]}),(0,Nt.jsxs)("div",{className:"login-caption",children:[(0,Nt.jsxs)("div",{className:"eyeline",children:[(0,Nt.jsx)("span",{})," MAHERA MOBILE \xB7 BANGLADESH"]}),(0,Nt.jsxs)("h1",{children:["The executive",(0,Nt.jsx)("br",{}),(0,Nt.jsx)("em",{children:"operating review."})]}),(0,Nt.jsx)("p",{children:"Monthly performance, investment cases and strategic delivery."})]}),(0,Nt.jsx)(M0,{}),(0,Nt.jsxs)("footer",{children:[(0,Nt.jsx)(hu,{size:15})," Fictional operator \xB7 Synthetic demonstration data"]})]})}var Sb=An(mr(),1);(0,xb.createRoot)(document.getElementById("art")).render((0,Sb.jsx)(gb,{}));document.addEventListener("click",t=>{t.target.closest(".files-jump")&&(t.preventDefault(),parent.document.querySelector("#files")?.focus())});})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.86.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
