(()=>{var ds=Object.create;var Et=Object.defineProperty;var ps=Object.getOwnPropertyDescriptor;var fs=Object.getOwnPropertyNames;var ms=Object.getPrototypeOf,hs=Object.prototype.hasOwnProperty;var De=(m=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(m,{get:(C,z)=>(typeof require<"u"?require:C)[z]}):m)(function(m){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+m+'" is not supported')});var gs=(m,C)=>()=>(C||m((C={exports:{}}).exports,C),C.exports);var bs=(m,C,z,H)=>{if(C&&typeof C=="object"||typeof C=="function")for(let W of fs(C))!hs.call(m,W)&&W!==z&&Et(m,W,{get:()=>C[W],enumerable:!(H=ps(C,W))||H.enumerable});return m};var At=(m,C,z)=>(z=m!=null?ds(ms(m)):{},bs(C||!m||!m.__esModule?Et(z,"default",{value:m,enumerable:!0}):z,m));var vt=gs((Xe,kt)=>{(function(m,C){typeof Xe=="object"&&typeof kt<"u"?C(Xe):typeof define=="function"&&define.amd?define(["exports"],C):(m=typeof globalThis<"u"?globalThis:m||self,C(m.wasmoon={}))})(Xe,(function(m){"use strict";var C=typeof document<"u"?document.currentScript:null;m.LuaReturn=void 0,(function(g){g[g.Ok=0]="Ok",g[g.Yield=1]="Yield",g[g.ErrorRun=2]="ErrorRun",g[g.ErrorSyntax=3]="ErrorSyntax",g[g.ErrorMem=4]="ErrorMem",g[g.ErrorErr=5]="ErrorErr",g[g.ErrorFile=6]="ErrorFile"})(m.LuaReturn||(m.LuaReturn={}));let z=4,H=-1,W=1e6,q=-W-1e3;m.LuaType=void 0,(function(g){g[g.None=-1]="None",g[g.Nil=0]="Nil",g[g.Boolean=1]="Boolean",g[g.LightUserdata=2]="LightUserdata",g[g.Number=3]="Number",g[g.String=4]="String",g[g.Table=5]="Table",g[g.Function=6]="Function",g[g.Userdata=7]="Userdata",g[g.Thread=8]="Thread"})(m.LuaType||(m.LuaType={})),m.LuaEventCodes=void 0,(function(g){g[g.Call=0]="Call",g[g.Ret=1]="Ret",g[g.Line=2]="Line",g[g.Count=3]="Count",g[g.TailCall=4]="TailCall"})(m.LuaEventCodes||(m.LuaEventCodes={})),m.LuaEventMasks=void 0,(function(g){g[g.Call=1]="Call",g[g.Ret=2]="Ret",g[g.Line=4]="Line",g[g.Count=8]="Count"})(m.LuaEventMasks||(m.LuaEventMasks={})),m.LuaLibraries=void 0,(function(g){g.Base="_G",g.Coroutine="coroutine",g.Table="table",g.IO="io",g.OS="os",g.String="string",g.UTF8="utf8",g.Math="math",g.Debug="debug",g.Package="package"})(m.LuaLibraries||(m.LuaLibraries={}));class Qe extends Error{}class ne{constructor(t,r){this.target=t,this.options=r}}function Rt(g,t){return new ne(g,t)}class Ln extends Number{}class ge extends Array{}let wt=1e3;class be{constructor(t,r,u,l){this.closed=!1,this.lua=t,this.typeExtensions=r,this.address=u,this.parent=l}newThread(){let t=this.lua.lua_newthread(this.address);if(!t)throw new Error("lua_newthread returned a null pointer");return new be(this.lua,this.typeExtensions,t,this.parent||this)}resetThread(){this.assertOk(this.lua.lua_resetthread(this.address))}loadString(t,r){let u=this.lua.module.lengthBytesUTF8(t),l=u+1,h=this.lua.module._malloc(l);try{this.lua.module.stringToUTF8(t,h,l),this.assertOk(this.lua.luaL_loadbufferx(this.address,h,u,r??h,null))}finally{this.lua.module._free(h)}}loadFile(t){this.assertOk(this.lua.luaL_loadfilex(this.address,t,null))}resume(t=0){let r=this.lua.module._malloc(z);try{return this.lua.module.setValue(r,0,"i32"),{result:this.lua.lua_resume(this.address,null,t,r),resultCount:this.lua.module.getValue(r,"i32")}}finally{this.lua.module._free(r)}}getTop(){return this.lua.lua_gettop(this.address)}setTop(t){this.lua.lua_settop(this.address,t)}remove(t){return this.lua.lua_remove(this.address,t)}setField(t,r,u){t=this.lua.lua_absindex(this.address,t),this.pushValue(u),this.lua.lua_setfield(this.address,t,r)}async run(t=0,r){let u=this.timeout;try{r?.timeout!==void 0&&this.setTimeout(Date.now()+r.timeout);let l=this.resume(t);for(;l.result===m.LuaReturn.Yield;){if(this.timeout&&Date.now()>this.timeout)throw l.resultCount>0&&this.pop(l.resultCount),new Qe("thread timeout exceeded");if(l.resultCount>0){let h=this.getValue(-1);this.pop(l.resultCount),h===Promise.resolve(h)?await h:await new Promise(E=>setImmediate(E))}else await new Promise(h=>setImmediate(h));l=this.resume(0)}return this.assertOk(l.result),this.getStackValues()}finally{r?.timeout!==void 0&&this.setTimeout(u)}}runSync(t=0){let r=this.getTop()-t-1;return this.assertOk(this.lua.lua_pcallk(this.address,t,H,0,0,null)),this.getStackValues(r)}pop(t=1){this.lua.lua_pop(this.address,t)}call(t,...r){let u=this.lua.lua_getglobal(this.address,t);if(u!==m.LuaType.Function)throw new Error(`A function of type '${u}' was pushed, expected is ${m.LuaType.Function}`);for(let h of r)this.pushValue(h);let l=this.getTop()-r.length-1;return this.lua.lua_callk(this.address,r.length,H,0,null),this.getStackValues(l)}getStackValues(t=0){let r=this.getTop()-t,u=new ge(r);for(let l=0;l<r;l++)u[l]=this.getValue(t+l+1);return u}stateToThread(t){var r;return t===((r=this.parent)===null||r===void 0?void 0:r.address)?this.parent:new be(this.lua,this.typeExtensions,t,this.parent||this)}pushValue(t,r){let u=this.getValueDecorations(t),l=u.target;if(l instanceof be){this.lua.lua_pushthread(l.address)===1||this.lua.lua_xmove(l.address,this.address,1);return}let h=this.getTop();switch(typeof l){case"undefined":this.lua.lua_pushnil(this.address);break;case"number":Number.isInteger(l)?this.lua.lua_pushinteger(this.address,BigInt(l)):this.lua.lua_pushnumber(this.address,l);break;case"string":this.lua.lua_pushstring(this.address,l);break;case"boolean":this.lua.lua_pushboolean(this.address,l?1:0);break;default:if(!this.typeExtensions.find(E=>E.extension.pushValue(this,u,r)))throw new Error(`The type '${typeof l}' is not supported by Lua`)}if(u.options.metatable&&this.setMetatable(-1,u.options.metatable),this.getTop()!==h+1)throw new Error(`pushValue expected stack size ${h+1}, got ${this.getTop()}`)}setMetatable(t,r){if(t=this.lua.lua_absindex(this.address,t),this.lua.lua_getmetatable(this.address,t)){this.pop(1);let u=this.getMetatableName(t);throw new Error(`data already has associated metatable: ${u||"unknown name"}`)}this.pushValue(r),this.lua.lua_setmetatable(this.address,t)}getMetatableName(t){let r=this.lua.luaL_getmetafield(this.address,t,"__name");if(r===m.LuaType.Nil)return;if(r!==m.LuaType.String){this.pop(1);return}let u=this.lua.lua_tolstring(this.address,-1,null);return this.pop(1),u}getValue(t,r,u){t=this.lua.lua_absindex(this.address,t);let l=r??this.lua.lua_type(this.address,t);switch(l){case m.LuaType.None:return;case m.LuaType.Nil:return null;case m.LuaType.Number:return this.lua.lua_tonumberx(this.address,t,null);case m.LuaType.String:return this.lua.lua_tolstring(this.address,t,null);case m.LuaType.Boolean:return!!this.lua.lua_toboolean(this.address,t);case m.LuaType.Thread:return this.stateToThread(this.lua.lua_tothread(this.address,t));default:{let h;(l===m.LuaType.Table||l===m.LuaType.Userdata)&&(h=this.getMetatableName(t));let E=this.typeExtensions.find(w=>w.extension.isType(this,t,l,h));return E?E.extension.getValue(this,t,u):(console.warn(`The type '${this.lua.lua_typename(this.address,l)}' returned is not supported on JS`),new Ln(this.lua.lua_topointer(this.address,t)))}}}close(){this.isClosed()||(this.hookFunctionPointer&&this.lua.module.removeFunction(this.hookFunctionPointer),this.closed=!0)}setTimeout(t){t&&t>0?(this.hookFunctionPointer||(this.hookFunctionPointer=this.lua.module.addFunction(()=>{Date.now()>t&&(this.pushValue(new Qe("thread timeout exceeded")),this.lua.lua_error(this.address))},"vii")),this.lua.lua_sethook(this.address,this.hookFunctionPointer,m.LuaEventMasks.Count,wt),this.timeout=t):this.hookFunctionPointer&&(this.hookFunctionPointer=void 0,this.timeout=void 0,this.lua.lua_sethook(this.address,null,0,0))}getTimeout(){return this.timeout}getPointer(t){return new Ln(this.lua.lua_topointer(this.address,t))}isClosed(){var t;return!this.address||this.closed||!!(!((t=this.parent)===null||t===void 0)&&t.isClosed())}indexToString(t){let r=this.lua.luaL_tolstring(this.address,t,null);return this.pop(),r}dumpStack(t=console.log){let r=this.getTop();for(let u=1;u<=r;u++){let l=this.lua.lua_type(this.address,u),h=this.lua.lua_typename(this.address,l),E=this.getPointer(u),w=this.indexToString(u),v=this.getValue(u,l);t(u,h,E,w,v)}}assertOk(t){if(t!==m.LuaReturn.Ok&&t!==m.LuaReturn.Yield){let r=m.LuaReturn[t],u=new Error(`Lua Error(${r}/${t})`);if(this.getTop()>0)if(t===m.LuaReturn.ErrorMem)u.message=this.lua.lua_tolstring(this.address,-1,null);else{let l=this.getValue(-1);l instanceof Error&&(u.stack=l.stack),u.message=this.indexToString(-1)}if(t!==m.LuaReturn.ErrorMem)try{this.lua.luaL_traceback(this.address,this.address,null,1);let l=this.lua.lua_tolstring(this.address,-1,null);l.trim()!=="stack traceback:"&&(u.message=`${u.message}
${l}`),this.pop(1)}catch(l){console.warn("Failed to generate stack trace",l)}throw u}}getValueDecorations(t){return t instanceof ne?t:new ne(t,{})}}class Cn extends be{constructor(t,r){if(r){let u={memoryUsed:0},l=t.module.addFunction((E,w,v,N)=>{if(N===0)return w&&(u.memoryUsed-=v,t.module._free(w)),0;let P=w?N-v:N,F=u.memoryUsed+P;if(N>v&&u.memoryMax&&F>u.memoryMax)return 0;let D=t.module._realloc(w,N);return D&&(u.memoryUsed=F),D},"iiiii"),h=t.lua_newstate(l,null);if(!h)throw t.module.removeFunction(l),new Error("lua_newstate returned a null pointer");super(t,[],h),this.memoryStats=u,this.allocatorFunctionPointer=l}else super(t,[],t.luaL_newstate());if(this.isClosed())throw new Error("Global state could not be created (probably due to lack of memory)")}close(){if(!this.isClosed()){super.close(),this.lua.lua_close(this.address),this.allocatorFunctionPointer&&this.lua.module.removeFunction(this.allocatorFunctionPointer);for(let t of this.typeExtensions)t.extension.close()}}registerTypeExtension(t,r){this.typeExtensions.push({extension:r,priority:t}),this.typeExtensions.sort((u,l)=>l.priority-u.priority)}loadLibrary(t){switch(t){case m.LuaLibraries.Base:this.lua.luaopen_base(this.address);break;case m.LuaLibraries.Coroutine:this.lua.luaopen_coroutine(this.address);break;case m.LuaLibraries.Table:this.lua.luaopen_table(this.address);break;case m.LuaLibraries.IO:this.lua.luaopen_io(this.address);break;case m.LuaLibraries.OS:this.lua.luaopen_os(this.address);break;case m.LuaLibraries.String:this.lua.luaopen_string(this.address);break;case m.LuaLibraries.UTF8:this.lua.luaopen_string(this.address);break;case m.LuaLibraries.Math:this.lua.luaopen_math(this.address);break;case m.LuaLibraries.Debug:this.lua.luaopen_debug(this.address);break;case m.LuaLibraries.Package:this.lua.luaopen_package(this.address);break}this.lua.lua_setglobal(this.address,t)}get(t){let r=this.lua.lua_getglobal(this.address,t),u=this.getValue(-1,r);return this.pop(),u}set(t,r){this.pushValue(r),this.lua.lua_setglobal(this.address,t)}getTable(t,r){let u=this.getTop(),l=this.lua.lua_getglobal(this.address,t);try{if(l!==m.LuaType.Table)throw new TypeError(`Unexpected type in ${t}. Expected ${m.LuaType[m.LuaType.Table]}. Got ${m.LuaType[l]}.`);r(u+1)}finally{this.getTop()!==u+1&&console.warn(`getTable: expected stack size ${u} got ${this.getTop()}`),this.setTop(u)}}getMemoryUsed(){return this.getMemoryStatsRef().memoryUsed}getMemoryMax(){return this.getMemoryStatsRef().memoryMax}setMemoryMax(t){this.getMemoryStatsRef().memoryMax=t}getMemoryStatsRef(){if(!this.memoryStats)throw new Error("Memory allocations is not being traced, please build engine with { traceAllocations: true }");return this.memoryStats}}class oe{constructor(t,r){this.thread=t,this.name=r}isType(t,r,u,l){return u===m.LuaType.Userdata&&l===this.name}getValue(t,r,u){let l=t.lua.luaL_testudata(t.address,r,this.name);if(!l)throw new Error(`data does not have the expected metatable: ${this.name}`);let h=t.lua.module.getValue(l,"*");return t.lua.getRef(h)}pushValue(t,r,u){let{target:l}=r,h=t.lua.ref(l),E=t.lua.lua_newuserdatauv(t.address,z,0);if(t.lua.module.setValue(E,h,"*"),m.LuaType.Nil===t.lua.luaL_getmetatable(t.address,this.name))throw t.pop(2),new Error(`metatable not found: ${this.name}`);return t.lua.lua_setmetatable(t.address,-2),!0}}class Tt extends oe{constructor(t,r){if(super(t,"js_error"),this.gcPointer=t.lua.module.addFunction(u=>{let l=t.lua.luaL_checkudata(u,1,this.name),h=t.lua.module.getValue(l,"*");return t.lua.unref(h),m.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){let u=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,u,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,u,"__gc"),t.pushValue((l,h)=>h==="message"?l.message:null),t.lua.lua_setfield(t.address,u,"__index"),t.pushValue(l=>l.message),t.lua.lua_setfield(t.address,u,"__tostring")}t.lua.lua_pop(t.address,1),r&&t.set("Error",{create:u=>{if(u&&typeof u!="string")throw new Error("message must be a string");return new Error(u)}})}pushValue(t,r){return r.target instanceof Error?super.pushValue(t,r):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Lt(g,t){return new Tt(g,t)}class Me{constructor(t){this.count=t}}function Ze(g,t){return new ne(g,t)}class Ct extends oe{constructor(t,r){super(t,"js_function"),this.functionRegistry=typeof FinalizationRegistry<"u"?new FinalizationRegistry(u=>{this.thread.isClosed()||this.thread.lua.luaL_unref(this.thread.address,q,u)}):void 0,this.options=r,this.callbackContext=t.newThread(),this.callbackContextIndex=this.thread.lua.luaL_ref(t.address,q),this.functionRegistry||console.warn("FunctionTypeExtension: FinalizationRegistry not found. Memory leaks likely."),this.gcPointer=t.lua.module.addFunction(u=>{t.lua.luaL_checkudata(u,1,this.name);let l=t.lua.luaL_checkudata(u,1,this.name),h=t.lua.module.getValue(l,"*");return t.lua.unref(h),m.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)&&(t.lua.lua_pushstring(t.address,"__gc"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_settable(t.address,-3),t.lua.lua_pushstring(t.address,"__metatable"),t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_settable(t.address,-3)),t.lua.lua_pop(t.address,1),this.functionWrapper=t.lua.module.addFunction(u=>{let l=t.stateToThread(u),h=t.lua.luaL_checkudata(u,t.lua.lua_upvalueindex(1),this.name),E=t.lua.module.getValue(h,"*"),{target:w,options:v}=t.lua.getRef(E),N=l.getTop(),P=[];if(v.receiveThread&&P.push(l),v.receiveArgsQuantity)P.push(N);else for(let F=1;F<=N;F++){let D=l.getValue(F);(F!==1||!v?.self||D!==v.self)&&P.push(D)}try{let F=w.apply(v?.self,P);if(F===void 0)return 0;if(F instanceof Me)return F.count;if(F instanceof ge){for(let D of F)l.pushValue(D);return F.length}else return l.pushValue(F),1}catch(F){if(F===1/0)throw F;return l.pushValue(F),l.lua.lua_error(l.address)}},"ii")}close(){this.thread.lua.module.removeFunction(this.gcPointer),this.thread.lua.module.removeFunction(this.functionWrapper),this.callbackContext.close(),this.callbackContext.lua.luaL_unref(this.callbackContext.address,q,this.callbackContextIndex)}isType(t,r,u){return u===m.LuaType.Function}pushValue(t,r){if(typeof r.target!="function")return!1;let u=t.lua.ref(r),l=t.lua.lua_newuserdatauv(t.address,z,0);if(t.lua.module.setValue(l,u,"*"),m.LuaType.Nil===t.lua.luaL_getmetatable(t.address,this.name))throw t.pop(1),t.lua.unref(u),new Error(`metatable not found: ${this.name}`);return t.lua.lua_setmetatable(t.address,-2),t.lua.lua_pushcclosure(t.address,this.functionWrapper,1),!0}getValue(t,r){var u;t.lua.lua_pushvalue(t.address,r);let l=t.lua.luaL_ref(t.address,q),h=(...E)=>{var w;if(this.callbackContext.isClosed()){console.warn("Tried to call a function after closing lua state");return}let v=this.callbackContext.newThread();try{let N=v.lua.lua_rawgeti(v.address,q,BigInt(l));if(N!==m.LuaType.Function){let F=v.lua.luaL_getmetafield(v.address,-1,"__call");if(v.pop(),F!==m.LuaType.Function)throw new Error(`A value of type '${N}' was pushed but it is not callable`)}for(let F of E)v.pushValue(F);!((w=this.options)===null||w===void 0)&&w.functionTimeout&&v.setTimeout(Date.now()+this.options.functionTimeout);let P=v.lua.lua_pcallk(v.address,E.length,1,0,0,null);if(P===m.LuaReturn.Yield)throw new Error("cannot yield in callbacks from javascript");return v.assertOk(P),v.getTop()>0?v.getValue(-1):void 0}finally{v.close(),this.callbackContext.pop()}};return(u=this.functionRegistry)===null||u===void 0||u.register(h,l),h}}function Vt(g,t){return new Ct(g,t)}class Pt extends oe{constructor(t){if(super(t,"js_null"),this.gcPointer=t.lua.module.addFunction(r=>{let u=t.lua.luaL_checkudata(r,1,this.name),l=t.lua.module.getValue(u,"*");return t.lua.unref(l),m.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){let r=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,r,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,r,"__gc"),t.pushValue(()=>null),t.lua.lua_setfield(t.address,r,"__index"),t.pushValue(()=>"null"),t.lua.lua_setfield(t.address,r,"__tostring"),t.pushValue((u,l)=>u===l),t.lua.lua_setfield(t.address,r,"__eq")}t.lua.lua_pop(t.address,1),super.pushValue(t,new ne({},{})),t.lua.lua_setglobal(t.address,"null")}getValue(t,r){if(!t.lua.luaL_testudata(t.address,r,this.name))throw new Error(`data does not have the expected metatable: ${this.name}`);return null}pushValue(t,r){return r?.target!==null?!1:(t.lua.lua_getglobal(t.address,"null"),!0)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Nt(g){return new Pt(g)}class Kt extends oe{constructor(t,r){if(super(t,"js_promise"),this.gcPointer=t.lua.module.addFunction(u=>{let l=t.lua.luaL_checkudata(u,1,this.name),h=t.lua.module.getValue(l,"*");return t.lua.unref(h),m.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){let u=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,u,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,u,"__gc");let l=h=>{if(Promise.resolve(h)!==h&&typeof h.then!="function")throw new Error("promise method called without self instance");return!0};t.pushValue({next:(h,...E)=>l(h)&&h.then(...E),catch:(h,...E)=>l(h)&&h.catch(...E),finally:(h,...E)=>l(h)&&h.finally(...E),await:Ze((h,E)=>{if(l(E),h.address===t.address)throw new Error("cannot await in the main thread");let w,v=E.then(P=>{w={status:"fulfilled",value:P}}).catch(P=>{w={status:"rejected",value:P}}),N=this.thread.lua.module.addFunction(P=>{if(!w)return t.lua.lua_yieldk(h.address,0,0,N);this.thread.lua.module.removeFunction(N);let F=t.stateToThread(P);if(w.status==="rejected")return F.pushValue(w.value||new Error("promise rejected with no error")),this.thread.lua.lua_error(P);if(w.value instanceof Me)return w.value.count;if(w.value instanceof ge){for(let D of w.value)F.pushValue(D);return w.value.length}else return F.pushValue(w.value),1},"iiii");return h.pushValue(v),new Me(t.lua.lua_yieldk(h.address,1,0,N))},{receiveThread:!0})}),t.lua.lua_setfield(t.address,u,"__index"),t.pushValue((h,E)=>h===E),t.lua.lua_setfield(t.address,u,"__eq")}t.lua.lua_pop(t.address,1),r&&t.set("Promise",{create:u=>new Promise(u),all:u=>{if(!Array.isArray(u))throw new Error("argument must be an array of promises");return Promise.all(u.map(l=>Promise.resolve(l)))},resolve:u=>Promise.resolve(u)})}close(){this.thread.lua.module.removeFunction(this.gcPointer)}pushValue(t,r){return Promise.resolve(r.target)!==r.target&&typeof r.target.then!="function"?!1:super.pushValue(t,r)}}function Ft(g,t){return new Kt(g,t)}function Vn(g,t){return new ne(g,t||{})}class It extends oe{constructor(t){if(super(t,"js_proxy"),this.gcPointer=t.lua.module.addFunction(r=>{let u=t.lua.luaL_checkudata(r,1,this.name),l=t.lua.module.getValue(u,"*");return t.lua.unref(l),m.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){let r=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,r,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,r,"__gc"),t.pushValue((u,l)=>{switch(typeof l){case"number":l=l-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}let h=u[l];return typeof h=="function"?Ze(h,{self:u}):h}),t.lua.lua_setfield(t.address,r,"__index"),t.pushValue((u,l,h)=>{switch(typeof l){case"number":l=l-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}u[l]=h}),t.lua.lua_setfield(t.address,r,"__newindex"),t.pushValue(u=>{var l,h;return(h=(l=u.toString)===null||l===void 0?void 0:l.call(u))!==null&&h!==void 0?h:typeof u}),t.lua.lua_setfield(t.address,r,"__tostring"),t.pushValue(u=>u.length||0),t.lua.lua_setfield(t.address,r,"__len"),t.pushValue(u=>{let l=Object.getOwnPropertyNames(u),h=0;return ge.of(()=>{let E=ge.of(l[h],u[l[h]]);return h++,E},u,null)}),t.lua.lua_setfield(t.address,r,"__pairs"),t.pushValue((u,l)=>u===l),t.lua.lua_setfield(t.address,r,"__eq"),t.pushValue((u,...l)=>(l[0]===u&&l.shift(),u(...l))),t.lua.lua_setfield(t.address,r,"__call")}t.lua.lua_pop(t.address,1)}isType(t,r,u,l){return u===m.LuaType.Userdata&&l===this.name}getValue(t,r){let u=t.lua.lua_touserdata(t.address,r),l=t.lua.module.getValue(u,"*");return t.lua.getRef(l)}pushValue(t,r){var u;let{target:l,options:h}=r;if(h.proxy===void 0){if(l==null||typeof l!="object"&&!(typeof l=="function"&&((u=l.prototype)===null||u===void 0?void 0:u.constructor)===l&&l.toString().startsWith("class "))||Promise.resolve(l)===l||typeof l.then=="function")return!1}else if(h.proxy===!1)return!1;return h.metatable&&!(h.metatable instanceof ne)?(r.options.metatable=Vn(h.metatable,{proxy:!1}),!1):super.pushValue(t,r)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Ot(g){return new It(g)}class Dt extends oe{constructor(t){super(t,"js_table")}close(){}isType(t,r,u){return u===m.LuaType.Table}getValue(t,r,u){let l=u||new Map,h=t.lua.lua_topointer(t.address,r),E=l.get(h);if(!E){let w=this.readTableKeys(t,r);E=w.length>0&&w.every((N,P)=>N===String(P+1))?[]:{},l.set(h,E),this.readTableValues(t,r,l,E)}return E}pushValue(t,{target:r},u){if(typeof r!="object"||r===null)return!1;let l=u||new Map,h=l.get(r);if(h!==void 0)return t.lua.lua_rawgeti(t.address,q,BigInt(h)),!0;try{let E=t.getTop()+1,w=(v,N)=>{t.lua.lua_createtable(t.address,v,N);let P=t.lua.luaL_ref(t.address,q);l.set(r,P),t.lua.lua_rawgeti(t.address,q,BigInt(P))};if(Array.isArray(r)){w(r.length,0);for(let v=0;v<r.length;v++)t.pushValue(v+1,l),t.pushValue(r[v],l),t.lua.lua_settable(t.address,E)}else{w(0,Object.getOwnPropertyNames(r).length);for(let v in r)t.pushValue(v,l),t.pushValue(r[v],l),t.lua.lua_settable(t.address,E)}}finally{if(u===void 0)for(let E of l.values())t.lua.luaL_unref(t.address,q,E)}return!0}readTableKeys(t,r){let u=[];for(t.lua.lua_pushnil(t.address);t.lua.lua_next(t.address,r);){let l=t.indexToString(-2);u.push(l),t.pop()}return u}readTableValues(t,r,u,l){let h=Array.isArray(l);for(t.lua.lua_pushnil(t.address);t.lua.lua_next(t.address,r);){let E=t.indexToString(-2),w=t.getValue(-1,void 0,u);h?l.push(w):l[E]=w,t.pop()}}}function Mt(g){return new Dt(g)}function Bt(g){return new ne(g,{reference:!0})}class Ut extends oe{constructor(t){if(super(t,"js_userdata"),this.gcPointer=t.lua.module.addFunction(r=>{let u=t.lua.luaL_checkudata(r,1,this.name),l=t.lua.module.getValue(u,"*");return t.lua.unref(l),m.LuaReturn.Ok},"ii"),t.lua.luaL_newmetatable(t.address,this.name)){let r=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,"protected metatable"),t.lua.lua_setfield(t.address,r,"__metatable"),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,r,"__gc")}t.lua.lua_pop(t.address,1)}isType(t,r,u,l){return u===m.LuaType.Userdata&&l===this.name}getValue(t,r){let u=t.lua.lua_touserdata(t.address,r),l=t.lua.module.getValue(u,"*");return t.lua.getRef(l)}pushValue(t,r){return r.options.reference?super.pushValue(t,r):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Gt(g){return new Ut(g)}class Pn{constructor(t,{openStandardLibs:r=!0,injectObjects:u=!1,enableProxy:l=!0,traceAllocations:h=!1,functionTimeout:E=void 0}={}){this.cmodule=t,this.global=new Cn(this.cmodule,h),this.global.registerTypeExtension(0,Mt(this.global)),this.global.registerTypeExtension(0,Vt(this.global,{functionTimeout:E})),this.global.registerTypeExtension(1,Ft(this.global,u)),u&&this.global.registerTypeExtension(5,Nt(this.global)),l?this.global.registerTypeExtension(3,Ot(this.global)):this.global.registerTypeExtension(1,Lt(this.global,u)),this.global.registerTypeExtension(4,Gt(this.global)),r&&this.cmodule.luaL_openlibs(this.global.address)}doString(t){return this.callByteCode(r=>r.loadString(t))}doFile(t){return this.callByteCode(r=>r.loadFile(t))}doStringSync(t){return this.global.loadString(t),this.global.runSync()[0]}doFileSync(t){return this.global.loadFile(t),this.global.runSync()[0]}async callByteCode(t){let r=this.global.newThread(),u=this.global.getTop();try{t(r);let l=await r.run(0);return l.length>0?(this.cmodule.lua_xmove(r.address,this.global.address,l.length),this.global.getValue(this.global.getTop()-l.length+1)):void 0}finally{this.global.remove(u)}}}var qt=(()=>{var g=typeof document>"u"&&typeof location>"u"?De("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:C&&C.src||new URL("index.js",document.baseURI).href;return(async function(t={}){var r=t,u,l;r.ready=new Promise((e,n)=>{u=e,l=n}),"_malloc _free _realloc _luaL_checkversion_ _luaL_getmetafield _luaL_callmeta _luaL_tolstring _luaL_argerror _luaL_typeerror _luaL_checklstring _luaL_optlstring _luaL_checknumber _luaL_optnumber _luaL_checkinteger _luaL_optinteger _luaL_checkstack _luaL_checktype _luaL_checkany _luaL_newmetatable _luaL_setmetatable _luaL_testudata _luaL_checkudata _luaL_where _luaL_fileresult _luaL_execresult _luaL_ref _luaL_unref _luaL_loadfilex _luaL_loadbufferx _luaL_loadstring _luaL_newstate _luaL_len _luaL_addgsub _luaL_gsub _luaL_setfuncs _luaL_getsubtable _luaL_traceback _luaL_requiref _luaL_buffinit _luaL_prepbuffsize _luaL_addlstring _luaL_addstring _luaL_addvalue _luaL_pushresult _luaL_pushresultsize _luaL_buffinitsize _lua_newstate _lua_close _lua_newthread _lua_resetthread _lua_atpanic _lua_version _lua_absindex _lua_gettop _lua_settop _lua_pushvalue _lua_rotate _lua_copy _lua_checkstack _lua_xmove _lua_isnumber _lua_isstring _lua_iscfunction _lua_isinteger _lua_isuserdata _lua_type _lua_typename _lua_tonumberx _lua_tointegerx _lua_toboolean _lua_tolstring _lua_rawlen _lua_tocfunction _lua_touserdata _lua_tothread _lua_topointer _lua_arith _lua_rawequal _lua_compare _lua_pushnil _lua_pushnumber _lua_pushinteger _lua_pushlstring _lua_pushstring _lua_pushcclosure _lua_pushboolean _lua_pushlightuserdata _lua_pushthread _lua_getglobal _lua_gettable _lua_getfield _lua_geti _lua_rawget _lua_rawgeti _lua_rawgetp _lua_createtable _lua_newuserdatauv _lua_getmetatable _lua_getiuservalue _lua_setglobal _lua_settable _lua_setfield _lua_seti _lua_rawset _lua_rawseti _lua_rawsetp _lua_setmetatable _lua_setiuservalue _lua_callk _lua_pcallk _lua_load _lua_dump _lua_yieldk _lua_resume _lua_status _lua_isyieldable _lua_setwarnf _lua_warning _lua_error _lua_next _lua_concat _lua_len _lua_stringtonumber _lua_getallocf _lua_setallocf _lua_toclose _lua_closeslot _lua_getstack _lua_getinfo _lua_getlocal _lua_setlocal _lua_getupvalue _lua_setupvalue _lua_upvalueid _lua_upvaluejoin _lua_sethook _lua_gethook _lua_gethookmask _lua_gethookcount _lua_setcstacklimit _luaopen_base _luaopen_coroutine _luaopen_table _luaopen_io _luaopen_os _luaopen_string _luaopen_utf8 _luaopen_math _luaopen_debug _luaopen_package _luaL_openlibs _memory ___indirect_function_table _fflush onRuntimeInitialized".split(" ").forEach(e=>{Object.getOwnPropertyDescriptor(r.ready,e)||Object.defineProperty(r.ready,e,{get:()=>M("You are getting "+e+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js"),set:()=>M("You are setting "+e+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js")})});var h=Object.assign({},r),E="./this.program",w=(e,n)=>{throw n},v=typeof window=="object",N=typeof importScripts=="function",P=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",F=!v&&!P&&!N;if(r.ENVIRONMENT)throw Error("Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)");var D="",xe,ye,Ee;if(P){if(typeof process>"u"||!process.release||process.release.name!=="node")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var Nn=process.versions.node,Ce=Nn.split(".").slice(0,3);if(Ce=1e4*Ce[0]+100*Ce[1]+1*Ce[2].split("-")[0],16e4>Ce)throw Error("This emscripten-generated code requires node v16.0.0 (detected v"+Nn+")");let{createRequire:e}=await import("module");var Ae=e(typeof document>"u"&&typeof location>"u"?De("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:C&&C.src||new URL("index.js",document.baseURI).href),en=Ae("fs"),nn=Ae("path");N?D=nn.dirname(D)+"/":D=Ae("url").fileURLToPath(new URL("./",typeof document>"u"&&typeof location>"u"?De("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:C&&C.src||new URL("index.js",document.baseURI).href)),xe=(n,s)=>(n=Fe(n)?new URL(n):nn.normalize(n),en.readFileSync(n,s?void 0:"utf8")),Ee=n=>(n=xe(n,!0),n.buffer||(n=new Uint8Array(n)),b(n.buffer),n),ye=(n,s,a,i=!0)=>{n=Fe(n)?new URL(n):nn.normalize(n),en.readFile(n,i?void 0:"utf8",(c,f)=>{c?a(c):s(i?f.buffer:f)})},!r.thisProgram&&1<process.argv.length&&(E=process.argv[1].replace(/\\/g,"/")),process.argv.slice(2),w=(n,s)=>{throw process.exitCode=n,s},r.inspect=()=>"[Emscripten Module object]"}else if(F){if(typeof process=="object"&&typeof Ae=="function"||typeof window=="object"||typeof importScripts=="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");typeof read<"u"&&(xe=read),Ee=e=>typeof readbuffer=="function"?new Uint8Array(readbuffer(e)):(e=read(e,"binary"),b(typeof e=="object"),e),ye=(e,n)=>{setTimeout(()=>n(Ee(e)))},typeof clearTimeout>"u"&&(globalThis.clearTimeout=()=>{}),typeof setTimeout>"u"&&(globalThis.setTimeout=e=>typeof e=="function"?e():M()),typeof quit=="function"&&(w=(e,n)=>{throw setTimeout(()=>{if(!(n instanceof jn)){let s=n;n&&typeof n=="object"&&n.stack&&(s=[n,n.stack]),B(`exiting due to exception: ${s}`)}quit(e)}),n}),typeof print<"u"&&(typeof console>"u"&&(console={}),console.log=print,console.warn=console.error=typeof printErr<"u"?printErr:print)}else if(v||N){if(N?D=self.location.href:typeof document<"u"&&document.currentScript&&(D=document.currentScript.src),g&&(D=g),D.indexOf("blob:")!==0?D=D.substr(0,D.replace(/[?#].*/,"").lastIndexOf("/")+1):D="",typeof window!="object"&&typeof importScripts!="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");xe=e=>{var n=new XMLHttpRequest;return n.open("GET",e,!1),n.send(null),n.responseText},N&&(Ee=e=>{var n=new XMLHttpRequest;return n.open("GET",e,!1),n.responseType="arraybuffer",n.send(null),new Uint8Array(n.response)}),ye=(e,n,s)=>{var a=new XMLHttpRequest;a.open("GET",e,!0),a.responseType="arraybuffer",a.onload=()=>{a.status==200||a.status==0&&a.response?n(a.response):s()},a.onerror=s,a.send(null)}}else throw Error("environment detection error");var ke=console.log.bind(console),B=console.error.bind(console);Object.assign(r,h),h=null,S("ENVIRONMENT"),S("GL_MAX_TEXTURE_IMAGE_UNITS"),S("SDL_canPlayWithWebAudio"),S("SDL_numSimultaneouslyQueuedBuffers"),S("INITIAL_MEMORY"),S("wasmMemory"),S("arguments"),S("buffer"),S("canvas"),S("doNotCaptureKeyboard"),S("dynamicLibraries"),S("elementPointerLock"),S("extraStackTrace"),S("forcedAspectRatio"),S("instantiateWasm"),S("keyboardListeningElement"),S("freePreloadedMediaOnUse"),S("loadSplitModule"),S("logReadFiles"),S("mainScriptUrlOrBlob"),S("mem"),S("monitorRunDependencies"),S("noExitRuntime"),S("noInitialRun"),S("onAbort"),S("onCustomMessage"),S("onExit"),S("onFree"),S("onFullScreen"),S("onMalloc"),S("onRealloc"),S("onRuntimeInitialized"),S("postMainLoop"),S("postRun"),S("preInit"),S("preMainLoop"),S("preinitializedWebGLContext"),S("memoryInitializerRequest"),S("preloadPlugins"),S("print"),S("printErr"),S("quit"),S("setStatus"),S("statusMessage"),S("stderr"),S("stdin"),S("stdout"),S("thisProgram"),S("wasm"),S("wasmBinary"),S("websocket"),S("fetchSettings"),te("arguments","arguments_"),te("thisProgram","thisProgram"),te("quit","quit_"),b(typeof r.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),b(typeof r.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),b(typeof r.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),b(typeof r.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),b(typeof r.read>"u","Module.read option was removed (modify read_ in JS)"),b(typeof r.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),b(typeof r.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),b(typeof r.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),b(typeof r.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),te("asm","wasmExports"),te("read","read_"),te("readAsync","readAsync"),te("readBinary","readBinary"),te("setWindowTitle","setWindowTitle"),b(!F,"shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable."),te("wasmBinary","wasmBinary"),typeof WebAssembly!="object"&&M("no native wasm support detected");var Ve,Pe=!1;function b(e,n){e||M("Assertion failed"+(n?": "+n:""))}var G,Ue,ve,A,O,tn,Ge,sn;function Kn(){var e=Ve.buffer;r.HEAP8=G=new Int8Array(e),r.HEAP16=ve=new Int16Array(e),r.HEAPU8=Ue=new Uint8Array(e),r.HEAPU16=new Uint16Array(e),r.HEAP32=A=new Int32Array(e),r.HEAPU32=O=new Uint32Array(e),r.HEAPF32=tn=new Float32Array(e),r.HEAPF64=sn=new Float64Array(e),r.HEAP64=Ge=new BigInt64Array(e),r.HEAPU64=new BigUint64Array(e)}b(!r.STACK_SIZE,"STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),b(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support"),b(!r.wasmMemory,"Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),b(!r.INITIAL_MEMORY,"Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");function rn(){if(!Pe){var e=Rn();e==0&&(e+=4);var n=O[e>>2],s=O[e+4>>2];n==34821223&&s==2310721022||M(`Stack overflow! Stack cookie has been overwritten at ${Ie(e)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ie(s)} ${Ie(n)}`),O[0]!=1668509029&&M("Runtime error: The application has corrupted its heap memory area (address zero)!")}}var Fn=new Int16Array(1),In=new Int8Array(Fn.buffer);if(Fn[0]=25459,In[0]!==115||In[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)";var an=[],on=[],On=[],ln=!1;b(Math.imul,"This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),b(Math.fround,"This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),b(Math.clz32,"This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),b(Math.trunc,"This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");var Ne=0,le=null,Ke=null,Se={};function Dn(e){for(var n=e;;){if(!Se[e])return e;e=n+Math.random()}}function un(e){Ne++,e?(b(!Se[e]),Se[e]=1,le===null&&typeof setInterval<"u"&&(le=setInterval(()=>{if(Pe)clearInterval(le),le=null;else{var n=!1,s;for(s in Se)n||(n=!0,B("still waiting on run dependencies:")),B(`dependency: ${s}`);n&&B("(end of list)")}},1e4))):B("warning: run dependency added without ID")}function qe(e){Ne--,e?(b(Se[e]),delete Se[e]):B("warning: run dependency removed without ID"),Ne==0&&(le!==null&&(clearInterval(le),le=null),Ke&&(e=Ke,Ke=null,e()))}function M(e){throw e="Aborted("+e+")",B(e),Pe=!0,e=new WebAssembly.RuntimeError(e),l(e),e}var Mn=e=>e.startsWith("data:application/octet-stream;base64,"),Fe=e=>e.startsWith("file://");function d(e){return function(){b(ln,`native function \`${e}\` called before runtime initialization`);var n=he[e];return b(n,`exported native function \`${e}\` not found`),n.apply(null,arguments)}}var ie;if(r.locateFile){if(ie="glue.wasm",!Mn(ie)){var Bn=ie;ie=r.locateFile?r.locateFile(Bn,D):D+Bn}}else ie=new URL("glue.wasm",typeof document>"u"&&typeof location>"u"?De("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:C&&C.src||new URL("index.js",document.baseURI).href).href;function Un(e){if(Ee)return Ee(e);throw"both async and sync fetching of the wasm failed"}function jt(e){if(v||N){if(typeof fetch=="function"&&!Fe(e))return fetch(e,{credentials:"same-origin"}).then(n=>{if(!n.ok)throw"failed to load wasm binary file at '"+e+"'";return n.arrayBuffer()}).catch(()=>Un(e));if(ye)return new Promise((n,s)=>{ye(e,a=>n(new Uint8Array(a)),s)})}return Promise.resolve().then(()=>Un(e))}function Gn(e,n,s){return jt(e).then(a=>WebAssembly.instantiate(a,n)).then(a=>a).then(s,a=>{B(`failed to asynchronously prepare wasm: ${a}`),Fe(ie)&&B(`warning: Loading from a file URI (${ie}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),M(a)})}function Ht(e,n){var s=ie;return typeof WebAssembly.instantiateStreaming!="function"||Mn(s)||Fe(s)||P||typeof fetch!="function"?Gn(s,e,n):fetch(s,{credentials:"same-origin"}).then(a=>WebAssembly.instantiateStreaming(a,e).then(n,function(i){return B(`wasm streaming compile failed: ${i}`),B("falling back to ArrayBuffer instantiation"),Gn(s,e,n)}))}function te(e,n){Object.getOwnPropertyDescriptor(r,e)||Object.defineProperty(r,e,{configurable:!0,get(){M(`\`Module.${e}\` has been replaced by \`${n}\` (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)`)}})}function S(e){Object.getOwnPropertyDescriptor(r,e)&&M(`\`Module.${e}\` was supplied but \`${e}\` not included in INCOMING_MODULE_JS_API`)}function qn(e){return e==="FS_createPath"||e==="FS_createDataFile"||e==="FS_createPreloadedFile"||e==="FS_unlink"||e==="addRunDependency"||e==="FS_createLazyFile"||e==="FS_createDevice"||e==="removeRunDependency"}function zn(e,n){typeof globalThis<"u"&&Object.defineProperty(globalThis,e,{configurable:!0,get(){_e(`\`${e}\` is not longer defined by emscripten. ${n}`)}})}zn("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),zn("asm","Please use wasmExports instead");function Wn(e){Object.getOwnPropertyDescriptor(r,e)||Object.defineProperty(r,e,{configurable:!0,get(){var n=`'${e}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;qn(e)&&(n+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),M(n)}})}function jn(e){this.name="ExitStatus",this.message=`Program terminated with exit(${e})`,this.status=e}var Ie=e=>(b(typeof e=="number"),"0x"+(e>>>0).toString(16).padStart(8,"0")),_e=e=>{cn||={},cn[e]||(cn[e]=1,P&&(e="warning: "+e),B(e))},cn,Hn=(e,n)=>{for(var s=0,a=e.length-1;0<=a;a--){var i=e[a];i==="."?e.splice(a,1):i===".."?(e.splice(a,1),s++):s&&(e.splice(a,1),s--)}if(n)for(;s;s--)e.unshift("..");return e},se=e=>{var n=e.charAt(0)==="/",s=e.substr(-1)==="/";return(e=Hn(e.split("/").filter(a=>!!a),!n).join("/"))||n||(e="."),e&&s&&(e+="/"),(n?"/":"")+e},dn=e=>{var n=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1);return e=n[0],n=n[1],!e&&!n?".":(n&&=n.substr(0,n.length-1),e+n)},ue=e=>{if(e==="/")return"/";e=se(e),e=e.replace(/\/$/,"");var n=e.lastIndexOf("/");return n===-1?e:e.substr(n+1)},Jt=(e,n)=>se(e+"/"+n),Yt=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return s=>crypto.getRandomValues(s);if(P)try{var e=Ae("crypto");if(e.randomFillSync)return s=>e.randomFillSync(s);var n=e.randomBytes;return s=>(s.set(n(s.byteLength)),s)}catch{}M("no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };")},Jn=e=>(Jn=Yt())(e);function ce(){for(var e="",n=!1,s=arguments.length-1;-1<=s&&!n;s--){if(n=0<=s?arguments[s]:o.cwd(),typeof n!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!n)return"";e=n+"/"+e,n=n.charAt(0)==="/"}return e=Hn(e.split("/").filter(a=>!!a),!n).join("/"),(n?"/":"")+e||"."}var Yn=(e,n)=>{function s(f){for(var x=0;x<f.length&&f[x]==="";x++);for(var L=f.length-1;0<=L&&f[L]==="";L--);return x>L?[]:f.slice(x,L-x+1)}e=ce(e).substr(1),n=ce(n).substr(1),e=s(e.split("/")),n=s(n.split("/"));for(var a=Math.min(e.length,n.length),i=a,c=0;c<a;c++)if(e[c]!==n[c]){i=c;break}for(a=[],c=i;c<e.length;c++)a.push("..");return a=a.concat(n.slice(i)),a.join("/")},$n=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,Re=(e,n)=>{for(var s=n+NaN,a=n;e[a]&&!(a>=s);)++a;if(16<a-n&&e.buffer&&$n)return $n.decode(e.subarray(n,a));for(s="";n<a;){var i=e[n++];if(i&128){var c=e[n++]&63;if((i&224)==192)s+=String.fromCharCode((i&31)<<6|c);else{var f=e[n++]&63;(i&240)==224?i=(i&15)<<12|c<<6|f:((i&248)!=240&&_e("Invalid UTF-8 leading byte "+Ie(i)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),i=(i&7)<<18|c<<12|f<<6|e[n++]&63),65536>i?s+=String.fromCharCode(i):(i-=65536,s+=String.fromCharCode(55296|i>>10,56320|i&1023))}}else s+=String.fromCharCode(i)}return s},pn=[],we=e=>{for(var n=0,s=0;s<e.length;++s){var a=e.charCodeAt(s);127>=a?n++:2047>=a?n+=2:55296<=a&&57343>=a?(n+=4,++s):n+=3}return n},fn=(e,n,s,a)=>{if(b(typeof e=="string",`stringToUTF8Array expects a string (got ${typeof e})`),!(0<a))return 0;var i=s;a=s+a-1;for(var c=0;c<e.length;++c){var f=e.charCodeAt(c);if(55296<=f&&57343>=f){var x=e.charCodeAt(++c);f=65536+((f&1023)<<10)|x&1023}if(127>=f){if(s>=a)break;n[s++]=f}else{if(2047>=f){if(s+1>=a)break;n[s++]=192|f>>6}else{if(65535>=f){if(s+2>=a)break;n[s++]=224|f>>12}else{if(s+3>=a)break;1114111<f&&_e("Invalid Unicode code point "+Ie(f)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),n[s++]=240|f>>18,n[s++]=128|f>>12&63}n[s++]=128|f>>6&63}n[s++]=128|f&63}}return n[s]=0,s-i};function ze(e,n){var s=Array(we(e)+1);return e=fn(e,s,0,s.length),n&&(s.length=e),s}var mn=[];function Xn(e,n){mn[e]={input:[],output:[],K:n},gn(e,$t)}var $t={open(e){var n=mn[e.node.rdev];if(!n)throw new o.g(43);e.tty=n,e.seekable=!1},close(e){e.tty.K.fsync(e.tty)},fsync(e){e.tty.K.fsync(e.tty)},read(e,n,s,a){if(!e.tty||!e.tty.K.ra)throw new o.g(60);for(var i=0,c=0;c<a;c++){try{var f=e.tty.K.ra(e.tty)}catch{throw new o.g(29)}if(f===void 0&&i===0)throw new o.g(6);if(f==null)break;i++,n[s+c]=f}return i&&(e.node.timestamp=Date.now()),i},write(e,n,s,a){if(!e.tty||!e.tty.K.ia)throw new o.g(60);try{for(var i=0;i<a;i++)e.tty.K.ia(e.tty,n[s+i])}catch{throw new o.g(29)}return a&&(e.node.timestamp=Date.now()),i}},Xt={ra(){e:{if(!pn.length){var e=null;if(P){var n=Buffer.alloc(256),s=0,a=process.stdin.fd;try{s=en.readSync(a,n)}catch(i){if(i.toString().includes("EOF"))s=0;else throw i}0<s?e=n.slice(0,s).toString("utf-8"):e=null}else typeof window<"u"&&typeof window.prompt=="function"?(e=window.prompt("Input: "),e!==null&&(e+=`
`)):typeof readline=="function"&&(e=readline(),e!==null&&(e+=`
`));if(!e){e=null;break e}pn=ze(e,!0)}e=pn.shift()}return e},ia(e,n){n===null||n===10?(ke(Re(e.output,0)),e.output=[]):n!=0&&e.output.push(n)},fsync(e){e.output&&0<e.output.length&&(ke(Re(e.output,0)),e.output=[])},Ia(){return{ab:25856,cb:5,$a:191,bb:35387,Za:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Ja(){return 0},Ka(){return[24,80]}},Qt={ia(e,n){n===null||n===10?(B(Re(e.output,0)),e.output=[]):n!=0&&e.output.push(n)},fsync(e){e.output&&0<e.output.length&&(B(Re(e.output,0)),e.output=[])}},Qn=()=>{M("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")};function Zn(e,n){var s=e.m?e.m.length:0;s>=n||(n=Math.max(n,s*(1048576>s?2:1.125)>>>0),s!=0&&(n=Math.max(n,256)),s=e.m,e.m=new Uint8Array(n),0<e.o&&e.m.set(s.subarray(0,e.o),0))}var V={G:null,s(){return V.createNode(null,"/",16895,0)},createNode(e,n,s,a){if((s&61440)===24576||o.isFIFO(s))throw new o.g(63);return V.G||(V.G={dir:{node:{C:V.h.C,v:V.h.v,lookup:V.h.lookup,J:V.h.J,rename:V.h.rename,unlink:V.h.unlink,rmdir:V.h.rmdir,readdir:V.h.readdir,symlink:V.h.symlink},stream:{D:V.l.D}},file:{node:{C:V.h.C,v:V.h.v},stream:{D:V.l.D,read:V.l.read,write:V.l.write,T:V.l.T,S:V.l.S,V:V.l.V}},link:{node:{C:V.h.C,v:V.h.v,readlink:V.h.readlink},stream:{}},na:{node:{C:V.h.C,v:V.h.v},stream:o.Da}}),s=o.createNode(e,n,s,a),J(s.mode)?(s.h=V.G.dir.node,s.l=V.G.dir.stream,s.m={}):o.isFile(s.mode)?(s.h=V.G.file.node,s.l=V.G.file.stream,s.o=0,s.m=null):(s.mode&61440)===40960?(s.h=V.G.link.node,s.l=V.G.link.stream):(s.mode&61440)===8192&&(s.h=V.G.na.node,s.l=V.G.na.stream),s.timestamp=Date.now(),e&&(e.m[n]=s,e.timestamp=s.timestamp),s},lb(e){return e.m?e.m.subarray?e.m.subarray(0,e.o):new Uint8Array(e.m):new Uint8Array(0)},h:{C(e){var n={};return n.dev=(e.mode&61440)===8192?e.id:1,n.ino=e.id,n.mode=e.mode,n.nlink=1,n.uid=0,n.gid=0,n.rdev=e.rdev,J(e.mode)?n.size=4096:o.isFile(e.mode)?n.size=e.o:(e.mode&61440)===40960?n.size=e.link.length:n.size=0,n.atime=new Date(e.timestamp),n.mtime=new Date(e.timestamp),n.ctime=new Date(e.timestamp),n.Ba=4096,n.blocks=Math.ceil(n.size/n.Ba),n},v(e,n){if(n.mode!==void 0&&(e.mode=n.mode),n.timestamp!==void 0&&(e.timestamp=n.timestamp),n.size!==void 0&&(n=n.size,e.o!=n))if(n==0)e.m=null,e.o=0;else{var s=e.m;e.m=new Uint8Array(n),s&&e.m.set(s.subarray(0,Math.min(n,e.o))),e.o=n}},lookup(){throw o.da[44]},J(e,n,s,a){return V.createNode(e,n,s,a)},rename(e,n,s){if(J(e.mode)){try{var a=re(n,s)}catch{}if(a)for(var i in a.m)throw new o.g(55)}delete e.parent.m[e.name],e.parent.timestamp=Date.now(),e.name=s,n.m[s]=e,n.timestamp=e.parent.timestamp,e.parent=n},unlink(e,n){delete e.m[n],e.timestamp=Date.now()},rmdir(e,n){var s=re(e,n),a;for(a in s.m)throw new o.g(55);delete e.m[n],e.timestamp=Date.now()},readdir(e){var n=[".",".."],s;for(s in e.m)e.m.hasOwnProperty(s)&&n.push(s);return n},symlink(e,n,s){return e=V.createNode(e,n,41471,0),e.link=s,e},readlink(e){if((e.mode&61440)!==40960)throw new o.g(28);return e.link}},l:{read(e,n,s,a,i){var c=e.node.m;if(i>=e.node.o)return 0;if(e=Math.min(e.node.o-i,a),b(0<=e),8<e&&c.subarray)n.set(c.subarray(i,i+e),s);else for(a=0;a<e;a++)n[s+a]=c[i+a];return e},write(e,n,s,a,i,c){if(b(!(n instanceof ArrayBuffer)),n.buffer===G.buffer&&(c=!1),!a)return 0;if(e=e.node,e.timestamp=Date.now(),n.subarray&&(!e.m||e.m.subarray)){if(c)return b(i===0,"canOwn must imply no weird position inside the file"),e.m=n.subarray(s,s+a),e.o=a;if(e.o===0&&i===0)return e.m=n.slice(s,s+a),e.o=a;if(i+a<=e.o)return e.m.set(n.subarray(s,s+a),i),a}if(Zn(e,i+a),e.m.subarray&&n.subarray)e.m.set(n.subarray(s,s+a),i);else for(c=0;c<a;c++)e.m[i+c]=n[s+c];return e.o=Math.max(e.o,i+a),a},D(e,n,s){if(s===1?n+=e.position:s===2&&o.isFile(e.node.mode)&&(n+=e.node.o),0>n)throw new o.g(28);return n},T(e,n,s){Zn(e.node,n+s),e.node.o=Math.max(e.node.o,n+s)},S(e,n,s,a,i){if(!o.isFile(e.node.mode))throw new o.g(43);if(e=e.node.m,i&2||e.buffer!==G.buffer){if((0<s||s+n<e.length)&&(e.subarray?e=e.subarray(s,s+n):e=Array.prototype.slice.call(e,s,s+n)),s=!0,n=Qn(),!n)throw new o.g(48);G.set(e,n)}else s=!1,n=e.byteOffset;return{Ra:n,Aa:s}},V(e,n,s,a){return V.l.write(e,n,0,a,s,!1),0}}},Zt=(e,n,s)=>{var a=Dn(`al ${e}`);ye(e,i=>{b(i,`Loading data file "${e}" failed (no arrayBuffer).`),n(new Uint8Array(i)),a&&qe(a)},()=>{if(s)s();else throw`Loading data file "${e}" failed.`}),a&&un(a)},es=[],ns=(e,n,s,a)=>{typeof Browser<"u"&&Browser.R();var i=!1;return es.forEach(c=>{!i&&c.canHandle(n)&&(c.handle(e,n,s,a),i=!0)}),i},hn=(e,n)=>{var s=0;return e&&(s|=365),n&&(s|=146),s},ts={0:"Success",1:"Arg list too long",2:"Permission denied",3:"Address already in use",4:"Address not available",5:"Address family not supported by protocol family",6:"No more processes",7:"Socket already connected",8:"Bad file number",9:"Trying to read unreadable message",10:"Mount device busy",11:"Operation canceled",12:"No children",13:"Connection aborted",14:"Connection refused",15:"Connection reset by peer",16:"File locking deadlock error",17:"Destination address required",18:"Math arg out of domain of func",19:"Quota exceeded",20:"File exists",21:"Bad address",22:"File too large",23:"Host is unreachable",24:"Identifier removed",25:"Illegal byte sequence",26:"Connection already in progress",27:"Interrupted system call",28:"Invalid argument",29:"I/O error",30:"Socket is already connected",31:"Is a directory",32:"Too many symbolic links",33:"Too many open files",34:"Too many links",35:"Message too long",36:"Multihop attempted",37:"File or path name too long",38:"Network interface is not configured",39:"Connection reset by network",40:"Network is unreachable",41:"Too many open files in system",42:"No buffer space available",43:"No such device",44:"No such file or directory",45:"Exec format error",46:"No record locks available",47:"The link has been severed",48:"Not enough core",49:"No message of desired type",50:"Protocol not available",51:"No space left on device",52:"Function not implemented",53:"Socket is not connected",54:"Not a directory",55:"Directory not empty",56:"State not recoverable",57:"Socket operation on non-socket",59:"Not a typewriter",60:"No such device or address",61:"Value too large for defined data type",62:"Previous owner died",63:"Not super-user",64:"Broken pipe",65:"Protocol error",66:"Unknown protocol",67:"Protocol wrong type for socket",68:"Math result not representable",69:"Read only file system",70:"Illegal seek",71:"No such process",72:"Stale file handle",73:"Connection timed out",74:"Text file busy",75:"Cross-device link",100:"Device not a stream",101:"Bad font file fmt",102:"Invalid slot",103:"Invalid request code",104:"No anode",105:"Block device required",106:"Channel number out of range",107:"Level 3 halted",108:"Level 3 reset",109:"Link number out of range",110:"Protocol driver not attached",111:"No CSI structure available",112:"Level 2 halted",113:"Invalid exchange",114:"Invalid request descriptor",115:"Exchange full",116:"No data (for no delay io)",117:"Timer expired",118:"Out of streams resources",119:"Machine is not on the network",120:"Package not installed",121:"The object is remote",122:"Advertise error",123:"Srmount error",124:"Communication error on send",125:"Cross mount point (not really error)",126:"Given log. name not unique",127:"f.d. invalid for this operation",128:"Remote address changed",129:"Can   access a needed shared lib",130:"Accessing a corrupted shared lib",131:".lib section in a.out corrupted",132:"Attempting to link in too many libs",133:"Attempting to exec a shared library",135:"Streams pipe error",136:"Too many users",137:"Socket type not supported",138:"Not supported",139:"Protocol family not supported",140:"Can't send after socket shutdown",141:"Too many references",142:"Host is down",148:"No medium (in tape drive)",156:"Level 2 not synchronized"},et={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},ss=e=>e.replace(/\b_Z[\w\d_]+/g,function(n){return _e("warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling"),n===n?n:n+" ["+n+"]"});function gn(e,n){o.pa[e]={l:n}}function J(e){return(e&61440)===16384}function re(e,n){var s;if(s=(s=pe(e,"x"))?s:e.h.lookup?0:2)throw new o.g(s,e);for(s=o.F[bn(e.id,n)];s;s=s.N){var a=s.name;if(s.parent.id===e.id&&a===n)return s}return o.lookup(e,n)}function U(e,n={}){if(e=ce(e),!e)return{path:"",node:null};if(n=Object.assign({ba:!0,ka:0},n),8<n.ka)throw new o.g(32);e=e.split("/").filter(f=>!!f);for(var s=o.root,a="/",i=0;i<e.length;i++){var c=i===e.length-1;if(c&&n.parent)break;if(s=re(s,e[i]),a=se(a+"/"+e[i]),s.A&&(!c||c&&n.ba)&&(s=s.A.root),!c||n.B){for(c=0;(s.mode&61440)===40960;)if(s=o.readlink(a),a=ce(dn(a),s),s=U(a,{ka:n.ka+1}).node,40<c++)throw new o.g(32)}}return{path:a,node:s}}function de(e){for(var n;;){if(o.Z(e))return e=e.s.ua,n?e[e.length-1]!=="/"?`${e}/${n}`:e+n:e;n=n?`${e.name}/${n}`:e.name,e=e.parent}}function bn(e,n){for(var s=0,a=0;a<n.length;a++)s=(s<<5)-s+n.charCodeAt(a)|0;return(e+s>>>0)%o.F.length}function nt(e){var n=bn(e.parent.id,e.name);e.N=o.F[n],o.F[n]=e}function We(e){var n=bn(e.parent.id,e.name);if(o.F[n]===e)o.F[n]=e.N;else for(n=o.F[n];n;){if(n.N===e){n.N=e.N;break}n=n.N}}function tt(e){var n=["r","w","rw"][e&3];return e&512&&(n+="w"),n}function pe(e,n){if(o.ta)return 0;if(!n.includes("r")||e.mode&292){if(n.includes("w")&&!(e.mode&146)||n.includes("x")&&!(e.mode&73))return 2}else return 2;return 0}function xn(e,n){try{return re(e,n),20}catch{}return pe(e,"wx")}function je(e,n,s){try{var a=re(e,n)}catch(i){return i.u}if(e=pe(e,"wx"))return e;if(s){if(!J(a.mode))return 54;if(o.Z(a)||de(a)===o.cwd())return 10}else if(J(a.mode))return 31;return 0}function rs(){for(var e=0;e<=o.xa;e++)if(!o.streams[e])return e;throw new o.g(33)}function X(e){if(e=o.qa(e),!e)throw new o.g(8);return e}function yn(e,n=-1){return o.X||(o.X=function(){this.I={}},o.X.prototype={},Object.defineProperties(o.X.prototype,{object:{get(){return this.node},set(s){this.node=s}},flags:{get(){return this.I.flags},set(s){this.I.flags=s}},position:{get(){return this.I.position},set(s){this.I.position=s}}})),e=Object.assign(new o.X,e),n==-1&&(n=rs()),e.fd=n,o.streams[n]=e}function st(e){var n=[];for(e=[e];e.length;){var s=e.pop();n.push(s),e.push.apply(e,s.U)}return n}function He(e,n,s){return typeof s>"u"&&(s=n,n=438),o.J(e,n|8192,s)}function rt(){o.g||(o.g=function(e,n){this.name="ErrnoError",this.node=n,this.Sa=function(s){this.u=s;for(var a in et)if(et[a]===s){this.code=a;break}},this.Sa(e),this.message=ts[e],this.stack&&(Object.defineProperty(this,"stack",{value:Error().stack,writable:!0}),this.stack=ss(this.stack))},o.g.prototype=Error(),o.g.prototype.constructor=o.g,[44].forEach(e=>{o.da[e]=new o.g(e),o.da[e].stack="<generic error, no stack>"}))}function at(e,n){try{var s=U(e,{B:!n});e=s.path}catch{}var a={Z:!1,exists:!1,error:0,name:null,path:null,object:null,Oa:!1,Qa:null,Pa:null};try{s=U(e,{parent:!0}),a.Oa=!0,a.Qa=s.path,a.Pa=s.node,a.name=ue(e),s=U(e,{B:!n}),a.exists=!0,a.path=s.path,a.object=s.node,a.name=s.node.name,a.Z=s.path==="/"}catch(i){a.error=i.u}return a}function as(e,n,s,a){return e=typeof e=="string"?e:de(e),n=se(e+"/"+n),o.create(n,hn(s,a))}function En(e){if(!(e.La||e.Ma||e.link||e.m)){if(typeof XMLHttpRequest<"u")throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");if(xe)try{e.m=ze(xe(e.url),!0),e.o=e.m.length}catch{throw new o.g(29)}else throw Error("Cannot load without read() or XMLHttpRequest.")}}var o={root:null,U:[],pa:{},streams:[],Na:1,F:null,oa:"/",Y:!1,ta:!0,g:null,da:{},Fa:null,W:0,createNode(e,n,s,a){return b(typeof e=="object"),e=new o.wa(e,n,s,a),nt(e),e},Z(e){return e===e.parent},isFile(e){return(e&61440)===32768},isFIFO(e){return(e&61440)===4096},isSocket(e){return(e&49152)===49152},xa:4096,qa:e=>o.streams[e],Da:{open(e){e.l=o.Ga(e.node.rdev).l,e.l.open&&e.l.open(e)},D(){throw new o.g(70)}},ha:e=>e>>8,nb:e=>e&255,M:(e,n)=>e<<8|n,Ga:e=>o.pa[e],va(e,n){function s(f){return b(0<o.W),o.W--,n(f)}function a(f){if(f){if(!a.Ea)return a.Ea=!0,s(f)}else++c>=i.length&&s(null)}typeof e=="function"&&(n=e,e=!1),o.W++,1<o.W&&B(`warning: ${o.W} FS.syncfs operations in flight at once, probably just doing extra work`);var i=st(o.root.s),c=0;i.forEach(f=>{if(!f.type.va)return a(null);f.type.va(f,e,a)})},s(e,n,s){if(typeof e=="string")throw e;var a=s==="/",i=!s;if(a&&o.root)throw new o.g(10);if(!a&&!i){var c=U(s,{ba:!1});if(s=c.path,c=c.node,c.A)throw new o.g(10);if(!J(c.mode))throw new o.g(54)}return n={type:e,rb:n,ua:s,U:[]},e=e.s(n),e.s=n,n.root=e,a?o.root=e:c&&(c.A=n,c.s&&c.s.U.push(n)),e},xb(e){if(e=U(e,{ba:!1}),!e.node.A)throw new o.g(28);e=e.node;var n=e.A,s=st(n);Object.keys(o.F).forEach(a=>{for(a=o.F[a];a;){var i=a.N;s.includes(a.s)&&We(a),a=i}}),e.A=null,n=e.s.U.indexOf(n),b(n!==-1),e.s.U.splice(n,1)},lookup(e,n){return e.h.lookup(e,n)},J(e,n,s){var a=U(e,{parent:!0}).node;if(e=ue(e),!e||e==="."||e==="..")throw new o.g(28);var i=xn(a,e);if(i)throw new o.g(i);if(!a.h.J)throw new o.g(63);return a.h.J(a,e,n,s)},create(e,n){return o.J(e,(n!==void 0?n:438)&4095|32768,0)},mkdir(e,n){return o.J(e,(n!==void 0?n:511)&1023|16384,0)},ob(e,n){e=e.split("/");for(var s="",a=0;a<e.length;++a)if(e[a]){s+="/"+e[a];try{o.mkdir(s,n)}catch(i){if(i.u!=20)throw i}}},symlink(e,n){if(!ce(e))throw new o.g(44);var s=U(n,{parent:!0}).node;if(!s)throw new o.g(44);n=ue(n);var a=xn(s,n);if(a)throw new o.g(a);if(!s.h.symlink)throw new o.g(63);return s.h.symlink(s,n,e)},rename(e,n){var s=dn(e),a=dn(n),i=ue(e),c=ue(n),f=U(e,{parent:!0}),x=f.node;if(f=U(n,{parent:!0}),f=f.node,!x||!f)throw new o.g(44);if(x.s!==f.s)throw new o.g(75);var L=re(x,i);if(e=Yn(e,a),e.charAt(0)!==".")throw new o.g(28);if(e=Yn(n,s),e.charAt(0)!==".")throw new o.g(55);try{var y=re(f,c)}catch{}if(L!==y){if(n=J(L.mode),i=je(x,i,n))throw new o.g(i);if(i=y?je(f,c,n):xn(f,c))throw new o.g(i);if(!x.h.rename)throw new o.g(63);if(L.A||y&&y.A)throw new o.g(10);if(f!==x&&(i=pe(x,"w")))throw new o.g(i);We(L);try{x.h.rename(L,f,c)}catch(T){throw T}finally{nt(L)}}},rmdir(e){var n=U(e,{parent:!0}).node;e=ue(e);var s=re(n,e),a=je(n,e,!0);if(a)throw new o.g(a);if(!n.h.rmdir)throw new o.g(63);if(s.A)throw new o.g(10);n.h.rmdir(n,e),We(s)},readdir(e){if(e=U(e,{B:!0}).node,!e.h.readdir)throw new o.g(54);return e.h.readdir(e)},unlink(e){var n=U(e,{parent:!0}).node;if(!n)throw new o.g(44);e=ue(e);var s=re(n,e),a=je(n,e,!1);if(a)throw new o.g(a);if(!n.h.unlink)throw new o.g(63);if(s.A)throw new o.g(10);n.h.unlink(n,e),We(s)},readlink(e){if(e=U(e).node,!e)throw new o.g(44);if(!e.h.readlink)throw new o.g(28);return ce(de(e.parent),e.h.readlink(e))},stat(e,n){if(e=U(e,{B:!n}).node,!e)throw new o.g(44);if(!e.h.C)throw new o.g(63);return e.h.C(e)},lstat(e){return o.stat(e,!0)},chmod(e,n,s){if(e=typeof e=="string"?U(e,{B:!s}).node:e,!e.h.v)throw new o.g(63);e.h.v(e,{mode:n&4095|e.mode&-4096,timestamp:Date.now()})},lchmod(e,n){o.chmod(e,n,!0)},fchmod(e,n){e=X(e),o.chmod(e.node,n)},chown(e,n,s,a){if(e=typeof e=="string"?U(e,{B:!a}).node:e,!e.h.v)throw new o.g(63);e.h.v(e,{timestamp:Date.now()})},lchown(e,n,s){o.chown(e,n,s,!0)},fchown(e,n,s){e=X(e),o.chown(e.node,n,s)},truncate(e,n){if(0>n)throw new o.g(28);if(e=typeof e=="string"?U(e,{B:!0}).node:e,!e.h.v)throw new o.g(63);if(J(e.mode))throw new o.g(31);if(!o.isFile(e.mode))throw new o.g(28);var s=pe(e,"w");if(s)throw new o.g(s);e.h.v(e,{size:n,timestamp:Date.now()})},kb(e,n){if(e=X(e),(e.flags&2097155)===0)throw new o.g(28);o.truncate(e.node,n)},yb(e,n,s){e=U(e,{B:!0}).node,e.h.v(e,{timestamp:Math.max(n,s)})},open(e,n,s){if(e==="")throw new o.g(44);if(typeof n=="string"){var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[n];if(typeof a>"u")throw Error(`Unknown file open mode: ${n}`);n=a}if(s=n&64?(typeof s>"u"?438:s)&4095|32768:0,typeof e=="object")var i=e;else{e=se(e);try{i=U(e,{B:!(n&131072)}).node}catch{}}if(a=!1,n&64)if(i){if(n&128)throw new o.g(20)}else i=o.J(e,s,0),a=!0;if(!i)throw new o.g(44);if((i.mode&61440)===8192&&(n&=-513),n&65536&&!J(i.mode))throw new o.g(54);if(!a&&(s=i?(i.mode&61440)===40960?32:J(i.mode)&&(tt(n)!=="r"||n&512)?31:pe(i,tt(n)):44))throw new o.g(s);return n&512&&!a&&o.truncate(i,0),n&=-131713,i=yn({node:i,path:de(i),flags:n,seekable:!0,position:0,l:i.l,Xa:[],error:!1}),i.l.open&&i.l.open(i),!r.logReadFiles||n&1||(o.ja||(o.ja={}),e in o.ja||(o.ja[e]=1)),i},close(e){if(e.fd===null)throw new o.g(8);e.ea&&(e.ea=null);try{e.l.close&&e.l.close(e)}catch(n){throw n}finally{o.streams[e.fd]=null}e.fd=null},D(e,n,s){if(e.fd===null)throw new o.g(8);if(!e.seekable||!e.l.D)throw new o.g(70);if(s!=0&&s!=1&&s!=2)throw new o.g(28);return e.position=e.l.D(e,n,s),e.Xa=[],e.position},read(e,n,s,a,i){if(b(0<=s),0>a||0>i)throw new o.g(28);if(e.fd===null)throw new o.g(8);if((e.flags&2097155)===1)throw new o.g(8);if(J(e.node.mode))throw new o.g(31);if(!e.l.read)throw new o.g(28);var c=typeof i<"u";if(!c)i=e.position;else if(!e.seekable)throw new o.g(70);return n=e.l.read(e,n,s,a,i),c||(e.position+=n),n},write(e,n,s,a,i,c){if(b(0<=s),0>a||0>i)throw new o.g(28);if(e.fd===null)throw new o.g(8);if((e.flags&2097155)===0)throw new o.g(8);if(J(e.node.mode))throw new o.g(31);if(!e.l.write)throw new o.g(28);e.seekable&&e.flags&1024&&o.D(e,0,2);var f=typeof i<"u";if(!f)i=e.position;else if(!e.seekable)throw new o.g(70);return n=e.l.write(e,n,s,a,i,c),f||(e.position+=n),n},T(e,n,s){if(e.fd===null)throw new o.g(8);if(0>n||0>=s)throw new o.g(28);if((e.flags&2097155)===0)throw new o.g(8);if(!o.isFile(e.node.mode)&&!J(e.node.mode))throw new o.g(43);if(!e.l.T)throw new o.g(138);e.l.T(e,n,s)},S(e,n,s,a,i){if((a&2)!==0&&(i&2)===0&&(e.flags&2097155)!==2)throw new o.g(2);if((e.flags&2097155)===1)throw new o.g(2);if(!e.l.S)throw new o.g(43);return e.l.S(e,n,s,a,i)},V(e,n,s,a,i){return b(0<=s),e.l.V?e.l.V(e,n,s,a,i):0},qb:()=>0,fa(e,n,s){if(!e.l.fa)throw new o.g(59);return e.l.fa(e,n,s)},readFile(e,n={}){if(n.flags=n.flags||0,n.encoding=n.encoding||"binary",n.encoding!=="utf8"&&n.encoding!=="binary")throw Error(`Invalid encoding type "${n.encoding}"`);var s,a=o.open(e,n.flags);e=o.stat(e).size;var i=new Uint8Array(e);return o.read(a,i,0,e,0),n.encoding==="utf8"?s=Re(i,0):n.encoding==="binary"&&(s=i),o.close(a),s},writeFile(e,n,s={}){if(s.flags=s.flags||577,e=o.open(e,s.flags,s.mode),typeof n=="string"){var a=new Uint8Array(we(n)+1);n=fn(n,a,0,a.length),o.write(e,a,0,n,void 0,s.Ca)}else if(ArrayBuffer.isView(n))o.write(e,n,0,n.byteLength,void 0,s.Ca);else throw Error("Unsupported data type");o.close(e)},cwd:()=>o.oa,chdir(e){if(e=U(e,{B:!0}),e.node===null)throw new o.g(44);if(!J(e.node.mode))throw new o.g(54);var n=pe(e.node,"x");if(n)throw new o.g(n);o.oa=e.path},R(e,n,s){b(!o.R.Y,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),o.R.Y=!0,rt(),r.stdin=e||r.stdin,r.stdout=n||r.stdout,r.stderr=s||r.stderr,r.stdin?o.L("/dev","stdin",r.stdin):o.symlink("/dev/tty","/dev/stdin"),r.stdout?o.L("/dev","stdout",null,r.stdout):o.symlink("/dev/tty","/dev/stdout"),r.stderr?o.L("/dev","stderr",null,r.stderr):o.symlink("/dev/tty1","/dev/stderr"),e=o.open("/dev/stdin",0),n=o.open("/dev/stdout",1),s=o.open("/dev/stderr",1),b(e.fd===0,`invalid handle for stdin (${e.fd})`),b(n.fd===1,`invalid handle for stdout (${n.fd})`),b(s.fd===2,`invalid handle for stderr (${s.fd})`)},sb(){o.R.Y=!1,mt(0);for(var e=0;e<o.streams.length;e++){var n=o.streams[e];n&&o.close(n)}},jb(e,n){return e=at(e,n),e.exists?e.object:null},hb(e,n){for(e=typeof e=="string"?e:de(e),n=n.split("/").reverse();n.length;){var s=n.pop();if(s){var a=se(e+"/"+s);try{o.mkdir(a)}catch{}e=a}}return a},L(e,n,s,a){e=Jt(typeof e=="string"?e:de(e),n),n=hn(!!s,!!a),o.L.ha||(o.L.ha=64);var i=o.M(o.L.ha++,0);return gn(i,{open(c){c.seekable=!1},close(){a&&a.buffer&&a.buffer.length&&a(10)},read(c,f,x,L){for(var y=0,T=0;T<L;T++){try{var k=s()}catch{throw new o.g(29)}if(k===void 0&&y===0)throw new o.g(6);if(k==null)break;y++,f[x+T]=k}return y&&(c.node.timestamp=Date.now()),y},write(c,f,x,L){for(var y=0;y<L;y++)try{a(f[x+y])}catch{throw new o.g(29)}return L&&(c.node.timestamp=Date.now()),y}}),He(e,n,i)},fb(e,n,s,a,i){function c(){this.ga=!1,this.I=[]}function f(k,I,p,R,_){if(k=k.node.m,_>=k.length)return 0;if(R=Math.min(k.length-_,R),b(0<=R),k.slice)for(var K=0;K<R;K++)I[p+K]=k[_+K];else for(K=0;K<R;K++)I[p+K]=k.get(_+K);return R}if(c.prototype.get=function(k){if(!(k>this.length-1||0>k)){var I=k%this.chunkSize;return this.sa(k/this.chunkSize|0)[I]}},c.prototype.Ha=function(k){this.sa=k},c.prototype.ma=function(){var k=new XMLHttpRequest;if(k.open("HEAD",s,!1),k.send(null),!(200<=k.status&&300>k.status||k.status===304))throw Error("Couldn't load "+s+". Status: "+k.status);var I=Number(k.getResponseHeader("Content-length")),p,R=(p=k.getResponseHeader("Accept-Ranges"))&&p==="bytes";k=(p=k.getResponseHeader("Content-Encoding"))&&p==="gzip";var _=1048576;R||(_=I);var K=this;K.Ha(j=>{var Q=j*_,Z=(j+1)*_-1;if(Z=Math.min(Z,I-1),typeof K.I[j]>"u"){var wn=K.I;if(Q>Z)throw Error("invalid range ("+Q+", "+Z+") or no bytes requested!");if(Z>I-1)throw Error("only "+I+" bytes available! programmer error!");var $=new XMLHttpRequest;if($.open("GET",s,!1),I!==_&&$.setRequestHeader("Range","bytes="+Q+"-"+Z),$.responseType="arraybuffer",$.overrideMimeType&&$.overrideMimeType("text/plain; charset=x-user-defined"),$.send(null),!(200<=$.status&&300>$.status||$.status===304))throw Error("Couldn't load "+s+". Status: "+$.status);Q=$.response!==void 0?new Uint8Array($.response||[]):ze($.responseText||"",!0),wn[j]=Q}if(typeof K.I[j]>"u")throw Error("doXHR failed!");return K.I[j]}),(k||!I)&&(_=I=1,_=I=this.sa(0).length,ke("LazyFiles on gzip forces download of the whole file when length is accessed")),this.za=I,this.ya=_,this.ga=!0},typeof XMLHttpRequest<"u"){if(!N)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var x=new c;Object.defineProperties(x,{length:{get:function(){return this.ga||this.ma(),this.za}},chunkSize:{get:function(){return this.ga||this.ma(),this.ya}}});var L=void 0}else L=s,x=void 0;var y=as(e,n,a,i);x?y.m=x:L&&(y.m=null,y.url=L),Object.defineProperties(y,{o:{get:function(){return this.m.length}}});var T={};return Object.keys(y.l).forEach(k=>{var I=y.l[k];T[k]=function(){return En(y),I.apply(null,arguments)}}),T.read=(k,I,p,R,_)=>(En(y),f(k,I,p,R,_)),T.S=(k,I,p)=>{En(y);var R=Qn();if(!R)throw new o.g(48);return f(k,G,R,I,p),{Ra:R,Aa:!0}},y.l=T,y},Ya(){M("FS.absolutePath has been removed; use PATH_FS.resolve instead")},eb(){M("FS.createFolder has been removed; use FS.mkdir instead")},gb(){M("FS.createLink has been removed; use FS.symlink instead")},mb(){M("FS.joinPath has been removed; use PATH.join instead")},pb(){M("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},vb(){M("FS.standardizePath has been removed; use PATH.normalize instead")}},ee=e=>(b(typeof e=="number",`UTF8ToString expects a number (got ${typeof e})`),e?Re(Ue,e):"");function Oe(e,n){if(n.charAt(0)==="/")return n;if(e=e===-100?o.cwd():X(e).path,n.length==0)throw new o.g(44);return se(e+"/"+n)}var Te=void 0;function ae(){b(Te!=null);var e=A[+Te>>2];return Te+=4,e}var Je=(e,n,s)=>(b(typeof s=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),fn(e,Ue,n,s)),Le=e=>e%4===0&&(e%100!==0||e%400===0),ot=[0,31,60,91,121,152,182,213,244,274,305,335],it=[0,31,59,90,120,151,181,212,243,273,304,334],An=e=>{var n=we(e)+1,s=is(n);return s&&Je(e,s,n),s},Ye={},lt=()=>{if(!kn){var e={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:E||"./this.program"},n;for(n in Ye)Ye[n]===void 0?delete e[n]:e[n]=Ye[n];var s=[];for(n in e)s.push(`${n}=${e[n]}`);kn=s}return kn},kn,ut=[31,29,31,30,31,30,31,31,30,31,30,31],ct=[31,28,31,30,31,30,31,31,30,31,30,31],dt=(e,n)=>{b(0<=e.length,"writeArrayToMemory array must have a length (should be an array or typed array)"),G.set(e,n)},fe=[],Y,vn=e=>{var n=fe[e];return n||(e>=fe.length&&(fe.length=e+1),fe[e]=n=Y.get(e)),b(Y.get(e)==n,"JavaScript-side Wasm function table mirror is out of date!"),n},os=e=>{var n=r["_"+e];return b(n,"Cannot call unknown function "+e+", make sure it is exported"),n},me,Sn=[];function pt(e,n,s,a){e||=this,this.parent=e,this.s=e.s,this.A=null,this.id=o.Na++,this.name=n,this.mode=s,this.h={},this.l={},this.rdev=a}Object.defineProperties(pt.prototype,{read:{get:function(){return(this.mode&365)===365},set:function(e){e?this.mode|=365:this.mode&=-366}},write:{get:function(){return(this.mode&146)===146},set:function(e){e?this.mode|=146:this.mode&=-147}},Ma:{get:function(){return J(this.mode)}},La:{get:function(){return(this.mode&61440)===8192}}}),o.wa=pt,o.ib=(e,n,s,a,i,c,f,x,L,y)=>{function T(p){function R(_){if(y&&y(),!x){var K=e,j=n;if(K&&(K=typeof K=="string"?K:de(K),j=n?se(K+"/"+n):K),K=hn(a,i),j=o.create(j,K),_){if(typeof _=="string"){for(var Q=Array(_.length),Z=0,wn=_.length;Z<wn;++Z)Q[Z]=_.charCodeAt(Z);_=Q}o.chmod(j,K|146),Q=o.open(j,577),o.write(Q,_,0,_.length,0,L),o.close(Q),o.chmod(j,K)}}c&&c(),qe(I)}ns(p,k,R,()=>{f&&f(),qe(I)})||R(p)}var k=n?ce(se(e+"/"+n)):e,I=Dn(`cp ${k}`);un(I),typeof s=="string"?Zt(s,p=>T(p),f):T(s)},rt(),o.F=Array(4096),o.s(V,{},"/"),o.mkdir("/tmp"),o.mkdir("/home"),o.mkdir("/home/web_user"),(function(){o.mkdir("/dev"),gn(o.M(1,3),{read:()=>0,write:(a,i,c,f)=>f}),He("/dev/null",o.M(1,3)),Xn(o.M(5,0),Xt),Xn(o.M(6,0),Qt),He("/dev/tty",o.M(5,0)),He("/dev/tty1",o.M(6,0));var e=new Uint8Array(1024),n=0,s=()=>(n===0&&(n=Jn(e).byteLength),e[--n]);o.L("/dev","random",s),o.L("/dev","urandom",s),o.mkdir("/dev/shm"),o.mkdir("/dev/shm/tmp")})(),(function(){o.mkdir("/proc");var e=o.mkdir("/proc/self");o.mkdir("/proc/self/fd"),o.s({s(){var n=o.createNode(e,"fd",16895,73);return n.h={lookup(s,a){var i=X(+a);return s={parent:null,s:{ua:"fake"},h:{readlink:()=>i.path}},s.parent=s}},n}},{},"/proc/self/fd")})(),o.Fa={MEMFS:V};var ft={__syscall_dup3:function(e,n,s){try{var a=X(e);if(b(!s),a.fd===n)return-28;var i=o.qa(n);return i&&o.close(i),yn(a,n).fd}catch(c){if(typeof o>"u"||c.name!=="ErrnoError")throw c;return-c.u}},__syscall_fcntl64:function(e,n,s){Te=s;try{var a=X(e);switch(n){case 0:var i=ae();if(0>i)return-28;for(;o.streams[i];)i++;return yn(a,i).fd;case 1:case 2:return 0;case 3:return a.flags;case 4:return i=ae(),a.flags|=i,0;case 5:return i=ae(),ve[i+0>>1]=2,0;case 6:case 7:return 0;case 16:case 8:return-28;case 9:return A[_n()>>2]=28,-1;default:return-28}}catch(c){if(typeof o>"u"||c.name!=="ErrnoError")throw c;return-c.u}},__syscall_ioctl:function(e,n,s){Te=s;try{var a=X(e);switch(n){case 21509:return a.tty?0:-59;case 21505:if(!a.tty)return-59;if(a.tty.K.Ia){e=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var i=ae();A[i>>2]=25856,A[i+4>>2]=5,A[i+8>>2]=191,A[i+12>>2]=35387;for(var c=0;32>c;c++)G[i+c+17>>0]=e[c]||0}return 0;case 21510:case 21511:case 21512:return a.tty?0:-59;case 21506:case 21507:case 21508:if(!a.tty)return-59;if(a.tty.K.Ja)for(i=ae(),e=[],c=0;32>c;c++)e.push(G[i+c+17>>0]);return 0;case 21519:return a.tty?(i=ae(),A[i>>2]=0):-59;case 21520:return a.tty?-28:-59;case 21531:return i=ae(),o.fa(a,n,i);case 21523:return a.tty?(a.tty.K.Ka&&(c=[24,80],i=ae(),ve[i>>1]=c[0],ve[i+2>>1]=c[1]),0):-59;case 21524:return a.tty?0:-59;case 21515:return a.tty?0:-59;default:return-28}}catch(f){if(typeof o>"u"||f.name!=="ErrnoError")throw f;return-f.u}},__syscall_openat:function(e,n,s,a){Te=a;try{n=ee(n),n=Oe(e,n);var i=a?ae():0;return o.open(n,s,i).fd}catch(c){if(typeof o>"u"||c.name!=="ErrnoError")throw c;return-c.u}},__syscall_readlinkat:function(e,n,s,a){try{if(n=ee(n),n=Oe(e,n),0>=a)return-28;var i=o.readlink(n),c=Math.min(a,we(i)),f=G[s+c];return Je(i,s,a+1),G[s+c]=f,c}catch(x){if(typeof o>"u"||x.name!=="ErrnoError")throw x;return-x.u}},__syscall_renameat:function(e,n,s,a){try{return n=ee(n),a=ee(a),n=Oe(e,n),a=Oe(s,a),o.rename(n,a),0}catch(i){if(typeof o>"u"||i.name!=="ErrnoError")throw i;return-i.u}},__syscall_rmdir:function(e){try{return e=ee(e),o.rmdir(e),0}catch(n){if(typeof o>"u"||n.name!=="ErrnoError")throw n;return-n.u}},__syscall_unlinkat:function(e,n,s){try{return n=ee(n),n=Oe(e,n),s===0?o.unlink(n):s===512?o.rmdir(n):M("Invalid flags passed to unlinkat"),0}catch(a){if(typeof o>"u"||a.name!=="ErrnoError")throw a;return-a.u}},_emscripten_get_now_is_monotonic:()=>1,_emscripten_throw_longjmp:()=>{throw 1/0},_gmtime_js:function(e,n){e=-9007199254740992>e||9007199254740992<e?NaN:Number(e),e=new Date(1e3*e),A[n>>2]=e.getUTCSeconds(),A[n+4>>2]=e.getUTCMinutes(),A[n+8>>2]=e.getUTCHours(),A[n+12>>2]=e.getUTCDate(),A[n+16>>2]=e.getUTCMonth(),A[n+20>>2]=e.getUTCFullYear()-1900,A[n+24>>2]=e.getUTCDay(),A[n+28>>2]=(e.getTime()-Date.UTC(e.getUTCFullYear(),0,1,0,0,0,0))/864e5|0},_localtime_js:function(e,n){e=-9007199254740992>e||9007199254740992<e?NaN:Number(e),e=new Date(1e3*e),A[n>>2]=e.getSeconds(),A[n+4>>2]=e.getMinutes(),A[n+8>>2]=e.getHours(),A[n+12>>2]=e.getDate(),A[n+16>>2]=e.getMonth(),A[n+20>>2]=e.getFullYear()-1900,A[n+24>>2]=e.getDay(),A[n+28>>2]=(Le(e.getFullYear())?ot:it)[e.getMonth()]+e.getDate()-1|0,A[n+36>>2]=-(60*e.getTimezoneOffset());var s=new Date(e.getFullYear(),6,1).getTimezoneOffset(),a=new Date(e.getFullYear(),0,1).getTimezoneOffset();A[n+32>>2]=(s!=a&&e.getTimezoneOffset()==Math.min(a,s))|0},_mktime_js:function(e){var n=new Date(A[e+20>>2]+1900,A[e+16>>2],A[e+12>>2],A[e+8>>2],A[e+4>>2],A[e>>2],0),s=A[e+32>>2],a=n.getTimezoneOffset(),i=new Date(n.getFullYear(),6,1).getTimezoneOffset(),c=new Date(n.getFullYear(),0,1).getTimezoneOffset(),f=Math.min(c,i);return 0>s?A[e+32>>2]=+(i!=c&&f==a):0<s!=(f==a)&&(i=Math.max(c,i),n.setTime(n.getTime()+6e4*((0<s?f:i)-a))),A[e+24>>2]=n.getDay(),A[e+28>>2]=(Le(n.getFullYear())?ot:it)[n.getMonth()]+n.getDate()-1|0,A[e>>2]=n.getSeconds(),A[e+4>>2]=n.getMinutes(),A[e+8>>2]=n.getHours(),A[e+12>>2]=n.getDate(),A[e+16>>2]=n.getMonth(),A[e+20>>2]=n.getYear(),e=n.getTime(),isNaN(e)?(A[_n()>>2]=61,e=-1):e/=1e3,BigInt(e)},_tzset_js:(e,n,s)=>{function a(L){return(L=L.toTimeString().match(/\(([A-Za-z ]+)\)$/))?L[1]:"GMT"}var i=new Date().getFullYear(),c=new Date(i,0,1),f=new Date(i,6,1);i=c.getTimezoneOffset();var x=f.getTimezoneOffset();O[e>>2]=60*Math.max(i,x),A[n>>2]=+(i!=x),e=a(c),n=a(f),e=An(e),n=An(n),x<i?(O[s>>2]=e,O[s+4>>2]=n):(O[s>>2]=n,O[s+4>>2]=e)},abort:()=>{M("native code called abort()")},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_resize_heap:e=>{var n=Ue.length;if(e>>>=0,b(e>n),2147483648<e)return B(`Cannot enlarge memory, requested ${e} bytes, but the limit is ${2147483648} bytes!`),!1;for(var s=1;4>=s;s*=2){var a=n*(1+.2/s);a=Math.min(a,e+100663296);var i=Math;a=Math.max(e,a),i=i.min.call(i,2147483648,a+(65536-a%65536)%65536);e:{a=i;var c=Ve.buffer,f=(a-c.byteLength+65535)/65536;try{Ve.grow(f),Kn();var x=1;break e}catch(L){B(`growMemory: Attempted to grow heap from ${c.byteLength} bytes to ${a} bytes, but got error: ${L}`)}x=void 0}if(x)return!0}return B(`Failed to grow the heap from ${n} bytes to ${i} bytes, not enough memory!`),!1},environ_get:(e,n)=>{var s=0;return lt().forEach((a,i)=>{var c=n+s;for(i=O[e+4*i>>2]=c,c=0;c<a.length;++c)b(a.charCodeAt(c)===(a.charCodeAt(c)&255)),G[i++>>0]=a.charCodeAt(c);G[i>>0]=0,s+=a.length+1}),0},environ_sizes_get:(e,n)=>{var s=lt();O[e>>2]=s.length;var a=0;return s.forEach(i=>a+=i.length+1),O[n>>2]=a,0},exit:e=>{cs(),Pe=!0,w(e,new jn(e))},fd_close:function(e){try{var n=X(e);return o.close(n),0}catch(s){if(typeof o>"u"||s.name!=="ErrnoError")throw s;return s.u}},fd_read:function(e,n,s,a){try{e:{var i=X(e);e=n;for(var c,f=n=0;f<s;f++){var x=O[e>>2],L=O[e+4>>2];e+=8;var y=o.read(i,G,x,L,c);if(0>y){var T=-1;break e}if(n+=y,y<L)break;typeof c<"u"&&(c+=y)}T=n}return O[a>>2]=T,0}catch(k){if(typeof o>"u"||k.name!=="ErrnoError")throw k;return k.u}},fd_seek:function(e,n,s,a){n=-9007199254740992>n||9007199254740992<n?NaN:Number(n);try{if(isNaN(n))return 61;var i=X(e);return o.D(i,n,s),Ge[a>>3]=BigInt(i.position),i.ea&&n===0&&s===0&&(i.ea=null),0}catch(c){if(typeof o>"u"||c.name!=="ErrnoError")throw c;return c.u}},fd_write:function(e,n,s,a){try{e:{var i=X(e);e=n;for(var c,f=n=0;f<s;f++){var x=O[e>>2],L=O[e+4>>2];e+=8;var y=o.write(i,G,x,L,c);if(0>y){var T=-1;break e}n+=y,typeof c<"u"&&(c+=y)}T=n}return O[a>>2]=T,0}catch(k){if(typeof o>"u"||k.name!=="ErrnoError")throw k;return k.u}},invoke_vii:us,strftime:(e,n,s,a)=>{function i(p,R,_){for(p=typeof p=="number"?p.toString():p||"";p.length<R;)p=_[0]+p;return p}function c(p,R){return i(p,R,"0")}function f(p,R){function _(j){return 0>j?-1:0<j?1:0}var K;return(K=_(p.getFullYear()-R.getFullYear()))===0&&(K=_(p.getMonth()-R.getMonth()))===0&&(K=_(p.getDate()-R.getDate())),K}function x(p){switch(p.getDay()){case 0:return new Date(p.getFullYear()-1,11,29);case 1:return p;case 2:return new Date(p.getFullYear(),0,3);case 3:return new Date(p.getFullYear(),0,2);case 4:return new Date(p.getFullYear(),0,1);case 5:return new Date(p.getFullYear()-1,11,31);case 6:return new Date(p.getFullYear()-1,11,30)}}function L(p){var R=p.O;for(p=new Date(new Date(p.P+1900,0,1).getTime());0<R;){var _=p.getMonth(),K=(Le(p.getFullYear())?ut:ct)[_];if(R>K-p.getDate())R-=K-p.getDate()+1,p.setDate(1),11>_?p.setMonth(_+1):(p.setMonth(0),p.setFullYear(p.getFullYear()+1));else{p.setDate(p.getDate()+R);break}}return _=new Date(p.getFullYear()+1,0,4),R=x(new Date(p.getFullYear(),0,4)),_=x(_),0>=f(R,p)?0>=f(_,p)?p.getFullYear()+1:p.getFullYear():p.getFullYear()-1}var y=O[a+40>>2];a={Va:A[a>>2],Ua:A[a+4>>2],$:A[a+8>>2],la:A[a+12>>2],aa:A[a+16>>2],P:A[a+20>>2],H:A[a+24>>2],O:A[a+28>>2],wb:A[a+32>>2],Ta:A[a+36>>2],Wa:y?ee(y):""},s=ee(s),y={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var T in y)s=s.replace(new RegExp(T,"g"),y[T]);var k="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),I="January February March April May June July August September October November December".split(" ");y={"%a":p=>k[p.H].substring(0,3),"%A":p=>k[p.H],"%b":p=>I[p.aa].substring(0,3),"%B":p=>I[p.aa],"%C":p=>c((p.P+1900)/100|0,2),"%d":p=>c(p.la,2),"%e":p=>i(p.la,2," "),"%g":p=>L(p).toString().substring(2),"%G":p=>L(p),"%H":p=>c(p.$,2),"%I":p=>(p=p.$,p==0?p=12:12<p&&(p-=12),c(p,2)),"%j":p=>{for(var R=0,_=0;_<=p.aa-1;R+=(Le(p.P+1900)?ut:ct)[_++]);return c(p.la+R,3)},"%m":p=>c(p.aa+1,2),"%M":p=>c(p.Ua,2),"%n":()=>`
`,"%p":p=>0<=p.$&&12>p.$?"AM":"PM","%S":p=>c(p.Va,2),"%t":()=>"	","%u":p=>p.H||7,"%U":p=>c(Math.floor((p.O+7-p.H)/7),2),"%V":p=>{var R=Math.floor((p.O+7-(p.H+6)%7)/7);if(2>=(p.H+371-p.O-2)%7&&R++,R)R==53&&(_=(p.H+371-p.O)%7,_==4||_==3&&Le(p.P)||(R=1));else{R=52;var _=(p.H+7-p.O-1)%7;(_==4||_==5&&Le(p.P%400-1))&&R++}return c(R,2)},"%w":p=>p.H,"%W":p=>c(Math.floor((p.O+7-(p.H+6)%7)/7),2),"%y":p=>(p.P+1900).toString().substring(2),"%Y":p=>p.P+1900,"%z":p=>{p=p.Ta;var R=0<=p;return p=Math.abs(p)/60,(R?"+":"-")+("0000"+(p/60*100+p%60)).slice(-4)},"%Z":p=>p.Wa,"%%":()=>"%"},s=s.replace(/%%/g,"\0\0");for(T in y)s.includes(T)&&(s=s.replace(new RegExp(T,"g"),y[T](a)));return s=s.replace(/\0\0/g,"%"),T=ze(s,!1),T.length>n?0:(dt(T,e),T.length-1)},system:e=>{if(P){if(!e)return 1;if(e=ee(e),!e.length)return 0;e=Ae("child_process").ub(e,[],{tb:!0,stdio:"inherit"});var n=(s,a)=>s<<8|a;return e.status===null?n(0,(s=>{switch(s){case"SIGHUP":return 1;case"SIGQUIT":return 3;case"SIGFPE":return 8;case"SIGKILL":return 9;case"SIGALRM":return 14;case"SIGTERM":return 15}return 2})(e.signal)):e.status<<8|0}return e?(A[_n()>>2]=52,-1):0}},he=(function(){var e={env:ft,wasi_snapshot_preview1:ft};un("wasm-instantiate");var n=r;return Ht(e,function(s){b(r===n,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),n=null,he=s.instance.exports,Ve=he.memory,b(Ve,"memory not found in wasm exports"),Kn(),Y=he.__indirect_function_table,b(Y,"table not found in wasm exports"),on.unshift(he.__wasm_call_ctors),qe("wasm-instantiate")}).catch(l),{}})();r._lua_checkstack=d("lua_checkstack"),r._lua_xmove=d("lua_xmove"),r._lua_atpanic=d("lua_atpanic"),r._lua_version=d("lua_version"),r._lua_absindex=d("lua_absindex"),r._lua_gettop=d("lua_gettop"),r._lua_settop=d("lua_settop"),r._lua_closeslot=d("lua_closeslot"),r._lua_rotate=d("lua_rotate"),r._lua_copy=d("lua_copy"),r._lua_pushvalue=d("lua_pushvalue"),r._lua_type=d("lua_type"),r._lua_typename=d("lua_typename"),r._lua_iscfunction=d("lua_iscfunction"),r._lua_isinteger=d("lua_isinteger"),r._lua_isnumber=d("lua_isnumber"),r._lua_isstring=d("lua_isstring"),r._lua_isuserdata=d("lua_isuserdata"),r._lua_rawequal=d("lua_rawequal"),r._lua_arith=d("lua_arith"),r._lua_compare=d("lua_compare"),r._lua_stringtonumber=d("lua_stringtonumber"),r._lua_tonumberx=d("lua_tonumberx"),r._lua_tointegerx=d("lua_tointegerx"),r._lua_toboolean=d("lua_toboolean"),r._lua_tolstring=d("lua_tolstring"),r._lua_rawlen=d("lua_rawlen"),r._lua_tocfunction=d("lua_tocfunction"),r._lua_touserdata=d("lua_touserdata"),r._lua_tothread=d("lua_tothread"),r._lua_topointer=d("lua_topointer"),r._lua_pushnil=d("lua_pushnil"),r._lua_pushnumber=d("lua_pushnumber"),r._lua_pushinteger=d("lua_pushinteger"),r._lua_pushlstring=d("lua_pushlstring"),r._lua_pushstring=d("lua_pushstring"),r._lua_pushcclosure=d("lua_pushcclosure"),r._lua_pushboolean=d("lua_pushboolean"),r._lua_pushlightuserdata=d("lua_pushlightuserdata"),r._lua_pushthread=d("lua_pushthread"),r._lua_getglobal=d("lua_getglobal"),r._lua_gettable=d("lua_gettable"),r._lua_getfield=d("lua_getfield"),r._lua_geti=d("lua_geti"),r._lua_rawget=d("lua_rawget"),r._lua_rawgeti=d("lua_rawgeti"),r._lua_rawgetp=d("lua_rawgetp"),r._lua_createtable=d("lua_createtable"),r._lua_getmetatable=d("lua_getmetatable"),r._lua_getiuservalue=d("lua_getiuservalue"),r._lua_setglobal=d("lua_setglobal"),r._lua_settable=d("lua_settable"),r._lua_setfield=d("lua_setfield"),r._lua_seti=d("lua_seti"),r._lua_rawset=d("lua_rawset"),r._lua_rawsetp=d("lua_rawsetp"),r._lua_rawseti=d("lua_rawseti"),r._lua_setmetatable=d("lua_setmetatable"),r._lua_setiuservalue=d("lua_setiuservalue"),r._lua_callk=d("lua_callk"),r._lua_pcallk=d("lua_pcallk"),r._lua_load=d("lua_load"),r._lua_dump=d("lua_dump"),r._lua_status=d("lua_status"),r._lua_error=d("lua_error"),r._lua_next=d("lua_next"),r._lua_toclose=d("lua_toclose"),r._lua_concat=d("lua_concat"),r._lua_len=d("lua_len"),r._lua_getallocf=d("lua_getallocf"),r._lua_setallocf=d("lua_setallocf"),r._lua_setwarnf=d("lua_setwarnf"),r._lua_warning=d("lua_warning"),r._lua_newuserdatauv=d("lua_newuserdatauv"),r._lua_getupvalue=d("lua_getupvalue"),r._lua_setupvalue=d("lua_setupvalue"),r._lua_upvalueid=d("lua_upvalueid"),r._lua_upvaluejoin=d("lua_upvaluejoin"),r._luaL_traceback=d("luaL_traceback"),r._lua_getstack=d("lua_getstack"),r._lua_getinfo=d("lua_getinfo"),r._luaL_buffinit=d("luaL_buffinit"),r._luaL_addstring=d("luaL_addstring"),r._luaL_prepbuffsize=d("luaL_prepbuffsize"),r._luaL_addvalue=d("luaL_addvalue"),r._luaL_pushresult=d("luaL_pushresult"),r._luaL_argerror=d("luaL_argerror"),r._luaL_typeerror=d("luaL_typeerror"),r._luaL_getmetafield=d("luaL_getmetafield"),r._luaL_where=d("luaL_where"),r._luaL_fileresult=d("luaL_fileresult");var _n=d("__errno_location");r._luaL_execresult=d("luaL_execresult"),r._luaL_newmetatable=d("luaL_newmetatable"),r._luaL_setmetatable=d("luaL_setmetatable"),r._luaL_testudata=d("luaL_testudata"),r._luaL_checkudata=d("luaL_checkudata"),r._luaL_optlstring=d("luaL_optlstring"),r._luaL_checklstring=d("luaL_checklstring"),r._luaL_checkstack=d("luaL_checkstack"),r._luaL_checktype=d("luaL_checktype"),r._luaL_checkany=d("luaL_checkany"),r._luaL_checknumber=d("luaL_checknumber"),r._luaL_optnumber=d("luaL_optnumber"),r._luaL_checkinteger=d("luaL_checkinteger"),r._luaL_optinteger=d("luaL_optinteger"),r._luaL_setfuncs=d("luaL_setfuncs"),r._luaL_addlstring=d("luaL_addlstring"),r._luaL_pushresultsize=d("luaL_pushresultsize"),r._luaL_buffinitsize=d("luaL_buffinitsize"),r._luaL_ref=d("luaL_ref"),r._luaL_unref=d("luaL_unref"),r._luaL_loadfilex=d("luaL_loadfilex"),r._luaL_loadbufferx=d("luaL_loadbufferx"),r._luaL_loadstring=d("luaL_loadstring"),r._luaL_callmeta=d("luaL_callmeta"),r._luaL_len=d("luaL_len"),r._luaL_tolstring=d("luaL_tolstring"),r._luaL_getsubtable=d("luaL_getsubtable"),r._luaL_requiref=d("luaL_requiref"),r._luaL_addgsub=d("luaL_addgsub"),r._luaL_gsub=d("luaL_gsub"),r._luaL_newstate=d("luaL_newstate"),r._lua_newstate=d("lua_newstate"),r._free=d("free"),r._realloc=d("realloc");var mt=r._fflush=d("fflush");r._luaL_checkversion_=d("luaL_checkversion_"),r._luaopen_base=d("luaopen_base"),r._luaopen_coroutine=d("luaopen_coroutine"),r._lua_newthread=d("lua_newthread"),r._lua_yieldk=d("lua_yieldk"),r._lua_isyieldable=d("lua_isyieldable"),r._lua_resetthread=d("lua_resetthread"),r._lua_resume=d("lua_resume"),r._luaopen_debug=d("luaopen_debug"),r._lua_gethookmask=d("lua_gethookmask"),r._lua_gethook=d("lua_gethook"),r._lua_gethookcount=d("lua_gethookcount"),r._lua_getlocal=d("lua_getlocal"),r._lua_sethook=d("lua_sethook"),r._lua_setlocal=d("lua_setlocal"),r._lua_setcstacklimit=d("lua_setcstacklimit");var is=r._malloc=d("malloc");r._luaL_openlibs=d("luaL_openlibs"),r._luaopen_package=d("luaopen_package"),r._luaopen_table=d("luaopen_table"),r._luaopen_io=d("luaopen_io"),r._luaopen_os=d("luaopen_os"),r._luaopen_string=d("luaopen_string"),r._luaopen_math=d("luaopen_math"),r._luaopen_utf8=d("luaopen_utf8"),r._lua_close=d("lua_close");var ls=d("setThrew"),ht=()=>(ht=he.emscripten_stack_init)(),Rn=()=>(Rn=he.emscripten_stack_get_end)(),gt=d("stackSave"),bt=d("stackRestore"),xt=d("stackAlloc");function us(e,n,s){var a=gt();try{vn(e)(n,s)}catch(i){if(bt(a),i!==i+0)throw i;ls(1,0)}}r.ENV=Ye,r.ccall=(e,n,s,a)=>{var i={string:y=>{var T=0;if(y!=null&&y!==0){T=we(y)+1;var k=xt(T);Je(y,k,T),T=k}return T},array:y=>{var T=xt(y.length);return dt(y,T),T}};e=os(e);var c=[],f=0;if(b(n!=="array",'Return type should not be "array".'),a)for(var x=0;x<a.length;x++){var L=i[s[x]];L?(f===0&&(f=gt()),c[x]=L(a[x])):c[x]=a[x]}return s=e.apply(null,c),s=(function(y){return f!==0&&bt(f),n==="string"?ee(y):n==="boolean"?!!y:y})(s)},r.addFunction=(e,n)=>{if(b(typeof e<"u"),!me){me=new WeakMap;var s=Y.length;if(me)for(var a=0;a<0+s;a++){var i=vn(a);i&&me.set(i,a)}}if(s=me.get(e)||0)return s;if(Sn.length)s=Sn.pop();else{try{Y.grow(1)}catch(x){throw x instanceof RangeError?"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.":x}s=Y.length-1}try{a=s,Y.set(a,e),fe[a]=Y.get(a)}catch(x){if(!(x instanceof TypeError))throw x;if(b(typeof n<"u","Missing signature argument to addFunction: "+e),typeof WebAssembly.Function=="function"){a=WebAssembly.Function,i={i:"i32",j:"i64",f:"f32",d:"f64",e:"externref",p:"i32"};for(var c={parameters:[],results:n[0]=="v"?[]:[i[n[0]]]},f=1;f<n.length;++f)b(n[f]in i,"invalid signature char: "+n[f]),c.parameters.push(i[n[f]]);n=new a(c,e)}else{for(a=[1],i=n.slice(0,1),n=n.slice(1),c={i:127,p:127,j:126,f:125,d:124,e:111},a.push(96),f=n.length,b(16384>f),128>f?a.push(f):a.push(f%128|128,f>>7),f=0;f<n.length;++f)b(n[f]in c,"invalid signature char: "+n[f]),a.push(c[n[f]]);i=="v"?a.push(0):a.push(1,c[i]),n=[0,97,115,109,1,0,0,0,1],i=a.length,b(16384>i),128>i?n.push(i):n.push(i%128|128,i>>7),n.push.apply(n,a),n.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),n=new WebAssembly.Module(new Uint8Array(n)),n=new WebAssembly.Instance(n,{e:{f:e}}).exports.f}a=s,Y.set(a,n),fe[a]=Y.get(a)}return me.set(e,s),s},r.removeFunction=e=>{me.delete(vn(e)),Y.set(e,null),fe[e]=Y.get(e),Sn.push(e)},r.setValue=function(e,n,s="i8"){switch(s.endsWith("*")&&(s="*"),s){case"i1":G[e>>0]=n;break;case"i8":G[e>>0]=n;break;case"i16":ve[e>>1]=n;break;case"i32":A[e>>2]=n;break;case"i64":Ge[e>>3]=BigInt(n);break;case"float":tn[e>>2]=n;break;case"double":sn[e>>3]=n;break;case"*":O[e>>2]=n;break;default:M(`invalid type for setValue: ${s}`)}},r.getValue=function(e,n="i8"){switch(n.endsWith("*")&&(n="*"),n){case"i1":return G[e>>0];case"i8":return G[e>>0];case"i16":return ve[e>>1];case"i32":return A[e>>2];case"i64":return Ge[e>>3];case"float":return tn[e>>2];case"double":return sn[e>>3];case"*":return O[e>>2];default:M(`invalid type for getValue: ${n}`)}},r.stringToUTF8=Je,r.lengthBytesUTF8=we,r.stringToNewUTF8=An,r.FS=o,"writeI53ToI64 writeI53ToI64Clamped writeI53ToI64Signaling writeI53ToU64Clamped writeI53ToU64Signaling readI53FromI64 readI53FromU64 convertI32PairToI53 convertI32PairToI53Checked convertU32PairToI53 inetPton4 inetNtop4 inetPton6 inetNtop6 readSockaddr writeSockaddr getHostByName getCallstack emscriptenLog convertPCtoSourceLocation readEmAsmArgs jstoi_q jstoi_s listenOnce autoResumeAudioContext getDynCaller dynCall handleException runtimeKeepalivePush runtimeKeepalivePop callUserCallback maybeExit asmjsMangle handleAllocatorInit HandleAllocator getNativeTypeSize STACK_SIZE STACK_ALIGN POINTER_SIZE ASSERTIONS cwrap reallyNegative unSign strLen reSign formatString intArrayToString AsciiToString UTF16ToString stringToUTF16 lengthBytesUTF16 UTF32ToString stringToUTF32 lengthBytesUTF32 registerKeyEventCallback maybeCStringToJsString findEventTarget findCanvasEventTarget getBoundingClientRect fillMouseEventData registerMouseEventCallback registerWheelEventCallback registerUiEventCallback registerFocusEventCallback fillDeviceOrientationEventData registerDeviceOrientationEventCallback fillDeviceMotionEventData registerDeviceMotionEventCallback screenOrientation fillOrientationChangeEventData registerOrientationChangeEventCallback fillFullscreenChangeEventData registerFullscreenChangeEventCallback JSEvents_requestFullscreen JSEvents_resizeCanvasForFullscreen registerRestoreOldStyle hideEverythingExceptGivenElement restoreHiddenElements setLetterbox softFullscreenResizeWebGLRenderTarget doRequestFullscreen fillPointerlockChangeEventData registerPointerlockChangeEventCallback registerPointerlockErrorEventCallback requestPointerLock fillVisibilityChangeEventData registerVisibilityChangeEventCallback registerTouchEventCallback fillGamepadEventData registerGamepadEventCallback registerBeforeUnloadEventCallback fillBatteryEventData battery registerBatteryEventCallback setCanvasElementSize getCanvasElementSize jsStackTrace stackTrace checkWasiClock wasiRightsToMuslOFlags wasiOFlagsToMuslOFlags createDyncallWrapper safeSetTimeout setImmediateWrapped clearImmediateWrapped polyfillSetImmediate getPromise makePromise idsToPromises makePromiseCallback setMainLoop getSocketFromFD getSocketAddress FS_unlink FS_mkdirTree _setNetworkCallback".split(" ").forEach(function(e){typeof globalThis>"u"||Object.getOwnPropertyDescriptor(globalThis,e)||Object.defineProperty(globalThis,e,{configurable:!0,get(){var n=`\`${e}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,s=e;s.startsWith("_")||(s="$"+e),n+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${s}')`,qn(e)&&(n+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),_e(n)}}),Wn(e)}),"run addOnPreRun addOnInit addOnPreMain addOnExit addOnPostRun addRunDependency removeRunDependency FS_createFolder FS_createPath FS_createLazyFile FS_createLink FS_createDevice FS_readFile out err callMain abort wasmMemory wasmExports stackAlloc stackSave stackRestore getTempRet0 setTempRet0 writeStackCookie checkStackCookie MAX_INT53 MIN_INT53 bigintToI53Checked ptrToString zeroMemory exitJS getHeapMax growMemory MONTH_DAYS_REGULAR MONTH_DAYS_LEAP MONTH_DAYS_REGULAR_CUMULATIVE MONTH_DAYS_LEAP_CUMULATIVE isLeapYear ydayFromDate arraySum addDays ERRNO_CODES ERRNO_MESSAGES setErrNo DNS Protocols Sockets initRandomFill randomFill timers warnOnce UNWIND_CACHE readEmAsmArgsArray getExecutableName keepRuntimeAlive asyncLoad alignMemory mmapAlloc wasmTable noExitRuntime getCFunc uleb128Encode sigToWasmTypes generateFuncType convertJsFunctionToWasm freeTableIndexes functionsInTableMap getEmptyTableSlot updateTableMap getFunctionAddress PATH PATH_FS UTF8Decoder UTF8ArrayToString UTF8ToString stringToUTF8Array intArrayFromString stringToAscii UTF16Decoder stringToUTF8OnStack writeArrayToMemory JSEvents specialHTMLTargets currentFullscreenStrategy restoreOldWindowedStyle demangle demangleAll ExitStatus getEnvStrings doReadv doWritev promiseMap Browser wget SYSCALLS preloadPlugins FS_createPreloadedFile FS_modeStringToFlags FS_getMode FS_stdin_getChar_buffer FS_stdin_getChar FS_createDataFile MEMFS TTY PIPEFS SOCKFS".split(" ").forEach(Wn);var $e;Ke=function e(){$e||yt(),$e||(Ke=e)};function yt(){if(!(0<Ne)){ht();var e=Rn();if(b((e&3)==0),e==0&&(e+=4),O[e>>2]=34821223,O[e+4>>2]=2310721022,O[0]=1668509029,r.preRun)for(typeof r.preRun=="function"&&(r.preRun=[r.preRun]);r.preRun.length;)e=r.preRun.shift(),an.unshift(e);for(;0<an.length;)an.shift()(r);if(!(0<Ne)){if(!$e&&($e=!0,r.calledRun=!0,!Pe)){for(b(!ln),ln=!0,rn(),r.noFSInit||o.R.Y||o.R(),o.ta=!1;0<on.length;)on.shift()(r);for(u(r),b(!r._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),rn();0<On.length;)On.shift()(r)}rn()}}}function cs(){var e=ke,n=B,s=!1;ke=B=()=>{s=!0};try{mt(0),["stdout","stderr"].forEach(function(a){(a=at("/dev/"+a))&&(a=mn[a.object.rdev])&&a.output&&a.output.length&&(s=!0)})}catch{}ke=e,B=n,s&&_e("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}return yt(),t.ready})})();class Be{static async initialize(t,r){let u=await qt({locateFile:(l,h)=>t||h+l,preRun:l=>{typeof r=="object"&&Object.entries(r).forEach(([h,E])=>l.ENV[h]=E)}});return new Be(u)}constructor(t){this.referenceTracker=new WeakMap,this.referenceMap=new Map,this.availableReferences=[],this.module=t,this.luaL_checkversion_=this.cwrap("luaL_checkversion_",null,["number","number","number"]),this.luaL_getmetafield=this.cwrap("luaL_getmetafield","number",["number","number","string"]),this.luaL_callmeta=this.cwrap("luaL_callmeta","number",["number","number","string"]),this.luaL_tolstring=this.cwrap("luaL_tolstring","string",["number","number","number"]),this.luaL_argerror=this.cwrap("luaL_argerror","number",["number","number","string"]),this.luaL_typeerror=this.cwrap("luaL_typeerror","number",["number","number","string"]),this.luaL_checklstring=this.cwrap("luaL_checklstring","string",["number","number","number"]),this.luaL_optlstring=this.cwrap("luaL_optlstring","string",["number","number","string","number"]),this.luaL_checknumber=this.cwrap("luaL_checknumber","number",["number","number"]),this.luaL_optnumber=this.cwrap("luaL_optnumber","number",["number","number","number"]),this.luaL_checkinteger=this.cwrap("luaL_checkinteger","number",["number","number"]),this.luaL_optinteger=this.cwrap("luaL_optinteger","number",["number","number","number"]),this.luaL_checkstack=this.cwrap("luaL_checkstack",null,["number","number","string"]),this.luaL_checktype=this.cwrap("luaL_checktype",null,["number","number","number"]),this.luaL_checkany=this.cwrap("luaL_checkany",null,["number","number"]),this.luaL_newmetatable=this.cwrap("luaL_newmetatable","number",["number","string"]),this.luaL_setmetatable=this.cwrap("luaL_setmetatable",null,["number","string"]),this.luaL_testudata=this.cwrap("luaL_testudata","number",["number","number","string"]),this.luaL_checkudata=this.cwrap("luaL_checkudata","number",["number","number","string"]),this.luaL_where=this.cwrap("luaL_where",null,["number","number"]),this.luaL_fileresult=this.cwrap("luaL_fileresult","number",["number","number","string"]),this.luaL_execresult=this.cwrap("luaL_execresult","number",["number","number"]),this.luaL_ref=this.cwrap("luaL_ref","number",["number","number"]),this.luaL_unref=this.cwrap("luaL_unref",null,["number","number","number"]),this.luaL_loadfilex=this.cwrap("luaL_loadfilex","number",["number","string","string"]),this.luaL_loadbufferx=this.cwrap("luaL_loadbufferx","number",["number","string|number","number","string|number","string"]),this.luaL_loadstring=this.cwrap("luaL_loadstring","number",["number","string"]),this.luaL_newstate=this.cwrap("luaL_newstate","number",[]),this.luaL_len=this.cwrap("luaL_len","number",["number","number"]),this.luaL_addgsub=this.cwrap("luaL_addgsub",null,["number","string","string","string"]),this.luaL_gsub=this.cwrap("luaL_gsub","string",["number","string","string","string"]),this.luaL_setfuncs=this.cwrap("luaL_setfuncs",null,["number","number","number"]),this.luaL_getsubtable=this.cwrap("luaL_getsubtable","number",["number","number","string"]),this.luaL_traceback=this.cwrap("luaL_traceback",null,["number","number","string","number"]),this.luaL_requiref=this.cwrap("luaL_requiref",null,["number","string","number","number"]),this.luaL_buffinit=this.cwrap("luaL_buffinit",null,["number","number"]),this.luaL_prepbuffsize=this.cwrap("luaL_prepbuffsize","string",["number","number"]),this.luaL_addlstring=this.cwrap("luaL_addlstring",null,["number","string","number"]),this.luaL_addstring=this.cwrap("luaL_addstring",null,["number","string"]),this.luaL_addvalue=this.cwrap("luaL_addvalue",null,["number"]),this.luaL_pushresult=this.cwrap("luaL_pushresult",null,["number"]),this.luaL_pushresultsize=this.cwrap("luaL_pushresultsize",null,["number","number"]),this.luaL_buffinitsize=this.cwrap("luaL_buffinitsize","string",["number","number","number"]),this.lua_newstate=this.cwrap("lua_newstate","number",["number","number"]),this.lua_close=this.cwrap("lua_close",null,["number"]),this.lua_newthread=this.cwrap("lua_newthread","number",["number"]),this.lua_resetthread=this.cwrap("lua_resetthread","number",["number"]),this.lua_atpanic=this.cwrap("lua_atpanic","number",["number","number"]),this.lua_version=this.cwrap("lua_version","number",["number"]),this.lua_absindex=this.cwrap("lua_absindex","number",["number","number"]),this.lua_gettop=this.cwrap("lua_gettop","number",["number"]),this.lua_settop=this.cwrap("lua_settop",null,["number","number"]),this.lua_pushvalue=this.cwrap("lua_pushvalue",null,["number","number"]),this.lua_rotate=this.cwrap("lua_rotate",null,["number","number","number"]),this.lua_copy=this.cwrap("lua_copy",null,["number","number","number"]),this.lua_checkstack=this.cwrap("lua_checkstack","number",["number","number"]),this.lua_xmove=this.cwrap("lua_xmove",null,["number","number","number"]),this.lua_isnumber=this.cwrap("lua_isnumber","number",["number","number"]),this.lua_isstring=this.cwrap("lua_isstring","number",["number","number"]),this.lua_iscfunction=this.cwrap("lua_iscfunction","number",["number","number"]),this.lua_isinteger=this.cwrap("lua_isinteger","number",["number","number"]),this.lua_isuserdata=this.cwrap("lua_isuserdata","number",["number","number"]),this.lua_type=this.cwrap("lua_type","number",["number","number"]),this.lua_typename=this.cwrap("lua_typename","string",["number","number"]),this.lua_tonumberx=this.cwrap("lua_tonumberx","number",["number","number","number"]),this.lua_tointegerx=this.cwrap("lua_tointegerx","number",["number","number","number"]),this.lua_toboolean=this.cwrap("lua_toboolean","number",["number","number"]),this.lua_tolstring=this.cwrap("lua_tolstring","string",["number","number","number"]),this.lua_rawlen=this.cwrap("lua_rawlen","number",["number","number"]),this.lua_tocfunction=this.cwrap("lua_tocfunction","number",["number","number"]),this.lua_touserdata=this.cwrap("lua_touserdata","number",["number","number"]),this.lua_tothread=this.cwrap("lua_tothread","number",["number","number"]),this.lua_topointer=this.cwrap("lua_topointer","number",["number","number"]),this.lua_arith=this.cwrap("lua_arith",null,["number","number"]),this.lua_rawequal=this.cwrap("lua_rawequal","number",["number","number","number"]),this.lua_compare=this.cwrap("lua_compare","number",["number","number","number","number"]),this.lua_pushnil=this.cwrap("lua_pushnil",null,["number"]),this.lua_pushnumber=this.cwrap("lua_pushnumber",null,["number","number"]),this.lua_pushinteger=this.cwrap("lua_pushinteger",null,["number","number"]),this.lua_pushlstring=this.cwrap("lua_pushlstring","string",["number","string|number","number"]),this.lua_pushstring=this.cwrap("lua_pushstring","string",["number","string|number"]),this.lua_pushcclosure=this.cwrap("lua_pushcclosure",null,["number","number","number"]),this.lua_pushboolean=this.cwrap("lua_pushboolean",null,["number","number"]),this.lua_pushlightuserdata=this.cwrap("lua_pushlightuserdata",null,["number","number"]),this.lua_pushthread=this.cwrap("lua_pushthread","number",["number"]),this.lua_getglobal=this.cwrap("lua_getglobal","number",["number","string"]),this.lua_gettable=this.cwrap("lua_gettable","number",["number","number"]),this.lua_getfield=this.cwrap("lua_getfield","number",["number","number","string"]),this.lua_geti=this.cwrap("lua_geti","number",["number","number","number"]),this.lua_rawget=this.cwrap("lua_rawget","number",["number","number"]),this.lua_rawgeti=this.cwrap("lua_rawgeti","number",["number","number","number"]),this.lua_rawgetp=this.cwrap("lua_rawgetp","number",["number","number","number"]),this.lua_createtable=this.cwrap("lua_createtable",null,["number","number","number"]),this.lua_newuserdatauv=this.cwrap("lua_newuserdatauv","number",["number","number","number"]),this.lua_getmetatable=this.cwrap("lua_getmetatable","number",["number","number"]),this.lua_getiuservalue=this.cwrap("lua_getiuservalue","number",["number","number","number"]),this.lua_setglobal=this.cwrap("lua_setglobal",null,["number","string"]),this.lua_settable=this.cwrap("lua_settable",null,["number","number"]),this.lua_setfield=this.cwrap("lua_setfield",null,["number","number","string"]),this.lua_seti=this.cwrap("lua_seti",null,["number","number","number"]),this.lua_rawset=this.cwrap("lua_rawset",null,["number","number"]),this.lua_rawseti=this.cwrap("lua_rawseti",null,["number","number","number"]),this.lua_rawsetp=this.cwrap("lua_rawsetp",null,["number","number","number"]),this.lua_setmetatable=this.cwrap("lua_setmetatable","number",["number","number"]),this.lua_setiuservalue=this.cwrap("lua_setiuservalue","number",["number","number","number"]),this.lua_callk=this.cwrap("lua_callk",null,["number","number","number","number","number"]),this.lua_pcallk=this.cwrap("lua_pcallk","number",["number","number","number","number","number","number"]),this.lua_load=this.cwrap("lua_load","number",["number","number","number","string","string"]),this.lua_dump=this.cwrap("lua_dump","number",["number","number","number","number"]),this.lua_yieldk=this.cwrap("lua_yieldk","number",["number","number","number","number"]),this.lua_resume=this.cwrap("lua_resume","number",["number","number","number","number"]),this.lua_status=this.cwrap("lua_status","number",["number"]),this.lua_isyieldable=this.cwrap("lua_isyieldable","number",["number"]),this.lua_setwarnf=this.cwrap("lua_setwarnf",null,["number","number","number"]),this.lua_warning=this.cwrap("lua_warning",null,["number","string","number"]),this.lua_error=this.cwrap("lua_error","number",["number"]),this.lua_next=this.cwrap("lua_next","number",["number","number"]),this.lua_concat=this.cwrap("lua_concat",null,["number","number"]),this.lua_len=this.cwrap("lua_len",null,["number","number"]),this.lua_stringtonumber=this.cwrap("lua_stringtonumber","number",["number","string"]),this.lua_getallocf=this.cwrap("lua_getallocf","number",["number","number"]),this.lua_setallocf=this.cwrap("lua_setallocf",null,["number","number","number"]),this.lua_toclose=this.cwrap("lua_toclose",null,["number","number"]),this.lua_closeslot=this.cwrap("lua_closeslot",null,["number","number"]),this.lua_getstack=this.cwrap("lua_getstack","number",["number","number","number"]),this.lua_getinfo=this.cwrap("lua_getinfo","number",["number","string","number"]),this.lua_getlocal=this.cwrap("lua_getlocal","string",["number","number","number"]),this.lua_setlocal=this.cwrap("lua_setlocal","string",["number","number","number"]),this.lua_getupvalue=this.cwrap("lua_getupvalue","string",["number","number","number"]),this.lua_setupvalue=this.cwrap("lua_setupvalue","string",["number","number","number"]),this.lua_upvalueid=this.cwrap("lua_upvalueid","number",["number","number","number"]),this.lua_upvaluejoin=this.cwrap("lua_upvaluejoin",null,["number","number","number","number","number"]),this.lua_sethook=this.cwrap("lua_sethook",null,["number","number","number","number"]),this.lua_gethook=this.cwrap("lua_gethook","number",["number"]),this.lua_gethookmask=this.cwrap("lua_gethookmask","number",["number"]),this.lua_gethookcount=this.cwrap("lua_gethookcount","number",["number"]),this.lua_setcstacklimit=this.cwrap("lua_setcstacklimit","number",["number","number"]),this.luaopen_base=this.cwrap("luaopen_base","number",["number"]),this.luaopen_coroutine=this.cwrap("luaopen_coroutine","number",["number"]),this.luaopen_table=this.cwrap("luaopen_table","number",["number"]),this.luaopen_io=this.cwrap("luaopen_io","number",["number"]),this.luaopen_os=this.cwrap("luaopen_os","number",["number"]),this.luaopen_string=this.cwrap("luaopen_string","number",["number"]),this.luaopen_utf8=this.cwrap("luaopen_utf8","number",["number"]),this.luaopen_math=this.cwrap("luaopen_math","number",["number"]),this.luaopen_debug=this.cwrap("luaopen_debug","number",["number"]),this.luaopen_package=this.cwrap("luaopen_package","number",["number"]),this.luaL_openlibs=this.cwrap("luaL_openlibs",null,["number"])}lua_remove(t,r){this.lua_rotate(t,r,-1),this.lua_pop(t,1)}lua_pop(t,r){this.lua_settop(t,-r-1)}luaL_getmetatable(t,r){return this.lua_getfield(t,q,r)}lua_yield(t,r){return this.lua_yieldk(t,r,0,null)}lua_upvalueindex(t){return q-t}ref(t){let r=this.referenceTracker.get(t);if(r)return r.refCount++,r.index;let u=this.availableReferences.pop(),l=u===void 0?this.referenceMap.size+1:u;return this.referenceMap.set(l,t),this.referenceTracker.set(t,{refCount:1,index:l}),this.lastRefIndex=l,l}unref(t){let r=this.referenceMap.get(t);if(r===void 0)return;let u=this.referenceTracker.get(r);if(u===void 0){this.referenceTracker.delete(r),this.availableReferences.push(t);return}u.refCount--,u.refCount<=0&&(this.referenceTracker.delete(r),this.referenceMap.delete(t),this.availableReferences.push(t))}getRef(t){return this.referenceMap.get(t)}getLastRefIndex(){return this.lastRefIndex}printRefs(){for(let[t,r]of this.referenceMap.entries())console.log(t,r)}cwrap(t,r,u){return u.some(h=>h==="string|number")?(...h)=>{let E=[],w=u.map((v,N)=>{var P;if(v==="string|number"){if(typeof h[N]=="number")return"number";if(((P=h[N])===null||P===void 0?void 0:P.length)>1024){let F=this.module.stringToNewUTF8(h[N]);return h[N]=F,E.push(F),"number"}else return"string"}return v});try{return this.module.ccall(t,r,w,h)}finally{for(let v of E)this.module._free(v)}}:(...h)=>this.module.ccall(t,r,u,h)}}var zt="1.16.0";class Wt{constructor(t,r){var u;t===void 0&&(typeof window=="object"&&typeof window.document<"u"||typeof self=="object"&&((u=self?.constructor)===null||u===void 0?void 0:u.name)==="DedicatedWorkerGlobalScope")&&(t=`https://unpkg.com/wasmoon@${zt}/dist/glue.wasm`),this.luaWasmPromise=Be.initialize(t,r)}async mountFile(t,r){this.mountFileSync(await this.getLuaModule(),t,r)}mountFileSync(t,r,u){let l=r.lastIndexOf("/"),h=r.substring(l+1),E=r.substring(0,r.length-h.length-1);if(E.length>0){let w=E.split("/").reverse(),v="";for(;w.length;){let N=w.pop();if(!N)continue;let P=`${v}/${N}`;try{t.module.FS.mkdir(P)}catch{}v=P}}t.module.FS.writeFile(r,u)}async createEngine(t={}){return new Pn(await this.getLuaModule(),t)}async getLuaModule(){return this.luaWasmPromise}}m.Decoration=ne,m.LUAI_MAXSTACK=W,m.LUA_MULTRET=H,m.LUA_REGISTRYINDEX=q,m.LuaEngine=Pn,m.LuaFactory=Wt,m.LuaGlobal=Cn,m.LuaMultiReturn=ge,m.LuaRawResult=Me,m.LuaThread=be,m.LuaTimeoutError=Qe,m.LuaTypeExtension=oe,m.LuaWasm=Be,m.PointerSize=z,m.decorate=Rt,m.decorateFunction=Ze,m.decorateProxy=Vn,m.decorateUserdata=Bt}))});var _t=At(vt());var St={prometheus:`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- prometheus.lua
--
-- This file is the entrypoint for Prometheus

-- Configure package.path for require
local function script_path()
	local str = debug.getinfo(2, "S").source:sub(2)
	return str:match("(.*[/%\\\\])")
end

local oldPkgPath = package.path;
package.path = script_path() .. "?.lua;" .. package.path;

-- Math.random Fix for Lua5.1
-- Check if fix is needed
if not pcall(function()
    return math.random(1, 2^40);
end) then
    local oldMathRandom = math.random;
    math.random = function(a, b)
        if not a then
            return oldMathRandom();
        end
        if not b then
            return math.random(1, a);
        end
        if a > b then
            a, b = b, a;
        end
        local diff = b - a;
        assert(diff >= 0);
        if diff > 2 ^ 31 - 1 then
            return math.floor(oldMathRandom() * diff + a);
        else
            return oldMathRandom(a, b);
        end
    end
end

-- newproxy polyfill
_G.newproxy = _G.newproxy or function(arg)
    if arg then
        return setmetatable({}, {});
    end
    return {};
end


-- Require Prometheus Submodules
local Pipeline = require("prometheus.pipeline");
local highlight = require("highlightlua");
local colors = require("colors");
local Logger = require("logger");
local Presets = require("presets");
local Config = require("config");
local util = require("prometheus.util");
local SourceMap = require("prometheus.sourcemap");
local Traceback = require("prometheus.traceback");

-- Restore package.path
package.path = oldPkgPath;

-- Export
return {
    Pipeline = Pipeline;
    SourceMap = SourceMap;
    Traceback = Traceback;
    colors = colors;
    Config = util.readonly(Config); -- Readonly
    Logger = Logger;
    highlight = highlight;
    Presets = Presets;
}

`,presets:`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- presets.lua
--
-- This Script provides the predefined obfuscation presets for Prometheus

return {
	-- Minifies your code. Does not obfuscate it. No performance loss.
	["Minify"] = {
		LuaVersion = "Lua51",
		VarNamePrefix = "",
		NameGenerator = "MangledShuffled",
		PrettyPrint = false,
		Seed = 0,
		Steps = {},
	},

	-- Weak obfuscation. Very readable, low performance loss.
	["Weak"] = {
		LuaVersion = "Lua51",
		VarNamePrefix = "",
		NameGenerator = "MangledShuffled",
		PrettyPrint = false,
		Seed = 0,
		Steps = {
			{ Name = "Cff", Settings = {} },
			{
				Name = "ConstantArray",
				Settings = {
					Threshold = 1,
					StringsOnly = true
				},
			},
			{ Name = "WrapInFunction", Settings = {} },
		},
	},

	-- Standalone control-flow flattening for tests and custom pipelines.
	-- It is not recommended to use this preset for obfuscation.
	-- Use the Weak, Medium, or Strong for obfuscation instead.
	["Cff"] = {
		LuaVersion = "Lua51",
		VarNamePrefix = "",
		NameGenerator = "MangledShuffled",
		PrettyPrint = false,
		Seed = 0,
		Steps = {
			{ Name = "Cff", Settings = {} },
		},
	},

	-- Standalone register VM for tests and custom pipelines.
	["Vmify"] = {
		LuaVersion = "Lua51",
		VarNamePrefix = "",
		NameGenerator = "MangledShuffled",
		PrettyPrint = false,
		Seed = 0,
		Steps = {
			{ Name = "Vmify", Settings = {} },
		},
	},

	-- Medium obfuscation. Moderate obfuscation, moderate performance loss.
	["Medium"] = {
		LuaVersion = "Lua51",
		VarNamePrefix = "",
		NameGenerator = "MangledShuffled",
		PrettyPrint = false,
		Seed = 0,
		Steps = {
			{ Name = "Vmify", Settings = {} },
			{ Name = "EncryptStrings", Settings = { HoistVmStrings = true } },
			{
				Name = "AntiTamper",
				Settings = {
					UseDebug = false,
				},
			},
			{
				Name = "ConstantArray",
				Settings = {
					Threshold = 1,
					StringsOnly = true,
					Shuffle = true,
					Rotate = true,
					LocalWrapperThreshold = 0,
				},
			},
			{ Name = "WrapInFunction", Settings = {} },
			{ Name = "Cff", Settings = { ExcludeVm = true } },
			{ Name = "NumbersToExpressions", Settings = {} },
		},
	},

	-- Strong obfuscation, high performance loss.
	["Strong"] = {
		LuaVersion = "Lua51",
		VarNamePrefix = "",
		NameGenerator = "MangledShuffled",
		PrettyPrint = false,
		Seed = 0,
		Steps = {
			{ Name = "Vmify", Settings = {} },
			{ Name = "EncryptStrings", Settings = {} },
			{
				Name = "AntiTamper",
				Settings = {
					UseDebug = false,
				},
			},
			{ Name = "Cff", Settings = {} },
			{
				Name = "ConstantArray",
				Settings = {
					Threshold = 1,
					StringsOnly = true,
					Shuffle = true,
					Rotate = true,
					LocalWrapperThreshold = 0
				},
			},
			{
				Name = "NumbersToExpressions",
				Settings = {
					NumberRepresentationMutation = true
				},
			},
			{ Name = "WrapInFunction", Settings = {} },
		},
	},
}
`,logger:`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- logger.lua
--
-- This Script provides a Logger for Prometheus.

local logger = {}
local config = require("config");
local colors = require("colors");

logger.LogLevel = {
	Error = 0,
	Warn = 1,
	Log = 2,
	Info = 2,
	Debug = 3,
}

logger.logLevel = logger.LogLevel.Log;

logger.debugCallback = function(...)
	print(colors(config.NameUpper .. ": " ..  ..., "grey"));
end;
function logger:debug(...)
	if self.logLevel >= self.LogLevel.Debug then
		self.debugCallback(...);
	end
end

logger.logCallback = function(...)
	print(colors(config.NameUpper .. ": ", "magenta") .. ...);
end;
function logger:log(...)
	if self.logLevel >= self.LogLevel.Log then
		self.logCallback(...);
	end
end

function logger:info(...)
	if self.logLevel >= self.LogLevel.Log then
		self.logCallback(...);
	end
end

logger.warnCallback = function(...)
	print(colors(config.NameUpper .. ": " .. ..., "yellow"));
end;
function logger:warn(...)
	if self.logLevel >= self.LogLevel.Warn then
		self.warnCallback(...);
	end
end

logger.errorCallback = function(...)
	print(colors(config.NameUpper .. ": " .. ..., "red"))
	error(...);
end;
function logger:error(...)
	self.errorCallback(...);
	error(config.NameUpper .. ": logger.errorCallback did not throw an Error!");
end


return logger;`,highlightlua:`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- highlightlua.lua
--
-- This Script provides a simple Method for Syntax Highlighting of Lua code

local Tokenizer = require("prometheus.tokenizer");
local colors = require("colors");
local TokenKind = Tokenizer.TokenKind;
local lookupify = require("prometheus.util").lookupify;

return function(code, luaVersion)
    local out = "";
    local tokenizer = Tokenizer:new({
        LuaVersion = luaVersion,
    });

    tokenizer:append(code);
    local tokens = tokenizer:scanAll();

    local nonColorSymbols = lookupify{
        ",", ";", "(", ")", "{", "}", ".", ":", "[", "]"
    }

    local defaultGlobals = lookupify{
        "string", "table", "bit32", "bit"
    }

    local currentPos = 1;
    for _, token in ipairs(tokens) do
        if token.startPos >= currentPos then
            out = out .. string.sub(code, currentPos, token.startPos);
        end
        if token.kind == TokenKind.Ident then
            if defaultGlobals[token.source] then
                out = out .. colors(token.source, "red");
            else
                out = out .. token.source;
            end
        elseif token.kind == TokenKind.Keyword then
            if token.source == "nil" then
                out = out .. colors(token.source, "yellow");
            else
                out = out .. colors(token.source, "yellow");
            end
        elseif token.kind == TokenKind.Symbol then
            if nonColorSymbols[token.source] then
                out = out .. token.source;
            else
                out = out .. colors(token.source, "yellow");
            end
        elseif token.kind == TokenKind.String then
            out = out .. colors(token.source, "green")
        elseif token.kind == TokenKind.Number then
            out = out .. colors(token.source, "red")
        else
            out = out .. token.source;
        end

        currentPos = token.endPos + 1;
    end
    return out;
end`,config:`-- This Script is Part of the Prometheus Obfuscator by Levno_710
--
-- config.lua
--
-- In this Script, some Global config Variables are defined

local NAME = "Prometheus";
local REVISION = "Alpha";
local VERSION = "v0.3";
local BY = "levno-710";

for _, currArg in pairs(arg) do
	if currArg == "--CI" then
		local releaseName = string.gsub(string.format("%s %s %s", NAME, REVISION, VERSION), "%s", "-")
		print(releaseName)
	end

	if currArg == "--FullVersion" then
		print(VERSION)
	end
end

-- Config Starts here
return {
	Name = NAME,
	NameUpper = string.upper(NAME),
	NameAndVersion = string.format("%s %s", NAME, VERSION),
	Version = VERSION;
	Revision = REVISION;
	-- Config Starts Here
	IdentPrefix = "__prometheus_"; -- The Prefix used for Identifiers generated by PROMETHEUS. NOTE: There should be no identifiers in the script to be obfuscated starting with that prefix, because that can lead to weird bugs

	SPACE = " "; -- The Whitespace to be used by the unparser
	TAB = "\\t"; -- The Tab Whitespace to be used by the unparser for pretty printing
}
`,colors:`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- colors.lua
--
-- This Script provides a simple method for syntax highlighting of Lua code

local keys = {
	reset = 0,
	bright = 1,
	dim = 2,
	underline = 4,
	blink = 5,
	reverse = 7,
	hidden = 8,
	black = 30,
	pink = 91,
	red = 31,
	green = 32,
	yellow = 33,
	blue = 34,
	magenta = 35,
	cyan = 36,
	grey = 37,
	gray = 37,
	white = 97,
	blackbg = 40,
	redbg = 41,
	greenbg = 42,
	yellowbg = 43,
	bluebg = 44,
	magentabg = 45,
	cyanbg = 46,
	greybg = 47,
	graybg = 47,
	whitebg = 107,
}

local escapeString = string.char(27) .. "[%dm"
local function escapeNumber(number)
	return escapeString:format(number)
end

local settings = {
	enabled = true,
}

local function colors(str, ...)
	if not settings.enabled then
		return str
	end
	str = tostring(str or "")

	local escapes = {}
	for _, name in ipairs({ ... }) do
		table.insert(escapes, escapeNumber(keys[name]))
	end

	return escapeNumber(keys.reset) .. table.concat(escapes) .. str .. escapeNumber(keys.reset)
end

return setmetatable(settings, {
	__call = function(_, ...)
		return colors(...)
	end,
})
`,cli:`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- cli.lua
--
-- This Script contains the Code for the Prometheus CLI.

-- Configure package.path for requiring Prometheus.
local function script_path()
	local str = debug.getinfo(2, "S").source:sub(2)
	return str:match("(.*[/%\\\\])")
end
package.path = script_path() .. "?.lua;" .. package.path

local INSTALL_SCRIPT_URL = "https://raw.githubusercontent.com/prometheus-lua/Prometheus/master/install.sh"

local function run_shell(command)
	local ok = os.execute(command)
	if type(ok) == "number" then
		return ok == 0
	end
	if type(ok) == "boolean" then
		return ok
	end
	return false
end

local function get_version()
	local version = os.getenv("PROMETHEUS_LUA_VERSION")
	if version and version ~= "" then
		return version
	end
	return "dev"
end

local function print_help()
	print("Prometheus Lua CLI")
	print("Usage: prometheus-lua [command] [options] <input.lua>")
	print("")
	print("Commands:")
	print("  update                 Install latest release via installer script")
	print("  trace                  Rewrite a traceback using a source map")
	print("  --version, -v          Print CLI version")
	print("")
	print("Obfuscation options:")
	print("  --preset, --p <name>   Use preset (e.g. Minify, Medium, High)")
	print("  --config, --c <file>   Use custom config Lua file")
	print("  --out, --o <file>      Set output path")
	print("  --source-map <file>   Write a source map for generated output")
	print("  --source-map-no-sources Omit embedded source text from the map")
	print("  --Lua51                Force Lua 5.1 target")
	print("  --LuaU                 Force LuaU target")
	print("  --pretty               Pretty print output")
	print("  --nocolors             Disable colored logs")
	print("  --saveerrors           Persist parser errors to file")
end

local function run_update()
	local command
	if run_shell("command -v curl >/dev/null 2>&1") then
		command = string.format("curl -fsSL '%s' | sh", INSTALL_SCRIPT_URL)
	elseif run_shell("command -v wget >/dev/null 2>&1") then
		command = string.format("wget -qO- '%s' | sh", INSTALL_SCRIPT_URL)
	else
		io.stderr:write("Neither curl nor wget was found. Please install one of them and retry.\\n")
		os.exit(1)
	end

	print("Updating prometheus-lua using official installer")
	if not run_shell(command) then
		io.stderr:write("Update failed\\n")
		os.exit(1)
	end

	print("Update completed")
end

if arg[1] == "update" then
	run_update()
	os.exit(0)
end

if arg[1] == "--version" or arg[1] == "-v" then
	print(get_version())
	os.exit(0)
end

if arg[1] == "--help" or arg[1] == "-h" or arg[1] == "help" then
	print_help()
	os.exit(0)
end

---@diagnostic disable-next-line: different-requires
local Prometheus = require("prometheus")
Prometheus.Logger.logLevel = Prometheus.Logger.LogLevel.Info
Prometheus.Logger.errorCallback = function(...)
	local args = { ... }
	local message = table.concat(args, " ")
	io.stderr:write(Prometheus.colors(Prometheus.Config.NameUpper .. ": " .. message, "red") .. "\\n")
	os.exit(1)
end

-- Check if the file exists
local function file_exists(file)
	local f = io.open(file, "rb")
	if f then
		f:close()
	end
	return f ~= nil
end

local function read_file(file)
	local handle = io.open(file, "rb")
	if not handle then
		return nil
	end
	local content = handle:read("*a")
	handle:close()
	return content
end

local function write_file(file, content)
	local handle, err = io.open(file, "wb")
	if not handle then
		return nil, err
	end
	local ok, writeErr = handle:write(content)
	local closeOk, closeErr = handle:close()
	if not ok then
		return nil, writeErr
	end
	if closeOk == nil then
		return nil, closeErr
	end
	return true
end

local function path_basename(path)
	return (path:gsub("\\\\", "/"):match("([^/]+)$")) or path
end

local function path_info(path)
	path = (path or ""):gsub("\\\\", "/")
	local root, rest, absolute = "", path, false
	if path:match("^%a:/") then
		root, rest, absolute = path:sub(1, 2) .. "/", path:sub(4), true
	elseif path:sub(1, 1) == "/" then
		root, rest, absolute = "/", path:sub(2), true
	end
	local parts = {}
	for part in rest:gmatch("[^/]+") do
		if part == "." or part == "" then
			-- Skip redundant path components.
		elseif part == ".." then
			if #parts > 0 and parts[#parts] ~= ".." then
				parts[#parts] = nil
			elseif not absolute then
				parts[#parts + 1] = part
			end
		else
			parts[#parts + 1] = part
		end
	end
	return root, parts, absolute
end

local function normalize_path(path)
	local root, parts, absolute = path_info(path)
	local value = root .. table.concat(parts, "/")
	if value == "" then
		return "."
	end
	if absolute and #parts == 0 then
		return root
	end
	return value
end

local function path_directory(path)
	local normalized = normalize_path(path)
	local directory = normalized:match("^(.*)/[^/]*$")
	if not directory then
		return "."
	elseif directory == "" then
		return "/"
	elseif directory:match("^%a:$") then
		return directory .. "/"
	end
	return directory
end

local function relative_path(fromPath, targetPath)
	local fromRoot, fromParts, fromAbsolute = path_info(fromPath)
	local targetRoot, targetParts, targetAbsolute = path_info(targetPath)
	if fromAbsolute ~= targetAbsolute or fromRoot:lower() ~= targetRoot:lower() then
		return normalize_path(targetPath)
	end
	local common = 0
	while common < #fromParts and common < #targetParts do
		local fromPart, targetPart = fromParts[common + 1], targetParts[common + 1]
		if fromRoot:match("^%a:/$") then
			fromPart, targetPart = fromPart:lower(), targetPart:lower()
		end
		if fromPart ~= targetPart then
			break
		end
		common = common + 1
	end
	local parts = {}
	for _ = common + 1, #fromParts do
		parts[#parts + 1] = ".."
	end
	for i = common + 1, #targetParts do
		parts[#parts + 1] = targetParts[i]
	end
	return #parts > 0 and table.concat(parts, "/") or "."
end

local function is_absolute_path(path)
	path = (path or ""):gsub("\\\\", "/")
	return path:sub(1, 1) == "/" or path:match("^%a:/") ~= nil
end

local function current_directory()
	local command = package.config and package.config:sub(1, 1) == "\\\\" and "cd" or "pwd"
	local opened, handle = pcall(io.popen, command)
	if not opened or not handle then
		return nil
	end
	local directory = handle:read("*l")
	handle:close()
	if not directory or directory == "" then
		return nil
	end
	return normalize_path(directory)
end

local function leading_parent_count(path)
	local _, parts, absolute = path_info(path)
	if absolute then
		return 0
	end
	local count = 0
	for _, part in ipairs(parts) do
		if part ~= ".." then
			break
		end
		count = count + 1
	end
	return count
end

local function paths_equal(first, second)
	first = normalize_path(first)
	second = normalize_path(second)
	if is_absolute_path(first) ~= is_absolute_path(second) then
		local cwd = current_directory()
		if not cwd then
			error("Could not determine the current directory to compare file paths")
		end
		if not is_absolute_path(first) then
			first = normalize_path(cwd .. "/" .. first)
		end
		if not is_absolute_path(second) then
			second = normalize_path(cwd .. "/" .. second)
		end
	end
	if package.config and package.config:sub(1, 1) == "\\\\" then
		return first:lower() == second:lower()
	end
	return first == second
end

local function rebase_map_sources(map, mapPath)
	local mapDirectory = path_directory(mapPath)
	local cwd
	for i, source in ipairs(map.sources or {}) do
		if type(source) == "string"
			and not source:match("^[%a][%w+.-]*://")
			and not is_absolute_path(source)
		then
			local normalizedSource = normalize_path(source)
			local needsCwd = is_absolute_path(mapDirectory)
				or leading_parent_count(mapDirectory) ~= leading_parent_count(normalizedSource)
			if needsCwd then
				cwd = cwd or current_directory()
				if not cwd then
					error("Could not determine the current directory to rebase source paths")
				end
				local absoluteSource = normalize_path(cwd .. "/" .. normalizedSource)
				map.sources[i] = relative_path(mapDirectory, absoluteSource)
			else
				map.sources[i] = relative_path(mapDirectory, normalizedSource)
			end
		end
	end
end

string.split = function(str, sep)
	local fields = {}
	local pattern = string.format("([^%s]+)", sep)
	str:gsub(pattern, function(c)
		fields[#fields + 1] = c
	end)
	return fields
end

-- get all lines from a file, returns an empty
-- list/table if the file does not exist
local function lines_from(file)
	if not file_exists(file) then
		return {}
	end
	local lines = {}
	for line in io.lines(file) do
		lines[#lines + 1] = line
	end
	return lines
end

local function load_chunk(content, chunkName, environment)
	if type(loadstring) == "function" then
		local func, err = loadstring(content, chunkName)
		if not func then
			return nil, err
		end
		if environment and type(setfenv) == "function" then
			setfenv(func, environment)
		elseif environment and type(load) == "function" then
			return load(content, chunkName, "t", environment)
		end
		return func
	end

	if type(load) ~= "function" then
		return nil, "No load function available"
	end

	return load(content, chunkName, "t", environment)
end

local function run_trace()
	if arg[2] == "--help" or arg[2] == "-h" then
		print("Usage: prometheus-lua trace --map <file.map> <traceback.txt|->")
		print("Read a traceback from a file or standard input and rewrite generated locations.")
		return
	end

	local mapPath, tracebackPath
	local i = 2
	while i <= #arg do
		local current = arg[i]
		if current == "--map" then
			i = i + 1
			if not arg[i] then
				Prometheus.Logger:error('Option "--map" requires a path')
			end
			mapPath = arg[i]
		elseif current:sub(1, 1) == "-" and current ~= "-" then
			Prometheus.Logger:error(string.format('Unknown trace option "%s"', current))
		elseif tracebackPath then
			Prometheus.Logger:error(string.format('Unexpected argument "%s"', current))
		else
			tracebackPath = current
		end
		i = i + 1
	end

	if not mapPath then
		Prometheus.Logger:error('Trace requires "--map <file.map>"')
	end
	if not tracebackPath then
		Prometheus.Logger:error("Trace requires a traceback file or '-' for standard input")
	end
	local sourceMapApi = Prometheus.SourceMap
	if type(sourceMapApi) ~= "table" or type(sourceMapApi.decode) ~= "function" then
		Prometheus.Logger:error("Source map support is unavailable in this Prometheus build")
	end

	local mapJson = read_file(mapPath)
	if mapJson == nil then
		Prometheus.Logger:error(string.format('Could not read source map "%s"', mapPath))
	end
	local decoded, sourceMap = pcall(sourceMapApi.decode, mapJson)
	if not decoded then
		Prometheus.Logger:error(string.format('Invalid source map "%s": %s', mapPath, tostring(sourceMap)))
	end

	local traceback
	if tracebackPath == "-" then
		traceback = io.stdin:read("*a")
	else
		traceback = read_file(tracebackPath)
		if traceback == nil then
			Prometheus.Logger:error(string.format('Could not read traceback "%s"', tracebackPath))
		end
	end

	local Traceback = require("prometheus.traceback")
	local formattedOk, formatted = pcall(Traceback.format, traceback, sourceMap, mapPath, sourceMapApi)
	if not formattedOk then
		Prometheus.Logger:error(string.format("Could not format traceback: %s", tostring(formatted)))
	end
	io.stdout:write(formatted)
end

local function run_cli()
	if arg[1] == "trace" then
		run_trace()
		return
	end

	-- CLI
	local config, sourceFile, outFile, luaVersion, prettyPrint
	local sourceMapFile, omitSourceContent

	Prometheus.colors.enabled = true

	-- Parse Arguments
	local i = 1
	while i <= #arg do
		local curr = arg[i]
		if curr:sub(1, 2) == "--" then
			if curr == "--preset" or curr == "--p" then
				if config then
					Prometheus.Logger:warn("The config was set multiple times")
				end

				i = i + 1
				local preset = Prometheus.Presets[arg[i]]
				if not preset then
					Prometheus.Logger:error(string.format('A Preset with the name "%s" was not found!', tostring(arg[i])))
				end

				config = preset
			elseif curr == "--config" or curr == "--c" then
				i = i + 1
				local filename = tostring(arg[i])
				if not file_exists(filename) then
					Prometheus.Logger:error(string.format('The config file "%s" was not found!', filename))
				end

				local content = table.concat(lines_from(filename), "\\n")
				-- Load Config from File
				local func, err = load_chunk(content, "@" .. filename, {})
				if not func then
					Prometheus.Logger:error(string.format('Failed to parse config file "%s": %s', filename, tostring(err)))
				end
				config = func()
			elseif curr == "--out" or curr == "--o" then
				i = i + 1
				if outFile then
					Prometheus.Logger:warn("The output file was specified multiple times!")
				end
				outFile = arg[i]
			elseif curr == "--source-map" then
				i = i + 1
				if not arg[i] or arg[i]:sub(1, 2) == "--" then
					Prometheus.Logger:error('Option "--source-map" requires a path')
				end
				sourceMapFile = arg[i]
			elseif curr == "--source-map-no-sources" then
				omitSourceContent = true
			elseif curr == "--nocolors" then
				Prometheus.colors.enabled = false
			elseif curr == "--Lua51" then
				luaVersion = "Lua51"
			elseif curr == "--LuaU" then
				luaVersion = "LuaU"
			elseif curr == "--pretty" then
				prettyPrint = true
			elseif curr == "--saveerrors" then
				-- Override error callback
				Prometheus.Logger.errorCallback = function(...)
					local args = { ... }
					local message = table.concat(args, " ")
					io.stderr:write(Prometheus.colors(Prometheus.Config.NameUpper .. ": " .. message, "red") .. "\\n")

					local fileName = sourceFile:sub(-4) == ".lua" and sourceFile:sub(0, -5) .. ".error.txt"
						or sourceFile .. ".error.txt"
					local handle = io.open(fileName, "w")
					handle:write(message)
					handle:close()

					os.exit(1)
				end
			else
				Prometheus.Logger:warn(string.format('The option "%s" is not valid and therefore ignored', curr))
			end
		else
			if sourceFile then
				Prometheus.Logger:error(string.format('Unexpected argument "%s"', arg[i]))
			end
			sourceFile = tostring(arg[i])
		end
		i = i + 1
	end

	if not sourceFile then
		Prometheus.Logger:error("No input file was specified!")
	end

	if not config then
		Prometheus.Logger:warn("No config was specified, falling back to Minify preset")
		config = Prometheus.Presets.Minify
	end

	-- Add Option to override Lua Version
	config.LuaVersion = luaVersion or config.LuaVersion
	config.PrettyPrint = prettyPrint ~= nil and prettyPrint or config.PrettyPrint
	if sourceMapFile then
		config.SourceMap = true
	end
	if omitSourceContent then
		config.SourceMapIncludeSources = false
	end

	if not file_exists(sourceFile) then
		Prometheus.Logger:error(string.format('The File "%s" was not found!', sourceFile))
	end

	if not outFile then
		if sourceFile:sub(-4) == ".lua" then
			outFile = sourceFile:sub(0, -5) .. ".obfuscated.lua"
		else
			outFile = sourceFile .. ".obfuscated.lua"
		end
	end
	if not sourceMapFile and config.SourceMap == true then
		sourceMapFile = outFile .. ".map"
	end
	if sourceMapFile then
		local sameOk, sameOutput = pcall(paths_equal, sourceMapFile, outFile)
		if not sameOk then
			Prometheus.Logger:error(string.format("Could not validate source map path: %s", tostring(sameOutput)))
		end
		if sameOutput then
			Prometheus.Logger:error("The source map path must differ from the generated output path")
		end
		sameOk, sameOutput = pcall(paths_equal, sourceMapFile, sourceFile)
		if not sameOk then
			Prometheus.Logger:error(string.format("Could not validate source map path: %s", tostring(sameOutput)))
		end
		if sameOutput then
			Prometheus.Logger:error("The source map path must differ from the input source path")
		end
	end

	local source = read_file(sourceFile)
	if source == nil then
		Prometheus.Logger:error(string.format('Could not read input file "%s"', sourceFile))
	end
	local pipeline = Prometheus.Pipeline:fromConfig(config)
	local out, sourceMap = pipeline:apply(source, sourceFile)
	local sourceMapJson
	if sourceMapFile then
		if type(sourceMap) ~= "table" then
			Prometheus.Logger:error("The pipeline did not return a source map; check that source map support is enabled")
		end
		if type(Prometheus.SourceMap) ~= "table" or type(Prometheus.SourceMap.encode) ~= "function" then
			Prometheus.Logger:error("Source map support is unavailable in this Prometheus build")
		end
		sourceMap.file = path_basename(outFile)
		local rebasedOk, rebaseError = pcall(rebase_map_sources, sourceMap, sourceMapFile)
		if not rebasedOk then
			Prometheus.Logger:error(string.format("Could not rebase source paths: %s", tostring(rebaseError)))
		end
		local encoded, mapOrError = pcall(Prometheus.SourceMap.encode, sourceMap)
		if not encoded then
			Prometheus.Logger:error(string.format("Could not encode source map: %s", tostring(mapOrError)))
		end
		sourceMapJson = mapOrError
	end
	Prometheus.Logger:info(string.format('Writing output to "%s"', outFile))

	-- Write Output
	local wrote, writeError = write_file(outFile, out)
	if not wrote then
		Prometheus.Logger:error(string.format('Could not write output file "%s": %s', outFile, tostring(writeError)))
	end
	if sourceMapFile then
		wrote, writeError = write_file(sourceMapFile, sourceMapJson)
		if not wrote then
			Prometheus.Logger:error(string.format('Could not write source map "%s": %s', sourceMapFile, tostring(writeError)))
		end
	end
end

local ok, err = xpcall(run_cli, function(e)
	return tostring(e)
end)
if not ok then
	local message = tostring(err):gsub("^.-:%d+:%s*", "")
	io.stderr:write(Prometheus.colors(Prometheus.Config.NameUpper .. ": " .. message, "red") .. "\\n")
	os.exit(1)
end
`,"prometheus.visitast":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- visitast.lua
--
-- This Script provides a utility function for visiting each node of an AST.

local Ast = require("prometheus.ast");
local util = require("prometheus.util");

local AstKind = Ast.AstKind;
local lookupify = util.lookupify;

local visitAst, visitBlock, visitStatement, visitExpression;

function visitAst(ast, previsit, postvisit, data)
	ast.isAst = true;
	data = data or {};
	data.scopeStack = {};
	data.functionData = {
		depth = 0;
		scope = ast.body.scope;
		node = ast;
	};
	data.scope = ast.globalScope;
	data.globalScope = ast.globalScope;
	if(type(previsit) == "function") then
		local node, skip = previsit(ast, data);
		ast = node or ast;
		if skip then
			return ast;
		end
	end

	-- Is Function Block because global scope is treated like a Function
	ast.body = visitBlock(ast.body, previsit, postvisit, data, true);

	if(type(postvisit) == "function") then
		ast = postvisit(ast, data) or ast;
	end
	return ast;
end

local compundStats = lookupify{
	AstKind.CompoundAddStatement,
	AstKind.CompoundSubStatement,
	AstKind.CompoundMulStatement,
	AstKind.CompoundDivStatement,
	AstKind.CompoundModStatement,
	AstKind.CompoundPowStatement,
	AstKind.CompoundConcatStatement,
}

function visitBlock(block, previsit, postvisit, data, isFunctionBlock)
	block.isBlock = true;
	block.isFunctionBlock = isFunctionBlock or false;
	local parentScope = data.scope;
	data.scope = block.scope;
	local parentBlockData = data.blockData;
	data.blockData = {};
	table.insert(data.scopeStack, block.scope);
	if(type(previsit) == "function") then
		local node, skip = previsit(block, data);
		block = node or block;
		if skip then
			table.remove(data.scopeStack);
			data.scope = parentScope;
			data.blockData = parentBlockData;
			return block
		end
	end

	local i = 1;
	while i <= #block.statements do
		local statement = table.remove(block.statements, i);
		i = i - 1;
		local returnedStatements = {visitStatement(statement, previsit, postvisit, data)};
		for j, statement in ipairs(returnedStatements) do
			i = i + 1;
			table.insert(block.statements, i, statement);
		end
		i = i + 1;
	end

	if(type(postvisit) == "function") then
		block = postvisit(block, data) or block;
	end
	table.remove(data.scopeStack);
	data.scope = parentScope;
	data.blockData = parentBlockData;
	return block;
end

function visitStatement(statement, previsit, postvisit, data)
	statement.isStatement = true;
	if(type(previsit) == "function") then
		local node, skip = previsit(statement, data);
		statement = node or statement;
		if skip then
			return statement;
		end
	end

	-- Visit Child Nodes of Statement
	if(statement.kind == AstKind.ReturnStatement) then
		for i, expression in ipairs(statement.args) do
			statement.args[i] = visitExpression(expression, previsit, postvisit, data);
		end
	elseif(statement.kind == AstKind.PassSelfFunctionCallStatement or statement.kind == AstKind.FunctionCallStatement) then
		statement.base = visitExpression(statement.base, previsit, postvisit, data);
		for i, expression in ipairs(statement.args) do
			statement.args[i] = visitExpression(expression, previsit, postvisit, data);
		end
	elseif(statement.kind == AstKind.AssignmentStatement) then
		for i, primaryExpr in ipairs(statement.lhs) do
			statement.lhs[i] = visitExpression(primaryExpr, previsit, postvisit, data);
		end
		for i, expression in ipairs(statement.rhs) do
			statement.rhs[i] = visitExpression(expression, previsit, postvisit, data);
		end
	elseif(statement.kind == AstKind.FunctionDeclaration or statement.kind == AstKind.LocalFunctionDeclaration) then
		local parentFunctionData = data.functionData;
		data.functionData = {
			depth = parentFunctionData.depth + 1;
			scope = statement.body.scope;
			node = statement;
		};
		statement.body = visitBlock(statement.body, previsit, postvisit, data, true);
		data.functionData = parentFunctionData;
	elseif(statement.kind == AstKind.DoStatement) then
		statement.body = visitBlock(statement.body, previsit, postvisit, data, false);
	elseif(statement.kind == AstKind.WhileStatement) then
		statement.condition = visitExpression(statement.condition, previsit, postvisit, data);
		statement.body = visitBlock(statement.body, previsit, postvisit, data, false);
	elseif(statement.kind == AstKind.RepeatStatement) then
		statement.body = visitBlock(statement.body, previsit, postvisit, data);
		local parentScope = data.scope;
		data.scope = statement.body.scope;
		statement.condition = visitExpression(statement.condition, previsit, postvisit, data);
		data.scope = parentScope;
	elseif(statement.kind == AstKind.ForStatement) then
		statement.initialValue = visitExpression(statement.initialValue, previsit, postvisit, data);
		statement.finalValue = visitExpression(statement.finalValue, previsit, postvisit, data);
		statement.incrementBy = visitExpression(statement.incrementBy, previsit, postvisit, data);
		statement.body = visitBlock(statement.body, previsit, postvisit, data, false);
	elseif(statement.kind == AstKind.ForInStatement) then
		for i, expression in ipairs(statement.expressions) do
			statement.expressions[i] = visitExpression(expression, previsit, postvisit, data);
		end
		statement.body = visitBlock(statement.body, previsit, postvisit, data, false);
	elseif(statement.kind == AstKind.IfStatement) then
		statement.condition = visitExpression(statement.condition, previsit, postvisit, data);
		statement.body = visitBlock(statement.body, previsit, postvisit, data, false);
		for i, eif in ipairs(statement.elseifs) do
			eif.condition = visitExpression(eif.condition, previsit, postvisit, data);
			eif.body = visitBlock(eif.body, previsit, postvisit, data, false);
		end
		if(statement.elsebody) then
			statement.elsebody = visitBlock(statement.elsebody, previsit, postvisit, data, false);
		end
	elseif(statement.kind == AstKind.LocalVariableDeclaration) then
		for i, expression in ipairs(statement.expressions) do
			statement.expressions[i] = visitExpression(expression, previsit, postvisit, data);
		end
	elseif compundStats[statement.kind] then
		statement.lhs = visitExpression(statement.lhs, previsit, postvisit, data);
		statement.rhs = visitExpression(statement.rhs, previsit, postvisit, data);
	end

	if(type(postvisit) == "function") then
		local statements = {postvisit(statement, data)};
		if #statements > 0 then
			return unpack(statements);
		end
	end

	return statement;
end

local binaryExpressions = lookupify{
	AstKind.OrExpression,
	AstKind.AndExpression,
	AstKind.LessThanExpression,
	AstKind.GreaterThanExpression,
	AstKind.LessThanOrEqualsExpression,
	AstKind.GreaterThanOrEqualsExpression,
	AstKind.NotEqualsExpression,
	AstKind.EqualsExpression,
	AstKind.StrCatExpression,
	AstKind.AddExpression,
	AstKind.SubExpression,
	AstKind.MulExpression,
	AstKind.DivExpression,
	AstKind.ModExpression,
	AstKind.PowExpression,
}
function visitExpression(expression, previsit, postvisit, data)
	expression.isExpression = true;
	if(type(previsit) == "function") then
		local node, skip = previsit(expression, data);
		expression = node or expression;
		if skip then
			return expression;
		end
	end

	if(binaryExpressions[expression.kind]) then
		expression.lhs = visitExpression(expression.lhs, previsit, postvisit, data);
		expression.rhs = visitExpression(expression.rhs, previsit, postvisit, data);
	end

	if(expression.kind == AstKind.NotExpression or expression.kind == AstKind.NegateExpression or expression.kind == AstKind.LenExpression) then
		expression.rhs = visitExpression(expression.rhs, previsit, postvisit, data);
	end

	if(expression.kind == AstKind.PassSelfFunctionCallExpression or expression.kind == AstKind.FunctionCallExpression) then
		expression.base = visitExpression(expression.base, previsit, postvisit, data);
		for i, arg in ipairs(expression.args) do
			expression.args[i] = visitExpression(arg, previsit, postvisit, data);
		end
	end

	if(expression.kind == AstKind.FunctionLiteralExpression) then
		local parentFunctionData = data.functionData;
		data.functionData = {
			depth = parentFunctionData.depth + 1;
			scope = expression.body.scope;
			node = expression;
		};
		expression.body = visitBlock(expression.body, previsit, postvisit, data, true);
		data.functionData = parentFunctionData;
	end

	if(expression.kind == AstKind.TableConstructorExpression) then
		for i, entry in ipairs(expression.entries) do
			if entry.kind == AstKind.KeyedTableEntry then
				entry.key = visitExpression(entry.key, previsit, postvisit, data);
			end
			entry.value = visitExpression(entry.value, previsit, postvisit, data);
		end
	end

	if(expression.kind == AstKind.IndexExpression or expression.kind == AstKind.AssignmentIndexing) then
		expression.base = visitExpression(expression.base, previsit, postvisit, data);
		expression.index = visitExpression(expression.index, previsit, postvisit, data);
	end
	if(expression.kind == AstKind.IfElseExpression) then
		expression.condition = visitExpression(expression.condition, previsit, postvisit, data);
		expression.true_value = visitExpression(expression.true_value, previsit, postvisit, data);
		for i, elif in pairs(expression.elseifs) do
			elif.condition = visitExpression(elif.condition, previsit, postvisit, data);
			elif.value = visitExpression(elif.value, previsit, postvisit, data);
		end
		expression.false_value = visitExpression(expression.false_value, previsit, postvisit, data);
	end

	if(type(postvisit) == "function") then
		expression = postvisit(expression, data) or expression;
	end
	return expression;
end

return visitAst;
`,"prometheus.util":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- util.lua
--
-- This Script provides some utility functions for Prometheus.

local function lookupify(tb)
	local tb2 = {};
	for _, v in ipairs(tb) do
		tb2[v] = true
	end
	return tb2
end

local function unlookupify(tb)
	local tb2 = {};
	for v, _ in pairs(tb) do
		table.insert(tb2, v);
	end
	return tb2;
end

local function escape(str)
	return str:gsub(".", function(char)
		local byte = string.byte(char)
		if byte >= 32 and byte <= 126 and char ~= "\\\\" and char ~= "\\"" and char ~= "\\'" then
			return char
		end
		if(char == "\\\\") then
			return "\\\\\\\\";
		end
		if(char == "\\n") then
			return "\\\\n";
		end
		if(char == "\\r") then
			return "\\\\r";
		end
		if(char == "\\"") then
			return "\\\\\\"";
		end
		if(char == "\\'") then
			return "\\\\\\'";
		end
		return string.format("\\\\%03d", byte);
	end)
end

local function chararray(str)
	local tb = {};
	for i = 1, str:len(), 1 do
		table.insert(tb, str:sub(i, i));
	end
	return tb;
end

local function keys(tb)
	local keyset = {}
	local n=0
	for k, _ in pairs(tb) do
		n = n + 1
		keyset[n] = k
	end
	return keyset
end

-- Lua treats CRLF and LFCR as single newline sequences. Callers must
-- consume both bytes together so adjacent pairs cannot overlap.
local function isNewlinePair(first, second)
	return (first == "\\r" and second == "\\n") or (first == "\\n" and second == "\\r")
end

local utf8char;
do
	local string_char = string.char
	function utf8char(cp)
	  if cp < 128 then
		return string_char(cp)
	  end
	  local suffix = cp % 64
	  local c4 = 128 + suffix
	  cp = (cp - suffix) / 64
	  if cp < 32 then
		return string_char(192 + cp, c4)
	  end
	  suffix = cp % 64
	  local c3 = 128 + suffix
	  cp = (cp - suffix) / 64
	  if cp < 16 then
		return string_char(224 + cp, c3, c4)
	  end
	  suffix = cp % 64
	  cp = (cp - suffix) / 64
	  return string_char(240 + cp, 128 + suffix, c3, c4)
	end
  end

local function shuffle(tb)
	for i = #tb, 2, -1 do
		local j = math.random(i)
		tb[i], tb[j] = tb[j], tb[i]
	end
	return tb
end

local function readonly(obj)
	local r = newproxy(true);
	getmetatable(r).__index = obj;
	return r;
end

return {
	lookupify = lookupify,
	unlookupify = unlookupify,
	escape = escape,
	chararray = chararray,
	keys = keys,
	isNewlinePair = isNewlinePair,
	shuffle = shuffle,
	utf8char = utf8char,
	readonly = readonly
}
`,"prometheus.unparser":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- unparser.lua
-- Overview:
-- This Script provides a class for lua code generation from an ast
-- This UnParser is Capable of generating LuaU and Lua5.1
--
-- Note that a LuaU ast can only be unparsed as LuaU if it contains any continue statements
--
-- Settings Object:
-- luaVersion : The LuaVersion of the Script

local config = require("config");
local Ast = require("prometheus.ast");
local analyzeBindings = require("prometheus.bindinganalysis");
local renameVariables = require("prometheus.names");
local Enums = require("prometheus.enums");
local util = require("prometheus.util");
local logger = require("logger");
local Source = require("prometheus.source");
local SourceMapWriter = require("prometheus.sourcemapwriter");

local lookupify = util.lookupify;
local LuaVersion = Enums.LuaVersion;
local AstKind = Ast.AstKind;

local Unparser = {}

Unparser.SPACE = config.SPACE;
Unparser.TAB = config.TAB;

local function escapeString(str)
	str = util.escape(str)
	return str;
end

function Unparser:new(settings)
	local luaVersion = settings.LuaVersion or LuaVersion.LuaU;
	local conventions = Enums.Conventions[luaVersion];
	local unparser = {
		luaVersion = luaVersion;
		conventions = conventions;
		identCharsLookup = lookupify(conventions.IdentChars);
		numberCharsLookup = lookupify(conventions.NumberChars);
		prettyPrint = settings and settings.PrettyPrint or false;
		sourceMap = settings and settings.SourceMap or false;
		includeSources = not settings or settings.SourceMapIncludeSources ~= false;
		notIdentPattern = "[^" .. table.concat(conventions.IdentChars, "") .. "]";
		numberPattern = "^[" .. table.concat(conventions.NumberChars, "") .. "]";
		highlight = settings and settings.Highlight or false;
		keywordsLookup = lookupify(conventions.Keywords);
	}

	setmetatable(unparser, self);
	self.__index = self;

	return unparser;
end

function Unparser:isValidIdentifier(source)
	if(string.find(source, self.notIdentPattern)) then
		return false;
	end
	if(string.find(source, self.numberPattern)) then
		return false;
	end
	if self.keywordsLookup[source] then
		return false;
	end
	return #source > 0;
end

function Unparser:setPrettyPrint(prettyPrint)
	self.prettyPrint = prettyPrint;
end

function Unparser:getPrettyPrint()
	return self.prettyPrint;
end

function Unparser:tabs(i, ws_needed)
	return self.prettyPrint and string.rep(self.TAB, i) or ws_needed and self.SPACE or "";
end

function Unparser:newline(ws_needed)
	return self.prettyPrint and "\\n" or ws_needed and self.SPACE or "";
end

function Unparser:whitespaceIfNeeded(following, ws)
	if(self.prettyPrint or self.identCharsLookup[self:edge(following, false)]) then
		return ws or self.SPACE;
	end
	return "";
end

function Unparser:whitespaceIfNeeded2(leading, ws)
	if(self.prettyPrint or self.identCharsLookup[self:edge(leading, true)]) then
		return ws or self.SPACE;
	end
	return "";
end

function Unparser:optionalWhitespace(ws)
	return self.prettyPrint and (ws or self.SPACE) or "";
end

function Unparser:whitespace(ws)
	return self.SPACE or ws;
end

-- Lexical checks must see rendered characters, not private provenance tags.
function Unparser:edge(text, last)
	if self._sourceSpans then
		local pattern = last and '%z[^%z]*%z$' or '^%z[^%z]*%z'
		while text:find(pattern) do text = text:gsub(pattern, '') end
	end
	return last and text:sub(-1) or text:sub(1, 1)
end

function Unparser:tagText(text, node)
	if not self._sourceSpans then return text end
	local span = node.sourceSpan
	assert(span, 'Missing source span on ' .. tostring(node.kind))
	local id = #self._sourceSpans + 1
	self._sourceSpans[id] = span
	return '\\0' .. id .. '\\0' .. text .. '\\0/\\0'
end

function Unparser:unparse(ast)
	if(ast.kind ~= AstKind.TopNode) then
		logger:error("Unparser:unparse expects a TopNode as first argument")
	end
	analyzeBindings(ast);
	-- Preserve symbol identity even for generated trees whose preferred names
	-- collide. Keep existing names whenever lexical lookup would be unambiguous.
	local attempts = {};
	renameVariables(ast, {
		Keywords = self.conventions.Keywords,
		generateName = function(_, scope, originalName)
			-- Symbol names are preferences. Make them valid identifier spellings
			-- before resolving collisions and reserved words in the allocator.
			local base = originalName:gsub(self.notIdentPattern, "_");
			if #base == 0 or base:find(self.numberPattern) then base = "_" .. base; end
			attempts[scope] = attempts[scope] or {};
			local count = attempts[scope][base] or 0;
			attempts[scope][base] = count + 1;
			return count == 0 and base or base .. "_" .. count;
		end,
	});

	if self.sourceMap then
		Source.fill(ast, Source.generated('unparser'))
		self._sourceSpans = {};
		local ok, code, map = pcall(function()
			local tagged = self:unparseBlock(ast.body)
			return SourceMapWriter.render(tagged, self._sourceSpans, self.luaVersion, self.includeSources)
		end)
		self._sourceSpans = nil
		if not ok then error(code, 0) end
		return code, map
	end
	return self:unparseBlock(ast.body);
end

-- Helper to join parts table (optimized string building)
local function joinParts(parts)
	return table.concat(parts)
end

function Unparser:unparseBlock(block, tabbing)
	if(#block.statements < 1) then
		return self:whitespace();
	end

	local parts = {}

	for i, statement in ipairs(block.statements) do
		if(statement.kind ~= AstKind.NopStatement) then
			local statementCode = self:unparseStatement(statement, tabbing);
			if(not self.prettyPrint and #parts > 0 and self:edge(statementCode, false) == "(") then
				-- This is so that the following works:
				-- print("Test");(function() print("Test2") end)();
				statementCode = self:tagText(";", statement) .. statementCode;
			end
			local ws = self:whitespaceIfNeeded2(#parts > 0 and parts[#parts] or "", self:whitespaceIfNeeded(statementCode, self:newline(true)));
			if i ~= 1 then
				parts[#parts + 1] = ws;
			end
			if(self.prettyPrint) then
				statementCode = statementCode .. self:tagText(";", statement)
			end
			parts[#parts + 1] = statementCode;
		end
	end

	return joinParts(parts);
end

function Unparser:unparseStatement(statement, tabbing)
	tabbing = tabbing and tabbing + 1 or 0;
	local parts = {};
	local function push(...) -- Helper to add multiple strings efficiently
		for i = 1, select('#', ...) do
			parts[#parts + 1] = select(i, ...)
		end
	end

	if(statement.kind == AstKind.ContinueStatement) then
		push("continue");

	-- Break Statement
	elseif(statement.kind == AstKind.BreakStatement) then
		push("break");

	-- Do Statement
	elseif(statement.kind == AstKind.DoStatement) then
		local bodyCode = self:unparseBlock(statement.body, tabbing);
		push("do", self:whitespaceIfNeeded(bodyCode, self:newline(true)),
			bodyCode, self:newline(false),
			self:whitespaceIfNeeded2(bodyCode, self:tabs(tabbing, true)), "end");

	-- While Statement
	elseif(statement.kind == AstKind.WhileStatement) then
		local expressionCode = self:unparseExpression(statement.condition, tabbing);
		local bodyCode = self:unparseBlock(statement.body, tabbing);
		push("while", self:whitespaceIfNeeded(expressionCode), expressionCode, self:whitespaceIfNeeded2(expressionCode),
			"do", self:whitespaceIfNeeded(bodyCode, self:newline(true)),
			bodyCode, self:newline(false),
			self:whitespaceIfNeeded2(bodyCode, self:tabs(tabbing, true)), "end");

	-- Repeat Until Statement
	elseif(statement.kind == AstKind.RepeatStatement) then
		local expressionCode = self:unparseExpression(statement.condition, tabbing);
		local bodyCode = self:unparseBlock(statement.body, tabbing);
		push("repeat", self:whitespaceIfNeeded(bodyCode, self:newline(true)),
			bodyCode,
			self:whitespaceIfNeeded2(bodyCode, self:newline() .. self:tabs(tabbing, true)), "until",
			self:whitespaceIfNeeded(expressionCode), expressionCode);

	-- For Statement
	elseif(statement.kind == AstKind.ForStatement) then
		local bodyCode = self:unparseBlock(statement.body, tabbing);
		push("for", self:whitespace(), statement.symbol and statement.symbol.name or statement.name, self:optionalWhitespace(), "=");
		push(self:optionalWhitespace(), self:unparseExpression(statement.initialValue, tabbing), ",");
		push(self:optionalWhitespace(), self:unparseExpression(statement.finalValue, tabbing), ",");
		local incrementByCode = statement.incrementBy and self:unparseExpression(statement.incrementBy, tabbing) or "1";
		push(self:optionalWhitespace(), incrementByCode, self:whitespaceIfNeeded2(incrementByCode), "do",
			self:whitespaceIfNeeded(bodyCode, self:newline(true)),
			bodyCode, self:newline(false),
			self:whitespaceIfNeeded2(bodyCode, self:tabs(tabbing, true)), "end");

	-- For In Statement
	elseif(statement.kind == AstKind.ForInStatement) then
		push("for", self:whitespace());
		for i, symbol in ipairs(statement.symbols) do
			if(i ~= 1) then
				push(",", self:optionalWhitespace());
			end
			push(symbol.name);
		end
		push(self:whitespace(), "in");
		local exprcode = self:unparseExpression(statement.expressions[1], tabbing);
		push(self:whitespaceIfNeeded(exprcode), exprcode);
		for i = 2, #statement.expressions, 1 do
			exprcode = self:unparseExpression(statement.expressions[i], tabbing);
			push(",", self:optionalWhitespace(), exprcode);
		end
		local bodyCode = self:unparseBlock(statement.body, tabbing);
		push(self:whitespaceIfNeeded2(#parts > 0 and parts[#parts] or ""), "do", self:whitespaceIfNeeded(bodyCode, self:newline(true)),
			bodyCode, self:newline(false),
			self:whitespaceIfNeeded2(bodyCode, self:tabs(tabbing, true)), "end");

	-- If Statement
	elseif(statement.kind == AstKind.IfStatement) then
		local exprcode = self:unparseExpression(statement.condition, tabbing);
		local bodyCode = self:unparseBlock(statement.body, tabbing);
		push("if", self:whitespaceIfNeeded(exprcode), exprcode, self:whitespaceIfNeeded2(exprcode), "then",
			self:whitespaceIfNeeded(bodyCode, self:newline(true)), bodyCode);

		for i, eif in ipairs(statement.elseifs) do
			exprcode = self:unparseExpression(eif.condition, tabbing);
			bodyCode = self:unparseBlock(eif.body, tabbing);
			local lastPart = #parts > 0 and parts[#parts] or "";
			push(self:newline(false), self:whitespaceIfNeeded2(lastPart, self:tabs(tabbing, true)),
				"elseif", self:whitespaceIfNeeded(exprcode), exprcode, self:whitespaceIfNeeded2(exprcode),
				"then", self:whitespaceIfNeeded(bodyCode, self:newline(true)), bodyCode);
		end

		if(statement.elsebody) then
			bodyCode = self:unparseBlock(statement.elsebody, tabbing);
			local lastPart = #parts > 0 and parts[#parts] or "";
			push(self:newline(false), self:whitespaceIfNeeded2(lastPart, self:tabs(tabbing, true)),
				"else", self:whitespaceIfNeeded(bodyCode, self:newline(true)), bodyCode);
		end

		push(self:newline(false), self:whitespaceIfNeeded2(bodyCode, self:tabs(tabbing, true)), "end");

	-- Function Declaration
	elseif(statement.kind == AstKind.FunctionDeclaration) then
		local funcname = statement.symbol and statement.symbol.name or statement.name;
		for _, index in ipairs(statement.indices) do
			funcname = funcname .. "." .. index;
		end
		push("function", self:whitespace(), funcname, "(");
		for i, arg in ipairs(statement.args) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			if(arg.kind == AstKind.VarargExpression) then
				push("...");
			else
				push(self:tagText(arg.symbol.name, arg));
			end
		end
		push(")");
		local bodyCode = self:unparseBlock(statement.body, tabbing);
		push(self:newline(false), bodyCode, self:newline(false),
			self:whitespaceIfNeeded2(bodyCode, self:tabs(tabbing, true)), "end");

	-- Local Function Declaration
	elseif(statement.kind == AstKind.LocalFunctionDeclaration) then
		local funcname = statement.symbol and statement.symbol.name or statement.name;
		push("local", self:whitespace(), "function", self:whitespace(), funcname, "(");
		for i, arg in ipairs(statement.args) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			if(arg.kind == AstKind.VarargExpression) then
				push("...");
			else
				push(self:tagText(arg.symbol.name, arg));
			end
		end
		push(")");
		local bodyCode = self:unparseBlock(statement.body, tabbing);
		push(self:newline(false), bodyCode, self:newline(false),
			self:whitespaceIfNeeded2(bodyCode, self:tabs(tabbing, true)), "end");

	-- Local Variable Declaration
	elseif(statement.kind == AstKind.LocalVariableDeclaration) then
		push("local", self:whitespace());
		for i, symbol in ipairs(statement.symbols) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			push(symbol.name);
		end
		if(#statement.expressions > 0) then
			push(self:optionalWhitespace(), "=", self:optionalWhitespace());
			for i, expr in ipairs(statement.expressions) do
				if i > 1 then
					push(",", self:optionalWhitespace());
				end
				push(self:unparseExpression(expr, tabbing + 1));
			end
		end

	-- Function Call Statement
	elseif(statement.kind == AstKind.FunctionCallStatement) then
		if not (statement.base.kind == AstKind.IndexExpression or statement.base.kind == AstKind.VariableExpression or statement.base.kind == AstKind.GlobalVariableExpression) then
			push("(", self:unparseExpression(statement.base, tabbing), ")");
		else
			push(self:unparseExpression(statement.base, tabbing));
		end
		push("(");
		for i, arg in ipairs(statement.args) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			push(self:unparseExpression(arg, tabbing));
		end
		push(")");

	-- Pass Self Function Call Statement
	elseif(statement.kind == AstKind.PassSelfFunctionCallStatement) then
		if not (statement.base.kind == AstKind.IndexExpression or statement.base.kind == AstKind.VariableExpression or statement.base.kind == AstKind.GlobalVariableExpression) then
			push("(", self:unparseExpression(statement.base, tabbing), ")");
		else
			push(self:unparseExpression(statement.base, tabbing));
		end
		push(":", statement.passSelfFunctionName, "(");
		for i, arg in ipairs(statement.args) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			push(self:unparseExpression(arg, tabbing));
		end
		push(")");

	elseif(statement.kind == AstKind.AssignmentStatement) then
		for i, primary_expr in ipairs(statement.lhs) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			push(self:unparseExpression(primary_expr, tabbing));
		end
		push(self:optionalWhitespace(), "=", self:optionalWhitespace());
		for i, expr in ipairs(statement.rhs) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			push(self:unparseExpression(expr, tabbing + 1));
		end

	-- Return Statement
	elseif(statement.kind == AstKind.ReturnStatement) then
		push("return");
		if(#statement.args > 0) then
			local exprcode = self:unparseExpression(statement.args[1], tabbing);
			push(self:whitespaceIfNeeded(exprcode), exprcode);
			for i = 2, #statement.args, 1 do
				exprcode = self:unparseExpression(statement.args[i], tabbing);
				push(",", self:optionalWhitespace(), exprcode);
			end
		end

	elseif self.luaVersion == LuaVersion.LuaU then
		local compoundOperators = {
			[AstKind.CompoundAddStatement] = "+=",
			[AstKind.CompoundSubStatement] = "-=",
			[AstKind.CompoundMulStatement] = "*=",
			[AstKind.CompoundDivStatement] = "/=",
			[AstKind.CompoundModStatement] = "%=",
			[AstKind.CompoundPowStatement] = "^=",
			[AstKind.CompoundConcatStatement] = "..=",
		}

		local operator = compoundOperators[statement.kind]
		if operator then
			push(self:unparseExpression(statement.lhs, tabbing), self:optionalWhitespace(), operator,
				self:optionalWhitespace(), self:unparseExpression(statement.rhs, tabbing));
		else
			logger:error(string.format("\\"%s\\" is not a valid unparseable statement in %s!", statement.kind, self.luaVersion))
		end
	end

	return self:tabs(tabbing, false) .. joinParts(parts);
end

function Unparser:unparseExpression(expression, tabbing)
	if expression.isParenthesizedExpression then
		local unwrapped = {}
		for k, v in pairs(expression) do
			unwrapped[k] = v
		end
		unwrapped.isParenthesizedExpression = nil
		return "(" .. self:unparseExpression(unwrapped, tabbing) .. ")"
	end

	local parts = {};
	local function push(...)
		for i = 1, select('#', ...) do
			parts[#parts + 1] = select(i, ...)
		end
	end

	if(expression.kind == AstKind.BooleanExpression) then
		return expression.value and "true" or "false";
	end

	if(expression.kind == AstKind.NumberExpression) then
		local value = expression.value;
		local str = tostring(value);
		-- Some steps supply numeric source strings rather than numeric values.
		if(type(value) == "number") then
			if(value ~= value) then
				return "(0/0)";
			end
			if(value == math.huge) then
				return "2e1024";
			end
			if(value == -math.huge) then
				return "-2e1024";
			end
			-- Keep compact output when it round-trips; doubles can need 17 digits.
			if(tonumber(str) ~= value) then
				str = string.format("%.17g", value);
			end
		end
		if(str:sub(1, 2) == "0.") then
			str = str:sub(2);
		end
		return str;
	end

	if(expression.kind == AstKind.GlobalVariableExpression or expression.kind == AstKind.AssignmentGlobalVariable) then
		return expression.name;
	end

	if(expression.kind == AstKind.VariableExpression or expression.kind == AstKind.AssignmentVariable) then
		return expression.symbol.name;
	end

	if(expression.kind == AstKind.StringExpression) then
		return "\\"" .. escapeString(expression.value) .. "\\"";
	end

	if(expression.kind == AstKind.NilExpression) then
		return "nil";
	end

	if(expression.kind == AstKind.VarargExpression) then
		return "...";
	end

	local k = AstKind.OrExpression;
	if(expression.kind == k) then
		local lhs = self:unparseExpression(expression.lhs, tabbing);
		local rhs = self:unparseExpression(expression.rhs, tabbing);
		return lhs .. self:whitespaceIfNeeded2(lhs) .. "or" .. self:whitespaceIfNeeded(rhs) .. rhs;
	end

	k = AstKind.AndExpression;
	if(expression.kind == k) then
		local lhs = self:unparseExpression(expression.lhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.lhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			lhs = "(" .. lhs .. ")";
		end

		local rhs = self:unparseExpression(expression.rhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.rhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			rhs = "(" .. rhs .. ")";
		end

		return lhs .. self:whitespaceIfNeeded2(lhs) .. "and" .. self:whitespaceIfNeeded(rhs) .. rhs;
	end

	local comparisonOps = {
		[AstKind.LessThanExpression] = "<",
		[AstKind.GreaterThanExpression] = ">",
		[AstKind.LessThanOrEqualsExpression] = "<=",
		[AstKind.GreaterThanOrEqualsExpression] = ">=",
		[AstKind.NotEqualsExpression] = "~=",
		[AstKind.EqualsExpression] = "==",
	}

	local op = comparisonOps[expression.kind]
	if op then
		k = expression.kind
		local lhs = self:unparseExpression(expression.lhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.lhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			lhs = "(" .. lhs .. ")";
		end

		local rhs = self:unparseExpression(expression.rhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.rhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			rhs = "(" .. rhs .. ")";
		end

		return lhs .. self:optionalWhitespace() .. op .. self:optionalWhitespace() .. rhs;
	end

	k = AstKind.StrCatExpression
	if expression.kind == k then
		local lhs = self:unparseExpression(expression.lhs, tabbing)
		if Ast.astKindExpressionToNumber(expression.lhs.kind) >= Ast.astKindExpressionToNumber(k) then
			lhs = "(" .. lhs .. ")"
		end

		local rhs = self:unparseExpression(expression.rhs, tabbing)
		if Ast.astKindExpressionToNumber(expression.rhs.kind) >= Ast.astKindExpressionToNumber(k) then
			rhs = "(" .. rhs .. ")"
		end

		if self.numberCharsLookup[self:edge(lhs, true)] then
			lhs = lhs .. " "
		end

		return lhs .. self:optionalWhitespace() .. (self:edge(rhs, false) == "." and ".. " or "..") .. self:optionalWhitespace() .. rhs
	end

	local arithmeticOps = {
		[AstKind.AddExpression] = "+",
		[AstKind.SubExpression] = "-",
		[AstKind.MulExpression] = "*",
		[AstKind.DivExpression] = "/",
		[AstKind.ModExpression] = "%",
		[AstKind.PowExpression] = "^",
	}

	op = arithmeticOps[expression.kind]
	if op then
		k = expression.kind
		local lhs = self:unparseExpression(expression.lhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.lhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			lhs = "(" .. lhs .. ")";
		end

		local rhs = self:unparseExpression(expression.rhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.rhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			rhs = "(" .. rhs .. ")";
		end

		if op == "-" and self:edge(rhs, false) == "-" then
			rhs = "(" .. rhs .. ")";
		end

		return lhs .. self:optionalWhitespace() .. op .. self:optionalWhitespace() .. rhs;
	end

	-- Unary Expressions
	k = AstKind.NotExpression;
	if(expression.kind == k) then
		local rhs = self:unparseExpression(expression.rhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.rhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			rhs = "(" .. rhs .. ")";
		end

		return "not" .. self:whitespaceIfNeeded(rhs) .. rhs;
	end

	k = AstKind.NegateExpression;
	if(expression.kind == k) then
		local rhs = self:unparseExpression(expression.rhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.rhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			rhs = "(" .. rhs .. ")";
		end

		if self:edge(rhs, false) == "-" then
			rhs = "(" .. rhs .. ")";
		end

		return "-" .. rhs;
	end

	k = AstKind.LenExpression;
	if(expression.kind == k) then
		local rhs = self:unparseExpression(expression.rhs, tabbing);
		if(Ast.astKindExpressionToNumber(expression.rhs.kind) >= Ast.astKindExpressionToNumber(k)) then
			rhs = "(" .. rhs .. ")";
		end

		return "#" .. rhs;
	end

	k = AstKind.IndexExpression;
	if(expression.kind == k or expression.kind == AstKind.AssignmentIndexing) then
		local base = self:unparseExpression(expression.base, tabbing);
		if(expression.base.kind == AstKind.VarargExpression or Ast.astKindExpressionToNumber(expression.base.kind) > Ast.astKindExpressionToNumber(k) or expression.base.kind == AstKind.StringExpression or expression.base.kind == AstKind.NumberExpression or expression.base.kind == AstKind.NilExpression) then
			base = "(" .. base .. ")";
		end

		-- Identifier Indexing e.g: x.y instead of x["y"];
		if(expression.index.kind == AstKind.StringExpression and self:isValidIdentifier(expression.index.value)) then
			return base .. "." .. self:tagText(expression.index.value, expression.index);
		end

		-- Index never needs parens
		local index = self:unparseExpression(expression.index, tabbing);
		return base .. "[" .. index .. "]";
	end

	k = AstKind.FunctionCallExpression;
	if(expression.kind == k) then
		if not (expression.base.kind == AstKind.IndexExpression or expression.base.kind == AstKind.VariableExpression or expression.base.kind == AstKind.GlobalVariableExpression) then
			push("(", self:unparseExpression(expression.base, tabbing), ")");
		else
			push(self:unparseExpression(expression.base, tabbing));
		end
		push("(");
		for i, arg in ipairs(expression.args) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			push(self:unparseExpression(arg, tabbing));
		end
		push(")");
		return joinParts(parts);
	end

	k = AstKind.PassSelfFunctionCallExpression;
	if(expression.kind == k) then
		if not (expression.base.kind == AstKind.IndexExpression or expression.base.kind == AstKind.VariableExpression or expression.base.kind == AstKind.GlobalVariableExpression) then
			push("(", self:unparseExpression(expression.base, tabbing), ")");
		else
			push(self:unparseExpression(expression.base, tabbing));
		end
		push(":", expression.passSelfFunctionName, "(");
		for i, arg in ipairs(expression.args) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			push(self:unparseExpression(arg, tabbing));
		end
		push(")");
		return joinParts(parts);
	end

	k = AstKind.FunctionLiteralExpression;
	if(expression.kind == k) then
		push("function", "(");
		for i, arg in ipairs(expression.args) do
			if i > 1 then
				push(",", self:optionalWhitespace());
			end
			if(arg.kind == AstKind.VarargExpression) then
				push("...");
			else
				push(self:tagText(arg.symbol.name, arg));
			end
		end
		push(")");
		local bodyCode = self:unparseBlock(expression.body, tabbing);
		push(self:newline(false), bodyCode, self:newline(false),
			self:whitespaceIfNeeded2(bodyCode, self:tabs(tabbing, true)), "end");
		return joinParts(parts);
	end

	k = AstKind.TableConstructorExpression;
	if(expression.kind == k) then
		if(#expression.entries == 0) then return "{}" end;

		local inlineTable = #expression.entries <= 3;
		local tableTabbing = tabbing + 1;

		push("{");
		if inlineTable then
			push(self:optionalWhitespace());
		else
			push(self:optionalWhitespace(self:newline() .. self:tabs(tableTabbing)));
		end

		local p = false;
		for i, entry in ipairs(expression.entries) do
			p = true;
			local sep = self.prettyPrint and "," or (math.random(1, 2) == 1 and "," or ";");
			if i > 1 and not inlineTable then
				push(sep, self:optionalWhitespace(self:newline() .. self:tabs(tableTabbing)));
			elseif i > 1 then
				push(sep, self:optionalWhitespace());
			end
			if(entry.kind == AstKind.KeyedTableEntry) then
				if(entry.key.kind == AstKind.StringExpression and self:isValidIdentifier(entry.key.value)) then
					push(self:tagText(entry.key.value, entry.key));
				else
					push("[", self:unparseExpression(entry.key, tableTabbing), "]");
				end
				push(self:optionalWhitespace(), "=", self:optionalWhitespace(), self:unparseExpression(entry.value, tableTabbing));
			else
				push(self:unparseExpression(entry.value, tableTabbing));
			end
		end

		if inlineTable then
			return joinParts(parts) .. self:optionalWhitespace() .. "}";
		end

		return joinParts(parts) .. self:optionalWhitespace((p and "," or "") .. self:newline() .. self:tabs(tabbing)) .. "}";
	end

	if (self.luaVersion == LuaVersion.LuaU) then
		k = AstKind.IfElseExpression
		if(expression.kind == k) then
			push("if ");
			push(self:unparseExpression(expression.condition));
			push(" then ");
			push(self:unparseExpression(expression.true_value));
			for _, elseifexp in pairs(expression.elseifs) do
				push(" elseif ");
				push(self:unparseExpression(elseifexp.condition));
				push(" then ");
				push(self:unparseExpression(elseifexp.value));
			end
			push(" else ");
			push(self:unparseExpression(expression.false_value));
			return joinParts(parts);
		end
	end

	logger:error(string.format("\\"%s\\" is not a valid unparseable expression", expression.kind));
end

-- Reuse the established grammar renderer. Nested annotations supply origins
-- for punctuation/operators from their enclosing node and for child tokens
-- from the child node; the writer removes them before tokenizing the result.
for _, method in ipairs({'unparseBlock', 'unparseStatement', 'unparseExpression'}) do
	local render = Unparser[method]
	Unparser[method] = function(self, node, ...)
		return self:tagText(render(self, node, ...), node)
	end
end

return Unparser
`,"prometheus.traceback":`-- Utilities for translating generated Lua traceback locations through a source map.

local Traceback = {}
local util = require('prometheus.util')

local function normalize_path(path)
	return (path or ""):gsub("\\\\", "/"):gsub("/+", "/")
end

local function basename(path)
	path = normalize_path(path)
	return path:match("([^/]+)$") or path
end

local function trim(value)
	return value:match("^%s*(.-)%s*$")
end

local function map_file_matches(filename, mapFile)
	filename = trim(filename):gsub("^@", "")
	mapFile = trim(mapFile or "")
	if filename == "" or mapFile == "" then
		return false
	end

	local normalizedFilename = normalize_path(filename)
	local normalizedMapFile = normalize_path(mapFile)
	if normalizedFilename == normalizedMapFile or basename(normalizedFilename) == basename(normalizedMapFile) then
		return true
	end
	-- Lua shortens long chunk filenames to "..." followed by their tail.
	-- Require a substantial retained suffix to avoid guessing from short names.
	if normalizedFilename:sub(1, 3) == "..." then
		local suffix = normalizedFilename:sub(4)
		return #suffix >= 32 and normalizedMapFile:sub(-#suffix) == suffix
	end
	return false
end

local function source_match(candidate, mapFile)
	candidate = trim(candidate)
	local normalizedCandidate = normalize_path(candidate:gsub("^@", ""))
	local normalizedMapFile = normalize_path(trim(mapFile or ""))
	if normalizedCandidate == normalizedMapFile then
		return ""
	end

	-- Lua runtimes prefix the main chunk error with their executable name,
	-- such as "lua: " or "lua5.1: ". Only strip a runtime prefix when its
	-- remainder matches the generated filename, so colons in paths are safe.
	local prefix, rest = candidate:match("^([%a][%w_.-]*:%s+)(.*)$")
	if prefix and map_file_matches(rest, mapFile) then
		return prefix
	end
	if map_file_matches(candidate, mapFile) then
		return ""
	end
	return nil
end

local function find_lua_location(line, mapFile)
	local searchAt = 1
	local selected
	while true do
		local first, afterNumber, number = line:find(":(%d+):", searchAt)
		if not first then
			break
		end

		local candidate = line:sub(1, first - 1)
		local wrapper = source_match(candidate, mapFile)
		if wrapper then
			selected = {
				start = first,
				line = tonumber(number),
				wrapper = wrapper,
				indent = line:match("^(%s*)") or "",
			}
		end
		searchAt = afterNumber + 1
	end
	return selected
end

local function find_luau_location(line, mapFile)
	local indent, body = line:match("^(%s*)(.*)$")
	local prefix, filename, separator, number, suffix = body:match("^(Script%s+['\\"])(.-)(['\\"],%s*Line%s+)(%d+)(.*)$")
	if prefix and source_match(filename, mapFile) then
		return {
			indent = indent,
			luauPrefix = prefix,
			luauSeparator = separator,
			line = tonumber(number),
			luauSuffix = suffix,
		}
	end
	return nil
end

local function split_lines(value)
	local lines = {}
	local start = 1
	while true do
		local newline = value:find("\\n", start, true)
		if not newline then
			if start <= #value then
				lines[#lines + 1] = value:sub(start):gsub("\\r$", "")
			end
			break
		end
		lines[#lines + 1] = value:sub(start, newline - 1):gsub("\\r$", "")
		start = newline + 1
		if start > #value then
			break
		end
	end
	return lines, value:sub(-1) == "\\n"
end

local function map_directory(mapPath)
	local normalized = normalize_path(mapPath or "")
	return normalized:match("^(.*)/[^/]*$") or "."
end

local function is_absolute(path)
	path = normalize_path(path)
	return path:sub(1, 1) == "/" or path:match("^%a:/") ~= nil
end

local function resolve_source_path(source, sourceRoot, mapPath)
	local normalizedSource = normalize_path(source)
	if is_absolute(normalizedSource) then
		return normalizedSource
	end

	local root = normalize_path(sourceRoot or "")
	if root ~= "" and not is_absolute(root) then
		root = map_directory(mapPath) .. "/" .. root
	elseif root == "" then
		root = map_directory(mapPath)
	end
	return normalize_path(root .. "/" .. normalizedSource)
end

local function read_source(source, sourceRoot, mapPath)
	local path = resolve_source_path(source, sourceRoot, mapPath)
	local file = io.open(path, "rb")
	if not file then
		return nil, path
	end
	local content = file:read("*a")
	file:close()
	return content, path
end

local function excerpt_lines(content)
	local lines = {}
	local start = 1
	while true do
		local newline = content:find('[\\r\\n]', start)
		if not newline then
			lines[#lines + 1] = content:sub(start)
			break
		end
		lines[#lines + 1] = content:sub(start, newline - 1)
		local paired = util.isNewlinePair(content:sub(newline, newline), content:sub(newline + 1, newline + 1))
		start = newline + (paired and 2 or 1)
	end
	return lines
end

local function source_map_api(explicitApi)
	if explicitApi and type(explicitApi.lookup) == "function" then
		return explicitApi
	end

	-- Keeping the explicit API parameter optional makes this module convenient
	-- to use directly while the CLI passes the public Prometheus.SourceMap API.
	local ok, api = pcall(require, "prometheus.sourcemap")
	if ok and type(api) == "table" and type(api.lookup) == "function" then
		return api
	end
	return nil
end

local function rewrite_lines(lines, map, mapApi)
	local rewritten = {}
	local locations = {}
	for _, line in ipairs(lines) do
		local luau = find_luau_location(line, map.file)
		if luau then
			local location = mapApi.lookup(map, luau.line)
			if location then
				local indent = luau.indent
				line = indent .. luau.luauPrefix .. location.source .. luau.luauSeparator
					.. tostring(location.line) .. luau.luauSuffix
					locations[#locations + 1] = location
			end
		else
			local location = find_lua_location(line, map.file)
			if location then
				local mapped = mapApi.lookup(map, location.line)
				if mapped then
					local before = line:sub(1, location.start - 1)
					local prefix = before:match("^(%s*)") or ""
					line = prefix .. location.wrapper .. mapped.source .. ":" .. tostring(mapped.line)
						.. line:sub(location.start + #tostring(location.line) + 1)
					locations[#locations + 1] = mapped
				end
			end
		end
		rewritten[#rewritten + 1] = line
	end
	return rewritten, locations
end

local function append_excerpts(lines, locations, map, mapPath)
	if #locations == 0 then
		return lines
	end

	local excerptBlocks = {}
	local seen = {}
	for _, location in ipairs(locations) do
		local key = tostring(location.source) .. ":" .. tostring(location.line)
		if not seen[key] then
			seen[key] = true
			local content = location.content
			local sourcePath
			if content == nil then
				content, sourcePath = read_source(location.source, map.sourceRoot, mapPath)
			end

			local block = { string.format("  %s:%d", location.source, location.line) }
			if content == nil then
				block[#block + 1] = "    (source excerpt unavailable: could not read " .. tostring(sourcePath) .. ")"
			else
				local sourceLines = excerpt_lines(content)
				local first = math.max(1, location.line - 2)
				local last = math.min(#sourceLines, location.line + 2)
				for lineNumber = first, last do
					local marker = lineNumber == location.line and ">" or " "
					block[#block + 1] = string.format("    %s %d | %s", marker, lineNumber, sourceLines[lineNumber])
				end
				if #sourceLines == 0 then
					block[#block + 1] = "    (source excerpt unavailable: source is empty)"
				end
			end
			excerptBlocks[#excerptBlocks + 1] = table.concat(block, "\\n")
		end
	end

	lines[#lines + 1] = ""
	lines[#lines + 1] = "Source excerpts:"
	for _, block in ipairs(excerptBlocks) do
		lines[#lines + 1] = block
	end
	return lines
end

function Traceback.format(traceback, map, mapPath, explicitMapApi)
	assert(type(traceback) == "string", "traceback must be a string")
	assert(type(map) == "table", "source map must be a table")
	local mapApi = source_map_api(explicitMapApi)
	assert(mapApi, "source map lookup API is unavailable")
	local lines, hadTrailingNewline = split_lines(traceback)
	local rewritten, locations = rewrite_lines(lines, map, mapApi)
	append_excerpts(rewritten, locations, map, mapPath)
	local result = table.concat(rewritten, "\\n")
	if hadTrailingNewline then
		result = result .. "\\n"
	end
	return result
end

return Traceback
`,"prometheus.tokenizer":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- tokenizer.lua
-- Overview:
-- This Script provides a class for lexical Analysis of lua code.
-- This Tokenizer is Capable of tokenizing LuaU and Lua5.1
local Enums = require("prometheus.enums");
local util = require("prometheus.util");
local logger = require("logger");
local config = require("config");

local LuaVersion = Enums.LuaVersion;
local lookupify = util.lookupify;
local unlookupify = util.unlookupify;
local escape = util.escape;
local chararray = util.chararray;
local keys = util.keys;
local Tokenizer = {};

Tokenizer.EOF_CHAR = "<EOF>";
Tokenizer.WHITESPACE_CHARS = lookupify{
	" ", "\\t", "\\n", "\\r",
}

Tokenizer.ANNOTATION_CHARS = lookupify(chararray("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_"))
Tokenizer.ANNOTATION_START_CHARS = lookupify(chararray("!@"))

Tokenizer.Conventions = Enums.Conventions;

Tokenizer.TokenKind = {
	Eof = "Eof",
	Keyword = "Keyword",
	Symbol = "Symbol",
	Ident = "Identifier",
	Number = "Number",
	String = "String",
}

Tokenizer.EOF_TOKEN = {
	kind = Tokenizer.TokenKind.Eof,
	value = "<EOF>",
	startPos = -1,
	endPos = -1,
	source = "<EOF>",
}

local function token(self, startPos, kind, value)
	local line, linePos = self:getPosition(startPos);
	local endLine, endLinePos = self:getPosition(self.index);
	local annotations = self.annotations
	self.annotations = {};
	return {
		kind = kind,
		value = value,
		startPos = startPos,
		endPos = self.index,
		source = self.source:sub(startPos + 1, self.index),
		line = line,
		linePos = linePos,
		endLine = endLine,
		endLinePos = endLinePos,
		annotations = annotations,
	}
end

local function generateError(self, message)
	local line, linePos = self:getPosition(self.index);
	return "Lexing Error at Position " .. tostring(line) .. ":" .. tostring(linePos) .. ", " .. message;
end

local function generateWarning(token, message)
	return "Warning at Position " .. tostring(token.line) .. ":" .. tostring(token.linePos) .. ", " .. message;
end

function Tokenizer:getPosition(i)
	if not self.positionLines[i] then i = self.length end
	return self.positionLines[i] or 1, self.positionColumns[i] or 1
end

--// Prepare byte-coordinate positions for every offset from 0 through length.
function Tokenizer:prepareGetPosition()
	-- Dense numeric arrays avoid allocating a separate table for every byte.
	local positionLines, positionColumns = {[0] = 1}, {[0] = 1}
	local line, column = 1, 1
	local previousNewline

	for offset = 1, self.length do
		local character = self.source:sub(offset, offset)
		if character == "\\r" or character == "\\n" then
			local paired = util.isNewlinePair(previousNewline, character)
			if not paired then line = line + 1 end
			column = 1
			-- Consume CRLF/LFCR as a pair; its second byte cannot also
			-- start a pair with the following newline.
			previousNewline = not paired and character or nil
		else
			column = column + 1
			previousNewline = nil
		end
		positionLines[offset], positionColumns[offset] = line, column
	end

	self.positionLines, self.positionColumns = positionLines, positionColumns
end

-- Constructor for Tokenizer
function Tokenizer:new(settings)
	local luaVersion = (settings and (settings.luaVersion or settings.LuaVersion)) or LuaVersion.LuaU;
	local conventions = Tokenizer.Conventions[luaVersion];

	if(conventions == nil) then
		logger:error("The Lua Version \\"" .. luaVersion .. "\\" is not recognized by the Tokenizer! Please use one of the following: \\"" .. table.concat(keys(Tokenizer.Conventions), "\\",\\"") .. "\\"");
	end

	local tokenizer = {
		index = 0, -- Index where the current char is read
		length = 0,
		source = "", -- Source to Tokenize
		luaVersion = luaVersion, -- LuaVersion to be used while Tokenizing
		allowInternalIdentifiers = settings and settings.AllowInternalIdentifiers == true,
		conventions = conventions;

		NumberChars = conventions.NumberChars,
		NumberCharsLookup = lookupify(conventions.NumberChars),
		Keywords = conventions.Keywords,
		KeywordsLookup = lookupify(conventions.Keywords),
		BinaryNumberChars = conventions.BinaryNumberChars,
		BinaryNumberCharsLookup = lookupify(conventions.BinaryNumberChars);
		BinaryNums = conventions.BinaryNums,
		HexadecimalNums = conventions.HexadecimalNums,
		HexNumberChars = conventions.HexNumberChars,
		HexNumberCharsLookup = lookupify(conventions.HexNumberChars),
		DecimalExponent = conventions.DecimalExponent,
		DecimalSeperators = conventions.DecimalSeperators,
		IdentChars = conventions.IdentChars,
		IdentCharsLookup = lookupify(conventions.IdentChars),

		EscapeSequences = conventions.EscapeSequences,
		NumericalEscapes = conventions.NumericalEscapes,
		EscapeZIgnoreNextWhitespace = conventions.EscapeZIgnoreNextWhitespace,
		HexEscapes = conventions.HexEscapes,
		UnicodeEscapes = conventions.UnicodeEscapes,

		SymbolChars = conventions.SymbolChars,
		SymbolCharsLookup = lookupify(conventions.SymbolChars),
		MaxSymbolLength = conventions.MaxSymbolLength,
		Symbols = conventions.Symbols,
		SymbolsLookup = lookupify(conventions.Symbols),

		StringStartLookup = lookupify({"\\"", "\\'"}),
		annotations = {},
		positionLines = {[0] = 1},
		positionColumns = {[0] = 1},
	};

	setmetatable(tokenizer, self);
	self.__index = self;

	return tokenizer;
end

-- Reset State of Tokenizer to Tokenize another File
function Tokenizer:reset()
	self.index = 0;
	self.length = 0;
	self.source = "";
	self.annotations = {};
	self.positionLines = {[0] = 1};
	self.positionColumns = {[0] = 1};
end

-- Append String to this Tokenizer
function Tokenizer:append(code)
	self.source = self.source .. code
	self.length = self.length + code:len();
	self:prepareGetPosition();
end

-- Function to peek the n'th char in the source of the tokenizer
local function peek(self, n)
	n = n or 0;
	local i = self.index + n + 1;
	if i > self.length then
		return Tokenizer.EOF_CHAR
	end
	return self.source:sub(i, i);
end

-- Function to get the next char in the source
local function get(self)
	local i = self.index + 1;
	if i > self.length then
		logger:error(generateError(self, "Unexpected end of Input"));
	end
	self.index = self.index + 1;
	return self.source:sub(i, i);
end

-- The same as get except it throws an Error if the char is not contained in charOrLookup
local function expect(self, charOrLookup)
	if(type(charOrLookup) == "string") then
		charOrLookup = {[charOrLookup] = true};
	end

	local char = peek(self);
	if charOrLookup[char] ~= true then
		local etb = unlookupify(charOrLookup);
		for i, v in ipairs(etb) do
			etb[i] = escape(v);
		end
		local errorMessage = "Unexpected char \\"" .. escape(char) .. "\\"! Expected one of \\"" .. table.concat(etb, "\\",\\"") .. "\\"";
		logger:error(generateError(self, errorMessage));
	end

	self.index = self.index + 1;
	return char;
end

-- Returns wether the n'th char is in the lookup
local function is(self, charOrLookup, n)
	local char = peek(self, n);
	if(type(charOrLookup) == "string") then
		return char == charOrLookup;
	end
	return charOrLookup[char];
end

function Tokenizer:parseAnnotation()
	if is(self, Tokenizer.ANNOTATION_START_CHARS) then
		self.index = self.index + 1;
		local source, length = {}, 0;
		while(is(self, Tokenizer.ANNOTATION_CHARS)) do
			source[length + 1] = get(self)
			length = #source
		end
		if length > 0 then
			self.annotations[string.lower(table.concat(source))] = true;
		end
		return nil;
	end
	return get(self);
end

-- skip one or 0 Comments and return wether one was found
function Tokenizer:skipComment()
	if(is(self, "-", 0) and is(self, "-", 1)) then
		self.index = self.index + 2;
		if(is(self, "[")) then
			self.index = self.index + 1;
			local eqCount = 0;
			while(is(self, "=")) do
				self.index = self.index + 1;
				eqCount = eqCount + 1;
			end
			if(is(self, "[")) then
				-- Multiline Comment
				-- Get all Chars to Closing bracket but also consider that the count of equal signs must be the same
				while true do
					if(self:parseAnnotation() == ']') then
						local eqCount2 = 0;
						while(is(self, "=")) do
							self.index = self.index + 1;
							eqCount2 = eqCount2 + 1;
						end
						if(is(self, "]")) then
							if(eqCount2 == eqCount) then
								self.index = self.index + 1;
								return true
							end
						end
					end
				end
			end
		end
		-- Single Line Comment
		-- Get all Chars to next Newline
		while(self.index < self.length and self:parseAnnotation() ~= "\\n") do end
		return true;
	end
	return false;
end

-- skip All Whitespace and Comments to next Token
function Tokenizer:skipWhitespaceAndComments()
	while self:skipComment() do end
	while is(self, Tokenizer.WHITESPACE_CHARS) do
		self.index = self.index + 1;
		while self:skipComment() do end
	end
end

local function int(self, chars, seperators)
	local buffer = {};
	while true do
		if (is(self, chars)) then
			buffer[#buffer + 1] = get(self)
		elseif (is(self, seperators)) then
			self.index = self.index + 1;
		else
			break
		end
	end
	return table.concat(buffer);
end

-- Lex the next token as a Number
function Tokenizer:number()
	local startPos = self.index;
	local source = expect(self, setmetatable({["."] = true}, {__index = self.NumberCharsLookup}));

	if source == "0" then
		if self.BinaryNums and is(self, lookupify(self.BinaryNums)) then
			self.index = self.index + 1;
			source = int(self, self.BinaryNumberCharsLookup, lookupify(self.DecimalSeperators or {}));
			local value = tonumber(source, 2);
			return token(self, startPos, Tokenizer.TokenKind.Number, value);
		end

		if self.HexadecimalNums and is(self, lookupify(self.HexadecimalNums)) then
			self.index = self.index + 1;
			source = int(self, self.HexNumberCharsLookup, lookupify(self.DecimalSeperators or {}));
			local value = tonumber(source, 16);
			return token(self, startPos, Tokenizer.TokenKind.Number, value);
		end
	end

	if source == "." then
		source = source .. int(self, self.NumberCharsLookup, lookupify(self.DecimalSeperators or {}));
	else
		source = source .. int(self, self.NumberCharsLookup, lookupify(self.DecimalSeperators or {}));
		if(is(self, ".")) then
			source = source .. get(self) .. int(self, self.NumberCharsLookup, lookupify(self.DecimalSeperators or {}));
		end
	end

	if(self.DecimalExponent and is(self, lookupify(self.DecimalExponent))) then
		source = source .. get(self);
		if(is(self, lookupify({"+","-"}))) then
			source = source .. get(self);
		end
		local v = int(self, self.NumberCharsLookup, lookupify(self.DecimalSeperators or {}));
		if(v:len() < 1) then
			logger:error(generateError(self, "Expected a Valid Exponent!"));
		end
		source = source .. v;
	end

	local value = tonumber(source);
	return token(self, startPos, Tokenizer.TokenKind.Number, value);
end

-- Lex the Next Token as Identifier or Keyword
function Tokenizer:ident()
	local startPos = self.index;
	local source = expect(self, self.IdentCharsLookup)
	local sourceAddContent = {source}
	while(is(self, self.IdentCharsLookup)) do
		-- source = source .. get(self);
		table.insert(sourceAddContent, get(self))
	end
	source = table.concat(sourceAddContent)
	if(self.KeywordsLookup[source]) then
		return token(self, startPos, Tokenizer.TokenKind.Keyword, source);
	end

	local tk = token(self, startPos, Tokenizer.TokenKind.Ident, source);

	if(not self.allowInternalIdentifiers
		and string.sub(source, 1, string.len(config.IdentPrefix)) == config.IdentPrefix) then
		logger:warn(generateWarning(tk, string.format("identifiers should not start with \\"%s\\" as this may break the program", config.IdentPrefix)));
	end

	return tk;
end

function Tokenizer:singleLineString()
	local startPos = self.index;
	local startChar = expect(self, self.StringStartLookup);
	local buffer = {};

	while (not is(self, startChar)) do
		local char = get(self);

		-- Single Line String may not contain Linebreaks except when they are escaped by \\
		if(char == '\\n') then
			self.index = self.index - 1;
			logger:error(generateError(self, "Unterminated String"));
		end


		if(char == "\\\\") then
			char = get(self);

			local escape = self.EscapeSequences[char];
			if(type(escape) == "string") then
				char = escape;

			elseif(self.NumericalEscapes and self.NumberCharsLookup[char]) then
				local numstr = char;

				if(is(self, self.NumberCharsLookup)) then
					char = get(self);
					numstr = numstr .. char;
				end

				if(is(self, self.NumberCharsLookup)) then
					char = get(self);
					numstr = numstr .. char;
				end

				char = string.char(tonumber(numstr));

			elseif(self.UnicodeEscapes and char == "u") then
				expect(self, "{");
				local num = "";
				while (is(self, self.HexNumberCharsLookup)) do
					num = num .. get(self);
				end
				expect(self, "}");
				char = util.utf8char(tonumber(num, 16));
			elseif(self.HexEscapes and char == "x") then
				local hex = expect(self, self.HexNumberCharsLookup) .. expect(self, self.HexNumberCharsLookup);
				char = string.char(tonumber(hex, 16));
			elseif(self.EscapeZIgnoreNextWhitespace and char == "z") then
				char = "";
				while(is(self, Tokenizer.WHITESPACE_CHARS)) do
					self.index = self.index + 1;
				end
			end
		end

		--// since table.insert is slower in lua51
		buffer[#buffer + 1] = char
	end

	expect(self, startChar);

	return token(self, startPos, Tokenizer.TokenKind.String, table.concat(buffer))
end

function Tokenizer:multiLineString()
	local startPos = self.index;
	if(is(self, "[")) then
		self.index = self.index + 1;
		local eqCount = 0;
		while(is(self, "=")) do
			self.index = self.index + 1;
			eqCount = eqCount + 1;
		end
		if(is(self, "[")) then
			-- Multiline String
			-- Parse String to Closing bracket but also consider that the count of equal signs must be the same

			-- Lua normalizes CR, LF, CRLF, and LFCR line breaks to LF in long strings.
			local function normalizedNewline(char)
				local nextChar = peek(self)
				if (char == "\\r" and nextChar == "\\n") or (char == "\\n" and nextChar == "\\r") then
					self.index = self.index + 1
				end
				return "\\n"
			end

			-- Skip one leading newline sequence, if present.
			self.index = self.index + 1;
			if(is(self, "\\n") or is(self, "\\r")) then
				normalizedNewline(get(self))
			end

			local value = "";
			while true do
				local char = get(self);
				if char == "\\n" or char == "\\r" then
					char = normalizedNewline(char)
				end
				if(char == ']') then
					local eqCount2 = 0;
					while(is(self, "=")) do
						char = char .. get(self);
						eqCount2 = eqCount2 + 1;
					end
					if(is(self, "]")) then
						if(eqCount2 == eqCount) then
							self.index = self.index + 1;
							return token(self, startPos, Tokenizer.TokenKind.String, value), true
						end
					end
				end
				value = value .. char;
			end
		end
	end
	self.index = startPos;
	return nil, false -- There was not an actual multiline string at the given Position
end

function Tokenizer:symbol()
	local startPos = self.index;
	local maxLength = math.min(self.MaxSymbolLength, self.length - self.index)
	for len = maxLength, 1, -1 do
		local str = self.source:sub(self.index + 1, self.index + len);
		if self.SymbolsLookup[str] then
			self.index = self.index + len;
			return token(self, startPos, Tokenizer.TokenKind.Symbol, str);
		end
	end
	logger:error(generateError(self, "Unknown Symbol"));
end


-- get the Next token
function Tokenizer:next()
	-- Skip All Whitespace before the token
	self:skipWhitespaceAndComments();

	local startPos = self.index;
	if startPos >= self.length then
		return token(self, startPos, Tokenizer.TokenKind.Eof);
	end

	-- Numbers
	if(is(self, self.NumberCharsLookup)) then
		return self:number();
	end

	-- Identifiers and Keywords
	if(is(self, self.IdentCharsLookup)) then
		return self:ident();
	end

	-- Singleline String Literals
	if(is(self, self.StringStartLookup)) then
		return self:singleLineString();
	end

	-- Multiline String Literals
	if(is(self, "[", 0)) then
		-- The isString variable is due to the fact that "[" could also be a symbol for indexing
		local value, isString = self:multiLineString();
		if isString then
			return value;
		end
	end

	-- Number starting with dot
	if(is(self, ".") and is(self, self.NumberCharsLookup, 1)) then
		return self:number();
	end

	-- Symbols
	if(is(self, self.SymbolCharsLookup)) then
		return self:symbol();
	end


	logger:error(generateError(self, "Unexpected char \\"" .. escape(peek(self)) .. "\\"!"));
end

function Tokenizer:scanAll()
	local tb = {};
	repeat
		local token = self:next();
		table.insert(tb, token);
	until token.kind == Tokenizer.TokenKind.Eof
	return tb
end

return Tokenizer
`,"prometheus.steps":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- steps.lua
--
-- This Script provides a collection of obfuscation steps.

local Cff = require("prometheus.steps.Cff");

return {
	WrapInFunction = require("prometheus.steps.WrapInFunction"),
	SplitStrings = require("prometheus.steps.SplitStrings"),
	Cff = Cff,
	ControlFlowFlattening = Cff,
	Vmify = require("prometheus.steps.Vmify"),
	ConstantArray = require("prometheus.steps.ConstantArray"),
	ProxifyLocals = require("prometheus.steps.ProxifyLocals"),
	AntiTamper = require("prometheus.steps.AntiTamper"),
	EncryptStrings = require("prometheus.steps.EncryptStrings"),
	NumbersToExpressions = require("prometheus.steps.NumbersToExpressions"),
	AddVararg = require("prometheus.steps.AddVararg"),
	WatermarkCheck = require("prometheus.steps.WatermarkCheck"),
}
`,"prometheus.step":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- step.lua
--
-- This Script provides the base class for Obfuscation Steps

local logger = require("logger");
local util = require("prometheus.util");

local lookupify = util.lookupify;

local Step = {};

Step.SettingsDescriptor = {}

function Step:new(settings)
	local instance = {};
	setmetatable(instance, self);
	self.__index = self;

	if type(settings) ~= "table" then
		settings = {};
	end

	for key, data in pairs(self.SettingsDescriptor) do
		local settingValue = settings[key];
		if settingValue == nil and type(data.aliases) == "table" then
			for _, alias in ipairs(data.aliases) do
				if settings[alias] ~= nil then
					settingValue = settings[alias];
					break;
				end
			end
		end

		if settingValue == nil then
			if data.default == nil then
				logger:error(string.format("The Setting \\"%s\\" was not provided for the Step \\"%s\\"", key, self.Name));
			end
			instance[key] = data.default;
		elseif(data.type == "enum") then
			local lookup = lookupify(data.values);
			if not lookup[settingValue] then
				logger:error(string.format("Invalid value for the Setting \\"%s\\" of the Step \\"%s\\". It must be one of the following: %s", key, self.Name, table.concat(data, ", ")));
			end
			instance[key] = settingValue;
		elseif(type(settingValue) ~= data.type) then
			logger:error(string.format("Invalid value for the Setting \\"%s\\" of the Step \\"%s\\". It must be a %s", key, self.Name, data.type));
		else
			if data.min then
				if  settingValue < data.min then
					logger:error(string.format("Invalid value for the Setting \\"%s\\" of the Step \\"%s\\". It must be at least %d", key, self.Name, data.min));
				end
			end

			if data.max then
				if  settingValue > data.max then
					logger:error(string.format("Invalid value for the Setting \\"%s\\" of the Step \\"%s\\". The biggest allowed value is %d", key, self.Name, data.max));
				end
			end

			instance[key] = settingValue;
		end
	end

	instance:init();

	return instance;
end

function Step:init()
	logger:error("Abstract Steps cannot be Created");
end

function Step:extend()
	local ext = {};
	setmetatable(ext, self);
	self.__index = self;
	return ext;
end

function Step:apply(ast, pipeline)
	logger:error("Abstract Steps cannot be Applied")
end

Step.Name = "Abstract Step";
Step.Description = "Abstract Step";

return Step;
`,"prometheus.sourcemapwriter":`-- Buffer provenance alongside the existing renderer, then emit whole tokens.
-- Private NUL-delimited tags never appear in output: Lua string values are
-- escaped before rendering and cannot collide with these annotations.
local Tokenizer = require('prometheus.tokenizer')
local Source = require('prometheus.source')
local SourceMap = require('prometheus.sourcemap')
local Writer = {}

function Writer.render(tagged, spans, luaVersion, includeSources)
    local parts, runs, stack = {}, {}, {}
    local cursor, offset = 1, 0
    local function append(text)
        if #text == 0 then return end
        parts[#parts + 1] = text
        runs[#runs + 1] = {start = offset, finish = offset + #text, span = stack[#stack]}
        offset = offset + #text
    end
    while true do
        local first, last, id = tagged:find('%z([^%z]*)%z', cursor)
        if not first then append(tagged:sub(cursor)); break end
        append(tagged:sub(cursor, first - 1))
        if id == '/' then
            assert(#stack > 0, 'Unbalanced source annotations')
            stack[#stack] = nil
        else
            local span = spans[tonumber(id)]
            assert(span, 'Invalid source annotation')
            stack[#stack + 1] = span
        end
        cursor = last + 1
    end
    assert(#stack == 0, 'Unbalanced source annotations')
    local text = table.concat(parts)
    local tokenizer = Tokenizer:new({LuaVersion = luaVersion, AllowInternalIdentifiers = true})
    tokenizer:append(text)
    local tokens = tokenizer:scanAll()
    local output, origins = {}, {}
    local line, runIndex, previousEnd, previousSpan, previousToken = 1, 1, 0, nil, nil
    local function emit(fragment, span)
        output[#output + 1] = fragment
        if span and #fragment > 0 and not fragment:match('^[ \\t\\r\\n]*$') then
            origins[line] = origins[line] or span
        end
        for _ in fragment:gmatch('\\n') do
            line = line + 1
            -- Actual multiline tokens retain their origin on continuation lines.
            if span then origins[line] = span end
        end
    end
    for _, token in ipairs(tokens) do
        if token.kind ~= Tokenizer.TokenKind.Eof then
            while runs[runIndex] and runs[runIndex].finish <= token.startPos do runIndex = runIndex + 1 end
            local span = runs[runIndex] and runs[runIndex].span
            -- Lua 5.1 rejects a newline between a callee and its argument '('.
            -- Attribute that delimiter to the callee; the call's closing
            -- delimiter still carries the enclosing operation's source line.
            if token.source == '(' and previousToken and
                (previousToken.kind == Tokenizer.TokenKind.Ident or previousToken.kind == Tokenizer.TokenKind.String or
                 previousToken.source == ')' or previousToken.source == ']' or previousToken.source == '}') then
                span = previousSpan
            end
            local gap = text:sub(previousEnd + 1, token.startPos)
            if previousSpan and span and not Source.sameLine(previousSpan, span) and not gap:find('\\n', 1, true) then
                -- Keep pretty-print indentation; replace only inter-token spacing.
                gap = '\\n' .. gap
            end
            emit(gap)
            emit(text:sub(token.startPos + 1, token.endPos), span)
            previousEnd, previousSpan, previousToken = token.endPos, span, token
        end
    end
    emit(text:sub(previousEnd + 1))
    return table.concat(output), SourceMap.build(origins, line, includeSources)
end

return Writer
`,"prometheus.sourcemap":`-- Source Map v3 / ECMA-426. Mapping coordinates are zero based on the wire.
local Json = require('prometheus.json')
local logger = require('logger')
local SourceMap = {}
local alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
local digits = {}
for i = 1, #alphabet do digits[alphabet:sub(i, i)] = i - 1 end

local function vlq(value)
    local number = math.abs(value) * 2 + (value < 0 and 1 or 0)
    local out = {}
    repeat
        local digit = number % 32
        number = math.floor(number / 32)
        if number > 0 then digit = digit + 32 end
        out[#out + 1] = alphabet:sub(digit + 1, digit + 1)
    until number == 0
    return table.concat(out)
end

local function decodeSegment(segment)
    local values, value, shift = {}, 0, 0
    for i = 1, #segment do
        local digit = digits[segment:sub(i, i)]
        assert(digit, 'Invalid source map: invalid Base64 VLQ digit')
        value = value + (digit % 32) * 2 ^ shift
        assert(value <= 4294967295 and shift <= 30, 'Invalid source map: VLQ overflow')
        if digit < 32 then
            local negative = value % 2 == 1
            values[#values + 1] = math.floor(value / 2) * (negative and -1 or 1)
            value, shift = 0, 0
        else shift = shift + 5 end
    end
    assert(shift == 0, 'Invalid source map: incomplete VLQ')
    assert(#values == 1 or #values == 4 or #values == 5, 'Invalid source map: segment must have 1, 4 or 5 fields')
    return values
end

function SourceMap.build(origins, count, includeSources)
    local map = {version = 3, sources = Json.array(), names = Json.array(), mappings = ''}
    if includeSources ~= false then map.sourcesContent = Json.array() end
    local ids, lines = {}, {}
    local lastSource, lastLine = 0, 0
    for i = 1, count do
        local origin = origins[i]
        if origin then
            local source = origin.source
            local id = ids[source]
            if not id then
                id = #map.sources + 1
                ids[source] = id
                map.sources[id] = source.path
                if map.sourcesContent then
                    if source.content ~= nil and not Json.isValidUtf8(source.content) then
                        logger:warn('Omitting embedded source content for ' .. source.path .. ': invalid UTF-8')
                        map.sourcesContent[id] = Json.null
                    else map.sourcesContent[id] = source.content or Json.null end
                end
            end
            local originalLine = origin.startLine - 1
            lines[i] = 'A' .. vlq(id - 1 - lastSource) .. vlq(originalLine - lastLine) .. 'A'
            lastSource, lastLine = id - 1, originalLine
        else lines[i] = '' end
    end
    map.mappings = table.concat(lines, ';')
    return map
end

local cache = setmetatable({}, {__mode = 'k'})
local function array(value, label, itemKind)
    assert(type(value) == 'table', 'Invalid source map: ' .. label .. ' must be an array')
    local count = 0
    for index, item in pairs(value) do
        assert(type(index) == 'number' and index >= 1 and index == math.floor(index),
            'Invalid source map: ' .. label .. ' must be an array')
        count = count + 1
        assert(type(item) == itemKind or (label == 'sourcesContent' and item == Json.null),
            'Invalid source map: invalid ' .. label .. ' entry')
    end
    assert(count == #value, 'Invalid source map: ' .. label .. ' must not be sparse')
end

local function validate(map)
    assert(type(map) == 'table' and map.version == 3, 'Invalid source map: expected version 3')
    assert(type(map.sources) == 'table' and type(map.names) == 'table' and type(map.mappings) == 'string',
        'Invalid source map: expected sources, names and mappings')
    array(map.sources, 'sources', 'string')
    array(map.names, 'names', 'string')
    if map.file ~= nil then assert(type(map.file) == 'string', 'Invalid source map: file must be a string') end
    if map.sourceRoot ~= nil then assert(type(map.sourceRoot) == 'string', 'Invalid source map: sourceRoot must be a string') end
    if map.sourcesContent ~= nil then
        assert(type(map.sourcesContent) == 'table' and #map.sourcesContent == #map.sources, 'Invalid source map: sourcesContent must match sources')
        array(map.sourcesContent, 'sourcesContent', 'string')
    end
    local result, sourceIndex, originalLine, originalColumn, nameIndex = {}, 0, 0, 0, 0
    local lineNumber = 0
    for line in (map.mappings .. ';'):gmatch('(.-);') do
        lineNumber = lineNumber + 1
        local generatedColumn = 0
        if line ~= '' then
            for segment in (line .. ','):gmatch('(.-),') do
                local fields = decodeSegment(segment)
                assert(fields[1] >= 0, 'Invalid source map: generated columns must be ordered')
                generatedColumn = generatedColumn + fields[1]
                if #fields > 1 then
                    sourceIndex = sourceIndex + fields[2]
                    originalLine = originalLine + fields[3]
                    originalColumn = originalColumn + fields[4]
                    assert(sourceIndex >= 0 and sourceIndex < #map.sources and originalLine >= 0 and originalColumn >= 0,
                        'Invalid source map: mapping references invalid source or position')
                    if #fields == 5 then
                        nameIndex = nameIndex + fields[5]
                        assert(nameIndex >= 0 and nameIndex < #map.names, 'Invalid source map: invalid name index')
                    end
                    if not result[lineNumber] then
                        local content = map.sourcesContent and map.sourcesContent[sourceIndex + 1]
                        result[lineNumber] = {source = map.sources[sourceIndex + 1], line = originalLine + 1,
                            content = content ~= Json.null and content or nil}
                    end
                end
            end
        end
    end
    cache[map] = result
    return map
end

function SourceMap.encode(map)
    validate(map)
    local function copyArray(items)
        local copy = Json.array()
        for i, item in ipairs(items) do copy[i] = item end
        return copy
    end
    local object = {version = map.version, sources = copyArray(map.sources), names = copyArray(map.names),
        mappings = map.mappings, file = map.file, sourceRoot = map.sourceRoot}
    if map.sourcesContent then object.sourcesContent = copyArray(map.sourcesContent) end
    return Json.encode(object)
end

function SourceMap.decode(text)
    local map = Json.decode(text)
    assert(type(map) == 'table' and Json.isArray(map.sources) and Json.isArray(map.names) and
        (map.sourcesContent == nil or Json.isArray(map.sourcesContent)),
        'Invalid source map: sources, names and sourcesContent must be JSON arrays')
    return validate(map)
end

function SourceMap.lookup(map, generatedLine)
    if not cache[map] then validate(map) end
    return cache[map][generatedLine]
end

return SourceMap
`,"prometheus.source":`-- Source provenance is separate from binding/scope metadata.
local Ast = require('prometheus.ast')
local Source = {}
local counters = {}

function Source.new(path, content, internal)
    return {path = path or 'Anonymous Script', content = content, internal = internal == true}
end

function Source.internal(label, content)
    label = label or 'snippet'
    counters[label] = (counters[label] or 0) + 1
    return Source.new('prometheus-internal://' .. label .. '/' .. counters[label], content, true)
end

function Source.generated(label)
    local source = Source.internal(label, '-- Generated ' .. label .. ' code\\n')
    return {source = source, startLine = 1, startColumn = 1, endLine = 1,
        endColumn = 1, startOffset = 0, endOffset = 0}
end

local fields = {'body', 'statements', 'lhs', 'rhs', 'args', 'expressions', 'entries',
    'key', 'value', 'base', 'index', 'condition', 'true_value', 'false_value',
    'elseifs', 'elsebody', 'initialValue', 'finalValue', 'incrementBy', 'target'}

-- Walk only syntax edges: symbols, scopes, loop backreferences and cached
-- analysis are intentionally excluded. Also descend through elseif records.
function Source.walk(root, callback)
    local seen = {}
    local function walk(node)
        if type(node) ~= 'table' or seen[node] then return end
        seen[node] = true
        if Ast.AstKind[node.kind] then callback(node) end
        for _, field in ipairs(fields) do walk(node[field]) end
        for _, child in ipairs(node) do walk(child) end
    end
    walk(root)
end

function Source.fill(node, span)
    if span then
        Source.walk(node, function(child)
            if not child.sourceSpan then child.sourceSpan = span end
        end)
    end
    return node
end

function Source.inherit(node, original)
    return Source.fill(node, original and original.sourceSpan)
end

function Source.sameLine(a, b)
    return a and b and a.source == b.source and a.startLine == b.startLine
end

return Source
`,"prometheus.randomStrings":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- randomStrings.lua
--
-- This Script provides a library for generating random strings

local Ast = require("prometheus.ast")
local utils = require("prometheus.util")
local charset = utils.chararray("qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM1234567890")

local function randomString(wordsOrLen)
	if type(wordsOrLen) == "table" then
		return wordsOrLen[math.random(1, #wordsOrLen)];
	end

	wordsOrLen = wordsOrLen or math.random(2, 15);
	if wordsOrLen > 0 then
		return randomString(wordsOrLen - 1) .. charset[math.random(1, #charset)]
	else
		return ""
	end
end

local function randomStringNode(wordsOrLen)
	return Ast.StringExpression(randomString(wordsOrLen))
end

return {
	randomString = randomString,
	randomStringNode = randomStringNode,
}
`,"prometheus.randomLiterals":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- randomLiterals.lua
--
-- This Script provides a library for creating random literals

local Ast = require("prometheus.ast");
local RandomStrings = require("prometheus.randomStrings");

local RandomLiterals = {};

local function callNameGenerator(generatorFunction, ...)
	if(type(generatorFunction) == "table") then
		generatorFunction = generatorFunction.generateName;
	end
	return generatorFunction(...);
end

function RandomLiterals.String(pipeline)
    return Ast.StringExpression(callNameGenerator(pipeline.namegenerator, math.random(1, 4096)));
end

function RandomLiterals.Dictionary()
    return RandomStrings.randomStringNode(true);
end

function RandomLiterals.Number()
    return Ast.NumberExpression(math.random(-8388608, 8388607));
end

function RandomLiterals.Any(pipeline)
    local type = math.random(1, 3);
    if type == 1 then
        return RandomLiterals.String(pipeline);
    elseif type == 2 then
        return RandomLiterals.Number();
    elseif type == 3 then
        return RandomLiterals.Dictionary();
    end
end


return RandomLiterals;`,"prometheus.pipeline":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- pipeline.lua
--
-- This Script provides a configurable obfuscation pipeline that can obfuscate code using different modules
-- These modules can simply be added to the pipeline.

local Enums = require("prometheus.enums");
local util = require("prometheus.util");
local Parser = require("prometheus.parser");
local analyzeBindings = require("prometheus.bindinganalysis");
local renameVariables = require("prometheus.names");
local Unparser = require("prometheus.unparser");
local logger = require("logger");
local Source = require("prometheus.source");

local NameGenerators = require("prometheus.namegenerators");

local Steps = require("prometheus.steps");
local LuaVersion = Enums.LuaVersion;

-- On Windows, os.clock can be used. On other systems, os.time must be used for benchmarking.
local isWindows = package and package.config and type(package.config) == "string" and package.config:sub(1,1) == "\\\\";
local function gettime()
	if isWindows then
		return os.clock();
	else
		return os.time();
	end
end

local Pipeline = {
	NameGenerators = NameGenerators;
	Steps = Steps;
	DefaultSettings = {
		LuaVersion = LuaVersion.LuaU; -- The Lua Version to use for the Tokenizer, Parser and Unparser
		PrettyPrint = false; -- Note that Pretty Print is currently not producing Pretty results
		SourceMap = false;
		SourceMapIncludeSources = true;
		Seed = 0; -- The Seed. 0 or below uses the current time as a seed
		VarNamePrefix = ""; -- The Prefix that every variable will start with
	}
}


function Pipeline:new(settings)
	local luaVersion = settings.luaVersion or settings.LuaVersion or Pipeline.DefaultSettings.LuaVersion;
	local conventions = Enums.Conventions[luaVersion];
	if(not conventions) then
		logger:error("The Lua Version \\"" .. luaVersion
			.. "\\" is not recognized by the Tokenizer! Please use one of the following: \\"" .. table.concat(util.keys(Enums.Conventions), "\\",\\"") .. "\\"");
	end

	local prettyPrint = settings.PrettyPrint or Pipeline.DefaultSettings.PrettyPrint;
	local prefix = settings.VarNamePrefix or Pipeline.DefaultSettings.VarNamePrefix;
	local seed = settings.Seed or 0;

	local pipeline = {
		LuaVersion = luaVersion;
		PrettyPrint = prettyPrint;
		SourceMap = settings.SourceMap == true;
		SourceMapIncludeSources = settings.SourceMapIncludeSources ~= false;
		VarNamePrefix = prefix;
		Seed = seed;
		parser = Parser:new({
			LuaVersion = luaVersion;
		});
		unparser = Unparser:new({
			LuaVersion = luaVersion;
			PrettyPrint = prettyPrint;
			SourceMap = settings.SourceMap == true;
			SourceMapIncludeSources = settings.SourceMapIncludeSources ~= false;
			Highlight = settings.Highlight;
		});
		namegenerator = Pipeline.NameGenerators.MangledShuffled;
		conventions = conventions;
		steps = {};
	}

	setmetatable(pipeline, self);
	self.__index = self;

	return pipeline;
end

function Pipeline:fromConfig(config)
	config = config or {};
	local pipeline = Pipeline:new({
		LuaVersion = config.LuaVersion or LuaVersion.Lua51;
		PrettyPrint = config.PrettyPrint or false;
		SourceMap = config.SourceMap == true;
		SourceMapIncludeSources = config.SourceMapIncludeSources ~= false;
		VarNamePrefix = config.VarNamePrefix or "";
		Seed = config.Seed or 0;
	});

	pipeline:setNameGenerator(config.NameGenerator or "MangledShuffled")

	-- Add all Steps defined in Config
	local steps = config.Steps or {};
	for i, step in ipairs(steps) do
		if type(step.Name) ~= "string" then
			logger:error("Step.Name must be a String");
		end
		local constructor = pipeline.Steps[step.Name];
		if not constructor then
			logger:error(string.format("The Step \\"%s\\" was not found!", step.Name));
		end
		pipeline:addStep(constructor:new(step.Settings or {}));
	end

	return pipeline;
end

function Pipeline:addStep(step)
	table.insert(self.steps, step);
end

function Pipeline:resetSteps(_)
	self.steps = {};
end

function Pipeline:getSteps()
	return self.steps;
end

function Pipeline:setOption(name, _)
	assert(false, "TODO");
	if(Pipeline.DefaultSettings[name] ~= nil) then

	else
		logger:error(string.format("\\"%s\\" is not a valid setting"));
	end
end

function Pipeline:setLuaVersion(luaVersion)
	local conventions = Enums.Conventions[luaVersion];
	if(not conventions) then
		logger:error("The Lua Version \\"" .. luaVersion
			.. "\\" is not recognized by the Tokenizer! Please use one of the following: \\"" .. table.concat(util.keys(Enums.Conventions), "\\",\\"") .. "\\"");
	end

	self.parser = Parser:new({
		luaVersion = luaVersion;
	});
	self.unparser = Unparser:new({
		LuaVersion = luaVersion;
		PrettyPrint = self.PrettyPrint;
		SourceMap = self.SourceMap;
		SourceMapIncludeSources = self.SourceMapIncludeSources;
	});
	self.conventions = conventions;
end

function Pipeline:getLuaVersion()
	return self.luaVersion;
end

function Pipeline:setNameGenerator(nameGenerator)
	if(type(nameGenerator) == "string") then
		nameGenerator = Pipeline.NameGenerators[nameGenerator];
	end

	if(type(nameGenerator) == "function" or type(nameGenerator) == "table") then
		self.namegenerator = nameGenerator;
		return;
	else
		logger:error("The Argument to Pipeline:setNameGenerator must be a valid NameGenerator function or function name e.g: \\"mangled\\"")
	end
end

function Pipeline:apply(code, filename)
	local startTime = gettime();
	filename = filename or "Anonymous Script";
	logger:info(string.format("Applying Obfuscation Pipeline to %s ...", filename));

	-- Seed the Random Generator
	if(self.Seed > 0) then
		math.randomseed(self.Seed);
	else
		--> use secure random number generator
		local success, seed = pcall(function()
			if not io or not io.popen then
				error("io.popen is unavailable")
			end
			local handle = io.popen("openssl rand -hex 12")
			if not handle then
				error("Failed to execute openssl")
			end
			local seedStr = handle:read("*a")
			local ok = handle:close()
			if ok == false or ok == nil then
				error("openssl command failed")
			end
			if not seedStr then
				error("Failed to read from openssl")
			end
			seedStr = seedStr:gsub("%s+", "")
			if #seedStr ~= 24 or not seedStr:match("^%x+$") then
				error("Invalid openssl output")
			end

			local seedNum = 0;

			--> NOTE: accumulate modulo 2147483647 so it fits in signed 32-bit integer without double overflow
			for i = 1, #seedStr do
				local char = seedStr:sub(i, i):lower()
				local digit = char:match("%d") and (char:byte() - 48) or (char:byte() - 87)
				seedNum = (seedNum * 16 + digit) % 2147483647
			end

			if seedNum == 0 then
				seedNum = 1
			end

			return seedNum
		end)

		if success then
			math.randomseed(seed)
		else
			logger:warn("OpenSSL is unavailable. Falling back to unix time.");
			local now = (os and os.time) and os.time() or 1
			local clock = (os and os.clock) and math.floor(os.clock() * 1000000) or 0
			local fallback = (now + clock) % 2147483647
			if fallback == 0 then
				fallback = 1
			end
			math.randomseed(fallback)
		end
	end

	logger:info("Parsing ...");
	local parserStartTime = gettime();

	local sourceLen = string.len(code);
	local ast = self.parser:parse(code, filename);

	local parserTimeDiff = gettime() - parserStartTime;
	logger:info(string.format("Parsing Done in %.2f seconds", parserTimeDiff));

	-- User Defined Steps
	for i, step in ipairs(self.steps) do
		local stepStartTime = gettime();
		logger:info(string.format("Applying Step \\"%s\\" ...", step.Name or "Unnamed"));
		local newAst = step:apply(ast, self);
		if type(newAst) == "table" then
			ast = newAst;
		end
		Source.fill(ast, Source.generated(step.Name or 'step'));
		analyzeBindings(ast);
		logger:info(string.format("Step \\"%s\\" Done in %.2f seconds", step.Name or "Unnamed", gettime() - stepStartTime));
	end

	-- Rename Variables Step
	self:renameVariables(ast);

	local map;
	code, map = self:unparse(ast);

	local timeDiff = gettime() - startTime;
	logger:info(string.format("Obfuscation Done in %.2f seconds", timeDiff));

	logger:info(string.format("Generated Code size is %.2f%% of the Source Code size", (string.len(code) / sourceLen)*100))

	return code, map;
end

function Pipeline:unparse(ast)
	local startTime = gettime();
	logger:info("Generating Code ...");

	-- Options can be changed directly by existing programmatic consumers.
	self.unparser.sourceMap = self.SourceMap;
	self.unparser.includeSources = self.SourceMapIncludeSources;
	self.unparser.prettyPrint = self.PrettyPrint;
	local unparsed, map = self.unparser:unparse(ast);

	local timeDiff = gettime() - startTime;
	logger:info(string.format("Code Generation Done in %.2f seconds", timeDiff));

	return unparsed, map;
end

function Pipeline:renameVariables(ast)
	analyzeBindings(ast);
	local startTime = gettime();
	logger:info("Renaming Variables ...");


	local generatorFunction = self.namegenerator or Pipeline.NameGenerators.mangled;
	if(type(generatorFunction) == "table") then
		if (type(generatorFunction.prepare) == "function") then
			generatorFunction.prepare(ast);
		end
		generatorFunction = generatorFunction.generateName;
	end

	if not self.unparser:isValidIdentifier(self.VarNamePrefix) and #self.VarNamePrefix ~= 0 then
		logger:error(string.format("The Prefix \\"%s\\" is not a valid Identifier in %s", self.VarNamePrefix, self.LuaVersion));
	end

	renameVariables(ast, {
		Keywords = self.conventions.Keywords;
		generateName = generatorFunction;
		prefix = self.VarNamePrefix;
	});

	local timeDiff = gettime() - startTime;
	logger:info(string.format("Renaming Done in %.2f seconds", timeDiff));
end

return Pipeline;
`,"prometheus.parser":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- parser.lua
-- Overview:
-- This Script provides a class for parsing of lua code.
-- This Parser is Capable of parsing LuaU and Lua5.1
--
-- Note that when parsing LuaU "continue" is treated as a Keyword, so no variable may be named "continue" even though this would be valid in LuaU
--
-- Settings Object:
-- luaVersion : The LuaVersion of the Script - Currently Supported : Lua51 and LuaU
-- AllowInternalIdentifiers : Skip reserved-prefix warnings for generated code (default false)
--

local Tokenizer = require("prometheus.tokenizer");
local Enums = require("prometheus.enums");
local util = require("prometheus.util");
local Ast = require("prometheus.ast");
local analyzeBindings = require("prometheus.bindinganalysis");
local logger = require("logger");
local Source = require("prometheus.source");

local AstKind = Ast.AstKind;

local LuaVersion = Enums.LuaVersion;
local lookupify = util.lookupify;

local TokenKind = Tokenizer.TokenKind;
local unpack = unpack or table.unpack

-- Transient parser name environments never become part of the AST.
local Bindings = {};
Bindings.__index = Bindings;
function Bindings:new(parent)
	return setmetatable({parent = parent, names = {}}, self);
end
function Bindings:create(name, token)
	if self.names[name] and token then
		logger:warn("Warning at Position " .. tostring(token.line) .. ":" .. tostring(token.linePos)
			.. ', the variable "' .. name .. '" is already defined in that scope');
	end
	return Ast.LocalSymbol(name);
end
function Bindings:enable(symbol)
	self.names[symbol.name] = symbol;
end
function Bindings:declare(name, token)
	local symbol = self:create(name, token);
	self:enable(symbol);
	return symbol;
end
function Bindings:resolve(name)
	local symbol = self.names[name];
	if not symbol and self.parent then return self.parent:resolve(name); end
	return symbol and Ast.VariableExpression(symbol) or Ast.GlobalVariableExpression(name);
end

local Parser = {};

local ASSIGNMENT_NO_WARN_LOOKUP = lookupify{
	AstKind.NilExpression,
	AstKind.FunctionCallExpression,
	AstKind.PassSelfFunctionCallExpression,
	AstKind.VarargExpression
};

local CALLABLE_PREFIX_EXPRESSION_LOOKUP = lookupify{
	AstKind.VariableExpression,
	AstKind.GlobalVariableExpression,
	AstKind.IndexExpression,
	AstKind.FunctionCallExpression,
	AstKind.PassSelfFunctionCallExpression
};

local function generateError(self, message)
	local token;
	if(self.index > self.length) then
		token = self.tokens[self.length];
	elseif(self.index < 1) then
		return "Parsing Error at Position 0:0, " .. message;
	else
		token = self.tokens[self.index];
	end

	return "Parsing Error at Position " .. tostring(token.line) .. ":" .. tostring(token.linePos) .. ", " .. message;
end

local function generateWarning(token, message)
	return "Warning at Position " .. tostring(token.line) .. ":" .. tostring(token.linePos) .. ", " .. message;
end

local function sourceSpan(self, startOffset, endOffset)
	local startLine, startColumn = self.tokenizer:getPosition(startOffset)
	local endLine, endColumn = self.tokenizer:getPosition(endOffset)
	return {
		source = self.sourceRecord,
		startLine = startLine,
		startColumn = startColumn,
		endLine = endLine,
		endColumn = endColumn,
		startOffset = startOffset,
		endOffset = endOffset,
	}
end

local function tokenSpan(self, token)
	if token then return sourceSpan(self, token.startPos, token.endPos) end
end

local function parserRangeSpan(self, firstIndex, lastIndex)
	local first = self.tokens[firstIndex]
	local last = self.tokens[lastIndex]
	local startOffset = first and first.startPos or self.tokenizer.length
	local endOffset = last and last.endPos or startOffset
	if lastIndex < firstIndex then endOffset = startOffset end
	return sourceSpan(self, startOffset, endOffset)
end

local function combinedSpan(self, left, right)
	local a = left and left.sourceSpan
	local b = right and right.sourceSpan
	if a and b then
		return sourceSpan(self, math.min(a.startOffset, b.startOffset), math.max(a.endOffset, b.endOffset))
	elseif a then
		return a
	elseif b then
		return b
	end
end

local function markCombined(self, node, left, right)
	local span = combinedSpan(self, left, right)
	if span then node.sourceSpan = span end
	return node
end

local function markThrough(self, node, left, lastToken)
	local leftSpan = left and left.sourceSpan
	local startOffset = leftSpan and leftSpan.startOffset or (lastToken and lastToken.startPos) or 0
	local endOffset = lastToken and lastToken.endPos or startOffset
	node.sourceSpan = sourceSpan(self, startOffset, endOffset)
	return node
end

function Parser:new(settings)
	local luaVersion = (settings and (settings.luaVersion or settings.LuaVersion)) or LuaVersion.LuaU;
	local parser = {
		luaVersion = luaVersion,
		tokenizer = Tokenizer:new({
			luaVersion = luaVersion,
			AllowInternalIdentifiers = settings and settings.AllowInternalIdentifiers == true,
		}),
		tokens = {};
		length = 0;
		index = 0;
	};

	setmetatable(parser, self);
	self.__index = self;

	return parser;
end

-- Function to peek the n'th token
local function peek(self, n)
	n = n or 0;
	local i = self.index + n + 1;
	if i > self.length then
		return Tokenizer.EOF_TOKEN;
	end
	return self.tokens[i];
end

-- Function to get the next Token
local function get(self)
	local i = self.index + 1;
	if i > self.length then
		error(generateError(self, "Unexpected end of Input"));
	end
	self.index = self.index + 1;
	local tk = self.tokens[i];

	return tk;
end

local function is(self, kind, sourceOrN, n)
	local token = peek(self, n);

	local source = nil;
	if(type(sourceOrN) == "string") then
		source = sourceOrN;
	else
		n = sourceOrN;
	end
	n = n or 0;

	if(token.kind == kind) then
		if(source == nil or token.source == source) then
			return true;
		end
	end

	return false;
end

local function consume(self, kind, source)
	if(is(self, kind, source)) then
		self.index = self.index + 1;
		return true;
	end
	return false;
end

local function expect(self, kind, source)
	if(is(self, kind, source, 0)) then
		return get(self);
	end

	local token = peek(self);
	if self.disableLog then error() end
	if(source) then
		logger:error(generateError(self, string.format("unexpected token <%s> \\"%s\\", expected <%s> \\"%s\\"", token.kind, token.source, kind, source)));
	else
		logger:error(generateError(self, string.format("unexpected token <%s> \\"%s\\", expected <%s>", token.kind, token.source, kind)));
	end
end

-- Parse the given code to an Abstract Syntax Tree
function Parser:parse(code, source)
	local previousDisableLog = self.disableLog
	self.tokenizer:reset()
	self.tokens = {}
	self.index = 0
	self.length = 0
	if type(source) == "string" then
		self.sourceRecord = Source.new(source, code)
	elseif type(source) == "table" then
		self.sourceRecord = source
	else
		self.sourceRecord = Source.internal("snippet", code)
	end

	local ok, ast = pcall(function()
		self.tokenizer:append(code)
		self.tokens = self.tokenizer:scanAll()
		self.length = #self.tokens

		-- Begin transient name lookup at the chunk boundary
		local globalScope = Bindings:new()
		local parsedAst = Ast.TopNode(self:block(globalScope, false))
		-- File Must be Over when Top Node is Fully Parsed
		expect(self, TokenKind.Eof)

		-- The top node covers the complete input, including leading and trailing
		-- whitespace. All child nodes retain their narrower parser spans.
		Source.fill(parsedAst, sourceSpan(self, 0, #code))
		-- Keep direct Parser consumers on the same analyzed AST path as the pipeline.
		analyzeBindings(parsedAst)
		return parsedAst
	end)

	-- Always clear scanner/parser state so a failed parse does not poison reuse.
	self.tokenizer:reset()
	self.tokens = {}
	self.index = 0
	self.length = 0
	self.disableLog = previousDisableLog
	self.sourceRecord = nil
	if not ok then error(ast, 0) end
	return ast
end

-- Parse a Code Block
function Parser:block(parentScope, currentLoop, scope)
	scope = scope or Bindings:new(parentScope);
	local statements = {};

	repeat
		local statement, isTerminatingStatement = self:statement(scope, currentLoop);
		table.insert(statements, statement);
	until isTerminatingStatement or not statement

	-- Consume Eventual Semicolon after terminating return, break or continue
	consume(self, TokenKind.Symbol, ";");

	return Ast.Block(statements);
end

function Parser:statement(scope, currentLoop)
	-- Skip all semicolons before next real statement
	-- NOP statements are therefore ignored
	while(consume(self, TokenKind.Symbol, ";")) do

	end

	-- Break Statement - only valid inside of Loops
	if(consume(self, TokenKind.Keyword, "break")) then
		if(not currentLoop) then
			if self.disableLog then error() end;
			logger:error(generateError(self, "the break Statement is only valid inside of loops"));
		end
		-- Return true as Second value because break must be the last Statement in a block
		return Ast.BreakStatement(currentLoop), true;
	end

	-- Continue Statement - only valid inside of Loops - only valid in LuaU
	if(self.luaVersion == LuaVersion.LuaU and consume(self, TokenKind.Keyword, "continue")) then
		if(not currentLoop) then
			if self.disableLog then error() end;
			logger:error(generateError(self, "the continue Statement is only valid inside of loops"));
		end
		-- Return true as Second value because continue must be the last Statement in a block
		return Ast.ContinueStatement(currentLoop), true;
	end

	-- do ... end Statement
	if(consume(self, TokenKind.Keyword, "do")) then
		local body = self:block(scope, currentLoop);
		expect(self, TokenKind.Keyword, "end");
		return Ast.DoStatement(body);
	end

	-- While Statement
	if(consume(self, TokenKind.Keyword, "while")) then
		local condition = self:expression(scope);
		expect(self, TokenKind.Keyword, "do");
		local stat = Ast.WhileStatement(nil, condition);
		stat.body = self:block(scope, stat);
		expect(self, TokenKind.Keyword, "end");
		return stat;
	end

	-- Repeat Statement
	if(consume(self, TokenKind.Keyword, "repeat")) then
		local repeatScope = Bindings:new(scope);
		local stat = Ast.RepeatStatement(nil, nil);
		stat.body = self:block(nil, stat, repeatScope);
		expect(self, TokenKind.Keyword, "until");
		stat.condition = self:expression(repeatScope);
		return stat;
	end

	-- Return Statement
	if(consume(self, TokenKind.Keyword, "return")) then
		local args = {};
		if(not is(self, TokenKind.Keyword, "end") and not is(self, TokenKind.Keyword, "elseif") and not is(self, TokenKind.Keyword, "else") and not is(self, TokenKind.Symbol, ";") and not is(self, TokenKind.Eof)) then
			args = self:exprList(scope);
		end
		-- Return true as Second value because return must be the last Statement in a block
		return Ast.ReturnStatement(args), true;
	end

	-- If Statement
	if(consume(self, TokenKind.Keyword, "if")) then
		local condition = self:expression(scope);
		expect(self, TokenKind.Keyword, "then");
		local body = self:block(scope, currentLoop);

		local elseifs = {};
		-- Elseifs
		while(consume(self, TokenKind.Keyword, "elseif")) do
			local condition = self:expression(scope);
			expect(self, TokenKind.Keyword, "then");
			local body = self:block(scope, currentLoop);

			table.insert(elseifs, {
				condition = condition,
				body = body,
			});
		end

		local elsebody = nil;
		-- Else
		if(consume(self, TokenKind.Keyword, "else")) then
			elsebody = self:block(scope, currentLoop);
		end

		expect(self, TokenKind.Keyword, "end");

		return Ast.IfStatement(condition, body, elseifs, elsebody);
	end

	-- Function Declaration
	if(consume(self, TokenKind.Keyword, "function")) then
		-- TODO: Parse Function Declaration Name
		local obj = self:funcName(scope);
		local indices = obj.indices;

		local funcScope = Bindings:new(scope);

		expect(self, TokenKind.Symbol, "(");
		local args = self:functionArgList(funcScope);
		expect(self, TokenKind.Symbol, ")");

		if(obj.passSelf) then
			local symbol = funcScope:declare("self", obj.token);
			local selfArgument = Ast.VariableExpression(symbol)
			selfArgument.sourceSpan = tokenSpan(self, obj.token)
			table.insert(args, 1, selfArgument);
		end

		local body = self:block(nil, false, funcScope);
		expect(self, TokenKind.Keyword, "end");

		return Ast.FunctionDeclaration(obj.target, indices, args, body);
	end

	-- Local Function or Variable Declaration
	if(consume(self, TokenKind.Keyword, "local")) then
		-- Local Function Declaration
		if(consume(self, TokenKind.Keyword, "function")) then
			local ident = expect(self, TokenKind.Ident);
			local name = ident.value;

			local symbol = scope:declare(name, ident);
			local funcScope = Bindings:new(scope);

			expect(self, TokenKind.Symbol, "(");
			local args = self:functionArgList(funcScope);
			expect(self, TokenKind.Symbol, ")");

			local body = self:block(nil, false, funcScope);
			expect(self, TokenKind.Keyword, "end");

			return Ast.LocalFunctionDeclaration(symbol, args, body);
		end

		-- Local Variable Declaration
		local symbols = self:nameList(scope);
		local expressions = {};
		if(consume(self, TokenKind.Symbol, "=")) then
			expressions = self:exprList(scope);
		end

		-- Variables can only be reffered to in the next statement, so the symbol's are enabled after the expressions have been parsed
		self:enableNameList(scope, symbols);

		if(#expressions > #symbols) then
			logger:warn(generateWarning(peek(self, -1), string.format("assigning %d values to %d variable" .. ((#symbols > 1 and "s") or ""), #expressions, #symbols)));
		elseif(#symbols > #expressions and #expressions > 0 and not ASSIGNMENT_NO_WARN_LOOKUP[expressions[#expressions].kind]) then
			logger:warn(generateWarning(peek(self, -1), string.format("assigning %d value" .. ((#expressions > 1 and "s") or "") ..
				" to %d variables initializes extra variables with nil, add a nil value to silence", #expressions, #symbols)));
		end
		return Ast.LocalVariableDeclaration(symbols, expressions);
	end

	-- For Statement
	if(consume(self, TokenKind.Keyword, "for")) then
		local forToken = self.tokens[self.index]
		-- Normal for Statement
		if(is(self, TokenKind.Symbol, "=", 1)) then
			local forScope = Bindings:new(scope);

			local ident = expect(self, TokenKind.Ident);
			local symbol = forScope:create(ident.value, ident);

			expect(self, TokenKind.Symbol, "=");
			local initialValue = self:expression(scope);

			expect(self, TokenKind.Symbol, ",");
			local finalValue = self:expression(scope);
			local incrementBy = Ast.NumberExpression(1);
			incrementBy.sourceSpan = tokenSpan(self, forToken)
			if(consume(self, TokenKind.Symbol, ",")) then
				incrementBy = self:expression(scope);
			end

			local stat = Ast.ForStatement(symbol, initialValue, finalValue, incrementBy, nil);
			forScope:enable(symbol);
			expect(self, TokenKind.Keyword, "do");
			stat.body = self:block(nil, stat, forScope);
			expect(self, TokenKind.Keyword, "end");
			return stat;
		end

		-- For ... in ... statement
		local forScope = Bindings:new(scope);

		local symbols = self:nameList(forScope);
		expect(self, TokenKind.Keyword, "in");
		local expressions = self:exprList(scope);
		-- Enable Ids after Expression Parsing so that code like this works:
		--	local z = {10,20}
		--	for y,z in ipairs(z) do
		--		print(y, z);
		-- 	end
		self:enableNameList(forScope, symbols);
		expect(self, TokenKind.Keyword, "do");
		local stat = Ast.ForInStatement(symbols, expressions, nil);
		stat.body = self:block(nil, stat, forScope);
		expect(self, TokenKind.Keyword, "end");

		return stat;
	end

	local expr = self:primaryExpression(scope);
	-- Variable Assignment or Function Call
	if expr then
		-- Function Call Statement
		if(expr.kind == AstKind.FunctionCallExpression) then
			return Ast.FunctionCallStatement(expr.base, expr.args);
		end

		-- Function Call Statement passing self
		if(expr.kind == AstKind.PassSelfFunctionCallExpression) then
			return Ast.PassSelfFunctionCallStatement(expr.base, expr.passSelfFunctionName, expr.args);
		end

		-- Variable Assignment
		if(expr.kind == AstKind.IndexExpression or expr.kind == AstKind.VariableExpression or expr.kind == AstKind.GlobalVariableExpression) then
			if(expr.kind == AstKind.IndexExpression) then
				expr.kind = AstKind.AssignmentIndexing
			end
			if(expr.kind == AstKind.VariableExpression) then
				expr.kind = AstKind.AssignmentVariable
			elseif(expr.kind == AstKind.GlobalVariableExpression) then
				expr.kind = AstKind.AssignmentGlobalVariable
			end

			if(self.luaVersion == LuaVersion.LuaU) then
				-- LuaU Compound Assignment
				if(consume(self, TokenKind.Symbol, "+=")) then
					local rhs = self:expression(scope);
					return Ast.CompoundAddStatement(expr, rhs);
				end

				if(consume(self, TokenKind.Symbol, "-=")) then
					local rhs = self:expression(scope);
					return Ast.CompoundSubStatement(expr, rhs);
				end

				if(consume(self, TokenKind.Symbol, "*=")) then
					local rhs = self:expression(scope);
					return Ast.CompoundMulStatement(expr, rhs);
				end

				if(consume(self, TokenKind.Symbol, "/=")) then
					local rhs = self:expression(scope);
					return Ast.CompoundDivStatement(expr, rhs);
				end

				if(consume(self, TokenKind.Symbol, "%=")) then
					local rhs = self:expression(scope);
					return Ast.CompoundModStatement(expr, rhs);
				end

				if(consume(self, TokenKind.Symbol, "^=")) then
					local rhs = self:expression(scope);
					return Ast.CompoundPowStatement(expr, rhs);
				end

				if(consume(self, TokenKind.Symbol, "..=")) then
					local rhs = self:expression(scope);
					return Ast.CompoundConcatStatement(expr, rhs);
				end
			end

			local lhs = {
				expr
			}

			while consume(self, TokenKind.Symbol, ",") do
				expr = self:primaryExpression(scope);

				if(not expr) then
					if self.disableLog then error() end;
					logger:error(generateError(self, string.format("expected a valid assignment statement lhs part but got nil")));
				end

				if(expr.kind == AstKind.IndexExpression or expr.kind == AstKind.VariableExpression or expr.kind == AstKind.GlobalVariableExpression) then
					if(expr.kind == AstKind.IndexExpression) then
						expr.kind = AstKind.AssignmentIndexing
					end
					if(expr.kind == AstKind.VariableExpression) then
						expr.kind = AstKind.AssignmentVariable
					elseif(expr.kind == AstKind.GlobalVariableExpression) then
						expr.kind = AstKind.AssignmentGlobalVariable
					end
					table.insert(lhs, expr);
				else
					if self.disableLog then error() end;
					logger:error(generateError(self, string.format("expected a valid assignment statement lhs part but got <%s>", expr.kind)));
				end
			end

			expect(self, TokenKind.Symbol, "=");

			local rhs = self:exprList(scope);

			return Ast.AssignmentStatement(lhs, rhs);
		end

		if self.disableLog then error() end;
		logger:error(generateError(self, "expressions are not valid statements!"));
	end

	return nil;
end

function Parser:primaryExpression(scope)
	local i = self.index;
	local s = self;
	local previousDisableLog = self.disableLog
	self.disableLog = true;
	local status, val = pcall(self.expressionFunctionCall, self, scope);
	self.disableLog = previousDisableLog;
	if(status) then
		return val;
	else
		self.index = i;
		return nil;
	end
end

-- List of expressions Seperated by a comma
function Parser:exprList(scope)
	local expressions = {
		self:expression(scope)
	};
	while(consume(self, TokenKind.Symbol, ",")) do
		table.insert(expressions, self:expression(scope));
	end
	return expressions;
end

-- list of local variable names
function Parser:nameList(scope)
	local symbols = {};

	local ident = expect(self, TokenKind.Ident);
	local symbol = scope:create(ident.value, ident);
	table.insert(symbols, symbol);

	while(consume(self, TokenKind.Symbol, ",")) do
		ident = expect(self, TokenKind.Ident);
		symbol = scope:create(ident.value, ident);
		table.insert(symbols, symbol);
	end

	return symbols;
end

function Parser:enableNameList(scope, list)
	for i, symbol in ipairs(list) do
		scope:enable(symbol);
	end
end


-- function name
function Parser:funcName(scope)
	local ident = expect(self, TokenKind.Ident);
	local baseName = ident.value;

		local target = scope:resolve(baseName);
		target.sourceSpan = tokenSpan(self, ident);

	local indices = {};
	local passSelf = false;
	while(consume(self, TokenKind.Symbol, ".")) do
		table.insert(indices, expect(self, TokenKind.Ident).value);
	end

	if(consume(self, TokenKind.Symbol, ":")) then
		table.insert(indices, expect(self, TokenKind.Ident).value);
		passSelf = true;
	end

	return {
		target = target,
		indices = indices,
		passSelf = passSelf,
		token = ident,
	};
end

-- Expression
function Parser:expression(scope)
	return self:expressionOr(scope);
end

function Parser:expressionOr(scope)
	local lhs = self:expressionAnd(scope);

	if(consume(self, TokenKind.Keyword, "or")) then
		local rhs = self:expressionOr(scope);
		return markCombined(self, Ast.OrExpression(lhs, rhs, true), lhs, rhs);
	end

	return lhs;
end

function Parser:expressionAnd(scope)
	local lhs = self:expressionComparision(scope);

	if(consume(self, TokenKind.Keyword, "and")) then
		local rhs = self:expressionAnd(scope);
		return markCombined(self, Ast.AndExpression(lhs, rhs, true), lhs, rhs);
	end

	return lhs;
end

function Parser:expressionComparision(scope)
	local curr = self:expressionStrCat(scope);
	repeat
		local found = false;
		if(consume(self, TokenKind.Symbol, "<")) then
			local rhs = self:expressionStrCat(scope);
			curr = markCombined(self, Ast.LessThanExpression(curr, rhs, true), curr, rhs);
			found = true;
		end

		if(consume(self, TokenKind.Symbol, ">")) then
			local rhs = self:expressionStrCat(scope);
			curr = markCombined(self, Ast.GreaterThanExpression(curr, rhs, true), curr, rhs);
			found = true;
		end

		if(consume(self, TokenKind.Symbol, "<=")) then
			local rhs = self:expressionStrCat(scope);
			curr = markCombined(self, Ast.LessThanOrEqualsExpression(curr, rhs, true), curr, rhs);
			found = true;
		end

		if(consume(self, TokenKind.Symbol, ">=")) then
			local rhs = self:expressionStrCat(scope);
			curr = markCombined(self, Ast.GreaterThanOrEqualsExpression(curr, rhs, true), curr, rhs);
			found = true;
		end

		if(consume(self, TokenKind.Symbol, "~=")) then
			local rhs = self:expressionStrCat(scope);
			curr = markCombined(self, Ast.NotEqualsExpression(curr, rhs, true), curr, rhs);
			found = true;
		end

		if(consume(self, TokenKind.Symbol, "==")) then
			local rhs = self:expressionStrCat(scope);
			curr = markCombined(self, Ast.EqualsExpression(curr, rhs, true), curr, rhs);
			found = true;
		end
	until not found;

	return curr;
end

function Parser:expressionStrCat(scope)
	local lhs = self:expressionAddSub(scope);

	if(consume(self, TokenKind.Symbol, "..")) then
		local rhs = self:expressionStrCat(scope);
		return markCombined(self, Ast.StrCatExpression(lhs, rhs, true), lhs, rhs);
	end

	return lhs;
end

function Parser:expressionAddSub(scope)
	local curr = self:expressionMulDivMod(scope);

	repeat
		local found = false;
		if(consume(self, TokenKind.Symbol, "+")) then
			local rhs = self:expressionMulDivMod(scope);
			curr = markCombined(self, Ast.AddExpression(curr, rhs, true), curr, rhs);
			found = true;
		end

		if(consume(self, TokenKind.Symbol, "-")) then
			local rhs = self:expressionMulDivMod(scope);
			curr = markCombined(self, Ast.SubExpression(curr, rhs, true), curr, rhs);
			found = true;
		end
	until not found;


	return curr;
end

function Parser:expressionMulDivMod(scope)
	local curr = self:expressionUnary(scope);

	repeat
		local found = false;
		if(consume(self, TokenKind.Symbol, "*")) then
			local rhs = self:expressionUnary(scope);
			curr = markCombined(self, Ast.MulExpression(curr, rhs, true), curr, rhs);
			found = true;
		end

		if(consume(self, TokenKind.Symbol, "/")) then
			local rhs = self:expressionUnary(scope);
			curr = markCombined(self, Ast.DivExpression(curr, rhs, true), curr, rhs);
			found = true;
		end

		if(consume(self, TokenKind.Symbol, "%")) then
			local rhs = self:expressionUnary(scope);
			curr = markCombined(self, Ast.ModExpression(curr, rhs, true), curr, rhs);
			found = true;
		end
	until not found;

	return curr;
end

function Parser:expressionUnary(scope)
	if(consume(self, TokenKind.Keyword, "not")) then
		local rhs = self:expressionUnary(scope);
		return Ast.NotExpression(rhs, true);
	end

	if(consume(self, TokenKind.Symbol, "#")) then
		local rhs = self:expressionUnary(scope);
		return Ast.LenExpression(rhs, true);
	end

	if(consume(self, TokenKind.Symbol, "-")) then
		local rhs = self:expressionUnary(scope);
		return Ast.NegateExpression(rhs, true);
	end

	return self:expressionPow(scope);
end

function Parser:expressionPow(scope)
	local lhs = self:tableOrFunctionLiteral(scope);

	if(consume(self, TokenKind.Symbol, "^")) then
		-- Allow unary operators on the rhs (e.g. 2 ^ #x, 2 ^ -x) while preserving right-associativity. ~ SpinnySpiwal
		local rhs = self:expressionUnary(scope);
		return markCombined(self, Ast.PowExpression(lhs, rhs, true), lhs, rhs);
	end

	return lhs;
end

-- Table Literals and Function Literals cannot directly be called or indexed
function Parser:tableOrFunctionLiteral(scope)

	if(is(self, TokenKind.Symbol, "{")) then
		return self:tableConstructor(scope);
	end

	if(is(self, TokenKind.Keyword, "function")) then
		return self:expressionFunctionLiteral(scope);
	end

	return self:expressionFunctionCall(scope);
end

function Parser:expressionFunctionLiteral(parentScope)
	local scope = Bindings:new(parentScope);

	expect(self, TokenKind.Keyword, "function");

	expect(self, TokenKind.Symbol, "(");
	local args = self:functionArgList(scope);
	expect(self, TokenKind.Symbol, ")");

	local body = self:block(nil, false, scope);
	expect(self, TokenKind.Keyword, "end");

	return Ast.FunctionLiteralExpression(args, body);
end

function Parser:functionArgList(scope)
	local args = {};
	if(consume(self, TokenKind.Symbol, "...")) then
		local arg = Ast.VarargExpression();
		arg.sourceSpan = tokenSpan(self, self.tokens[self.index]);
		table.insert(args, arg);
		return args;
	end

	if(is(self, TokenKind.Ident)) then
		local ident = get(self);
		local name = ident.value;

		local symbol = scope:declare(name, ident);
		local arg = Ast.VariableExpression(symbol);
		arg.sourceSpan = tokenSpan(self, ident);
		table.insert(args, arg);

		while(consume(self, TokenKind.Symbol, ",")) do
			if(consume(self, TokenKind.Symbol, "...")) then
				local arg = Ast.VarargExpression();
				arg.sourceSpan = tokenSpan(self, self.tokens[self.index]);
				table.insert(args, arg);
				return args;
			end

			ident = get(self);
			name = ident.value;

			symbol = scope:declare(name, ident);
			local arg = Ast.VariableExpression(symbol);
			arg.sourceSpan = tokenSpan(self, ident);
			table.insert(args, arg);
		end
	end

	return args;
end

function Parser:expressionFunctionCall(scope, base)
	base = base or self:expressionIndex(scope);

	if(not (base and (CALLABLE_PREFIX_EXPRESSION_LOOKUP[base.kind] or base.isParenthesizedExpression))) then
		return base;
	end

	-- Normal Function Call
	local args = {};
	if(is(self, TokenKind.String)) then
		local stringToken = get(self)
		args = {
			Ast.StringExpression(stringToken.value),
		};
		args[1].sourceSpan = tokenSpan(self, stringToken)
	elseif(is(self, TokenKind.Symbol, "{")) then
		args = {
			self:tableConstructor(scope),
		};
	elseif(consume(self, TokenKind.Symbol, "(")) then
		if(not is(self, TokenKind.Symbol, ")")) then
			args = self:exprList(scope);
		end
		expect(self, TokenKind.Symbol, ")");
	else
		return base;
	end

	local node = markThrough(self, Ast.FunctionCallExpression(base, args), base, self.tokens[self.index]);

	-- the result of a function call can be indexed
	if(is(self, TokenKind.Symbol, ".") or is(self, TokenKind.Symbol, "[") or is(self, TokenKind.Symbol, ":")) then
		return self:expressionIndex(scope, node);
	end

	-- The result of a function call can be a function that is again called
	if(is(self, TokenKind.Symbol, "(") or is(self, TokenKind.Symbol, "{") or is(self, TokenKind.String)) then
		return self:expressionFunctionCall(scope, node);
	end

	return node;
end

function Parser:expressionIndex(scope, base)
	base = base or self:expressionLiteral(scope);

	-- Parse Indexing Expressions
	while(consume(self, TokenKind.Symbol, "[")) do
		local expr = self:expression(scope);
		expect(self, TokenKind.Symbol, "]");
		base = markThrough(self, Ast.IndexExpression(base, expr), base, self.tokens[self.index]);
	end

	-- Parse Indexing Expressions
	while consume(self, TokenKind.Symbol, ".") do
		local ident = expect(self, TokenKind.Ident);
		local key = Ast.StringExpression(ident.value)
		key.sourceSpan = tokenSpan(self, ident)
		base = markThrough(self, Ast.IndexExpression(base, key), base, ident)

		while(consume(self, TokenKind.Symbol, "[")) do
			local expr = self:expression(scope);
			expect(self, TokenKind.Symbol, "]");
			base = markThrough(self, Ast.IndexExpression(base, expr), base, self.tokens[self.index]);
		end
	end

	-- Function Passing self
	if(consume(self, TokenKind.Symbol, ":")) then
		local passSelfFunctionName = expect(self, TokenKind.Ident).value;
		local args = {};
		if(is(self, TokenKind.String)) then
			local stringToken = get(self)
			args = {
				Ast.StringExpression(stringToken.value),
			};
			args[1].sourceSpan = tokenSpan(self, stringToken)
		elseif(is(self, TokenKind.Symbol, "{")) then
			args = {
				self:tableConstructor(scope),
			};
		else
			expect(self, TokenKind.Symbol, "(");
			if(not is(self, TokenKind.Symbol, ")")) then
				args = self:exprList(scope);
			end
			expect(self, TokenKind.Symbol, ")");
		end

		local node = markThrough(self, Ast.PassSelfFunctionCallExpression(base, passSelfFunctionName, args), base, self.tokens[self.index]);

		-- the result of a function call can be indexed
		if(is(self, TokenKind.Symbol, ".") or is(self, TokenKind.Symbol, "[") or is(self, TokenKind.Symbol, ":")) then
			return self:expressionIndex(scope, node);
		end

		-- The result of a function call can be a function that is again called
		if(is(self, TokenKind.Symbol, "(") or is(self, TokenKind.Symbol, "{") or is(self, TokenKind.String)) then
			return self:expressionFunctionCall(scope, node);
		end

		return node
	end

	-- The result of a function call can be a function that is again called
	if(is(self, TokenKind.Symbol, "(") or is(self, TokenKind.Symbol, "{") or is(self, TokenKind.String)) then
		return self:expressionFunctionCall(scope, base);
	end

	return base;
end

function Parser:expressionLiteral(scope)
	-- () expression
	if(is(self, TokenKind.Symbol, "(")) then
		local open = get(self)
		local expr = self:expression(scope);
		local close = expect(self, TokenKind.Symbol, ")");
		if expr then
			expr.isParenthesizedExpression = true;
			expr.sourceSpan = sourceSpan(self, open.startPos, close.endPos)
		end
		return expr;
	end

	-- String Literal
	if(is(self, TokenKind.String)) then
		return Ast.StringExpression(get(self).value);
	end

	-- Number Literal
	if(is(self, TokenKind.Number)) then
		return Ast.NumberExpression(get(self).value);
	end

	-- True Literal
	if(consume(self, TokenKind.Keyword, "true")) then
		return Ast.BooleanExpression(true);
	end

	-- False Literal
	if(consume(self, TokenKind.Keyword, "false")) then
		return Ast.BooleanExpression(false);
	end

	-- Nil Literal
	if(consume(self, TokenKind.Keyword, "nil")) then
		return Ast.NilExpression();
	end

	-- Vararg Literal
	if(consume(self, TokenKind.Symbol, "...")) then
		return Ast.VarargExpression();
	end

	-- Variable
	if(is(self, TokenKind.Ident)) then
		local ident = get(self);
		local name = ident.value;

		return scope:resolve(name);
	end

	-- IfElse
	if(LuaVersion.LuaU) then
		if(consume(self, TokenKind.Keyword, "if")) then
			local condition = self:expression(scope);
			expect(self, TokenKind.Keyword, "then");
			local true_value = self:expression(scope);

			local elseifs = {}
			while(consume(self, TokenKind.Keyword, "elseif")) do
				local elseif_condition = self:expression(scope);
				expect(self, TokenKind.Keyword, "then");
				local elseif_value = self:expression(scope);

				table.insert(elseifs, {
					condition = elseif_condition,
					value = elseif_value
				});
			end

			expect(self, TokenKind.Keyword, "else");
			local false_value = self:expression(scope);

			return Ast.IfElseExpression(condition, true_value, elseifs, false_value);
		end
	end

	if(self.disableLog) then error() end
	logger:error(generateError(self, "Unexpected Token \\"" .. peek(self).source .. "\\". Expected a Expression!"))
end

function Parser:tableConstructor(scope)
	-- TODO: Parse Table Literals
	local entries = {};

	expect(self, TokenKind.Symbol, "{");

	while (not consume(self, TokenKind.Symbol, "}")) do
		local entryStart = self.index + 1
		if(consume(self, TokenKind.Symbol, "[")) then
			local key = self:expression(scope);
			expect(self, TokenKind.Symbol, "]");
			expect(self, TokenKind.Symbol, "=");
			local value = self:expression(scope);
			local entry = Ast.KeyedTableEntry(key, value)
			entry.sourceSpan = parserRangeSpan(self, entryStart, self.index)
			table.insert(entries, entry);
		elseif(is(self, TokenKind.Ident, 0) and is(self, TokenKind.Symbol, "=", 1)) then
			local ident = get(self)
			local key = Ast.StringExpression(ident.value)
			key.sourceSpan = tokenSpan(self, ident)
			expect(self, TokenKind.Symbol, "=");
			local value = self:expression(scope);
			local entry = Ast.KeyedTableEntry(key, value)
			entry.sourceSpan = parserRangeSpan(self, entryStart, self.index)
			table.insert(entries, entry);
		else
			local value = self:expression(scope);
			local entry = Ast.TableEntry(value)
			entry.sourceSpan = parserRangeSpan(self, entryStart, self.index)
			table.insert(entries, entry);
		end


		if (not consume(self, TokenKind.Symbol, ";") and not consume(self, TokenKind.Symbol, ",") and not is(self, TokenKind.Symbol, "}")) then
			if self.disableLog then error() end
			logger:error(generateError(self, "expected a \\";\\" or a \\",\\""));
		end
	end

	return Ast.TableConstructorExpression(entries);
end

-- Fill each parser method's result with the token range consumed by that
-- production. Recursive productions have already attached narrower spans to
-- their children, and explicit operator/call/index spans below preserve the
-- exact range for nodes assembled from multiple productions.
local spanProductions = {
	"block", "statement", "primaryExpression", "exprList",
	"expression", "expressionOr", "expressionAnd", "expressionComparision",
	"expressionStrCat", "expressionAddSub", "expressionMulDivMod",
	"expressionUnary", "expressionPow", "tableOrFunctionLiteral",
	"expressionFunctionLiteral", "expressionFunctionCall", "expressionIndex",
	"expressionLiteral", "tableConstructor",
}

local function wrapSpanProduction(name)
	local production = Parser[name]
	Parser[name] = function(self, ...)
		local firstIndex = self.index + 1
		if name == "statement" then
			while self.tokens[firstIndex]
				and self.tokens[firstIndex].kind == TokenKind.Symbol
				and self.tokens[firstIndex].source == ";" do
				firstIndex = firstIndex + 1
			end
		end
		local result = {production(self, ...)}
		local node = result[1]
		if type(node) == "table" and AstKind[node.kind] and not node.sourceSpan then
			node.sourceSpan = parserRangeSpan(self, firstIndex, self.index)
		end
		return unpack(result)
	end
end

for _, name in ipairs(spanProductions) do
	wrapSpanProduction(name)
end

return Parser
`,"prometheus.names":`-- Allocate spellings from lexical analysis while preserving symbol identities.
local function renameScope(scope, settings)
    if not scope.isGlobal then
        local forbidden = {}
        for _, keyword in pairs(settings.Keywords) do forbidden[keyword] = true end
        for outer, ids in pairs(scope.variablesFromHigherScopes) do
            for id, count in pairs(ids) do
                if count > 0 then forbidden[outer.variables[id]] = true end
            end
        end
        scope.variablesLookup = {}
        local index, prefix = 0, settings.prefix or ''
        for id, symbol in ipairs(scope.symbols) do
            local original, name = symbol.name
            repeat
                local generated = settings.generateName(index, scope, original)
                name = prefix .. (generated or original)
                index = index + 1
            until not forbidden[name]
            symbol.name, scope.variables[id] = name, name
            scope.variablesLookup[name], forbidden[name] = id, true
        end
    end
    for _, child in ipairs(scope.children) do renameScope(child, settings) end
end

return function(ast, settings)
    assert(ast.bindingAnalysis, 'Name allocation requires binding analysis')
    renameScope(ast.globalScope, settings)
end
`,"prometheus.namegenerators":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- namegenerators.lua
--
-- This Script provides a collection of name generators for Prometheus.

return {
	Mangled = require("prometheus.namegenerators.mangled");
	MangledShuffled = require("prometheus.namegenerators.mangled_shuffled");
	Il = require("prometheus.namegenerators.Il");
	Number = require("prometheus.namegenerators.number");
	Confuse = require("prometheus.namegenerators.confuse");
}`,"prometheus.json":`-- Small dependency-free JSON codec for source-map files (Lua 5.1 and Luau).
local util = require('prometheus.util')
local Json = {null = {}}
local arrayMeta = {}
function Json.array(value) return setmetatable(value or {}, arrayMeta) end
function Json.isArray(value) return type(value) == 'table' and getmetatable(value) == arrayMeta end

-- Lua strings can contain arbitrary bytes; JSON strings must contain UTF-8
-- Unicode scalars. Reject overlong sequences, surrogates and code points above
-- U+10FFFF, while leaving valid source text byte-for-byte unchanged.
function Json.isValidUtf8(value)
    if type(value) ~= 'string' then return false end
    local index = value:find('[\\128-\\255]') or #value + 1
    while index <= #value do
        local byte = value:byte(index)
        if byte < 128 then
            index = index + 1
        else
            local length, minimum, maximum = 0, 128, 191
            if byte >= 194 and byte <= 223 then length = 2
            elseif byte >= 224 and byte <= 239 then
                length = 3
                if byte == 224 then minimum = 160 end
                if byte == 237 then maximum = 159 end
            elseif byte >= 240 and byte <= 244 then
                length = 4
                if byte == 240 then minimum = 144 end
                if byte == 244 then maximum = 143 end
            else return false end
            local second = value:byte(index + 1)
            if not second or second < minimum or second > maximum then return false end
            for offset = 2, length - 1 do
                local continuation = value:byte(index + offset)
                if not continuation or continuation < 128 or continuation > 191 then return false end
            end
            index = index + length
        end
    end
    return true
end

local function quote(value)
    assert(Json.isValidUtf8(value), 'Cannot encode JSON string containing invalid UTF-8')
    return '"' .. value:gsub('[%z\\1-\\31\\\\"]', function(char)
        if char == '"' then return '\\\\"' end
        if char == '\\\\' then return '\\\\\\\\' end
        return string.format('\\\\u%04x', char:byte())
    end) .. '"'
end

function Json.encode(value)
    local active = {}
    local function encode(item)
        if item == Json.null then return 'null' end
        local kind = type(item)
        if kind == 'string' then return quote(item) end
        if kind == 'boolean' then return tostring(item) end
        if kind == 'number' then
            assert(item == item and math.abs(item) ~= math.huge, 'Invalid JSON number')
            return string.format('%.17g', item)
        end
        assert(kind == 'table', 'Unsupported JSON value: ' .. kind)
        assert(not active[item], 'Cyclic JSON value')
        active[item] = true
        local parts = {}
        if getmetatable(item) == arrayMeta then
            for i, child in ipairs(item) do parts[i] = encode(child) end
            active[item] = nil
            return '[' .. table.concat(parts, ',') .. ']'
        end
        local keys = {}
        for key in pairs(item) do
            assert(type(key) == 'string', 'JSON object key must be a string')
            keys[#keys + 1] = key
        end
        table.sort(keys)
        for i, key in ipairs(keys) do parts[i] = quote(key) .. ':' .. encode(item[key]) end
        active[item] = nil
        return '{' .. table.concat(parts, ',') .. '}'
    end
    return encode(value)
end

function Json.decode(input)
    assert(type(input) == 'string', 'JSON input must be a string')
    assert(Json.isValidUtf8(input), 'Invalid JSON: invalid UTF-8')
    local index, depth = 1, 0
    local function fail(message) error('Invalid JSON at byte ' .. index .. ': ' .. message, 0) end
    local function whitespace()
        local _, last = input:find('^[ \\t\\r\\n]*', index)
        index = (last or index - 1) + 1
    end
    local escapes = {['"'] = '"', ['\\\\'] = '\\\\', ['/'] = '/', b = '\\b', f = '\\f', n = '\\n', r = '\\r', t = '\\t'}
    local function hex()
        local digits = input:sub(index, index + 3)
        if #digits ~= 4 or not digits:match('^%x%x%x%x$') then fail('invalid Unicode escape') end
        index = index + 4
        return tonumber(digits, 16)
    end
    local function stringValue()
        index = index + 1
        local parts = {}
        while index <= #input do
            local char = input:sub(index, index)
            index = index + 1
            if char == '"' then return table.concat(parts) end
            if char == '\\\\' then
                local escape = input:sub(index, index)
                index = index + 1
                if escape == 'u' then
                    local cp = hex()
                    if cp >= 0xD800 and cp <= 0xDBFF then
                        if input:sub(index, index + 1) ~= '\\\\u' then fail('missing low surrogate') end
                        index = index + 2
                        local low = hex()
                        if low < 0xDC00 or low > 0xDFFF then fail('invalid low surrogate') end
                        cp = 0x10000 + (cp - 0xD800) * 1024 + low - 0xDC00
                    elseif cp >= 0xDC00 and cp <= 0xDFFF then fail('unexpected low surrogate') end
                    parts[#parts + 1] = util.utf8char(cp)
                elseif escapes[escape] then parts[#parts + 1] = escapes[escape]
                else fail('invalid escape') end
            elseif char:byte() < 32 then fail('unescaped control character')
            else parts[#parts + 1] = char end
        end
        fail('unterminated string')
    end
    local parse
    parse = function()
        whitespace()
        depth = depth + 1
        if depth > 256 then fail('nesting too deep') end
        local char = input:sub(index, index)
        local result
        if char == '"' then result = stringValue()
        elseif char == '[' or char == '{' then
            local isArray, closing = char == '[', char == '[' and ']' or '}'
            result = isArray and Json.array() or {}
            index = index + 1
            whitespace()
            if input:sub(index, index) ~= closing then
                while true do
                    local key
                    if not isArray then
                        if input:sub(index, index) ~= '"' then fail('expected object key') end
                        key = stringValue()
                        whitespace()
                        if input:sub(index, index) ~= ':' then fail('expected colon') end
                        index = index + 1
                    else key = #result + 1 end
                    result[key] = parse()
                    whitespace()
                    local delimiter = input:sub(index, index)
                    if delimiter == closing then break end
                    if delimiter ~= ',' then fail('expected comma or ' .. closing) end
                    index = index + 1
                    whitespace()
                end
            end
            index = index + 1
        elseif input:sub(index, index + 3) == 'true' then index = index + 4; result = true
        elseif input:sub(index, index + 4) == 'false' then index = index + 5; result = false
        elseif input:sub(index, index + 3) == 'null' then index = index + 4; result = Json.null
        else
            local start = index
            if char == '-' then index = index + 1 end
            if input:sub(index, index) == '0' then index = index + 1
            else
                local digits = input:match('^[1-9]%d*', index)
                if not digits then fail('expected value') end
                index = index + #digits
            end
            if input:sub(index, index) == '.' then
                index = index + 1
                local digits = input:match('^%d+', index)
                if not digits then fail('expected fractional digits') end
                index = index + #digits
            end
            if input:sub(index, index):match('[eE]') then
                index = index + 1
                if input:sub(index, index):match('[+-]') then index = index + 1 end
                local digits = input:match('^%d+', index)
                if not digits then fail('expected exponent digits') end
                index = index + #digits
            end
            result = tonumber(input:sub(start, index - 1))
            if not result or math.abs(result) == math.huge then fail('invalid number') end
        end
        depth = depth - 1
        return result
    end
    local result = parse()
    whitespace()
    if index <= #input then fail('trailing input') end
    return result
end

return Json
`,"prometheus.enums":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- enums.lua
--
-- This Script provides some enums used by the Obfuscator.

local Enums = {};

local chararray = require("prometheus.util").chararray;

Enums.LuaVersion = {
	LuaU = "LuaU" ,
	Lua51 = "Lua51",
}

Enums.Conventions = {
	[Enums.LuaVersion.Lua51] = {
		Keywords = {
			"and", "break", "do", "else", "elseif",
			"end", "false", "for", "function", "if",
			"in", "local", "nil", "not", "or",
			"repeat", "return", "then", "true", "until", "while"
		},

		SymbolChars = chararray("+-*/%^#=~<>(){}[];:,."),
		MaxSymbolLength = 3,
		Symbols = {
			"+", "-", "*", "/", "%", "^", "#",
			"==", "~=", "<=", ">=", "<", ">", "=",
			"(", ")", "{", "}", "[", "]",
			";", ":", ",", ".", "..", "...",
		},

		IdentChars = chararray("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_0123456789"),
		NumberChars = chararray("0123456789"),
		HexNumberChars = chararray("0123456789abcdefABCDEF"),
		BinaryNumberChars = {"0", "1"},
		DecimalExponent = {"e", "E"},
		HexadecimalNums = {"x", "X"},
		BinaryNums = {"b", "B"},
		DecimalSeperators = false,

		EscapeSequences = {
			["a"] = "\\a";
			["b"] = "\\b";
			["f"] = "\\f";
			["n"] = "\\n";
			["r"] = "\\r";
			["t"] = "\\t";
			["v"] = "\\v";
			["\\\\"] = "\\\\";
			["\\""] = "\\"";
			["\\'"] = "\\'";
		},
		NumericalEscapes = true,
		EscapeZIgnoreNextWhitespace = true,
		HexEscapes = true,
		UnicodeEscapes = true,
	},
	[Enums.LuaVersion.LuaU] = {
		Keywords = {
			"and", "break", "do", "else", "elseif", "continue",
			"end", "false", "for", "function", "if",
			"in", "local", "nil", "not", "or",
			"repeat", "return", "then", "true", "until", "while"
		},

		SymbolChars = chararray("+-*/%^#=~<>(){}[];:,."),
		MaxSymbolLength = 3,
		Symbols = {
			"+", "-", "*", "/", "%", "^", "#",
			"==", "~=", "<=", ">=", "<", ">", "=",
			"+=", "-=", "/=", "%=", "^=", "..=", "*=",
			"(", ")", "{", "}", "[", "]",
			";", ":", ",", ".", "..", "...",
			"::", "->", "?", "|", "&",
		},

		IdentChars = chararray("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_0123456789"),
		NumberChars = chararray("0123456789"),
		HexNumberChars = chararray("0123456789abcdefABCDEF"),
		BinaryNumberChars = {"0", "1"},
		DecimalExponent = {"e", "E"},
		HexadecimalNums = {"x", "X"},
		BinaryNums = {"b", "B"},
		DecimalSeperators = {"_"},

		EscapeSequences = {
			["a"] = "\\a";
			["b"] = "\\b";
			["f"] = "\\f";
			["n"] = "\\n";
			["r"] = "\\r";
			["t"] = "\\t";
			["v"] = "\\v";
			["\\\\"] = "\\\\";
			["\\""] = "\\"";
			["\\'"] = "\\'";
		},
		NumericalEscapes = true,
		EscapeZIgnoreNextWhitespace = true,
		HexEscapes = true,
		UnicodeEscapes = true,
	},
}

return Enums;
`,"prometheus.bindinganalysis":`-- Derive lexical metadata from declarations and uses. Symbols are binding
-- identities; scope records and register slots are private lowering metadata.
local Ast = require('prometheus.ast')
local K = Ast.AstKind

local binary = {}
for _, name in ipairs({'Or', 'And', 'LessThan', 'GreaterThan', 'LessThanOrEquals',
    'GreaterThanOrEquals', 'NotEquals', 'Equals', 'StrCat', 'Add', 'Sub', 'Mul',
    'Div', 'Mod', 'Pow'}) do binary[K[name .. 'Expression']] = true end
local compound = {}
for _, name in ipairs({'Add', 'Sub', 'Mul', 'Div', 'Mod', 'Pow', 'Concat'}) do
    compound[K['Compound' .. name .. 'Statement']] = true
end

return function(ast)
    assert(ast.kind == K.TopNode, 'Binding analysis expects a TopNode')
    ast.bindingAnalysis = nil
    local global = {isGlobal = true}
    ast.globalScope = global
    local analysis = {owners = {}, captured = {}, declarations = {}, references = {}, reads = {}, writes = {}}
    local blocks, active, loops = {}, {}, {}
    local expression, statement, block, functionBody

    local function initialize(scope, parent, owner)
        scope.parentScope, scope.level = parent, parent and parent.level + 1 or 0
        scope.children, scope.referenceCounts, scope.variablesFromHigherScopes = {}, {}, {}
        scope.variables, scope.variablesLookup, scope.symbols = {}, {}, {}
        if parent then parent.children[#parent.children + 1] = scope end
        analysis.owners[scope] = owner or scope
    end
    initialize(global)

    local function bind(symbol, node, scope, declared)
        assert(symbol and symbol.kind == 'LocalSymbol', 'Declaration requires a local symbol')
        assert(symbol.name == nil or type(symbol.name) == 'string', 'Local symbol name must be a string')
        assert(not analysis.declarations[symbol], 'Local symbol has multiple declarations: ' .. tostring(symbol.name))
        analysis.declarations[symbol] = node
        local id = #scope.variables + 1
        local name = symbol.name or ('__prometheus_binding_' .. id)
        symbol.scope, symbol.id, symbol.name = scope, id, name
        scope.variables[id], scope.symbols[id], scope.variablesLookup[name] = name, symbol, id
        active[symbol] = true
        declared[#declared + 1] = symbol
        return id
    end

    local function reference(node, scope, owner, readWrite)
        local target, id
        if node.kind == K.GlobalVariableExpression or node.kind == K.AssignmentGlobalVariable
            or (node.kind == K.FunctionDeclaration and not node.symbol) then
            assert(type(node.name) == 'string', 'Global reference requires a name')
            target, id = global, global.variablesLookup[node.name]
            if not id then
                id = #global.variables + 1
                global.variables[id], global.variablesLookup[node.name] = node.name, id
            end
        else
            local symbol = node.symbol
            assert(symbol and active[symbol], 'Local binding is not accessible at this point: ' .. tostring(symbol and symbol.name))
            target, id = symbol.scope, symbol.id
            local refs = analysis.references[symbol] or {}
            refs[#refs + 1], analysis.references[symbol] = node, refs
            local writes = node.kind == K.AssignmentVariable
                or (node.kind == K.FunctionDeclaration and #node.indices == 0)
            local uses = writes and analysis.writes or analysis.reads
            uses[symbol] = uses[symbol] or {}
            uses[symbol][#uses[symbol] + 1] = node
            if writes and readWrite then
                analysis.reads[symbol] = analysis.reads[symbol] or {}
                local reads = analysis.reads[symbol]
                reads[#reads + 1] = node
            end
            if analysis.owners[target] ~= owner then analysis.captured[symbol] = true end
        end
        node.scope, node.id = target, id
        target.referenceCounts[id] = (target.referenceCounts[id] or 0) + 1
        local current = scope
        while current and current ~= target do
            local refs = current.variablesFromHigherScopes[target] or {}
            current.variablesFromHigherScopes[target] = refs
            refs[id] = (refs[id] or 0) + 1
            current = current.parentScope
        end
        assert(current == target, 'Local binding owner is not an enclosing scope')
    end

    local function expressions(list, scope, owner)
        for _, node in ipairs(list or {}) do expression(node, scope, owner) end
    end

    function expression(node, scope, owner, readWrite)
        local kind = node.kind
        if kind == K.VariableExpression or kind == K.AssignmentVariable
            or kind == K.GlobalVariableExpression or kind == K.AssignmentGlobalVariable then
            reference(node, scope, owner, readWrite)
        elseif binary[kind] then
            expression(node.lhs, scope, owner); expression(node.rhs, scope, owner)
        elseif kind == K.NotExpression or kind == K.NegateExpression or kind == K.LenExpression then
            expression(node.rhs, scope, owner)
        elseif kind == K.IndexExpression or kind == K.AssignmentIndexing then
            expression(node.base, scope, owner); expression(node.index, scope, owner)
        elseif kind == K.FunctionCallExpression or kind == K.PassSelfFunctionCallExpression then
            expression(node.base, scope, owner); expressions(node.args, scope, owner)
        elseif kind == K.FunctionLiteralExpression then
            functionBody(node, scope)
        elseif kind == K.TableConstructorExpression then
            for _, entry in ipairs(node.entries) do
                if entry.kind == K.KeyedTableEntry then expression(entry.key, scope, owner) end
                expression(entry.value, scope, owner)
            end
        elseif kind == K.IfElseExpression then
            expression(node.condition, scope, owner); expression(node.true_value, scope, owner)
            for _, branch in ipairs(node.elseifs) do
                expression(branch.condition, scope, owner); expression(branch.value, scope, owner)
            end
            expression(node.false_value, scope, owner)
        else
            assert(kind == K.BooleanExpression or kind == K.NumberExpression or kind == K.StringExpression
                or kind == K.NilExpression or kind == K.VarargExpression, 'Unknown expression kind: ' .. tostring(kind))
        end
    end

    function functionBody(node, parent)
        local savedLoops = loops
        loops = {}
        block(node.body, parent, nil, function(scope, declared)
            for _, arg in ipairs(node.args or {}) do
                if arg.kind ~= K.VarargExpression then
                    arg.id = bind(arg.symbol, arg, scope, declared)
                    arg.scope = scope
                end
            end
        end)
        loops = savedLoops
    end

    function block(node, parent, owner, before, after)
        assert(node and node.kind == K.Block, 'Expected a block')
        assert(not blocks[node], 'A block occurs multiple times in the AST')
        blocks[node] = true
        local scope = {isGlobal = false}
        node.scope = scope
        initialize(scope, parent, owner)
        owner = owner or scope
        local declared = {}
        if before then before(scope, declared) end
        for _, child in ipairs(node.statements) do statement(child, scope, owner, declared) end
        if after then after(scope, owner) end
        for _, symbol in ipairs(declared) do active[symbol] = nil end
    end

    function statement(node, scope, owner, declared)
        local kind = node.kind
        if kind == K.LocalVariableDeclaration then
            expressions(node.expressions, scope, owner)
            node.scope, node.ids = scope, {}
            for i, symbol in ipairs(node.symbols) do node.ids[i] = bind(symbol, node, scope, declared) end
        elseif kind == K.LocalFunctionDeclaration then
            node.id, node.scope = bind(node.symbol, node, scope, declared), scope
            functionBody(node, scope)
        elseif kind == K.FunctionDeclaration then
            reference(node, scope, owner)
            functionBody(node, scope)
        elseif kind == K.AssignmentStatement then
            expressions(node.lhs, scope, owner); expressions(node.rhs, scope, owner)
        elseif compound[kind] then
            expression(node.lhs, scope, owner, true); expression(node.rhs, scope, owner)
        elseif kind == K.ReturnStatement then expressions(node.args, scope, owner)
        elseif kind == K.FunctionCallStatement or kind == K.PassSelfFunctionCallStatement then
            expression(node.base, scope, owner); expressions(node.args, scope, owner)
        elseif kind == K.DoStatement then block(node.body, scope, owner)
        elseif kind == K.IfStatement then
            expression(node.condition, scope, owner); block(node.body, scope, owner)
            for _, branch in ipairs(node.elseifs) do
                expression(branch.condition, scope, owner); block(branch.body, scope, owner)
            end
            if node.elsebody then block(node.elsebody, scope, owner) end
        elseif kind == K.WhileStatement or kind == K.RepeatStatement
            or kind == K.ForStatement or kind == K.ForInStatement then
            node.parentScope = scope
            loops[#loops + 1] = node
            if kind == K.WhileStatement then expression(node.condition, scope, owner)
            elseif kind == K.ForStatement then
                expression(node.initialValue, scope, owner); expression(node.finalValue, scope, owner)
                expression(node.incrementBy, scope, owner)
            elseif kind == K.ForInStatement then expressions(node.expressions, scope, owner) end
            block(node.body, scope, owner, function(inner, locals)
                if kind == K.ForStatement then
                    node.scope, node.id = inner, bind(node.symbol, node, inner, locals)
                elseif kind == K.ForInStatement then
                    node.scope, node.ids = inner, {}
                    for i, symbol in ipairs(node.symbols) do node.ids[i] = bind(symbol, node, inner, locals) end
                end
            end, function(inner)
                if kind == K.RepeatStatement then expression(node.condition, inner, owner) end
            end)
            loops[#loops] = nil
        elseif kind == K.BreakStatement or kind == K.ContinueStatement then
            assert(#loops > 0, 'Loop control outside a loop')
            assert(not node.loop or node.loop == loops[#loops], 'Loop control targets a non-enclosing loop')
            node.loop, node.scope = loops[#loops], scope
        else assert(kind == K.NopStatement, 'Unknown statement kind: ' .. tostring(kind)) end
    end

    functionBody(ast, global)
    ast.bindingAnalysis = analysis
    return analysis
end
`,"prometheus.ast":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- ast.lua
--
-- This Script provides the Abstract Syntax Tree (AST) for Prometheus.

local Ast = {}

local AstKind = {
	-- Misc
	TopNode = "TopNode";
	Block = "Block";

	-- Statements
	ContinueStatement = "ContinueStatement";
	BreakStatement = "BreakStatement";
	DoStatement = "DoStatement";
	WhileStatement = "WhileStatement";
	ReturnStatement = "ReturnStatement";
	RepeatStatement = "RepeatStatement";
	ForInStatement = "ForInStatement";
	ForStatement = "ForStatement";
	IfStatement = "IfStatement";
	FunctionDeclaration = "FunctionDeclaration";
	LocalFunctionDeclaration = "LocalFunctionDeclaration";
	LocalVariableDeclaration = "LocalVariableDeclaration";
	FunctionCallStatement = "FunctionCallStatement";
	PassSelfFunctionCallStatement = "PassSelfFunctionCallStatement";
	AssignmentStatement = "AssignmentStatement";

	-- LuaU Compound Statements
	CompoundAddStatement = "CompoundAddStatement";
	CompoundSubStatement = "CompoundSubStatement";
	CompoundMulStatement = "CompoundMulStatement";
	CompoundDivStatement = "CompoundDivStatement";
	CompoundModStatement = "CompoundModStatement";
	CompoundPowStatement = "CompoundPowStatement";
	CompoundConcatStatement = "CompoundConcatStatement";

	-- Assignment Index
	AssignmentIndexing = "AssignmentIndexing";
	AssignmentVariable = "AssignmentVariable";
	AssignmentGlobalVariable = "AssignmentGlobalVariable";

	-- Expression Nodes
	BooleanExpression = "BooleanExpression";
	NumberExpression = "NumberExpression";
	StringExpression = "StringExpression";
	NilExpression = "NilExpression";
	VarargExpression = "VarargExpression";
	OrExpression = "OrExpression";
	AndExpression = "AndExpression";
	LessThanExpression = "LessThanExpression";
	GreaterThanExpression = "GreaterThanExpression";
	LessThanOrEqualsExpression = "LessThanOrEqualsExpression";
	GreaterThanOrEqualsExpression = "GreaterThanOrEqualsExpression";
	NotEqualsExpression = "NotEqualsExpression";
	EqualsExpression = "EqualsExpression";
	StrCatExpression = "StrCatExpression";
	AddExpression = "AddExpression";
	SubExpression = "SubExpression";
	MulExpression = "MulExpression";
	DivExpression = "DivExpression";
	ModExpression = "ModExpression";
	NotExpression = "NotExpression";
	LenExpression = "LenExpression";
	NegateExpression = "NegateExpression";
	PowExpression = "PowExpression";
	IndexExpression = "IndexExpression";
	FunctionCallExpression = "FunctionCallExpression";
	PassSelfFunctionCallExpression = "PassSelfFunctionCallExpression";
	VariableExpression = "VariableExpression";
	GlobalVariableExpression = "GlobalVariableExpression";
	FunctionLiteralExpression = "FunctionLiteralExpression";
	TableConstructorExpression = "TableConstructorExpression";

	-- Table Entry
	TableEntry = "TableEntry";
	KeyedTableEntry = "KeyedTableEntry";

	-- Misc
	NopStatement = "NopStatement";

	IfElseExpression = "IfElseExpression";
}

local astKindExpressionLookup = {
	[AstKind.BooleanExpression] = 0;
	[AstKind.NumberExpression] = 0;
	[AstKind.StringExpression] = 0;
	[AstKind.NilExpression] = 0;
	[AstKind.VarargExpression] = 0;
	[AstKind.OrExpression] = 12;
	[AstKind.AndExpression] = 11;
	[AstKind.LessThanExpression] = 10;
	[AstKind.GreaterThanExpression] = 10;
	[AstKind.LessThanOrEqualsExpression] = 10;
	[AstKind.GreaterThanOrEqualsExpression] = 10;
	[AstKind.NotEqualsExpression] = 10;
	[AstKind.EqualsExpression] = 10;
	[AstKind.StrCatExpression] = 9;
	[AstKind.AddExpression] = 8;
	[AstKind.SubExpression] = 8;
	[AstKind.MulExpression] = 7;
	[AstKind.DivExpression] = 7;
	[AstKind.ModExpression] = 7;
	[AstKind.NotExpression] = 5;
	[AstKind.LenExpression] = 5;
	[AstKind.NegateExpression] = 5;
	[AstKind.PowExpression] = 4;
	[AstKind.IndexExpression] = 1;
	[AstKind.AssignmentIndexing] = 1;
	[AstKind.FunctionCallExpression] = 2;
	[AstKind.PassSelfFunctionCallExpression] = 2;
	[AstKind.VariableExpression] = 0;
	[AstKind.GlobalVariableExpression] = 0;
	[AstKind.AssignmentGlobalVariable] = 0;
	[AstKind.AssignmentVariable] = 0;
	[AstKind.FunctionLiteralExpression] = 3;
	[AstKind.TableConstructorExpression] = 3;
}

Ast.AstKind = AstKind;

function Ast.astKindExpressionToNumber(kind)
	return astKindExpressionLookup[kind] or 100;
end

function Ast.ConstantNode(val)
	if type(val) == "nil" then
		return Ast.NilExpression();
	end

	if type(val) == "string" then
		return Ast.StringExpression(val);
	end

	if type(val) == "number" then
		return Ast.NumberExpression(val);
	end

	if type(val) == "boolean" then
		return Ast.BooleanExpression(val);
	end
end



function Ast.NopStatement()
	return {
		kind = AstKind.NopStatement;
	}
end

function Ast.IfElseExpression(condition, true_value, elseifs, false_value)
	return {
		kind = AstKind.IfElseExpression,
		condition = condition,
		true_value = true_value,
		elseifs = elseifs,
		false_value = false_value
	}
end

-- Create Ast Top Node
function Ast.TopNode(body)
	return {kind = AstKind.TopNode, body = body};
end

function Ast.TableEntry(value)
	return {
		kind = AstKind.TableEntry,
		value = value,

	}
end

function Ast.KeyedTableEntry(key, value)
	return {
		kind = AstKind.KeyedTableEntry,
		key = key,
		value = value,

	}
end

function Ast.TableConstructorExpression(entries)
	return {
		kind = AstKind.TableConstructorExpression,
		entries = entries,
	};
end

-- Create Statement Block
function Ast.Block(statements)
	return {kind = AstKind.Block, statements = statements};
end

function Ast.BreakStatement(loop)
	return {kind = AstKind.BreakStatement, loop = loop};
end

function Ast.ContinueStatement(loop)
	return {kind = AstKind.ContinueStatement, loop = loop};
end

function Ast.PassSelfFunctionCallStatement(base, passSelfFunctionName, args)
	return {
		kind = AstKind.PassSelfFunctionCallStatement,
		base = base,
		passSelfFunctionName = passSelfFunctionName,
		args = args,
	}
end

function Ast.AssignmentStatement(lhs, rhs)
	if(#lhs < 1) then
		print(debug.traceback());
		error("Something went wrong!");
	end
	return {
		kind = AstKind.AssignmentStatement,
		lhs = lhs,
		rhs = rhs,
	}
end

function Ast.CompoundAddStatement(lhs, rhs)
	return {
		kind = AstKind.CompoundAddStatement,
		lhs = lhs,
		rhs = rhs,
	}
end

function Ast.CompoundSubStatement(lhs, rhs)
	return {
		kind = AstKind.CompoundSubStatement,
		lhs = lhs,
		rhs = rhs,
	}
end

function Ast.CompoundMulStatement(lhs, rhs)
	return {
		kind = AstKind.CompoundMulStatement,
		lhs = lhs,
		rhs = rhs,
	}
end

function Ast.CompoundDivStatement(lhs, rhs)
	return {
		kind = AstKind.CompoundDivStatement,
		lhs = lhs,
		rhs = rhs,
	}
end

function Ast.CompoundPowStatement(lhs, rhs)
	return {
		kind = AstKind.CompoundPowStatement,
		lhs = lhs,
		rhs = rhs,
	}
end

function Ast.CompoundModStatement(lhs, rhs)
	return {
		kind = AstKind.CompoundModStatement,
		lhs = lhs,
		rhs = rhs,
	}
end

function Ast.CompoundConcatStatement(lhs, rhs)
	return {
		kind = AstKind.CompoundConcatStatement,
		lhs = lhs,
		rhs = rhs,
	}
end

function Ast.FunctionCallStatement(base, args)
	return {
		kind = AstKind.FunctionCallStatement,
		base = base,
		args = args,
	}
end

function Ast.ReturnStatement(args)
	return {
		kind = AstKind.ReturnStatement,
		args = args,
	}
end

function Ast.DoStatement(body)
	return {
		kind = AstKind.DoStatement,
		body = body,
	}
end

function Ast.WhileStatement(body, condition)
	return {kind = AstKind.WhileStatement, body = body, condition = condition};
end

function Ast.ForInStatement(symbols, expressions, body)
	return {kind = AstKind.ForInStatement, symbols = symbols, expressions = expressions, body = body};
end

function Ast.ForStatement(symbol, initialValue, finalValue, incrementBy, body)
	return {kind = AstKind.ForStatement, symbol = symbol, initialValue = initialValue,
		finalValue = finalValue, incrementBy = incrementBy, body = body};
end

function Ast.RepeatStatement(condition, body)
	return {kind = AstKind.RepeatStatement, condition = condition, body = body};
end

function Ast.IfStatement(condition, body, elseifs, elsebody)
	return {
		kind = AstKind.IfStatement,
		condition = condition,
		body = body,
		elseifs = elseifs,
		elsebody = elsebody,
	}
end

function Ast.FunctionDeclaration(target, indices, args, body)
	for i, arg in ipairs(args) do
		if arg.kind == "LocalSymbol" then args[i] = Ast.VariableExpression(arg); end
	end
	return {kind = AstKind.FunctionDeclaration, symbol = target.symbol, name = target.name,
		indices = indices, args = args, body = body,
		getName = function(self) return self.symbol and self.symbol.name or self.name end};
end

function Ast.LocalFunctionDeclaration(symbol, args, body)
	for i, arg in ipairs(args) do
		if arg.kind == "LocalSymbol" then args[i] = Ast.VariableExpression(arg); end
	end
	return {kind = AstKind.LocalFunctionDeclaration, symbol = symbol, args = args, body = body,
		getName = function(self) return self.symbol.name end};
end

function Ast.LocalVariableDeclaration(symbols, expressions)
	return {kind = AstKind.LocalVariableDeclaration, symbols = symbols, expressions = expressions or {}};
end

function Ast.VarargExpression()
	return {
		kind = AstKind.VarargExpression;
		isConstant = false,
	}
end

function Ast.BooleanExpression(value)
	return {
		kind = AstKind.BooleanExpression,
		isConstant = true,
		value = value,
	}
end

function Ast.NilExpression()
	return {
		kind = AstKind.NilExpression,
		isConstant = true,
		value = nil,
	}
end

function Ast.NumberExpression(value)
	return {
		kind = AstKind.NumberExpression,
		isConstant = true,
		value = value,
	}
end

function Ast.StringExpression(value)
	return {
		kind = AstKind.StringExpression,
		isConstant = true,
		value = value,
	}
end

function Ast.OrExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value or rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.OrExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.AndExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value and rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.AndExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.LessThanExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value < rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.LessThanExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.GreaterThanExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value > rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.GreaterThanExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.LessThanOrEqualsExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value <= rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.LessThanOrEqualsExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.GreaterThanOrEqualsExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value >= rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.GreaterThanOrEqualsExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.NotEqualsExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value ~= rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.NotEqualsExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.EqualsExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value == rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.EqualsExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.StrCatExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value .. rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.StrCatExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.AddExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value + rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.AddExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.SubExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value - rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.SubExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.MulExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value * rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.MulExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.DivExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant and rhs.value ~= 0) then
		local success, val = pcall(function() return lhs.value / rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.DivExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.ModExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value % rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.ModExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.NotExpression(rhs, simplify)
	if(simplify and rhs.isConstant) then
		local success, val = pcall(function() return not rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.NotExpression,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.NegateExpression(rhs, simplify)
	if(simplify and rhs.isConstant) then
		local success, val = pcall(function() return -rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.NegateExpression,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.LenExpression(rhs, simplify)
	if(simplify and rhs.isConstant) then
		local success, val = pcall(function() return #rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.LenExpression,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.PowExpression(lhs, rhs, simplify)
	if(simplify and rhs.isConstant and lhs.isConstant) then
		local success, val = pcall(function() return lhs.value ^ rhs.value end);
		if success then
			return Ast.ConstantNode(val);
		end
	end

	return {
		kind = AstKind.PowExpression,
		lhs = lhs,
		rhs = rhs,
		isConstant = false,
	}
end

function Ast.IndexExpression(base, index)
	return {
		kind = AstKind.IndexExpression,
		base = base,
		index = index,
		isConstant = false,
	}
end

function Ast.AssignmentIndexing(base, index)
	return {
		kind = AstKind.AssignmentIndexing,
		base = base,
		index = index,
		isConstant = false,
	}
end

function Ast.PassSelfFunctionCallExpression(base, passSelfFunctionName, args)
	return {
		kind = AstKind.PassSelfFunctionCallExpression,
		base = base,
		passSelfFunctionName = passSelfFunctionName,
		args = args,

	}
end

function Ast.FunctionCallExpression(base, args)
	return {
		kind = AstKind.FunctionCallExpression,
		base = base,
		args = args,
	}
end

-- A symbol identifies a binding, independently of its name or lexical owner.
local nextSymbol = 0;
function Ast.LocalSymbol(name)
	nextSymbol = nextSymbol + 1;
	return {kind = "LocalSymbol", name = name or ("__prometheus_local_" .. nextSymbol)};
end

local function localReference(kind, symbol)
	assert(symbol and symbol.kind == "LocalSymbol", "Local references require a LocalSymbol");
	return {kind = kind, symbol = symbol, getName = function(self) return self.symbol.name end};
end

function Ast.GlobalVariableExpression(name)
	return {kind = AstKind.GlobalVariableExpression, name = name};
end

function Ast.AssignmentGlobalVariable(name)
	return {kind = AstKind.AssignmentGlobalVariable, name = name};
end

function Ast.VariableExpression(symbol)
	return localReference(AstKind.VariableExpression, symbol);
end

function Ast.AssignmentVariable(symbol)
	return localReference(AstKind.AssignmentVariable, symbol);
end

Ast.LocalVariableExpression = Ast.VariableExpression;
Ast.AssignmentLocalVariable = Ast.AssignmentVariable;

function Ast.FunctionLiteralExpression(args, body)
	for i, arg in ipairs(args) do
		if arg.kind == "LocalSymbol" then args[i] = Ast.VariableExpression(arg); end
	end
	return {
		kind = AstKind.FunctionLiteralExpression,
		args = args,
		body = body,
	}
end



return Ast;
`,"prometheus.vm.strings":`-- Cache interpreter literals at startup so protected decoders stay off its hot path.
local Ast = require('prometheus.ast')
local visitast = require('prometheus.visitast')
local Kind = Ast.AstKind

return function(ast)
    local runtime = ast.vmRuntime
    if not runtime then return end
    local data, cache
    local entries, ids, variables, values = {}, {}, {}, {}
    local wrapper = Ast.TopNode(Ast.Block({Ast.ReturnStatement({runtime})}))
    visitast(wrapper, nil, function(node, context)
        if node.kind == Kind.StringExpression then
            if not data then
                data, cache = Ast.LocalSymbol('_vm_string_data'), Ast.LocalSymbol('_vm_string_cache')
            end
            local id = ids[node.value]
            if not id then
                id = #entries + 1
                ids[node.value] = id
                entries[id] = Ast.TableEntry(Ast.StringExpression(node.value))
                variables[id] = Ast.LocalSymbol('_vm_string_value_' .. id)
                values[id] = Ast.IndexExpression(Ast.VariableExpression(cache),
                    Ast.NumberExpression(id))
            end
            return Ast.VariableExpression(variables[id])
        end
    end)
    if not data then return end
    table.insert(runtime.body.statements, 1,
        Ast.LocalVariableDeclaration({cache}, {Ast.VariableExpression(data)}))
    table.insert(runtime.body.statements, 2,
        Ast.LocalVariableDeclaration(variables, values))
    table.insert(ast.body.statements, 1,
        Ast.LocalVariableDeclaration({data}, {Ast.TableConstructorExpression(entries)}))
end
`,"prometheus.vm.statements":`local Ast = require("prometheus.ast")
local K = Ast.AstKind

local function emitList(self, expressions, count)
	return self:list(expressions or {}, count)
end

local function release(self, regs)
	for _, reg in ipairs(regs or {}) do self:free(reg) end
end

local function emitWriteIndex(self, base, key, value)
	self:emit("SETTABLE", base, key, value)
end

return function(Compiler)
	function Compiler:cleanup(scope)
		if not scope or scope.isGlobal then return end
		for id = 1, #scope.variables do
			if scope.variables[id] then self:emit("CLEAR", self:localRegister(scope, id)) end
		end
	end

	function Compiler:cleanupTo(scopeDepth)
		for i = #self.scopeStack, scopeDepth + 1, -1 do
			self:cleanup(self.scopeStack[i])
		end
	end

	function Compiler:block(block, doCleanup)
		local scope = block.scope
		table.insert(self.scopeStack, scope)
		for _, statement in ipairs(block.statements) do self:statement(statement) end
		if doCleanup ~= false then self:cleanup(scope) end
		self.scopeStack[#self.scopeStack] = nil
	end

	local function loopFor(self, node)
		for i = #self.loops, 1, -1 do
			if self.loops[i].node == node then return self.loops[i] end
		end
		error("loop statement is not active")
	end

	local function loopRecord(self, node, continueDepth)
		local record = {
			node = node,
			scopeDepth = #self.scopeStack,
			continueDepth = continueDepth or #self.scopeStack,
			breaks = {},
			continues = {},
		}
		table.insert(self.loops, record)
		return record
	end

	local function finishLoop(self, record, breakTarget, continueTarget)
		for _, jump in ipairs(record.breaks) do self:patch(jump, 1, breakTarget) end
		for _, jump in ipairs(record.continues) do self:patch(jump, 1, continueTarget) end
		self.loops[#self.loops] = nil
	end

	local function compileIf(self, node)
		local done = {}
		local branches = {{condition = node.condition, body = node.body}}
		for _, branch in ipairs(node.elseifs or {}) do branches[#branches + 1] = branch end
		for _, branch in ipairs(branches) do
			local condition = self:expression(branch.condition, 1)[1]
			local skip = self:emit("JFALSE", condition, 0)
			self:free(condition)
			self:block(branch.body, true)
			done[#done + 1] = self:emit("JMP", 0)
			self:patch(skip, 2, self:position())
		end
		if node.elsebody then self:block(node.elsebody, true) end
		local endPos = self:position()
		for _, jump in ipairs(done) do self:patch(jump, 1, endPos) end
	end

	local function compileWhile(self, node)
		local record = loopRecord(self, node)
		local check = self:position()
		local condition = self:expression(node.condition, 1)[1]
		local exit = self:emit("JFALSE", condition, 0)
		self:block(node.body, true)
		local continueTarget = self:position()
		self:emit("JMP", check)
		local clearPos = self:position()
		self:patch(exit, 2, clearPos)
		finishLoop(self, record, clearPos, continueTarget)
		self:free(condition)
	end

	local function compileRepeat(self, node)
		local record = loopRecord(self, node, #self.scopeStack + 1)
		record.bodyScope = node.body.scope
		local start = self:position()
		self:block(node.body, false)
		local conditionPos = self:position()
		local condition = self:expression(node.condition, 1)[1]
		local leave = self:emit("JTRUE", condition, 0)
		self:free(condition)
		self:cleanup(node.body.scope)
		self:emit("JMP", start)
		local cleanupExit = self:position()
		self:patch(leave, 2, cleanupExit)
		self:cleanup(node.body.scope)
		local endPos = self:position()
		finishLoop(self, record, endPos, conditionPos)
	end

	local function compileNumericFor(self, node)
		local control = emitList(self, {node.initialValue, node.finalValue, node.incrementBy}, 3)
		self:emit("FORPREP", control[1], control[2], control[3])
		local record = loopRecord(self, node)
		local check = self:position()
		local ok = self:alloc()
		self:emit("FORCHECK", ok, control[1], control[2], control[3])
		local exit = self:emit("JFALSE", ok, 0)
		self:initVariable(node.scope, node.id, control[1])
		self:block(node.body, true)
		local advance = self:position()
		local nextValue = self:alloc()
		self:emit("ADD", nextValue, control[1], control[3])
		self:emit("MOVE", control[1], nextValue)
		self:emit("CLEAR", nextValue)
		self:emit("JMP", check)
		local endPos = self:position()
		self:patch(exit, 2, endPos)
		finishLoop(self, record, endPos, advance)
		self:free(ok)
		self:free(nextValue)
		release(self, control)
	end

	local function compileGenericFor(self, node)
		local values = emitList(self, node.expressions, 3)
		local iterator, state, control = values[1], values[2], values[3]
		local record = loopRecord(self, node)
		local check = self:position()
		local results = self:alloc()
		self:emit("CALL2", results, iterator, {state, control}, -1)
		local first = self:alloc()
		self:emit("TAKE", first, results, 1)
		local nilreg, ended = self:alloc(), self:alloc()
		local iterationTemps = {results, first, nilreg, ended}
		self:emit("NIL", nilreg)
		self:emit("EQ", ended, first, nilreg)
		local exit = self:emit("JTRUE", ended, 0)
		self:emit("MOVE", control, first)
		for i, id in ipairs(node.ids) do
			local value = self:alloc()
			self:emit("TAKE", value, results, i)
			self:initVariable(node.scope, id, value)
			iterationTemps[#iterationTemps + 1] = value
		end
		for _, reg in ipairs(iterationTemps) do self:emit("CLEAR", reg) end
		self:block(node.body, true)
		local continueTarget = self:position()
		self:emit("JMP", check)
		local endPos = self:position()
		self:patch(exit, 2, endPos)
		finishLoop(self, record, endPos, continueTarget)
		release(self, iterationTemps)
		release(self, values)
	end

	local function assignmentTarget(self, target)
		if target.kind == K.AssignmentVariable or target.kind == K.AssignmentGlobalVariable then return {scope = target.scope, id = target.id} end
		if target.kind == K.AssignmentIndexing then
			local base = self:expression(target.base, 1)[1]
			local key = self:expression(target.index, 1)[1]
			return {base = base, key = key}
		end
		error("invalid assignment target: " .. tostring(target.kind))
	end

	local function storeTarget(self, target, value)
		if target.scope then self:writeVariable(target.scope, target.id, value)
		else emitWriteIndex(self, target.base, target.key, value) end
	end

	local function compileAssignment(self, node)
		local targets = {}
		for i, target in ipairs(node.lhs) do targets[i] = assignmentTarget(self, target) end
		local values = emitList(self, node.rhs, #targets)
		-- Lua stores a parallel assignment from right to left after evaluating RHSs.
		for i = #targets, 1, -1 do storeTarget(self, targets[i], values[i]) end
		release(self, values)
		for _, target in ipairs(targets) do
			if target.base then self:free(target.base); self:free(target.key) end
		end
	end

	local compoundOp = {
		[K.CompoundAddStatement] = "ADD", [K.CompoundSubStatement] = "SUB",
		[K.CompoundMulStatement] = "MUL", [K.CompoundDivStatement] = "DIV",
		[K.CompoundModStatement] = "MOD", [K.CompoundPowStatement] = "POW",
		[K.CompoundConcatStatement] = "CONCAT",
	}

	local function compileCompound(self, node)
		local target = assignmentTarget(self, node.lhs)
		local old = self:alloc()
		if target.scope then
			local value = self:readVariable(target.scope, target.id)
			self:emit("MOVE", old, value)
			self:free(value)
		else
			self:emit("GETTABLE", old, target.base, target.key)
		end
		local rhs = self:expression(node.rhs, 1)[1]
		local result = self:alloc()
		self:emit(compoundOp[node.kind], result, old, rhs)
		storeTarget(self, target, result)
		release(self, {old, rhs, result})
		if target.base then self:free(target.base); self:free(target.key) end
	end

	local function compileLocal(self, node)
		local values = emitList(self, node.expressions, #node.ids)
		for i, id in ipairs(node.ids) do self:initVariable(node.scope, id, values[i]) end
		release(self, values)
	end

	local function compileFunctionDeclaration(self, node)
		local indexed = #node.indices > 0
		local base = indexed and self:readVariable(node.scope, node.id) or nil
		if indexed then
			for i = 1, #node.indices - 1 do
				local key, nextBase = self:load(node.indices[i]), self:alloc()
				self:emit("GETTABLE", nextBase, base, key)
				self:free(base); self:free(key)
				base = nextBase
			end
		end
		local fn = self:functionLiteral(node)
		if indexed then
			local key = self:load(node.indices[#node.indices])
			self:emit("SETTABLE", base, key, fn)
			self:free(key); self:free(base)
		else
			self:writeVariable(node.scope, node.id, fn)
		end
		self:free(fn)
	end

	function Compiler:statement(node)
		local kind = node.kind
		if kind == K.NopStatement then return
		elseif kind == K.DoStatement then self:block(node.body, true)
		elseif kind == K.IfStatement then compileIf(self, node)
		elseif kind == K.WhileStatement then compileWhile(self, node)
		elseif kind == K.RepeatStatement then compileRepeat(self, node)
		elseif kind == K.ForStatement then compileNumericFor(self, node)
		elseif kind == K.ForInStatement then compileGenericFor(self, node)
		elseif kind == K.LocalVariableDeclaration then compileLocal(self, node)
		elseif kind == K.AssignmentStatement then compileAssignment(self, node)
		elseif compoundOp[kind] then compileCompound(self, node)
		elseif kind == K.LocalFunctionDeclaration then
			local nilreg = self:load(nil)
			self:initVariable(node.scope, node.id, nilreg)
			self:free(nilreg)
			local fn = self:functionLiteral(node)
			self:writeVariable(node.scope, node.id, fn)
			self:free(fn)
		elseif kind == K.FunctionDeclaration then compileFunctionDeclaration(self, node)
		elseif kind == K.BreakStatement or kind == K.ContinueStatement then
			local record = loopFor(self, node.loop)
			local depth = kind == K.ContinueStatement and record.continueDepth or record.scopeDepth
			self:cleanupTo(depth)
			local jump = self:emit("JMP", 0)
			local list = kind == K.ContinueStatement and record.continues or record.breaks
			list[#list + 1] = jump
		elseif kind == K.ReturnStatement then
			if #node.args == 1 and not node.args[1].isParenthesizedExpression
				and (node.args[1].kind == K.FunctionCallExpression or node.args[1].kind == K.PassSelfFunctionCallExpression) then
				self:call(node.args[1], -1, true)
				return
			end
			if self:fixedReturn(node.args) then return end
			local values = emitList(self, node.args, nil)
			self:emit("RETURN", values[1])
			release(self, values)
		elseif kind == K.FunctionCallStatement or kind == K.PassSelfFunctionCallStatement then
			local call = {kind = kind == K.FunctionCallStatement and K.FunctionCallExpression or K.PassSelfFunctionCallExpression,
				base = node.base, args = node.args, passSelfFunctionName = node.passSelfFunctionName}
			self:call(call, 0, false)
		else error("unsupported statement: " .. tostring(kind)) end
	end
end
`,"prometheus.vm.runtime_dispatch":`-- Opcode bodies are kept separate from runtime.lua so both files stay small.
local M = {}
local callBodies = require("prometheus.vm.runtime_calls")

local bodies = {
    LOAD = [==[R[a] = K[b]]==],
    NIL = [==[R[a] = nil]==],
    MOVE = [==[R[a] = R[b]]==],
    CLEAR = [==[R[a] = nil]==],
    CELL = [==[x = R[b]; R[a] = { x }]==],
    GETCELL = [==[R[a] = R[b][1]]==],
    SETCELL = [==[R[a][1] = R[b]]==],
    GETUP = [==[R[a] = U[b][1]]==],
    SETUP = [==[U[a][1] = R[b]]==],
    GLOBAL = [==[R[a] = Env[K[b]]]==],
    SETGLOBAL = [==[Env[K[a]] = R[b]]==],
    GETTABLE = [==[R[a] = R[b][R[c]]]==],
    SETTABLE = [==[R[a][R[b]] = R[c]]==],
    TABLE = [==[R[a] = {}]==],
    EXPAND = [==[
        x = R[c]
        for y = 1, x[__COUNT_KEY__] do
            R[a][b + y - 1] = x[y]
        end
    ]==],
    ARGS = [==[
        x = { [__COUNT_KEY__] = 0 }
        for _, y in nativeIpairs(b) do
            x[__COUNT_KEY__] = x[__COUNT_KEY__] + 1
            x[x[__COUNT_KEY__]] = R[y]
        end
        if c ~= 0 then
            y = R[c]
            for d = 1, y[__COUNT_KEY__] do
                x[__COUNT_KEY__] = x[__COUNT_KEY__] + 1
                x[x[__COUNT_KEY__]] = y[d]
            end
        end
        R[a] = x
    ]==],
    TAKE = [==[R[a] = R[b][c]]==],
    VARARG = [==[R[a] = V]==],
    RETURN = [==[
        x = R[a]
        return nativeUnpack(x, 1, x[__COUNT_KEY__])
    ]==],
    CLOSURE = [==[
        x = P[__FIELD_children__][b]
        y = {}
        for d = 1, #x[__FIELD_captures__] do
            local capture = x[__FIELD_captures__][d]
            if capture[1] == 0 then
                y[d] = R[capture[2]]
            else
                y[d] = U[capture[2]]
            end
        end
        R[a] = make(x, y, Env)
    ]==],
    JMP = [==[pc = a]==],
    JFALSE = [==[x = R[a]; R[a] = nil; if not x then pc = b end]==],
    JTRUE = [==[x = R[a]; R[a] = nil; if x then pc = b end]==],
    ADD = [==[R[a] = R[b] + R[c]]==],
    SUB = [==[R[a] = R[b] - R[c]]==],
    MUL = [==[R[a] = R[b] * R[c]]==],
    DIV = [==[R[a] = R[b] / R[c]]==],
    MOD = [==[R[a] = R[b] % R[c]]==],
    POW = [==[R[a] = R[b] ^ R[c]]==],
    CONCAT = [==[R[a] = R[b] .. R[c]]==],
    LT = [==[R[a] = R[b] < R[c]]==],
    LE = [==[R[a] = R[b] <= R[c]]==],
    GT = [==[R[a] = R[b] > R[c]]==],
    GE = [==[R[a] = R[b] >= R[c]]==],
    EQ = [==[R[a] = R[b] == R[c]]==],
    NE = [==[R[a] = R[b] ~= R[c]]==],
    NOT = [==[R[a] = not R[b]]==],
    NEG = [==[R[a] = -R[b]]==],
    LEN = [==[R[a] = #R[b]]==],
    FORPREP = [==[
        x = nativeTonumber(R[a])
        if x == nil then nativeError("'for' initial value must be a number", 0) end
        R[a] = x
        x = nativeTonumber(R[b])
        if x == nil then nativeError("'for' limit must be a number", 0) end
        R[b] = x
        x = nativeTonumber(R[c])
        if x == nil then nativeError("'for' step must be a number", 0) end
        R[c] = x
    ]==],
    FORCHECK = [==[
        if R[d] ~= R[d] then
            R[a] = false
        elseif R[d] > 0 then
            R[a] = R[b] <= R[c]
        else
            R[a] = R[b] >= R[c]
        end
    ]==],
}

callBodies.merge(bodies)

function M.build(opcodes)
    local entries = {}
    for name, id in pairs(opcodes) do
        local body = bodies[name]
        assert(body and type(id) == "number", "Missing VM handler for opcode " .. tostring(name))
        entries[#entries + 1] = { id = id, name = name, body = body }
    end
    table.sort(entries, function(left, right) return left.id < right.id end)
    for i = 2, #entries do
        assert(entries[i - 1].id < entries[i].id, "Duplicate VM opcode ID")
    end

    local function indent(source, prefix)
        return prefix .. source:gsub("\\n", "\\n" .. prefix)
    end

    local function emit(first, last, depth)
        local prefix = string.rep("    ", depth)
        if first == last then
            local entry = entries[first]
            return prefix .. "if opcode == " .. tostring(entry.id) .. " then\\n"
                .. indent(entry.body, prefix .. "    ") .. "\\n"
                .. prefix .. "else\\n"
                .. prefix .. "    nativeError('unknown VM opcode: ' .. tostring(opcode), 0)\\n"
                .. prefix .. "end"
        end

        local middle = math.floor((first + last) / 2)
        local split = entries[middle].id
        return prefix .. "if opcode <= " .. tostring(split) .. " then\\n"
            .. emit(first, middle, depth + 1) .. "\\n"
            .. prefix .. "else\\n"
            .. emit(middle + 1, last, depth + 1) .. "\\n"
            .. prefix .. "end"
    end

    assert(#entries > 0, "No VM opcodes registered")
    return emit(1, #entries, 0)
end

return M
`,"prometheus.vm.runtime_calls":`-- Call, return, and register clearing handlers. Fixed arities keep argument
-- passing in native Lua calls so the VM does not build a temporary arg pack.
local M = {}

local bodies = {
    CALL = [==[
        x, y = R[b], R[c]
        if nativeGetfenv and x == nativeGetfenv and (y[__COUNT_KEY__] == 0 or y[1] == nil or y[1] == 1) then
            if d == -1 then
                R[a] = { [__COUNT_KEY__] = 1, Env }
            elseif d == 1 then
                R[a] = Env
            end
        elseif d == -1 then
            R[a] = pack(x(nativeUnpack(y, 1, y[__COUNT_KEY__])))
        elseif d == 1 then
            R[a] = x(nativeUnpack(y, 1, y[__COUNT_KEY__]))
        else
            x(nativeUnpack(y, 1, y[__COUNT_KEY__]))
        end
    ]==],
    TAILCALL = [==[
        x, y = R[a], R[b]
        if nativeGetfenv and x == nativeGetfenv and (y[__COUNT_KEY__] == 0 or y[1] == nil or y[1] == 1) then
            return Env
        end
        return x(nativeUnpack(y, 1, y[__COUNT_KEY__]))
    ]==],
    CLEARS = [==[
        for x = 1, #a do
            R[a[x]] = nil
        end
    ]==],
    RETURN0 = [==[return]==],
    RETURN1 = [==[return R[a]]==],
    RETURN2 = [==[return R[a], R[b]]==],
    RETURN3 = [==[return R[a], R[b], R[c]]==],
}

local function callBody(arity)
    local args = {}
    for i = 1, arity do
        args[i] = "R[c[" .. tostring(i) .. "]]"
    end
    local invocation = "x(" .. table.concat(args, ", ") .. ")"
    local intercept = arity == 0
        and "nativeGetfenv and x == nativeGetfenv"
        or "nativeGetfenv and x == nativeGetfenv and (R[c[1]] == nil or R[c[1]] == 1)"
    return "x = R[b]\\n"
        .. "if " .. intercept .. " then\\n"
        .. "    if d == -1 then\\n"
        .. "        R[a] = { [__COUNT_KEY__] = 1, Env }\\n"
        .. "    elseif d == 1 then\\n"
        .. "        R[a] = Env\\n"
        .. "    end\\n"
        .. "elseif d == -1 then\\n"
        .. "    R[a] = pack(" .. invocation .. ")\\n"
        .. "elseif d == 1 then\\n"
        .. "    R[a] = " .. invocation .. "\\n"
        .. "else\\n"
        .. "    " .. invocation .. "\\n"
        .. "end"
end

local function tailCallBody(arity)
    local args = {}
    for i = 1, arity do
        args[i] = "R[b[" .. tostring(i) .. "]]"
    end
    local invocation = "x(" .. table.concat(args, ", ") .. ")"
    local intercept = arity == 0
        and "nativeGetfenv and x == nativeGetfenv"
        or "nativeGetfenv and x == nativeGetfenv and (R[b[1]] == nil or R[b[1]] == 1)"
    return "x = R[a]\\n"
        .. "if " .. intercept .. " then\\n"
        .. "    return Env\\n"
        .. "end\\n"
        .. "return " .. invocation
end

for arity = 0, 3 do
    bodies["CALL" .. tostring(arity)] = callBody(arity)
    bodies["TAILCALL" .. tostring(arity)] = tailCallBody(arity)
end

function M.merge(target)
    for name, body in pairs(bodies) do
        target[name] = body
    end
    return target
end

return M
`,"prometheus.vm.runtime":`-- Builds the Lua 5.1 runtime used by the bytecode emitter. The emitter replaces
-- __PROTOTYPES__ with the startup reconstruction call before parsing the source.
local dispatch = require("prometheus.vm.runtime_dispatch")
local Layout = require("prometheus.vm.layout")

local Runtime = {}

-- Do not query \`getfenv(wrapper)\` from the wrapper body: that self-reference
-- forms a closure cycle that Cff can keep alive after the wrapper is discarded.
local template = [=[
return (function(prototypes, ...)
local nativeGetfenv, nativeSetfenv = getfenv, setfenv
local nativeUnpack = unpack or table.unpack
local nativeTonumber, nativeError = tonumber, error
local nativeSelect, nativeIpairs = select, ipairs

local function pack(...)
    return { [__COUNT_KEY__] = nativeSelect("#", ...), ... }
end

local make

local function loop(P, U, Env, R, V)
    local code, K = P[__FIELD_code__], P[__FIELD_constants__]
    local pc = 1
    local I, opcode, a, b, c, d, x, y, z
    while true do
        I = code[pc]
        pc = pc + 1
        opcode = I[1]
        __FETCH_OPERANDS__
        __DISPATCH__
        I, opcode, a, b, c, d, x, y, z = nil, nil, nil, nil, nil, nil, nil, nil, nil
    end
end

local function start(P, U, Env, ...)
    local R
    local params = P[__FIELD_params__]
    local V
    if not P[__FIELD_vararg__] and #params <= 3 then
        R = {}
        local argc = nativeSelect("#", ...)
        for i = 1, #params do
            local param = params[i]
            local value
            if i <= argc then value = nativeSelect(i, ...) end
            if param[2] then
                R[param[1]] = { value }
            else
                R[param[1]] = value
            end
        end
    else
        local incoming = pack(...)
        R = {}
        for i = 1, #params do
            local param = params[i]
            local value = incoming[i]
            if param[2] then
                R[param[1]] = { value }
            else
                R[param[1]] = value
            end
        end
        V = { [__COUNT_KEY__] = 0 }
        if P[__FIELD_vararg__] then
            local first = #params + 1
            if incoming[__COUNT_KEY__] > #params then
                V[__COUNT_KEY__] = incoming[__COUNT_KEY__] - #params
            end
            for i = 1, V[__COUNT_KEY__] do
                V[i] = incoming[first + i - 1]
            end
        end
        incoming = nil
    end
    return loop(P, U, Env, R, V)
end

make = function(P, U, inheritedEnv)
    local wrapper
    if nativeGetfenv and nativeSetfenv then
        wrapper = function(...)
            local Env = nativeGetfenv(1)
            return start(P, U, Env, ...)
        end
        nativeSetfenv(wrapper, inheritedEnv)
    else
        wrapper = function(...)
            return start(P, U, inheritedEnv, ...)
        end
    end
    return wrapper
end

local entryEnv = nativeGetfenv and nativeGetfenv(1) or _ENV or _G
return make(prototypes[1], {}, entryEnv)(...)
end)(__PROTOTYPES__, ...)
]=]

function Runtime.build(layout)
    layout = layout or Layout.new()
    local operands = layout.operands
    local fetch = "a, b, c, d = I[" .. tostring(operands[1]) .. "], I["
        .. tostring(operands[2]) .. "], I[" .. tostring(operands[3]) .. "], I["
        .. tostring(operands[4]) .. "]"
    local source = template:gsub("__FETCH_OPERANDS__", function()
        return fetch
    end):gsub("__DISPATCH__", function()
        return dispatch.build(layout.opcodes)
    end)
    source = source:gsub('__FIELD_(%w+)__', function(name)
        return tostring(assert(layout.fields[name], 'Missing VM prototype key'))
    end):gsub('__COUNT_KEY__', function() return tostring(layout.countKey) end)
    return source
end

return Runtime
`,"prometheus.vm.optimize":`-- Conservative, basic-block-local peephole passes for VM prototypes.
local opcodes = require('prometheus.vm.opcodes')
local names = {}
for name, id in pairs(opcodes) do names[id] = name end

local function name(ins) return names[ins[1]] end
local function copy(ins)
    local result = {}
    for i = 1, #ins do result[i] = ins[i] end
    return result
end
local function isUnary(op) return op == 'NOT' or op == 'NEG' or op == 'LEN' end
local function isBinary(op)
    return op == 'ADD' or op == 'SUB' or op == 'MUL' or op == 'DIV'
        or op == 'MOD' or op == 'POW' or op == 'CONCAT' or op == 'LT'
        or op == 'LE' or op == 'GT' or op == 'GE' or op == 'EQ' or op == 'NE'
end
local function producer(ins)
    local op = name(ins)
    if op == 'LOAD' or op == 'NIL' or op == 'GLOBAL' or op == 'GETUP'
        or op == 'GETCELL' or op == 'GETTABLE' or op == 'NOT' or op == 'NEG'
        or op == 'LEN' or isBinary(op) then return ins[2] end
    if op == 'CALL' or op == 'CALL0' or op == 'CALL1' or op == 'CALL2' or op == 'CALL3' then
        if ins[5] == 1 then return ins[2] end
    end
end
local function terminal(op)
    return op == 'JMP' or op == 'RETURN' or op == 'TAILCALL'
        or op == 'RETURN0' or op == 'RETURN1' or op == 'RETURN2' or op == 'RETURN3'
        or op == 'TAILCALL0' or op == 'TAILCALL1' or op == 'TAILCALL2' or op == 'TAILCALL3'
end

-- Track only values proven nil. An unknown writer invalidates the proof.
local function updateNil(state, ins)
    local op = name(ins)
    if op == 'CLEAR' then state[ins[2]] = true; return end
    if op == 'CLEARS' then
        for _, reg in ipairs(ins[2] or {}) do state[reg] = true end
        return
    end
    if op == 'NIL' then state[ins[2]] = true; return end
    if op == 'MOVE' then
        state[ins[2]] = state[ins[3]] and true or nil
        return
    end
    if op == 'JTRUE' or op == 'JFALSE' then state[ins[2]] = true; return end
    if op == 'FORPREP' then state[ins[2]], state[ins[3]], state[ins[4]] = nil, nil, nil; return end
    if op == 'FORCHECK' then state[ins[2]] = nil; return end
    if op == 'EXPAND' then return end -- Writes table fields, not VM registers.
    local writes = op == 'LOAD' or op == 'NIL' or op == 'MOVE' or op == 'CELL'
        or op == 'GETCELL' or op == 'GETUP' or op == 'GLOBAL' or op == 'GETTABLE'
        or op == 'TABLE' or op == 'ARGS' or op == 'TAKE' or op == 'VARARG'
        or op == 'CLOSURE' or isUnary(op) or isBinary(op)
    if op == 'CALL' or op == 'CALL0' or op == 'CALL1' or op == 'CALL2' or op == 'CALL3' then
        if ins[5] == 0 then return end
        state[ins[2]] = nil; return
    end
    if writes then state[ins[2]] = nil; return end
    if op == 'JMP' or op == 'SETCELL' or op == 'SETUP' or op == 'SETGLOBAL'
        or op == 'SETTABLE' or op == 'TAILCALL' or op == 'TAILCALL0'
        or op == 'TAILCALL1' or op == 'TAILCALL2' or op == 'TAILCALL3'
        or op == 'RETURN' or op == 'RETURN0' or op == 'RETURN1'
        or op == 'RETURN2' or op == 'RETURN3' then return end
    for reg in pairs(state) do state[reg] = nil end
end

local function initialNil(proto, first)
    local state = {}
    if first == 1 then
        -- A back edge to the first block can carry values from an earlier pass.
        for _, instruction in ipairs(proto.code) do
            local op = name(instruction)
            if (op == 'JMP' and instruction[2] == 1)
                or ((op == 'JTRUE' or op == 'JFALSE') and instruction[3] == 1) then
                return state
            end
        end
        for reg = 1, proto.maxRegister or 0 do state[reg] = true end
        for _, param in ipairs(proto.params or {}) do state[param[1]] = nil end
    end
    return state
end
local function rewriteBlock(block, proto)
    local result, state, i = {}, initialNil(proto, block[1].pc), 1
    local function emit(item)
        result[#result + 1] = item
        updateNil(state, item.ins)
    end
    while i <= #block do
        local item, ins = block[i], block[i].ins
        local dst = producer(ins)
        if dst and state[dst] then
            local moveAt = i + 1
            while moveAt <= #block and name(block[moveAt].ins) == 'CLEAR' do
                moveAt = moveAt + 1
            end
            if moveAt <= #block and name(block[moveAt].ins) == 'MOVE'
                and block[moveAt].ins[3] == dst then
                local target, ok = block[moveAt].ins[2], true
                if target == dst then ok = false end
                for j = i + 1, moveAt - 1 do
                    local reg = block[j].ins[2]
                    if reg == dst or reg == target then ok = false end
                end
                local last, found = moveAt + 1, false
                while ok and last <= #block and name(block[last].ins) == 'CLEAR' do
                    local reg = block[last].ins[2]
                    if reg == target then ok = false end
                    if reg == dst then found = true; break end
                    last = last + 1
                end
                if ok and found then
                    local changed = copy(ins); changed[2] = target
                    emit({pc = item.pc, ins = changed})
                    for j = i + 1, moveAt - 1 do emit(block[j]) end
                    for j = moveAt + 1, last do
                        if block[j].ins[2] ~= dst then emit(block[j]) end
                    end
                    i = last + 1
                else
                    emit(item); i = i + 1
                end
            else
                emit(item); i = i + 1
            end
        elseif name(ins) == 'MOVE' then
            local temp, source = ins[2], ins[3]
            local consumer = i + 1
            if temp ~= source and state[temp] then
                while consumer <= #block do
                    local pure = name(block[consumer].ins)
                    if pure ~= 'LOAD' and pure ~= 'NIL' then break end
                    local written = block[consumer].ins[2]
                    if written == temp or written == source then break end
                    consumer = consumer + 1
                end
                if consumer <= #block then
                    local use, useOp = block[consumer].ins, name(block[consumer].ins)
                    local used = isUnary(useOp) and use[3] == temp
                        or isBinary(useOp) and (use[3] == temp or use[4] == temp)
                    if used and use[2] ~= temp then
                        local last, found = consumer + 1, false
                        while last <= #block and name(block[last].ins) == 'CLEAR' do
                            if block[last].ins[2] == temp then found = true; break end
                            last = last + 1
                        end
                        if found then
                            -- The removed MOVE's destination is known nil and stays nil.
                            for j = i + 1, consumer - 1 do emit(block[j]) end
                            local changed = copy(use)
                            if changed[3] == temp then changed[3] = source end
                            if changed[4] == temp then changed[4] = source end
                            emit({pc = block[consumer].pc, ins = changed})
                            for j = consumer + 1, last do
                                if block[j].ins[2] ~= temp then emit(block[j]) end
                            end
                            i = last + 1
                        else
                            emit(item); i = i + 1
                        end
                    else
                        emit(item); i = i + 1
                    end
                else
                    emit(item); i = i + 1
                end
            else
                emit(item); i = i + 1
            end
        else
            emit(item); i = i + 1
        end
    end
    return result
end

local function compactBlock(block, proto, output)
    local state = initialNil(proto, block[1].pc)
    local pending = {}
    local function flush()
        if #pending > 0 then
            if #pending > 1 and opcodes.CLEARS then
                local regs, pcs = {}, {}
                for _, item in ipairs(pending) do regs[#regs + 1] = item.ins[2]; pcs[#pcs + 1] = item.pc end
                output[#output + 1] = {ins = {opcodes.CLEARS, regs}, pcs = pcs}
            else
                for _, item in ipairs(pending) do output[#output + 1] = {ins = item.ins, pcs = {item.pc}} end
            end
            pending = {}
        end
    end
    for _, item in ipairs(block) do
        local ins = item.ins
        if name(ins) == 'CLEAR' then
            local reg = ins[2]
            if not state[reg] then pending[#pending + 1] = item; state[reg] = true end
        else
            flush()
            updateNil(state, ins)
            output[#output + 1] = {ins = ins, pcs = {item.pc}}
        end
    end
    flush()
end

local function optimizeCode(proto)
    local code, count = proto.code, #proto.code
    if count == 0 then return end
    local leaders = {[1] = true, [count + 1] = true}
    for pc, ins in ipairs(code) do
        local op = name(ins)
        if op == 'JMP' then
            leaders[pc + 1] = true; leaders[ins[2]] = true
        elseif op == 'JTRUE' or op == 'JFALSE' then
            leaders[pc + 1] = true; leaders[ins[3]] = true
        elseif terminal(op) then leaders[pc + 1] = true end
    end
    local starts = {}
    for pc = 1, count + 1 do if leaders[pc] then starts[#starts + 1] = pc end end
    local output, oldToNew = {}, {}
    for b = 1, #starts - 1 do
        local first, last = starts[b], starts[b + 1] - 1
        local block = {}
        for pc = first, last do block[#block + 1] = {pc = pc, ins = code[pc]} end
        block = rewriteBlock(block, proto)
        local before = #output
        compactBlock(block, proto, output)
        -- Map retained and batched original instructions to their emitted PC.
        for index = before + 1, #output do
            local entry = output[index]
            for _, pc in ipairs(entry.pcs) do oldToNew[pc] = index end
        end
        local nextPc = #output + 1
        for pc = last, first, -1 do
            if oldToNew[pc] then nextPc = oldToNew[pc] else oldToNew[pc] = nextPc end
        end
    end
    oldToNew[count + 1] = #output + 1
    for _, entry in ipairs(output) do
        local ins, op = entry.ins, name(entry.ins)
        if op == 'JMP' then ins[2] = oldToNew[ins[2]]
        elseif op == 'JTRUE' or op == 'JFALSE' then ins[3] = oldToNew[ins[3]] end
    end
    local compact = {}
    for _, entry in ipairs(output) do compact[#compact + 1] = entry.ins end
    proto.code = compact
end

local function optimize(proto)
    for _, child in ipairs(proto.children or {}) do optimize(child) end
    optimizeCode(proto)
    return proto
end

return optimize
`,"prometheus.vm.opcodes":`-- Semantic instruction IDs for compiler IR. Emission assigns randomized IDs.
local names = {
    'LOAD', 'NIL', 'MOVE', 'CLEAR', 'CELL', 'GETCELL', 'SETCELL',
    'GETUP', 'SETUP', 'GLOBAL', 'SETGLOBAL', 'GETTABLE', 'SETTABLE',
    'TABLE', 'EXPAND', 'ARGS', 'TAKE', 'VARARG', 'CALL', 'RETURN',
    'TAILCALL', 'CLOSURE', 'JMP', 'JFALSE', 'JTRUE',
    'ADD', 'SUB', 'MUL', 'DIV', 'MOD', 'POW', 'CONCAT',
    'LT', 'LE', 'GT', 'GE', 'EQ', 'NE', 'NOT', 'NEG', 'LEN',
    'FORPREP', 'FORCHECK',
    'CLEARS', 'CALL0', 'CALL1', 'CALL2', 'CALL3',
    'TAILCALL0', 'TAILCALL1', 'TAILCALL2', 'TAILCALL3',
    'RETURN0', 'RETURN1', 'RETURN2', 'RETURN3',
}
local opcodes = {}
for id, name in ipairs(names) do opcodes[name] = id end
return opcodes
`,"prometheus.vm.layout":`-- Choose instruction encoding and metadata keys per VM. Compiler IR stays semantic.
local opcodes = require('prometheus.vm.opcodes')
local shuffle = require('prometheus.util').shuffle
local fields = {'code', 'constants', 'captures', 'params', 'vararg', 'maxRegister', 'children'}
local Layout = {}
Layout.__index = Layout

function Layout.new()
    local entries, ids = {}, {}
    for name, id in pairs(opcodes) do
        entries[#entries + 1] = {name = name, id = id}
    end
    table.sort(entries, function(left, right) return left.id < right.id end)
    for i = 1, #entries do ids[i] = i end
    shuffle(ids)
    local layout = setmetatable({opcodes = {}, ids = {},
        operands = shuffle({2, 3, 4, 5})}, Layout)
    for i, entry in ipairs(entries) do
        layout.opcodes[entry.name] = ids[i]
        layout.ids[entry.id] = ids[i]
    end
    layout.fields = {}
    local used = {}
    for _, name in ipairs(fields) do
        local key
        repeat key = math.random(1024, 16777215) until not used[key]
        used[key] = true
        layout.fields[name] = key
    end
    -- Counted tuples also contain positive array indices, so keep metadata negative.
    layout.countKey = -math.random(1024, 16777215)
    return layout
end

function Layout:encode(instruction)
    local encoded = {self.ids[instruction[1]] or instruction[1]}
    local length = 1
    for operand = 2, #instruction do
        local slot = assert(self.operands[operand - 1], 'Missing VM operand slot')
        encoded[slot] = instruction[operand]
        length = math.max(length, slot)
    end
    return encoded, length
end

return Layout
`,"prometheus.vm.flatten":`-- Flatten a generated interpreter without virtualizing its large data initializer.
local Ast = require('prometheus.ast')
local visitast = require('prometheus.visitast')
local CffCompiler = require('prometheus.cff.compiler')
local analyzeBindings = require('prometheus.bindinganalysis')

local function externalVariables(ast, runtime)
    local owned, variables, seen = {}, {}, {}
    local wrapper = Ast.TopNode(Ast.Block({Ast.ReturnStatement({runtime})}))
    visitast(wrapper, function(node)
        if node.kind == 'Block' and node.scope then owned[node.scope] = true end
    end)
    local writes = false
    visitast(wrapper, function(node)
        local kind = node.kind
        if kind == 'VariableExpression' or kind == 'GlobalVariableExpression'
            or kind == 'AssignmentVariable' or kind == 'AssignmentGlobalVariable'
            or kind == 'FunctionDeclaration' then
            local scope = node.scope
            if scope and not scope.isGlobal and not owned[scope] then
                if kind == 'AssignmentVariable' or kind == 'AssignmentGlobalVariable'
                    or (kind == 'FunctionDeclaration' and #node.indices == 0) then
                    writes = true
                end
                seen[scope] = seen[scope] or {}
                if not seen[scope][node.id] then
                    variables[#variables + 1] = node.symbol
                    seen[scope][node.id] = true
                end
            end
        end
    end)
    -- A value prefix preserves shared tables/functions, but cannot forward writes
    -- to an outer lexical local. Use the ordinary compiler in that uncommon case.
    return variables, writes
end

return function(ast)
    analyzeBindings(ast)
    local runtime = ast.vmRuntime
    local variables, writes = externalVariables(ast, runtime)
    if writes then return nil end
    -- Give standalone captures fresh parameter bindings. The forwarding reads
    -- below still point to the actual outer symbols, without textual rebinding.
    local parameters, replacements = {}, {}
    local forwarded = {}
    for i, symbol in ipairs(variables) do
        local parameter = Ast.LocalSymbol('runtime_capture_' .. i)
        parameters[i], replacements[symbol] = parameter, parameter
        forwarded[i] = Ast.VariableExpression(symbol)
    end
    forwarded[#forwarded + 1] = Ast.VarargExpression()
    local wrapper = Ast.TopNode(Ast.Block({Ast.ReturnStatement({runtime})}))
    visitast(wrapper, nil, function(node)
        local parameter = replacements[node.symbol]
        if parameter then
            if node.kind == 'VariableExpression' then return Ast.VariableExpression(parameter) end
            if node.kind == 'FunctionDeclaration' then node.symbol = parameter end
        end
    end)
    local statements, arguments = {}, {Ast.VarargExpression()}
    if #parameters > 0 then
        statements[1] = Ast.LocalVariableDeclaration(parameters, {Ast.VarargExpression()})
        arguments = {Ast.FunctionCallExpression(Ast.GlobalVariableExpression('select'), {
            Ast.NumberExpression(#parameters + 1), Ast.VarargExpression(),
        })}
    end
    statements[#statements + 1] = Ast.ReturnStatement({Ast.FunctionCallExpression(runtime, arguments)})
    local standalone = Ast.TopNode(Ast.Block(statements))
    local flattened = CffCompiler:new():compile(standalone)
    local replacement = Ast.FunctionLiteralExpression({Ast.VarargExpression()}, Ast.Block({
        Ast.ReturnStatement({Ast.FunctionCallExpression(
            Ast.FunctionLiteralExpression({Ast.VarargExpression()}, flattened.body), forwarded)}),
    }))
    visitast(ast, function(node)
        if node == runtime then return replacement, true end
    end)
    ast.vmRuntime = replacement
    analyzeBindings(ast)
    return ast
end
`,"prometheus.vm.expressions_tables":`local Ast = require("prometheus.ast")
local Kind = Ast.AstKind

local function expandable(node)
	return node and not node.isParenthesizedExpression and
		(node.kind == Kind.FunctionCallExpression or
		 node.kind == Kind.PassSelfFunctionCallExpression or
		 node.kind == Kind.VarargExpression)
end

local function packed(self, registers, tail)
	local snapshot = {}
	for i, register in ipairs(registers) do snapshot[i] = register end
	local tuple = self:alloc()
	self:emit("ARGS", tuple, snapshot, tail or 0)
	return tuple
end

local function flush(self, tableReg, registers, firstIndex)
	if #registers == 0 then return end
	local tuple = packed(self, registers, 0)
	self:emit("EXPAND", tableReg, firstIndex, tuple)
	self:free(tuple)
	for _, register in ipairs(registers) do self:free(register) end
	for i = #registers, 1, -1 do registers[i] = nil end
end

return function(self, node)
	local tableReg = self:alloc()
	self:emit("TABLE", tableReg)
	local arrayIndex, batchStart, batch = 1, 1, {}
	for index, entry in ipairs(node.entries) do
		if entry.kind == Kind.TableEntry then
			if index == #node.entries and expandable(entry.value) then
				local tail
				if entry.value.kind == Kind.VarargExpression then
					tail = self:alloc()
					self:emit("VARARG", tail)
				else
					tail = self:call(entry.value, -1)[1]
				end
				local tuple = packed(self, batch, tail)
				self:emit("EXPAND", tableReg, batchStart, tuple)
				self:free(tuple)
				for _, register in ipairs(batch) do self:free(register) end
				for i = #batch, 1, -1 do batch[i] = nil end
				self:free(tail)
			else
				local value = self:expression(entry.value, 1)[1]
				batch[#batch + 1] = value
				arrayIndex = arrayIndex + 1
				if #batch == 1 then batchStart = arrayIndex - 1 end
				if #batch == 50 then
					flush(self, tableReg, batch, batchStart)
					batchStart = arrayIndex
				end
			end
		else
			local key = self:expression(entry.key, 1)[1]
			local value = self:expression(entry.value, 1)[1]
			self:emit("SETTABLE", tableReg, key, value)
			self:free(value)
			self:free(key)
		end
	end
	flush(self, tableReg, batch, batchStart)
	return tableReg
end
`,"prometheus.vm.expressions":`local Ast = require("prometheus.ast")
local Kind = Ast.AstKind
local compileTable = require("prometheus.vm.expressions_tables")

local binary = {
	[Kind.AddExpression] = "ADD", [Kind.SubExpression] = "SUB",
	[Kind.MulExpression] = "MUL", [Kind.DivExpression] = "DIV",
	[Kind.ModExpression] = "MOD", [Kind.PowExpression] = "POW",
	[Kind.StrCatExpression] = "CONCAT", [Kind.LessThanExpression] = "LT",
	[Kind.LessThanOrEqualsExpression] = "LE", [Kind.GreaterThanExpression] = "GT",
	[Kind.GreaterThanOrEqualsExpression] = "GE", [Kind.EqualsExpression] = "EQ",
	[Kind.NotEqualsExpression] = "NE",
}
local unary = {
	[Kind.NotExpression] = "NOT", [Kind.NegateExpression] = "NEG",
	[Kind.LenExpression] = "LEN",
}

local function install(Compiler)
	local function load(self, value)
		return self:load(value)
	end

	local function numberValue(value)
		if type(value) ~= "string" then return value end
		local prefix = value:sub(1, 2):lower()
		if prefix == "0b" then
			local result = 0
			for i = 3, #value do
				local digit = value:sub(i, i)
				assert(digit == "0" or digit == "1", "invalid binary number: " .. value)
				result = result * 2 + (digit == "1" and 1 or 0)
			end
			return result
		end
		local number = tonumber(value)
		assert(number ~= nil, "invalid numeric literal: " .. value)
		return number
	end

	local function packed(self, regs, tail)
		local result = self:alloc()
		self:emit("ARGS", result, regs, tail or 0)
		return result
	end

	local function expandable(node)
		if not node or node.isParenthesizedExpression then return false end
		return node.kind == Kind.FunctionCallExpression
			or node.kind == Kind.PassSelfFunctionCallExpression
			or node.kind == Kind.VarargExpression
	end

	local function packList(self, expressions, prefix)
		local regs = {}
		for i, reg in ipairs(prefix or {}) do regs[i] = reg end
		local tail = 0
		for i, node in ipairs(expressions) do
			if i == #expressions and expandable(node) then
				if node.kind == Kind.VarargExpression then
					tail = self:alloc()
					self:emit("VARARG", tail)
				else
					tail = self:call(node, -1)[1]
				end
			else
				regs[#regs + 1] = self:expression(node, 1)[1]
			end
		end
		local result = packed(self, regs, tail)
		for _, reg in ipairs(regs) do self:free(reg) end
		if tail ~= 0 then self:free(tail) end
		return result
	end

	local function scalar(self, node)
		local kind = node.kind
		if kind == Kind.NilExpression then
			local reg = self:alloc(); self:emit("NIL", reg); return reg
		elseif kind == Kind.NumberExpression then
			return load(self, numberValue(node.value))
		elseif kind == Kind.BooleanExpression or kind == Kind.StringExpression then
			return load(self, node.value)
		elseif kind == Kind.VariableExpression or kind == Kind.GlobalVariableExpression then
			return self:readVariable(node.scope, node.id)
		elseif kind == Kind.VarargExpression then
			local tuple = self:alloc(); self:emit("VARARG", tuple)
			local reg = self:alloc(); self:emit("TAKE", reg, tuple, 1)
			self:free(tuple); return reg
		elseif kind == Kind.IndexExpression then
			local base = self:expression(node.base, 1)[1]
			local key = self:expression(node.index, 1)[1]
			local result = self:alloc(); self:emit("GETTABLE", result, base, key)
			self:free(key); self:free(base); return result
		elseif binary[kind] then
			local left = self:expression(node.lhs, 1)[1]
			local right = self:expression(node.rhs, 1)[1]
			local result = self:alloc(); self:emit(binary[kind], result, left, right)
			self:free(right); self:free(left); return result
		elseif unary[kind] then
			local source = self:expression(node.rhs, 1)[1]
			local result = self:alloc(); self:emit(unary[kind], result, source)
			self:free(source); return result
		elseif kind == Kind.AndExpression or kind == Kind.OrExpression then
			local left = self:expression(node.lhs, 1)[1]
			local result = self:alloc(); self:emit("MOVE", result, left)
			local branch = self:emit(kind == Kind.AndExpression and "JFALSE" or "JTRUE", left, 0)
			self:free(left)
			local right = self:expression(node.rhs, 1)[1]
			self:emit("MOVE", result, right); self:free(right)
			local endJump = self:emit("JMP", 0)
			local skipped = self:position()
			self:emit("CLEAR", left)
			local finish = self:position()
			self:patch(branch, 2, skipped)
			self:patch(endJump, 1, finish)
			return result
		elseif kind == Kind.IfElseExpression then
			local result = self:alloc()
			local endJumps = {}
			local condition = self:expression(node.condition, 1)[1]
			local nextBranch = self:emit("JFALSE", condition, 0); self:free(condition)
			local value = self:expression(node.true_value, 1)[1]
			self:emit("MOVE", result, value); self:free(value)
			endJumps[#endJumps + 1] = self:emit("JMP", 0)
			local falseStart = self:position()
			self:patch(nextBranch, 2, falseStart)
			self:emit("CLEAR", condition)
			for _, clause in ipairs(node.elseifs or {}) do
				condition = self:expression(clause.condition, 1)[1]
				nextBranch = self:emit("JFALSE", condition, 0); self:free(condition)
				value = self:expression(clause.value, 1)[1]
				self:emit("MOVE", result, value); self:free(value)
				endJumps[#endJumps + 1] = self:emit("JMP", 0)
				falseStart = self:position()
				self:patch(nextBranch, 2, falseStart)
				self:emit("CLEAR", condition)
			end
			value = self:expression(node.false_value, 1)[1]
			self:emit("MOVE", result, value); self:free(value)
			local finish = self:position()
			for _, jump in ipairs(endJumps) do self:patch(jump, 1, finish) end
			return result
		elseif kind == Kind.FunctionLiteralExpression then
			return self:functionLiteral(node)
		elseif kind == Kind.TableConstructorExpression then
			return compileTable(self, node)
		elseif kind == Kind.FunctionCallExpression or kind == Kind.PassSelfFunctionCallExpression then
			return self:call(node, 1)[1]
		end
		error("unsupported expression kind: " .. tostring(kind))
	end

	function Compiler:expression(node, count)
		count = count == nil and 1 or count
		local forceScalarPack = count == -1 and node.isParenthesizedExpression
		if forceScalarPack then count = 1 end
		if count == 0 then
			if node.kind == Kind.FunctionCallExpression or node.kind == Kind.PassSelfFunctionCallExpression then
				self:call(node, 0)
			else
				self:free(scalar(self, node))
			end
			return {}
		end
		if node.kind == Kind.FunctionCallExpression or node.kind == Kind.PassSelfFunctionCallExpression then
			local results = self:call(node, count)
			if forceScalarPack then
				local tuple = packed(self, {results[1]}, 0)
				self:free(results[1])
				return {tuple}
			end
			return results
		end
		if node.kind == Kind.VarargExpression and count ~= 1 then
			local tuple = self:alloc(); self:emit("VARARG", tuple)
			if count == -1 then return {tuple} end
			local results = {}
			for i = 1, count do
				results[i] = self:alloc(); self:emit("TAKE", results[i], tuple, i)
			end
			self:free(tuple); return results
		end
		local value = scalar(self, node)
		if forceScalarPack then
			local tuple = packed(self, {value}, 0)
			self:free(value)
			return {tuple}
		end
		if count == -1 then
			local tuple = packed(self, {value}, 0)
			self:free(value)
			return {tuple}
		end
		local results = {value}
		while #results < count do
			local nilReg = self:alloc(); self:emit("NIL", nilReg)
			results[#results + 1] = nilReg
		end
		return results
	end

	function Compiler:list(expressions, count)
		expressions = expressions or {}
		if count == 0 then
			for _, node in ipairs(expressions) do self:expression(node, 0) end
			return {}
		end
		if count ~= nil then
			local results = {}
			for i, node in ipairs(expressions) do
				local remaining = count - #results
				if remaining <= 0 then
					self:expression(node, 0)
				elseif i == #expressions and expandable(node) then
					for _, register in ipairs(self:expression(node, remaining)) do
						results[#results + 1] = register
					end
				else
					results[#results + 1] = self:expression(node, 1)[1]
				end
			end
			while #results < count do results[#results + 1] = self:load(nil) end
			return results
		end
		local tuple = packList(self, expressions)
		return {tuple}
	end

	require('prometheus.vm.calls')(Compiler, packList, expandable)
end

return install
`,"prometheus.vm.emit":`-- Emit scattered data, startup reconstruction, and a generated interpreter.
local Parser = require('prometheus.parser')
local Enums = require('prometheus.enums')
local Runtime = require('prometheus.vm.runtime')
local Layout = require('prometheus.vm.layout')
local Data = require('prometheus.vm.data')
local Source = require('prometheus.source')
local Emit = {}

function Emit.source(proto, layout)
    layout = layout or Layout.new()
    local data, tables, root = Data.encode(proto, layout)
    local initializer = 'rebuild(' .. data .. ',' .. tables .. ',' .. root .. ')'
    local source, count = Runtime.build(layout):gsub('__PROTOTYPES__', function() return initializer end)
    assert(count == 1, 'Runtime template must contain one prototype marker')
    return Data.rebuild .. source
end

function Emit.ast(proto)
    local source = Emit.source(proto)
    local ast = Parser:new({LuaVersion = Enums.LuaVersion.Lua51}):parse(source, Source.internal('VM', source))
    local invocation = ast.body.statements[#ast.body.statements].args[1]
    ast.vmRuntime = invocation.base
    -- Only the large shard literal stays native. Cff protects the reconstruction call/helper.
    ast.vmData = invocation.args[1].args[1]
    return ast
end

return Emit
`,"prometheus.vm.data":`-- Scatter the emitted table graph; rebuild ordinary tables once before VM startup.
local Ast = require('prometheus.ast')
local Unparser = require('prometheus.unparser')
local Enums = require('prometheus.enums')
local shuffle = require('prometheus.util').shuffle
local Data = {}

Data.rebuild = [=[
local function rebuild(shards, count, root)
    local tables = {}
    for i = 1, count do tables[i] = {} end
    for i = 1, #shards do
        local shard = shards[i]
        for j = 1, #shard do
            local record = shard[j]
            local value = record[3]
            if record[4] then value = tables[value] end
            tables[record[1]][record[2]] = value
        end
        shards[i] = nil
    end
    return tables[root]
end
]=]

function Data.encode(proto, layout)
    local function prototype(value)
        local result, code, children = {}, {}, {}
        for i, instruction in ipairs(value.code) do
            code[i] = layout:encode(instruction)
        end
        for i, child in ipairs(value.children) do children[i] = prototype(child) end
        result[layout.fields.code] = code
        result[layout.fields.children] = children
        for _, name in ipairs({'constants', 'captures', 'params', 'vararg', 'maxRegister'}) do
            result[layout.fields[name]] = value[name]
        end
        return result
    end
    local root = {prototype(proto)}
    local tables, indices, keys = {}, {}, {}
    local function collect(value)
        if indices[value] then return end
        tables[#tables + 1] = value
        indices[value] = #tables
        local sorted = {}
        for key in pairs(value) do sorted[#sorted + 1] = key end
        table.sort(sorted)
        keys[value] = sorted
        for _, key in ipairs(sorted) do
            if type(value[key]) == 'table' then collect(value[key]) end
        end
    end
    collect(root)
    local ids = {}
    for i = 1, #tables do ids[i] = i end
    shuffle(ids)
    local unparser = Unparser:new({LuaVersion = Enums.LuaVersion.Lua51})
    local records = {}
    for i, value in ipairs(tables) do
        for _, key in ipairs(keys[value]) do
            local entry, reference = value[key], ''
            if type(entry) == 'table' then
                entry, reference = ids[indices[entry]], ',1'
            end
            local literal = unparser:unparseExpression(Ast.ConstantNode(entry), 0)
            records[#records + 1] = '{' .. ids[i] .. ',' .. key .. ',' .. literal .. reference .. '}'
        end
    end
    shuffle(records)
    local shards = {}
    local count = math.random(3, 5)
    for i = 1, count do shards[i] = {} end
    for i, record in ipairs(records) do
        local shard = shards[(i - 1) % count + 1]
        shard[#shard + 1] = record
    end
    for i, shard in ipairs(shards) do shards[i] = '{' .. table.concat(shard, ',') .. '}' end
    return '{' .. table.concat(shards, ',') .. '}', #tables, ids[indices[root]]
end

return Data
`,"prometheus.vm.compiler":`-- Lower scoped AST nodes into function prototypes containing semantic instructions.
local analyze = require('prometheus.vm.analysis')
local opcodes = require('prometheus.vm.opcodes')
local optimize = require('prometheus.vm.optimize')
local Compiler = {}
Compiler.__index = Compiler

function Compiler:new(analysis, node, parent)
    local compiler = setmetatable({
        analysis = analysis, owner = node.body.scope, parent = parent,
        proto = {code = {}, constants = {}, children = {}, captures = {},
            params = {}, vararg = node.kind == 'TopNode', maxRegister = 0},
        locals = {}, upvalues = {}, constantIds = {}, registers = {}, freeRegisters = {},
        scopeStack = {}, loops = {},
    }, self)
    for _, arg in ipairs(node.args or {}) do
        if arg.kind == 'VarargExpression' then
            compiler.proto.vararg = true
        else
            compiler.proto.params[#compiler.proto.params + 1] = {
                compiler:localRegister(arg.scope, arg.id),
                compiler:isCaptured(arg.scope, arg.id),
            }
        end
    end
    return compiler
end

function Compiler:emit(op, ...)
    assert(opcodes[op], 'Unknown VM instruction: ' .. tostring(op))
    local code = self.proto.code
    code[#code + 1] = {opcodes[op], ...}
    return #code
end

function Compiler:position()
    return #self.proto.code + 1
end

function Compiler:patch(index, operand, value)
    self.proto.code[index][operand + 1] = value
end

function Compiler:alloc()
    local register = table.remove(self.freeRegisters)
    if not register then
        register = self.proto.maxRegister + 1
        self.proto.maxRegister = register
    end
    assert(not self.registers[register], 'Register already allocated')
    self.registers[register] = 'temporary'
    return register
end

function Compiler:free(register)
    assert(self.registers[register] == 'temporary', 'Cannot release register ' .. tostring(register))
    self:emit('CLEAR', register)
    self.registers[register] = nil
    self.freeRegisters[#self.freeRegisters + 1] = register
end

function Compiler:localRegister(scope, id)
    assert(self.analysis.owners[scope] == self.owner, 'Local belongs to another function')
    self.locals[scope] = self.locals[scope] or {}
    if not self.locals[scope][id] then
        local register = self:alloc()
        self.registers[register] = 'local'
        self.locals[scope][id] = register
    end
    return self.locals[scope][id]
end

function Compiler:isCaptured(scope, id)
    return not not (self.analysis.captured[scope] and self.analysis.captured[scope][id])
end

function Compiler:constant(value)
    assert(value ~= nil, 'Nil is represented by its own instruction')
    local ids = self.constantIds[type(value)]
    if not ids then ids = {}; self.constantIds[type(value)] = ids end
    -- NaN cannot be a table key; signed zero must not collapse into positive zero.
    local key = value
    if type(value) == 'number' and value == 0 then
        key = 1 / value < 0 and 'negative-zero' or 'positive-zero'
    end
    if value == value and ids[key] then return ids[key] end
    local index = #self.proto.constants + 1
    self.proto.constants[index] = value
    if value == value then ids[key] = index end
    return index
end

function Compiler:load(value)
    local register = self:alloc()
    if value == nil then self:emit('NIL', register)
    elseif type(value) == 'number' and value == 0 and 1 / value < 0 then
        -- Lua 5.1 merges signed-zero literals in one native function's constants.
        -- Materialize the sign with a VM operation so it cannot be lost in emitted data.
        self:emit('LOAD', register, self:constant(0))
        self:emit('NEG', register, register)
    else self:emit('LOAD', register, self:constant(value)) end
    return register
end

function Compiler:capture(scope, id)
    self.upvalues[scope] = self.upvalues[scope] or {}
    local index = self.upvalues[scope][id]
    if index then return index end
    assert(self.parent, 'Unresolved root upvalue')
    local description
    if self.analysis.owners[scope] == self.parent.owner then
        assert(self:isCaptured(scope, id), 'Captured local missing analysis')
        description = {0, self.parent:localRegister(scope, id)}
    else
        description = {1, self.parent:capture(scope, id)}
    end
    index = #self.proto.captures + 1
    self.proto.captures[index] = description
    self.upvalues[scope][id] = index
    return index
end

function Compiler:readVariable(scope, id)
    local register = self:alloc()
    if scope.isGlobal then
        self:emit('GLOBAL', register, self:constant(scope.variables[id]))
    elseif self.analysis.owners[scope] == self.owner then
        self:emit(self:isCaptured(scope, id) and 'GETCELL' or 'MOVE',
            register, self:localRegister(scope, id))
    else self:emit('GETUP', register, self:capture(scope, id)) end
    return register
end

function Compiler:writeVariable(scope, id, source)
    if scope.isGlobal then
        self:emit('SETGLOBAL', self:constant(scope.variables[id]), source)
    elseif self.analysis.owners[scope] == self.owner then
        self:emit(self:isCaptured(scope, id) and 'SETCELL' or 'MOVE',
            self:localRegister(scope, id), source)
    else self:emit('SETUP', self:capture(scope, id), source) end
end

function Compiler:initVariable(scope, id, source)
    self:emit(self:isCaptured(scope, id) and 'CELL' or 'MOVE',
        self:localRegister(scope, id), source or 0)
end

function Compiler:finish(node)
    self:block(node.body)
    self:emit('RETURN0')
    return self.proto
end

function Compiler:functionLiteral(node)
    local child = Compiler:new(self.analysis, node, self)
    local proto = child:finish(node)
    local children = self.proto.children
    children[#children + 1] = proto
    local register = self:alloc()
    self:emit('CLOSURE', register, #children)
    return register
end

function Compiler:compile(ast)
    local compiler = Compiler:new(analyze(ast), ast)
    return optimize(compiler:finish(ast))
end

require('prometheus.vm.expressions')(Compiler)
require('prometheus.vm.statements')(Compiler)
return Compiler
`,"prometheus.vm.calls":`-- Common calls and returns pass fixed value lists directly through native Lua.
local Kind = require('prometheus.ast').AstKind
local unpackValues = unpack or table.unpack

return function(Compiler, packList, expandable)
    function Compiler:call(node, count, tail)
        local fn, prefix
        if node.kind == Kind.PassSelfFunctionCallExpression then
            local object = self:expression(node.base, 1)[1]
            local key = self:load(node.passSelfFunctionName)
            fn = self:alloc(); self:emit('GETTABLE', fn, object, key)
            self:free(key)
            prefix = {object}
        else
            fn = self:expression(node.base, 1)[1]
        end

        local arity = #node.args + (prefix and 1 or 0)
        local fixed = arity <= 3 and not expandable(node.args[#node.args])
        local args, registers
        if fixed then
            registers = prefix or {}
            for _, argument in ipairs(node.args) do
                registers[#registers + 1] = self:expression(argument, 1)[1]
            end
            args = registers
        else
            args = packList(self, node.args, prefix)
        end
        local function releaseArguments()
            if fixed then
                for _, register in ipairs(registers) do self:free(register) end
            else
                self:free(args)
            end
            self:free(fn)
        end
        if tail then
            self:emit(fixed and ('TAILCALL' .. arity) or 'TAILCALL', fn, args)
            releaseArguments()
            return {}
        end
        local mode = count == 0 and 0 or (count == 1 and 1 or -1)
        local result = count ~= 0 and self:alloc() or 0
        self:emit(fixed and ('CALL' .. arity) or 'CALL', result, fn, args, mode)
        releaseArguments()
        if count == 0 then return {} end
        if count == -1 or count == 1 then return {result} end
        local results = {}
        for i = 1, count do
            results[i] = self:alloc(); self:emit('TAKE', results[i], result, i)
        end
        self:free(result)
        return results
    end

    function Compiler:fixedReturn(expressions)
        if #expressions > 3 or expandable(expressions[#expressions]) then return false end
        local registers = self:list(expressions, #expressions)
        self:emit('RETURN' .. #registers, unpackValues(registers))
        for _, register in ipairs(registers) do self:free(register) end
        return true
    end
end
`,"prometheus.vm.analysis":`-- Adapt the shared lexical analysis to the VM's scope/slot lookup tables.
local analyzeBindings = require('prometheus.bindinganalysis')

return function(ast)
    local bindings = analyzeBindings(ast)
    local analysis = {owners = bindings.owners, captured = {}}
    for symbol in pairs(bindings.captured) do
        local scope, id = symbol.scope, symbol.id
        analysis.captured[scope] = analysis.captured[scope] or {}
        analysis.captured[scope][id] = true
    end
    return analysis
end
`,"prometheus.steps.WrapInFunction":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- WrapInFunction.lua
--
-- This Script provides a Simple Obfuscation Step that wraps the entire Script into a function

local Step = require("prometheus.step");
local Ast = require("prometheus.ast");
local Source = require("prometheus.source");

local WrapInFunction = Step:extend();
WrapInFunction.Description = "This Step Wraps the Entire Script into a Function";
WrapInFunction.Name = "Wrap in Function";

WrapInFunction.SettingsDescriptor = {
	Iterations = {
		name = "Iterations",
		description = "The Number Of Iterations",
		type = "number",
		default = 1,
		min = 1,
		max = nil,
	}
}

function WrapInFunction:init(_) end

function WrapInFunction:apply(ast)
	for i = 1, self.Iterations, 1 do
		local body = ast.body;

		ast.body = Source.fill(Ast.Block({
			Ast.ReturnStatement({
				Ast.FunctionCallExpression(Ast.FunctionLiteralExpression({Ast.VarargExpression()}, body), {Ast.VarargExpression()})
			});
		}), Source.generated("WrapInFunction"));
	end
end

return WrapInFunction;
`,"prometheus.steps.WatermarkCheck":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- WatermarkCheck.lua
--
-- This Script provides a Step that will add a watermark to the script

local Step = require("prometheus.step");
local Ast = require("prometheus.ast");
local Watermark = require("prometheus.steps.Watermark");
local Source = require("prometheus.source");

local WatermarkCheck = Step:extend();
WatermarkCheck.Description = "This Step will add a watermark to the script";
WatermarkCheck.Name = "WatermarkCheck";

WatermarkCheck.SettingsDescriptor = {
  Content = {
    name = "Content",
    description = "The Content of the WatermarkCheck",
    type = "string",
    default = "This Script is Part of the Prometheus Obfuscator by levno-710",
  },
}

local function callNameGenerator(generatorFunction, ...)
	if(type(generatorFunction) == "table") then
		generatorFunction = generatorFunction.generateName;
	end
	return generatorFunction(...);
end

function WatermarkCheck:init(_) end

function WatermarkCheck:apply(ast, pipeline)
  local generatedSpan = Source.generated("WatermarkCheck");
  self.CustomVariable = "_" .. callNameGenerator(pipeline.namegenerator, math.random(10000000000, 100000000000));
  pipeline:addStep(Watermark:new(self));

  local body = ast.body;
  local watermarkExpression = Ast.StringExpression(self.Content);
  local watermark = Ast.GlobalVariableExpression(self.CustomVariable);
  local notEqualsExpression = Ast.NotEqualsExpression(watermark, watermarkExpression);
  local ifBody = Ast.Block({Ast.ReturnStatement({})});

  table.insert(body.statements, 1, Source.fill(Ast.IfStatement(notEqualsExpression, ifBody, {}, nil), generatedSpan));
end

return WatermarkCheck;
`,"prometheus.steps.Watermark":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- Watermark.lua
--
-- This Script provides a Step that will add a watermark to the script

local Step = require("prometheus.step");
local Ast = require("prometheus.ast");
local Source = require("prometheus.source");

local Watermark = Step:extend();
Watermark.Description = "This Step will add a watermark to the script";
Watermark.Name = "Watermark";

Watermark.SettingsDescriptor = {
  Content = {
    name = "Content",
    description = "The Content of the Watermark",
    type = "string",
    default = "This Script is Part of the Prometheus Obfuscator by levno-710",
  },
  CustomVariable = {
    name = "Custom Variable",
    description = "The Variable that will be used for the Watermark",
    type = "string",
    default = "_WATERMARK",
  }
}

function Watermark:init(settings)
	
end

function Watermark:apply(ast)
  local body = ast.body;
  if string.len(self.Content) > 0 then
    local generatedSpan = Source.generated("Watermark");
    local watermark = Ast.AssignmentGlobalVariable(self.CustomVariable);
    local arg = Ast.LocalSymbol("_watermark_arg");
    local statement = Source.fill(Ast.PassSelfFunctionCallStatement(Ast.StringExpression(self.Content), "gsub", {
      Ast.StringExpression(".+"),
      Ast.FunctionLiteralExpression({
        Ast.VariableExpression(arg)
      }, Ast.Block({
        Ast.AssignmentStatement({
          watermark
        }, {
          Ast.VariableExpression(arg)
        })
      }))
    }), generatedSpan);

    table.insert(ast.body.statements, 1, statement)
  end
end

return Watermark;
`,"prometheus.steps.Vmify":`-- Compile Lua AST into register instructions and a generated Lua interpreter.
local Step = require('prometheus.step')
local Compiler = require('prometheus.vm.compiler')
local Emit = require('prometheus.vm.emit')

local Vmify = Step:extend()
Vmify.Name = 'Vmify'
Vmify.Description = 'Compiles functions into register instructions executed by a generated Lua VM.'
Vmify.SettingsDescriptor = {}

function Vmify:init() end

function Vmify:apply(ast)
    return Emit.ast(Compiler:compile(ast))
end

return Vmify
`,"prometheus.steps.SplitStrings":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- SplitStrings.lua
--
-- This Script provides a Simple Obfuscation Step for splitting Strings

local Step = require("prometheus.step");
local Ast = require("prometheus.ast");
local visitAst = require("prometheus.visitast");
local Parser = require("prometheus.parser");
local util = require("prometheus.util");
local Source = require("prometheus.source");
local enums = require("prometheus.enums")

local LuaVersion = enums.LuaVersion;

local SplitStrings = Step:extend();
SplitStrings.Description = "This Step splits Strings to a specific or random length";
SplitStrings.Name = "Split Strings";

SplitStrings.SettingsDescriptor = {
	Threshold = {
		name = "Threshold",
		description = "The relative amount of nodes that will be affected",
		type = "number",
		default = 1,
		min = 0,
		max = 1,
	},
	MinLength = {
		name = "MinLength",
		description = "The minimal length for the chunks in that the Strings are splitted",
		type = "number",
		default = 5,
		min = 1,
		max = nil,
	},
	MaxLength = {
		name = "MaxLength",
		description = "The maximal length for the chunks in that the Strings are splitted",
		type = "number",
		default = 5,
		min = 1,
		max = nil,
	},
	ConcatenationType = {
		name = "ConcatenationType",
		description = "The Functions used for Concatenation. Note that when using custom, the String Array will also be Shuffled",
		type = "enum",
		values = {
			"strcat",
			"table",
			"custom",
		},
		default = "custom",
	},
	CustomFunctionType = {
		name = "CustomFunctionType",
		description = "The Type of Function code injection This Option only applies when custom Concatenation is selected.\\
Note that when choosing inline, the code size may increase significantly!",
		type = "enum",
		values = {
			"global",
			"local",
			"inline",
		},
		default = "global",
	},
	CustomLocalFunctionsCount = {
		name = "CustomLocalFunctionsCount",
		description = "The number of local functions per scope. This option only applies when CustomFunctionType = local",
		type = "number",
		default = 2,
		min = 1,
	}
}

function SplitStrings:init(settings) end

local function generateTableConcatNode(chunks, data)
	local chunkNodes = {};
	for i, chunk in ipairs(chunks) do
		table.insert(chunkNodes, Ast.TableEntry(Ast.StringExpression(chunk)));
	end
	local tb = Ast.TableConstructorExpression(chunkNodes);
	return Ast.FunctionCallExpression(Ast.VariableExpression(data.tableConcatSymbol), {tb});
end

local function generateStrCatNode(chunks)
	-- Put Together Expression for Concatenating String
	local generatedNode = nil;
	for i, chunk in ipairs(chunks) do
		if generatedNode then
			generatedNode = Ast.StrCatExpression(generatedNode, Ast.StringExpression(chunk));
		else
			generatedNode = Ast.StringExpression(chunk);
		end
	end
	return generatedNode
end

local customVariants = 2;
local custom1Code = [=[
function custom(table)
    local stringTable, str = table[#table], "";
    for i=1,#stringTable, 1 do
        str = str .. stringTable[table[i]];
	end
	return str
end
]=];

local custom2Code = [=[
function custom(tb)
	local str = "";
	for i=1, #tb / 2, 1 do
		str = str .. tb[#tb / 2 + tb[i]];
	end
	return str
end
]=];

local function generateCustomNodeArgs(chunks, data, variant)
	local shuffled = {};
	local shuffledIndices = {};
	for i = 1, #chunks, 1 do
		shuffledIndices[i] = i;
	end
	util.shuffle(shuffledIndices);

	for i, v in ipairs(shuffledIndices) do
		shuffled[v] = chunks[i];
	end

	-- Custom Function Type 1
	if variant == 1 then
		local args = {};
		local tbNodes = {};

		for i, v in ipairs(shuffledIndices) do
			table.insert(args, Ast.TableEntry(Ast.NumberExpression(v)));
		end

		for i, chunk in ipairs(shuffled) do
			table.insert(tbNodes, Ast.TableEntry(Ast.StringExpression(chunk)));
		end

		local tb = Ast.TableConstructorExpression(tbNodes);

		table.insert(args, Ast.TableEntry(tb));
		return {Ast.TableConstructorExpression(args)};

	-- Custom Function Type 2
	else

		local args = {};
		for i, v in ipairs(shuffledIndices) do
			table.insert(args, Ast.TableEntry(Ast.NumberExpression(v)));
		end
		for i, chunk in ipairs(shuffled) do
			table.insert(args, Ast.TableEntry(Ast.StringExpression(chunk)));
		end
		return {Ast.TableConstructorExpression(args)};
	end

end

local function generateCustomFunctionLiteral(variant)
	local parser = Parser:new({
		LuaVersion = LuaVersion.Lua51;
	});

	-- Custom Function Type 1
	if variant == 1 then
		local funcDeclNode = parser:parse(custom1Code, Source.internal("SplitStrings.CustomFunction1", custom1Code)).body.statements[1];
		local funcBody = funcDeclNode.body;
		local funcArgs = funcDeclNode.args;
		return Source.fill(Ast.FunctionLiteralExpression(funcArgs, funcBody), Source.generated("SplitStrings.CustomFunction"));

		-- Custom Function Type 2
	else
		local funcDeclNode = parser:parse(custom2Code, Source.internal("SplitStrings.CustomFunction2", custom2Code)).body.statements[1];
		local funcBody = funcDeclNode.body;
		local funcArgs = funcDeclNode.args;
		return Source.fill(Ast.FunctionLiteralExpression(funcArgs, funcBody), Source.generated("SplitStrings.CustomFunction"));
	end
end

local function generateGlobalCustomFunctionDeclaration(data)
	local parser = Parser:new({
		LuaVersion = LuaVersion.Lua51;
	});

	-- Custom Function Type 1
	if data.customFunctionVariant == 1 then
		local funcDeclNode = parser:parse(custom1Code, Source.internal("SplitStrings.GlobalFunction1", custom1Code)).body.statements[1];
		local funcBody = funcDeclNode.body;
		local funcArgs = funcDeclNode.args;
		return Source.fill(Ast.LocalVariableDeclaration({data.customFuncSymbol},
		{Ast.FunctionLiteralExpression(funcArgs, funcBody)}), Source.generated("SplitStrings.GlobalFunction"));
	-- Custom Function Type 2
	else
		local funcDeclNode = parser:parse(custom2Code, Source.internal("SplitStrings.GlobalFunction2", custom2Code)).body.statements[1];
		local funcBody = funcDeclNode.body;
		local funcArgs = funcDeclNode.args;
		return Source.fill(Ast.LocalVariableDeclaration({data.customFuncSymbol},
		{Ast.FunctionLiteralExpression(funcArgs, funcBody)}), Source.generated("SplitStrings.GlobalFunction"));
	end
end

function SplitStrings:variant()
	return math.random(1, customVariants);
end

function SplitStrings:apply(ast, pipeline)
	local data = { generatedSpan = Source.generated("SplitStrings") };


	if(self.ConcatenationType == "table") then
		data.tableConcatSymbol = Ast.LocalSymbol("_table_concat");
	elseif(self.ConcatenationType == "custom") then
		data.customFunctionType = self.CustomFunctionType;
		if data.customFunctionType == "global" then
			data.customFuncSymbol = Ast.LocalSymbol("_custom_concat");
			data.customFunctionVariant = self:variant();
		end
	end


	local customLocalFunctionsCount = self.CustomLocalFunctionsCount;
	local self2 = self;

	visitAst(ast, function(node, data)
		-- Previsit Function

		-- Create Local Function declarations
		if(self.ConcatenationType == "custom" and data.customFunctionType == "local" and node.kind == Ast.AstKind.Block and node.isFunctionBlock) then
			data.functionData.localFunctions = {};
			for i = 1, customLocalFunctionsCount, 1 do
				local symbol = Ast.LocalSymbol("_custom_concat");
				local variant = self:variant();
				table.insert(data.functionData.localFunctions, {
					symbol = symbol,
					variant = variant,
					used = false,
				});
			end
		end

	end, function(node, data)
		-- PostVisit Function

		-- Create actual function literals for local customFunctionType
		if(self.ConcatenationType == "custom" and data.customFunctionType == "local" and node.kind == Ast.AstKind.Block and node.isFunctionBlock) then
			for i, func in ipairs(data.functionData.localFunctions) do
				if func.used then
					local literal = generateCustomFunctionLiteral(func.variant);
					table.insert(node.statements, 1, Source.fill(Ast.LocalVariableDeclaration({func.symbol}, {literal}), data.generatedSpan));
				end
			end
		end


		-- Apply Only to String nodes
		if(node.kind == Ast.AstKind.StringExpression) then
			local original = node;
			local str = node.value;
			local chunks = {};
			local i = 1;

			-- Split String into Parts of length between MinLength and MaxLength
			while i <= string.len(str) do
				local len = math.random(self.MinLength, self.MaxLength);
				table.insert(chunks, string.sub(str, i, i + len - 1));
				i = i + len;
			end

			if(#chunks > 1) then
				if math.random() < self.Threshold then
					if self.ConcatenationType == "strcat" then
						node = generateStrCatNode(chunks);
					elseif self.ConcatenationType == "table" then
						node = generateTableConcatNode(chunks, data);
					elseif self.ConcatenationType == "custom" then
						if self.CustomFunctionType == "global" then
							local args = generateCustomNodeArgs(chunks, data, data.customFunctionVariant);
							node = Ast.FunctionCallExpression(Ast.VariableExpression(data.customFuncSymbol), args);
						elseif self.CustomFunctionType == "local" then
							local lfuncs = data.functionData.localFunctions;
							local idx = math.random(1, #lfuncs);
							local func = lfuncs[idx];
							local args = generateCustomNodeArgs(chunks, data, func.variant);
							func.used = true;
							node = Ast.FunctionCallExpression(Ast.VariableExpression(func.symbol), args);
						elseif self.CustomFunctionType == "inline" then
							local variant = self:variant();
							local args = generateCustomNodeArgs(chunks, data, variant);
							local literal = generateCustomFunctionLiteral(variant);
							node = Ast.FunctionCallExpression(literal, args);
						end
					end
				end
			end

			return Source.inherit(node, original), true;
		end
	end, data)


	if(self.ConcatenationType == "table") then
		table.insert(ast.body.statements, 1, Source.fill(Ast.LocalVariableDeclaration({data.tableConcatSymbol},
		{Ast.IndexExpression(Ast.GlobalVariableExpression("table"), Ast.StringExpression("concat"))}), data.generatedSpan));
	elseif(self.ConcatenationType == "custom" and self.CustomFunctionType == "global") then
		table.insert(ast.body.statements, 1, generateGlobalCustomFunctionDeclaration(data));
	end
end

return SplitStrings;
`,"prometheus.steps.ProxifyLocals":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- ProxifyLocals.lua
--
-- This Step wraps local values in proxy objects.

local Step = require("prometheus.step")
local Ast = require("prometheus.ast")
local visitast = require("prometheus.visitast")
local RandomLiterals = require("prometheus.randomLiterals")
local Source = require("prometheus.source")

local AstKind = Ast.AstKind
local ProxifyLocals = Step:extend()
ProxifyLocals.Description = "This Step wraps all locals into Proxy Objects"
ProxifyLocals.Name = "Proxify Locals"
ProxifyLocals.SettingsDescriptor = {
	LiteralType = {
		name = "LiteralType", description = "The type of the randomly generated literals",
		type = "enum", values = {"dictionary", "number", "string", "any"}, default = "string",
	},
}

local function shallowcopy(orig)
	local copy = {}
	for key, value in pairs(orig) do copy[key] = value end
	return copy
end

local function callNameGenerator(generatorFunction, ...)
	if type(generatorFunction) == "table" then generatorFunction = generatorFunction.generateName end
	return generatorFunction(...)
end

local MetatableExpressions = {
	{constructor = Ast.AddExpression, key = "__add"},
	{constructor = Ast.SubExpression, key = "__sub"},
	{constructor = Ast.IndexExpression, key = "__index"},
	{constructor = Ast.MulExpression, key = "__mul"},
	{constructor = Ast.DivExpression, key = "__div"},
	{constructor = Ast.PowExpression, key = "__pow"},
	{constructor = Ast.StrCatExpression, key = "__concat"},
}

function ProxifyLocals:init(_) end

local function generateLocalMetatableInfo(pipeline)
	local usedOps, info = {}, {}
	for _, name in ipairs({"setValue", "getValue", "index"}) do
		local op
		repeat op = MetatableExpressions[math.random(#MetatableExpressions)] until not usedOps[op]
		usedOps[op] = true
		info[name] = op
	end
	info.valueName = callNameGenerator(pipeline.namegenerator, math.random(1, 4096))
	return info
end

local function localSymbol(name)
	return Ast.LocalSymbol(name)
end

function ProxifyLocals:CreateAssignmentExpression(info, expr)
	local metatableVals = {}
	local setSelf, setArg = localSymbol(), localSymbol()
	local setFunction = Ast.FunctionLiteralExpression({setSelf, setArg}, Ast.Block({
		Ast.AssignmentStatement({
			Ast.AssignmentIndexing(Ast.VariableExpression(setSelf), Ast.StringExpression(info.valueName)),
		}, {Ast.VariableExpression(setArg)}),
	}))
	table.insert(metatableVals, Ast.KeyedTableEntry(Ast.StringExpression(info.setValue.key), setFunction))

	local getSelf, getArg = localSymbol(), localSymbol()
	local getValue
	if info.getValue.key == "__index" or info.setValue.key == "__index" then
		getValue = Ast.FunctionCallExpression(Ast.GlobalVariableExpression("rawget"), {
			Ast.VariableExpression(getSelf), Ast.StringExpression(info.valueName),
		})
	else
		getValue = Ast.IndexExpression(Ast.VariableExpression(getSelf), Ast.StringExpression(info.valueName))
	end
	local getFunction = Ast.FunctionLiteralExpression({getSelf, getArg}, Ast.Block({
		Ast.ReturnStatement({getValue}),
	}))
	table.insert(metatableVals, Ast.KeyedTableEntry(Ast.StringExpression(info.getValue.key), getFunction))

	local expression = Ast.FunctionCallExpression(Ast.VariableExpression(self.setMetatableSymbol), {
		Ast.TableConstructorExpression({Ast.KeyedTableEntry(Ast.StringExpression(info.valueName), expr)}),
		Ast.TableConstructorExpression(metatableVals),
	})
	-- The outer value is a replacement for the original initializer/RHS. The
	-- proxy implementation beneath it belongs to this generated helper source.
	expression.sourceSpan = expr and expr.sourceSpan
	return Source.fill(expression, self.generatedSpan)
end

function ProxifyLocals:apply(ast, pipeline)
	self.generatedSpan = Source.generated("ProxifyLocals")
	local localMetatableInfos = {}
	-- Rewrite exemptions belong to this invocation, including when the same
	-- step instance is applied repeatedly to an already transformed tree.
	local skipped, ignored = {}, {}
	local function isGlobal(node)
		return node.kind == AstKind.GlobalVariableExpression or node.kind == AstKind.AssignmentGlobalVariable
	end
	local function getLocalMetatableInfo(symbol)
		if not symbol or localMetatableInfos[symbol] == false then return nil end
		if localMetatableInfos[symbol] then return localMetatableInfos[symbol] end
		local info = generateLocalMetatableInfo(pipeline)
		localMetatableInfos[symbol] = info
		return info
	end
	local function disableMetatableInfo(symbol)
		if symbol then localMetatableInfos[symbol] = false end
	end

	self.setMetatableSymbol = localSymbol()
	self.emptyFunctionSymbol = localSymbol()
	-- Generated implementation bindings are never proxified themselves.
	localMetatableInfos[self.setMetatableSymbol] = false
	localMetatableInfos[self.emptyFunctionSymbol] = false
	self.emptyFunctionUsed = false
	local emptyFunctionDeclaration = Source.fill(Ast.LocalVariableDeclaration({self.emptyFunctionSymbol}, {
		Ast.FunctionLiteralExpression({}, Ast.Block({})),
	}), self.generatedSpan)
	skipped[emptyFunctionDeclaration] = true
	table.insert(ast.body.statements, 1, emptyFunctionDeclaration)

	visitast(ast, function(node)
		-- Declare first, then assign. The early declaration makes recursive
		-- references inside the function literal point at the same binding.
		if node.kind == AstKind.Block then
			local i = 1
			while i <= #node.statements do
				local statement = node.statements[i]
				if statement.kind == AstKind.LocalFunctionDeclaration then
					local info = getLocalMetatableInfo(statement.symbol)
					if info then
						local declaration = Ast.LocalVariableDeclaration({statement.symbol}, {})
						declaration.sourceSpan = statement.sourceSpan
						Source.fill(declaration, self.generatedSpan)
						skipped[declaration] = true
						local literal = Ast.FunctionLiteralExpression(statement.args, statement.body)
						literal.sourceSpan = statement.sourceSpan
						Source.fill(literal, self.generatedSpan)
						local target = Ast.AssignmentVariable(statement.symbol)
						ignored[target] = true
						local assignment = Ast.AssignmentStatement({target}, {
							self:CreateAssignmentExpression(info, literal),
						})
						assignment.sourceSpan = statement.sourceSpan
						Source.fill(assignment, self.generatedSpan)
						skipped[assignment] = true
						node.statements[i] = declaration
						table.insert(node.statements, i + 1, assignment)
						i = i + 1
					end
				end
				i = i + 1
			end
		end

		if node.kind == AstKind.ForStatement then disableMetatableInfo(node.symbol) end
		if node.kind == AstKind.ForInStatement then
			for _, symbol in ipairs(node.symbols) do disableMetatableInfo(symbol) end
		end
		if node.kind == AstKind.FunctionDeclaration or node.kind == AstKind.LocalFunctionDeclaration
			or node.kind == AstKind.FunctionLiteralExpression then
			for _, arg in ipairs(node.args) do
				if arg.kind == AstKind.VariableExpression then disableMetatableInfo(arg.symbol)
				elseif arg.kind == "LocalSymbol" then disableMetatableInfo(arg) end
			end
		end

		if node.kind == AstKind.AssignmentStatement and not skipped[node]
			and #node.lhs == 1 and node.lhs[1].kind == AstKind.AssignmentVariable then
			local variable = node.lhs[1]
			local info = not isGlobal(variable) and getLocalMetatableInfo(variable.symbol)
			if info then
				local args = shallowcopy(node.rhs)
				local reference = Ast.VariableExpression(variable.symbol)
				ignored[reference] = true
				args[1] = info.setValue.constructor(reference, args[1])
				self.emptyFunctionUsed = true
				local replacement = Ast.FunctionCallStatement(Ast.VariableExpression(self.emptyFunctionSymbol), args)
				replacement.sourceSpan = node.sourceSpan
				return Source.fill(replacement, self.generatedSpan)
			end
		end
	end, function(node)
		if node.kind == AstKind.LocalVariableDeclaration and not skipped[node] then
			for i, symbol in ipairs(node.symbols) do
				local info = getLocalMetatableInfo(symbol)
				if info then
					node.expressions[i] = self:CreateAssignmentExpression(info, node.expressions[i] or Ast.NilExpression())
				end
			end
		end
		if node.kind == AstKind.VariableExpression and not ignored[node] and not isGlobal(node) then
			local info = getLocalMetatableInfo(node.symbol)
			if info then
				local literal
				if self.LiteralType == "dictionary" then literal = RandomLiterals.Dictionary()
				elseif self.LiteralType == "number" then literal = RandomLiterals.Number()
				elseif self.LiteralType == "string" then literal = RandomLiterals.String(pipeline)
				else literal = RandomLiterals.Any(pipeline) end
				local replacement = info.getValue.constructor(node, literal)
				replacement.sourceSpan = node.sourceSpan
				return Source.fill(replacement, self.generatedSpan)
			end
		end
		if node.kind == AstKind.AssignmentVariable and not ignored[node] and not isGlobal(node) then
			local info = getLocalMetatableInfo(node.symbol)
			if info then
				ignored[node] = true
				local replacement = Ast.AssignmentIndexing(node, Ast.StringExpression(info.valueName))
				replacement.sourceSpan = node.sourceSpan
				return Source.fill(replacement, self.generatedSpan)
			end
		end
		if node.kind == AstKind.FunctionDeclaration and node.symbol then
			local info = getLocalMetatableInfo(node.symbol)
			if info then table.insert(node.indices, 1, info.valueName) end
		end
	end)

	table.insert(ast.body.statements, 1, Source.fill(Ast.LocalVariableDeclaration({self.setMetatableSymbol}, {
		Ast.GlobalVariableExpression("setmetatable"),
	}), self.generatedSpan))
	self.generatedSpan = nil
end

return ProxifyLocals
`,"prometheus.steps.NumbersToExpressions":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- NumbersToExpressions.lua
--
-- This Script provides an Obfuscation Step, that converts Number Literals to expressions.
-- This step can now also convert numbers to different representations!
-- Supported representations: hex, binary, scientific, normal. Please note that binary is only supported in Lua 5.2 and above.

unpack = unpack or table.unpack

local Step = require("prometheus.step")
local Ast = require("prometheus.ast")
local visitast = require("prometheus.visitast")
local util = require("prometheus.util")
local logger = require("logger")
local Source = require("prometheus.source")
local AstKind = Ast.AstKind

local NumbersToExpressions = Step:extend()
NumbersToExpressions.Description = "This Step Converts number Literals to Expressions"
NumbersToExpressions.Name = "Numbers To Expressions"

NumbersToExpressions.SettingsDescriptor = {
	Threshold = {
		type = "number",
		default = 1,
		min = 0,
		max = 1,
	},

	InternalThreshold = {
		type = "number",
		default = 0.2,
		min = 0,
		max = 0.8,
	},

	NumberRepresentationMutation = {
		type = "boolean",
		default = false,
		aliases = { "NumberRepresentationMutaton" },
	},

	AllowedNumberRepresentations = {
		type = "table",
		default = {"hex", "scientific", "normal"},
		values = {"hex", "binary", "scientific", "normal"},
	},
}

local function generateModuloExpression(n)
	local rhs = n + math.random(1, 2^24)
	local multiplier = math.random(1, 2^8)
	local lhs = n + (multiplier * rhs)
	return lhs, rhs
end

local function contains(table, value)
	for _, v in ipairs(table) do
		if v == value then
			return true
		end
	end
	return false
end

function NumbersToExpressions:init(_)
	self.ExpressionGenerators = {
		function(val, depth) -- Addition
			local val2 = math.random(-2 ^ 20, 2 ^ 20)
			local diff = val - val2
			if tonumber(tostring(diff)) + tonumber(tostring(val2)) ~= val then
				return false
			end
			return Ast.AddExpression(
				self:CreateNumberExpression(val2, depth),
				self:CreateNumberExpression(diff, depth),
				false
			)
		end,

		function(val, depth) -- Subtraction
			local val2 = math.random(-2 ^ 20, 2 ^ 20)
			local diff = val + val2
			if tonumber(tostring(diff)) - tonumber(tostring(val2)) ~= val then
				return false
			end
			return Ast.SubExpression(
				self:CreateNumberExpression(diff, depth),
				self:CreateNumberExpression(val2, depth),
				false
			)
		end,

		function(val, depth) -- Modulo
			local lhs, rhs = generateModuloExpression(val)
			if tonumber(tostring(lhs)) % tonumber(tostring(rhs)) ~= val then
				return false
			end
			return Ast.ModExpression(
				self:CreateNumberExpression(lhs, depth),
				self:CreateNumberExpression(rhs, depth),
				false
			)
		end,
	}
end

function NumbersToExpressions:CreateNumberExpression(val, depth)
	-- Non-finite values have no safe integer or scientific representation.
	if val ~= val or val == math.huge or val == -math.huge then
		return Ast.NumberExpression(val)
	end

	if depth > 0 and math.random() >= self.InternalThreshold or depth > 15 then
		local format = self.AllowedNumberRepresentations[math.random(1, #self.AllowedNumberRepresentations)]
		if not self.NumberRepresentationMutation then
			return Ast.NumberExpression(val)
		end

		if format == "hex" then
			if val ~= math.floor(val) or val < 0 then
				return Ast.NumberExpression(val)
			end
			local ok, hexStr = pcall(string.format, "0x%X", val)
			-- Integer formatting can overflow or reject values outside its range.
			if not ok or tonumber(hexStr) ~= val then
				return Ast.NumberExpression(val)
			end
			local result = ""
			for i = 1, #hexStr do
				local c = hexStr:sub(i, i)
				if math.random() > 0.5 then
					result = result .. c:upper()
				else
					result = result .. c:lower()
				end
			end
			return Ast.NumberExpression(result)
		end

		if format == "binary" then
			if val ~= math.floor(val) or val < 0 then
				return Ast.NumberExpression(val)
			end
			local binary = ""
			local n = val
			if n == 0 then
				binary = "0"
			else
				while n > 0 do
					binary = (n % 2) .. binary
					n = math.floor(n / 2)
				end
			end
			return Ast.NumberExpression("0b" .. binary)
		end

		if format == "scientific" then
			if val == 0 then
				return Ast.NumberExpression(val)
			end

			local exp = math.floor(math.log10(math.abs(val)))
			local mantissa = val / (10 ^ exp)
			return Ast.NumberExpression(string.format("%.15ge%d", mantissa, exp))
		end

		if format == "normal" then
			return Ast.NumberExpression(val)
		end
	end

	local generators = util.shuffle({ unpack(self.ExpressionGenerators) })
	for _, generator in ipairs(generators) do
		local node = generator(val, depth + 1)
		if node then
			return node
		end
	end
	return Ast.NumberExpression(val)
end

function NumbersToExpressions:apply(ast)
	if contains(self.AllowedNumberRepresentations, "binary") then
		logger:warn("Warning: Binary representation is only supported in Lua 5.2 and above!")
	end

	visitast(ast, nil, function(node, _)
		if node.kind == AstKind.NumberExpression then
			if math.random() <= self.Threshold then
				return Source.inherit(self:CreateNumberExpression(node.value, 0), node)
			end
		end
	end)
end

return NumbersToExpressions
`,"prometheus.steps.EncryptStrings":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- EncryptStrings.lua
--
-- This Script provides a Simple Obfuscation Step that encrypts strings

local Step = require("prometheus.step")
local Ast = require("prometheus.ast")
local Parser = require("prometheus.parser")
local Enums = require("prometheus.enums")
local visitast = require("prometheus.visitast");
local util = require("prometheus.util")
local Source = require("prometheus.source")
local hoistVmStrings = require("prometheus.vm.strings")
local AstKind = Ast.AstKind;

local EncryptStrings = Step:extend()
EncryptStrings.Description = "This Step will encrypt strings within your Program."
EncryptStrings.Name = "Encrypt Strings"

EncryptStrings.SettingsDescriptor = {
    HoistVmStrings = {type = "boolean", default = false},
}

function EncryptStrings:init(_) end


function EncryptStrings:CreateEncryptionService()
	local usedSeeds = {};

	local secret_key_6 = math.random(0, 63) -- 6-bit  arbitrary integer (0..63)
	local secret_key_7 = math.random(0, 127) -- 7-bit  arbitrary integer (0..127)
	local secret_key_44 = math.random(0, 17592186044415) -- 44-bit arbitrary integer (0..17592186044415)
	local secret_key_8 = math.random(0, 255); -- 8-bit  arbitrary integer (0..255)

	local floor = math.floor

	local function primitive_root_257(idx)
		local g, m, d = 1, 128, 2 * idx + 1
		repeat
			g, m, d = g * g * (d >= m and 3 or 1) % 257, m / 2, d % m
		until m < 1
		return g
	end

	local param_mul_8 = primitive_root_257(secret_key_7)
	local param_mul_45 = secret_key_6 * 4 + 1
	local param_add_45 = secret_key_44 * 2 + 1

	local state_45 = 0
	local state_8 = 2

	local prev_values = {}
	local function set_seed(seed_53)
		state_45 = seed_53 % 35184372088832
		state_8 = seed_53 % 255 + 2
		prev_values = {}
	end

	local function gen_seed()
		local seed;
		repeat
			seed = math.random(0, 35184372088832);
		until not usedSeeds[seed];
		usedSeeds[seed] = true;
		return seed;
	end

	local function get_random_32()
		state_45 = (state_45 * param_mul_45 + param_add_45) % 35184372088832
		repeat
			state_8 = state_8 * param_mul_8 % 257
		until state_8 ~= 1
		local r = state_8 % 32
		local n = floor(state_45 / 2 ^ (13 - (state_8 - r) / 32)) % 2 ^ 32 / 2 ^ r
		return floor(n % 1 * 2 ^ 32) + floor(n)
	end

	local function get_next_pseudo_random_byte()
		if #prev_values == 0 then
			local rnd = get_random_32() -- value 0..4294967295
			local low_16 = rnd % 65536
			local high_16 = (rnd - low_16) / 65536
			local b1 = low_16 % 256
			local b2 = (low_16 - b1) / 256
			local b3 = high_16 % 256
			local b4 = (high_16 - b3) / 256
			prev_values = { b1, b2, b3, b4 }
		end
		--print(unpack(prev_values))
		return table.remove(prev_values)
	end

	local function encrypt(str)
		local seed = gen_seed();
		set_seed(seed)
		local len = string.len(str)
		local out = {}
		local prevVal = secret_key_8;
		for i = 1, len do
			local byte = string.byte(str, i);
			out[i] = string.char((byte - (get_next_pseudo_random_byte() + prevVal)) % 256);
			prevVal = byte;
		end
		return table.concat(out), seed;
	end

    local function genCode()
        local code = [[
do
	]] .. table.concat(util.shuffle{
		"local floor = math.floor",
		"local random = math.random",
		"local remove = table.remove",
		"local char = string.char",
		"local state_45 = 0",
		"local state_8 = 2",
		"local charmap = {}",
		"local nums = {}"
	}, "\\n") .. [[
	for i = 1, 256 do
		nums[i] = i;
	end

	repeat
		local idx = random(1, #nums);
		local n = remove(nums, idx);
		charmap[n] = char(n - 1);
	until #nums == 0;

	local prev_values = {}
	local function get_next_pseudo_random_byte()
		if #prev_values == 0 then
			state_45 = (state_45 * ]] .. tostring(param_mul_45) .. [[ + ]] .. tostring(param_add_45) .. [[) % 35184372088832
			repeat
				state_8 = state_8 * ]] .. tostring(param_mul_8) .. [[ % 257
			until state_8 ~= 1
			local r = state_8 % 32
			local shift = 13 - (state_8 - r) / 32
			local n = floor(state_45 / 2 ^ shift) % 4294967296 / 2 ^ r
			local rnd = floor(n % 1 * 4294967296) + floor(n)
			local low_16 = rnd % 65536
			local high_16 = (rnd - low_16) / 65536
			prev_values = { low_16 % 256, (low_16 - low_16 % 256) / 256, high_16 % 256, (high_16 - high_16 % 256) / 256 }
		end


		local prevValuesLen = #prev_values;
		local removed = prev_values[prevValuesLen];
		prev_values[prevValuesLen] = nil;
		return removed;
	end

	local realStrings = {};
	STRINGS = setmetatable({}, {
		__index = realStrings;
		__metatable = nil;
	});
  	function DECRYPT(str, seed)
		local realStringsLocal = realStrings;
		if(realStringsLocal[seed]) then return seed; else
			prev_values = {};
			local chars = charmap;
			state_45 = seed % 35184372088832
			state_8 = seed % 255 + 2
			local len = #str;
			realStringsLocal[seed] = "";
			local prevVal = ]] .. tostring(secret_key_8) .. [[;
			local s = "";
			for i=1, len, 1 do
				prevVal = (string.byte(str, i) + get_next_pseudo_random_byte() + prevVal) % 256
				s = s .. chars[prevVal + 1];
			end
			realStringsLocal[seed] = s;
		end
		return seed;
	end
end]]

		return code;
    end

    return {
        encrypt = encrypt,
        param_mul_45 = param_mul_45,
        param_mul_8 = param_mul_8,
        param_add_45 = param_add_45,
		secret_key_8 = secret_key_8,
        genCode = genCode,
    }
end

function EncryptStrings:apply(ast, _)
    if self.HoistVmStrings then hoistVmStrings(ast); end
    local Encryptor = self:CreateEncryptionService();

	local code = Encryptor.genCode();
	local newAst = Parser:new({ LuaVersion = Enums.LuaVersion.Lua51 }):parse(code, Source.internal("EncryptStrings.Decryptor", code));
	local doStat = newAst.body.statements[1];
	local generatedSpan = Source.generated("EncryptStrings");

	local decryptVar = Ast.LocalSymbol("_decrypt");
	local stringsVar = Ast.LocalSymbol("_strings");


	visitast(newAst, nil, function(node, data)
		if(node.kind == AstKind.FunctionDeclaration) then
			if(node.name == "DECRYPT") then
				node.symbol = decryptVar;
				node.name = nil;
			end
		end
		if(node.kind == AstKind.AssignmentVariable or node.kind == AstKind.VariableExpression or node.kind == AstKind.AssignmentGlobalVariable or node.kind == AstKind.GlobalVariableExpression) then
			if(node.name == "STRINGS") then
				if node.kind == AstKind.AssignmentVariable or node.kind == AstKind.AssignmentGlobalVariable then
					return Source.inherit(Ast.AssignmentVariable(stringsVar), node);
				end
				return Source.inherit(Ast.VariableExpression(stringsVar), node);
			end
		end
	end)

	visitast(ast, nil, function(node, data)
		if(node.kind == AstKind.StringExpression) then
			local encrypted, seed = Encryptor.encrypt(node.value);
			return Source.inherit(Ast.IndexExpression(Ast.VariableExpression(stringsVar), Ast.FunctionCallExpression(Ast.VariableExpression(decryptVar), {
				Ast.StringExpression(encrypted), Ast.NumberExpression(seed),
			})), node);
		end
	end)


	-- Insert to Main Ast
	table.insert(ast.body.statements, 1, doStat);
	table.insert(ast.body.statements, 1, Source.fill(Ast.LocalVariableDeclaration(util.shuffle{ decryptVar, stringsVar }, {}), generatedSpan));
	return ast
end

return EncryptStrings
`,"prometheus.steps.ConstantArray":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- ConstantArray.lua
--
-- This Script provides a Simple Obfuscation Step that wraps the entire Script into a function

-- TODO: Wrapper Functions
-- TODO: Proxy Object for indexing: e.g: ARR[X] becomes ARR + X

local Step = require("prometheus.step");
local Ast = require("prometheus.ast");
local visitast = require("prometheus.visitast");
local util = require("prometheus.util")
local Parser = require("prometheus.parser");
local enums = require("prometheus.enums")
local Source = require("prometheus.source")

local LuaVersion = enums.LuaVersion;
local AstKind = Ast.AstKind;

local ConstantArray = Step:extend();
ConstantArray.Description = "This Step will Extract all Constants and put them into an Array at the beginning of the script";
ConstantArray.Name = "Constant Array";

ConstantArray.SettingsDescriptor = {
	Threshold = {
		name = "Threshold",
		description = "The relative amount of nodes that will be affected",
		type = "number",
		default = 1,
		min = 0,
		max = 1,
		aliases = { "Treshold" },
	},
	StringsOnly = {
		name = "StringsOnly",
		description = "Wether to only Extract Strings",
		type = "boolean",
		default = false,
	},
	Shuffle = {
		name = "Shuffle",
		description = "Wether to shuffle the order of Elements in the Array",
		type = "boolean",
		default = true,
	},
	Rotate = {
		name = "Rotate",
		description = "Wether to rotate the String Array by a specific (random) amount. This will be undone on runtime.",
		type = "boolean",
		default = true,
	},
	LocalWrapperThreshold = {
		name = "LocalWrapperThreshold",
		description = "The relative amount of nodes functions, that will get local wrappers",
		type = "number",
		default = 1,
		min = 0,
		max = 1,
		aliases = { "LocalWrapperTreshold" },
	},
	LocalWrapperCount = {
		name = "LocalWrapperCount",
		description = "The number of Local wrapper Functions per scope. This only applies if LocalWrapperThreshold is greater than 0",
		type = "number",
		min = 0,
		max = 512,
		default = 0,
	},
	LocalWrapperArgCount = {
		name = "LocalWrapperArgCount",
		description = "The number of Arguments to the Local wrapper Functions",
		type = "number",
		min = 1,
		default = 10,
		max = 200,
	};
	MaxWrapperOffset = {
		name = "MaxWrapperOffset",
		description = "The Max Offset for the Wrapper Functions",
		type = "number",
		min = 0,
		default = 65535,
	};
	Encoding = {
		name = "Encoding",
		description = "The Encoding to use for the Strings",
		type = "enum",
		default = "mixed",
		values = {
			"none",
			"base64",
			"base85",
			"mixed",
		},
	}
}

local prefix_0, prefix_1;
local function initPrefixes()
	local charset = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@\xA3$%^&*()_+-=[]{}|:;<>,./?";
	repeat
		local a, b = math.random(1, #charset), math.random(1, #charset);
		prefix_0 = charset:sub(a, a);
		prefix_1 = charset:sub(b, b);
	until prefix_0 ~= prefix_1
end

local function callNameGenerator(generatorFunction, ...)
	if(type(generatorFunction) == "table") then
		generatorFunction = generatorFunction.generateName;
	end
	return generatorFunction(...);
end

function ConstantArray:init(_) end

function ConstantArray:createArray()
	local entries = {};
	for i, v in ipairs(self.constants) do
		if type(v) == "string" then
			v = self:encode(v);
		end
		entries[i] = Ast.TableEntry(Ast.ConstantNode(v));
	end
	return Source.fill(Ast.TableConstructorExpression(entries), self.generatedSpan);
end

function ConstantArray:indexing(index, data)
	if self.LocalWrapperCount > 0 and data.functionData.local_wrappers then
		local wrappers = data.functionData.local_wrappers;
		local wrapper = wrappers[math.random(#wrappers)];

		local args = {};
		local ofs = index - self.wrapperOffset - wrapper.offset;
		for i = 1, self.LocalWrapperArgCount, 1 do
			if i == wrapper.arg then
				args[i] = Ast.NumberExpression(ofs);
			else
				args[i] = Ast.NumberExpression(math.random(ofs - 1024, ofs + 1024));
			end
		end

		return Ast.FunctionCallExpression(Ast.IndexExpression(
			Ast.VariableExpression(wrappers.symbol),
			Ast.StringExpression(wrapper.index)
		), args);
	else
		return Ast.FunctionCallExpression(Ast.VariableExpression(self.wrapperSymbol), {
			Ast.NumberExpression(index - self.wrapperOffset);
		});
	end
end

function ConstantArray:getConstant(value, data)
	if(self.lookup[value]) then
		return self:indexing(self.lookup[value], data)
	end
	local idx = #self.constants + 1;
	self.constants[idx] = value;
	self.lookup[value] = idx;
	return self:indexing(idx, data);
end

function ConstantArray:addConstant(value)
	if(self.lookup[value]) then
		return
	end
	local idx = #self.constants + 1;
	self.constants[idx] = value;
	self.lookup[value] = idx;
end

local function reverse(t, i, j)
	while i < j do
	  t[i], t[j] = t[j], t[i]
	  i, j = i+1, j-1
	end
end

local function rotate(t, d, n)
	n = n or #t
	d = (d or 1) % n
	reverse(t, 1, n)
	reverse(t, 1, d)
	reverse(t, d+1, n)
end

local rotateCode = [=[
	for i, v in ipairs({{1, LEN}, {1, SHIFT}, {SHIFT + 1, LEN}}) do
		while v[1] < v[2] do
			ARR[v[1]], ARR[v[2]], v[1], v[2] = ARR[v[2]], ARR[v[1]], v[1] + 1, v[2] - 1
		end
	end
]=];

function ConstantArray:addRotateCode(ast, shift)
	local parser = Parser:new({
		LuaVersion = LuaVersion.Lua51;
	});

	local code = string.gsub(string.gsub(rotateCode, "SHIFT", tostring(shift)), "LEN", tostring(#self.constants));
	local newAst = parser:parse(code, Source.internal("ConstantArray.Rotate", code));
	local forStat = newAst.body.statements[1];
	visitast(newAst, nil, function(node, data)
		if node.name == "ARR" then
			if node.kind == AstKind.AssignmentGlobalVariable then
				return Source.inherit(Ast.AssignmentVariable(self.arrSymbol), node);
			elseif node.kind == AstKind.GlobalVariableExpression then
				return Source.inherit(Ast.VariableExpression(self.arrSymbol), node);
			end
		end
	end)

	table.insert(ast.body.statements, 1, forStat);
end

function ConstantArray:addDecodeCode(ast)
	if self.Encoding == "base64" then
		local base64DecodeCode = [[
	do ]] .. table.concat(util.shuffle{
		"local lookup = LOOKUP_TABLE;",
		"local len = string.len;",
		"local sub = string.sub;",
		"local floor = math.floor;",
		"local strchar = string.char;",
		"local insert = table.insert;",
		"local concat = table.concat;",
		"local type = type;",
		"local arr = ARR;",
	}) .. [[
		for i = 1, #arr do
			local data = arr[i];
			if type(data) == "string" then
				local length = len(data)
				local parts = {}
				local index = 1
				local value = 0
				local count = 0
				while index <= length do
					local char = sub(data, index, index)
					local code = lookup[char]
					if code then
						value = value + code * (64 ^ (3 - count))
						count = count + 1
						if count == 4 then
							count = 0
							local c1 = floor(value / 65536)
							local c2 = floor(value % 65536 / 256)
							local c3 = value % 256
							insert(parts, strchar(c1, c2, c3))
							value = 0
						end
					elseif char == "=" then
						insert(parts, strchar(floor(value / 65536)));
						if index >= length or sub(data, index + 1, index + 1) ~= "=" then
							insert(parts, strchar(floor(value % 65536 / 256)));
						end
						break
					end
					index = index + 1
				end
				arr[i] = concat(parts)
			end
		end
	end
]];

		local parser = Parser:new({
			LuaVersion = LuaVersion.Lua51;
		});

		local newAst = parser:parse(base64DecodeCode, Source.internal("ConstantArray.Base64Decoder", base64DecodeCode));
		local forStat = newAst.body.statements[1];

		visitast(newAst, nil, function(node, data)
			if(node.kind == AstKind.GlobalVariableExpression or node.kind == AstKind.AssignmentGlobalVariable) then
				if(node.name == "ARR") then
					return Source.inherit(node.kind == AstKind.AssignmentGlobalVariable and Ast.AssignmentVariable(self.arrSymbol) or Ast.VariableExpression(self.arrSymbol), node);
				end

				if(node.name == "LOOKUP_TABLE") then
					return Source.fill(self:createBase64Lookup(), self.generatedSpan);
				end
			end
		end)

		table.insert(ast.body.statements, 1, forStat);
	elseif self.Encoding == "base85" then
		local base85DecodeCode = [[
	do ]] .. table.concat(util.shuffle{
		"local lookup = LOOKUP_TABLE;",
		"local len = string.len;",
		"local sub = string.sub;",
		"local floor = math.floor;",
		"local strchar = string.char;",
		"local insert = table.insert;",
		"local concat = table.concat;",
		"local type = type;",
		"local arr = ARR;",
	}) .. [[
		for i = 1, #arr do
			local data = arr[i];
			if type(data) == "string" then
				local length = len(data)
				local parts = {}
				local index = 1
				while index <= length do
					local remain = length - index + 1
					local count = remain >= 5 and 5 or remain
					local value = 0
					local valid = count > 1

					for j = 0, 4 do
						local code
						if j < count then
							local ch = sub(data, index + j, index + j)
							code = lookup[ch]
							if not code then
								valid = false
								break
							end
						else
							code = 84
						end
						value = value * 85 + code
					end

					if valid then
						local b1 = floor(value / 16777216) % 256
						local b2 = floor(value / 65536) % 256
						local b3 = floor(value / 256) % 256
						local b4 = value % 256
						if count == 5 then
							insert(parts, strchar(b1, b2, b3, b4))
						elseif count == 4 then
							insert(parts, strchar(b1, b2, b3))
						elseif count == 3 then
							insert(parts, strchar(b1, b2))
						elseif count == 2 then
							insert(parts, strchar(b1))
						end
					end

					index = index + count
				end
				arr[i] = concat(parts)
			end
		end
	end
]];

		local parser = Parser:new({
			LuaVersion = LuaVersion.Lua51;
		});

		local newAst = parser:parse(base85DecodeCode, Source.internal("ConstantArray.Base85Decoder", base85DecodeCode));
		local forStat = newAst.body.statements[1];

		visitast(newAst, nil, function(node, data)
			if(node.kind == AstKind.GlobalVariableExpression or node.kind == AstKind.AssignmentGlobalVariable) then
				if(node.name == "ARR") then
					return Source.inherit(node.kind == AstKind.AssignmentGlobalVariable and Ast.AssignmentVariable(self.arrSymbol) or Ast.VariableExpression(self.arrSymbol), node);
				end

				if(node.name == "LOOKUP_TABLE") then
					return Source.fill(self:createBase85Lookup(), self.generatedSpan);
				end
			end
		end)

		table.insert(ast.body.statements, 1, forStat);
	elseif self.Encoding == "mixed" then
		local mixedDecodeCode = [[
	do ]] .. table.concat(util.shuffle{
		"local lookup64 = LOOKUP_TABLE_64;",
		"local lookup85 = LOOKUP_TABLE_85;",
		"local len = string.len;",
		"local sub = string.sub;",
		"local floor = math.floor;",
		"local strchar = string.char;",
		"local insert = table.insert;",
		"local concat = table.concat;",
		"local type = type;",
		"local arr = ARR;",
	}) .. [[
		for i = 1, #arr do
			local data = arr[i];
			if type(data) == "string" then
				local first = sub(data, 1, 1)
				if first == "]]..prefix_0..[[" then
					data = sub(data, 2)
					local length = len(data)
					local parts = {}
					local index = 1
					local value = 0
					local count = 0
					while index <= length do
						local char = sub(data, index, index)
						local code = lookup64[char]
						if code then
							value = value + code * (64 ^ (3 - count))
							count = count + 1
							if count == 4 then
								count = 0
								local c1 = floor(value / 65536)
								local c2 = floor(value % 65536 / 256)
								local c3 = value % 256
								insert(parts, strchar(c1, c2, c3))
								value = 0
							end
						elseif char == "=" then
							insert(parts, strchar(floor(value / 65536)));
							if index >= length or sub(data, index + 1, index + 1) ~= "=" then
								insert(parts, strchar(floor(value % 65536 / 256)));
							end
							break
						end
						index = index + 1
					end
					arr[i] = concat(parts)
				elseif first == "]]..prefix_1..[[" then
					data = sub(data, 2)
					local length = len(data)
					local parts = {}
					local idx = 1
					while idx <= length do
						local remain = length - idx + 1
						local count = remain >= 5 and 5 or remain
						local value = 0
						local valid = count > 1

						for j = 0, 4 do
							local code
							if j < count then
								local ch = sub(data, idx + j, idx + j)
								code = lookup85[ch]
								if not code then
									valid = false
									break
								end
							else
								code = 84
							end
							value = value * 85 + code
						end

						if valid then
							local b1 = floor(value / 16777216) % 256
							local b2 = floor(value / 65536) % 256
							local b3 = floor(value / 256) % 256
							local b4 = value % 256
							if count == 5 then
								insert(parts, strchar(b1, b2, b3, b4))
							elseif count == 4 then
								insert(parts, strchar(b1, b2, b3))
							elseif count == 3 then
								insert(parts, strchar(b1, b2))
							elseif count == 2 then
								insert(parts, strchar(b1))
							end
						end

						idx = idx + count
					end
					arr[i] = concat(parts)
				end
			end
		end
	end
]];

		local parser = Parser:new({
			LuaVersion = LuaVersion.Lua51;
		});

		local newAst = parser:parse(mixedDecodeCode, Source.internal("ConstantArray.MixedDecoder", mixedDecodeCode));
		local forStat = newAst.body.statements[1];

		visitast(newAst, nil, function(node, data)
			if(node.kind == AstKind.GlobalVariableExpression or node.kind == AstKind.AssignmentGlobalVariable) then
				if(node.name == "ARR") then
					return Source.inherit(node.kind == AstKind.AssignmentGlobalVariable and Ast.AssignmentVariable(self.arrSymbol) or Ast.VariableExpression(self.arrSymbol), node);
				end

				if(node.name == "LOOKUP_TABLE_64") then
					return Source.fill(self:createBase64Lookup(), self.generatedSpan);
				end

				if(node.name == "LOOKUP_TABLE_85") then
					return Source.fill(self:createBase85Lookup(), self.generatedSpan);
				end
			end
		end)

		table.insert(ast.body.statements, 1, forStat);
	end
end

function ConstantArray:createBase64Lookup()
	local entries = {};
	local i = 0;
	for char in string.gmatch(self.base64chars, ".") do
		table.insert(entries, Ast.KeyedTableEntry(Ast.StringExpression(char), Ast.NumberExpression(i)));
		i = i + 1;
	end
	util.shuffle(entries);
	return Source.fill(Ast.TableConstructorExpression(entries), self.generatedSpan);
end

function ConstantArray:createBase85Lookup()
	local entries = {};
	local i = 0;
	for char in string.gmatch(self.base85chars, ".") do
		table.insert(entries, Ast.KeyedTableEntry(Ast.StringExpression(char), Ast.NumberExpression(i)));
		i = i + 1;
	end
	util.shuffle(entries);
	return Source.fill(Ast.TableConstructorExpression(entries), self.generatedSpan);
end

function ConstantArray:encode(str)
	if self.Encoding == "base64" then
		return ((str:gsub('.', function(x)
			local r,b='',x:byte()
			for i=8,1,-1 do r=r..(b%2^i-b%2^(i-1)>0 and '1' or '0') end
			return r;
		end)..'0000'):gsub('%d%d%d?%d?%d?%d?', function(x)
			if (#x < 6) then return '' end
			local c=0
			for i=1,6 do c=c+(x:sub(i,i)=='1' and 2^(6-i) or 0) end
			return self.base64chars:sub(c+1,c+1)
		end)..({ '', '==', '=' })[#str%3+1]);
	elseif self.Encoding == "base85" then
		local result = {};
		local len = #str;
		local pos = 1;

		while pos <= len do
			local rem = len - pos + 1;
			local count = rem >= 4 and 4 or rem;
			local b1, b2, b3, b4 = string.byte(str, pos, pos + count - 1);
			b1, b2, b3, b4 = b1 or 0, b2 or 0, b3 or 0, b4 or 0;

			local value = ((b1 * 256 + b2) * 256 + b3) * 256 + b4;
			local chars = {};
			for i = 5, 1, -1 do
				local code = (value % 85) + 1;
				chars[i] = self.base85chars:sub(code, code);
				value = math.floor(value / 85);
			end

			result[#result + 1] = table.concat(chars, "", 1, count + 1);
			pos = pos + count;
		end

		return table.concat(result);
	elseif self.Encoding == "mixed" then
		if math.random() < 0.5 then
			local encoded = ((str:gsub('.', function(x)
				local r,b='',x:byte()
				for i=8,1,-1 do r=r..(b%2^i-b%2^(i-1)>0 and '1' or '0') end
				return r;
			end)..'0000'):gsub('%d%d%d?%d?%d?%d?', function(x)
				if (#x < 6) then return '' end
				local c=0
				for i=1,6 do c=c+(x:sub(i,i)=='1' and 2^(6-i) or 0) end
				return self.base64chars:sub(c+1,c+1)
			end)..({ '', '==', '=' })[#str%3+1]);
			return prefix_0 .. encoded;
		else
			local result = {};
			local len = #str;
			local pos = 1;

			while pos <= len do
				local rem = len - pos + 1;
				local count = rem >= 4 and 4 or rem;
				local b1, b2, b3, b4 = string.byte(str, pos, pos + count - 1);
				b1 = b1 or 0;
				b2 = b2 or 0;
				b3 = b3 or 0;
				b4 = b4 or 0;

				local value = ((b1 * 256 + b2) * 256 + b3) * 256 + b4;
				local chars = {};
				for i = 5, 1, -1 do
					local code = (value % 85) + 1;
					chars[i] = self.base85chars:sub(code, code);
					value = math.floor(value / 85);
				end

				result[#result + 1] = table.concat(chars, "", 1, count + 1);
				pos = pos + count;
			end

			return prefix_1 .. table.concat(result);
		end
	end
end

function ConstantArray:apply(ast, pipeline)
	initPrefixes();
	self.generatedSpan = Source.generated("ConstantArray");
	self.arrSymbol = Ast.LocalSymbol();

	self.base64chars = table.concat(util.shuffle{
		"A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
		"a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
		"0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
		"+", "/",
	});

	self.base85chars = table.concat(util.shuffle{
		"!", "\\"", "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/",
		"0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
		":", ";", "<", "=", ">", "?", "@",
		"A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O",
		"P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
		"[", "\\\\", "]", "^", "_", "\`",
		"a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o",
		"p", "q", "r", "s", "t", "u",
	});

	self.constants = {};
	self.lookup = {};

	-- Extract Constants
	visitast(ast, nil, function(node, data)
		-- Apply only to some nodes
		if math.random() <= self.Threshold then
			node.__apply_constant_array = true;
			if node.kind == AstKind.StringExpression then
				self:addConstant(node.value);
			elseif not self.StringsOnly then
				if node.isConstant then
					if node.value ~= nil then
						self:addConstant(node.value);
					end
				end
			end
		end
	end);

	-- Shuffle Array
	if self.Shuffle then
		self.constants = util.shuffle(self.constants);
		self.lookup = {};
		for i, v in ipairs(self.constants) do
			self.lookup[v] = i;
		end
	end

	-- Set Wrapper Function Offset
	self.wrapperOffset = math.random(-self.MaxWrapperOffset, self.MaxWrapperOffset);
	self.wrapperSymbol = Ast.LocalSymbol();

	visitast(ast, function(node, data)
		-- Add Local Wrapper Functions
		if self.LocalWrapperCount > 0 and node.kind == AstKind.Block and node.isFunctionBlock and math.random() <= self.LocalWrapperThreshold then
			local symbol = Ast.LocalSymbol()
			data.functionData.local_wrappers = {
				symbol = symbol;
			};
			local nameLookup = {};
			for i = 1, self.LocalWrapperCount, 1 do
				local name;
				repeat
					name = callNameGenerator(pipeline.namegenerator, math.random(1, self.LocalWrapperArgCount * 16));
				until not nameLookup[name];
				nameLookup[name] = true;

				local offset = math.random(-self.MaxWrapperOffset, self.MaxWrapperOffset);
				local argPos = math.random(1, self.LocalWrapperArgCount);

				data.functionData.local_wrappers[i] = {
					arg = argPos,
					index = name,
					offset =  offset,
				};
				data.functionData.__used = false;
			end
		end
		if node.__apply_constant_array then
			data.functionData.__used = true;
		end
	end, function(node, data)
		-- Actually insert Statements to get the Constant Values
		if node.__apply_constant_array then
			if node.kind == AstKind.StringExpression then
				local replacement = self:getConstant(node.value, data);
				return Source.inherit(replacement, node);
			elseif not self.StringsOnly then
				if node.isConstant then
					if node.value ~= nil then
						local replacement = self:getConstant(node.value, data);
						return Source.inherit(replacement, node);
					end
				end
			end
			node.__apply_constant_array = nil;
		end

		-- Insert Local Wrapper Declarations
		if self.LocalWrapperCount > 0 and node.kind == AstKind.Block and node.isFunctionBlock and data.functionData.local_wrappers and data.functionData.__used then
			data.functionData.__used = nil;
			local elems = {};
			local wrappers = data.functionData.local_wrappers;
			for i = 1, self.LocalWrapperCount, 1 do
				local wrapper = wrappers[i];
				local argPos = wrapper.arg;
				local offset = wrapper.offset;
				local name = wrapper.index;

				local arg = nil;
				local args = {};

				for i = 1, self.LocalWrapperArgCount, 1 do
					args[i] = Ast.LocalSymbol();
					if i == argPos then
						arg = args[i];
					end
				end

				local addSubArg;

				-- Create add and Subtract code
				if offset < 0 then
					addSubArg = Ast.SubExpression(Ast.VariableExpression(arg), Ast.NumberExpression(-offset));
				else
					addSubArg = Ast.AddExpression(Ast.VariableExpression(arg), Ast.NumberExpression(offset));
				end

				local callArg = Ast.FunctionCallExpression(Ast.VariableExpression(self.wrapperSymbol), {
					addSubArg
				});

				elems[i] = Ast.KeyedTableEntry(
					Ast.StringExpression(name),
					Ast.FunctionLiteralExpression(args, Ast.Block({
						Ast.ReturnStatement({
							callArg
						});
					}))
				)
			end
			table.insert(node.statements, 1, Source.fill(Ast.LocalVariableDeclaration({
				wrappers.symbol
			}, {
				Ast.TableConstructorExpression(elems)
			}), self.generatedSpan));
		end
	end);

	self:addDecodeCode(ast);

	local steps = util.shuffle({
		-- Add Wrapper Function Code
		function()
			local arg = Ast.LocalSymbol();
			local addSubArg;

			-- Create add and Subtract code
			if self.wrapperOffset < 0 then
				addSubArg = Ast.SubExpression(Ast.VariableExpression(arg), Ast.NumberExpression(-self.wrapperOffset));
			else
				addSubArg = Ast.AddExpression(Ast.VariableExpression(arg), Ast.NumberExpression(self.wrapperOffset));
			end

			-- Create and Add the Function Declaration
			table.insert(ast.body.statements, 1, Source.fill(Ast.LocalFunctionDeclaration(self.wrapperSymbol, {
				arg
			}, Ast.Block({
				Ast.ReturnStatement({
					Ast.IndexExpression(
						Ast.VariableExpression(self.arrSymbol),
						addSubArg
					)
				});
			})), self.generatedSpan));

			-- Resulting Code:
			-- function xy(a)
			-- 		return ARR[a - 10]
			-- end
		end,
		-- Rotate Array and Add unrotate code
		function()
			if self.Rotate and #self.constants > 1 then
				local shift = math.random(1, #self.constants - 1);

				rotate(self.constants, -shift);
				self:addRotateCode(ast, shift);
			end
		end,
	});

	for i, f in ipairs(steps) do
		f();
	end

	-- Add the Array Declaration
	table.insert(ast.body.statements, 1, Source.fill(Ast.LocalVariableDeclaration({self.arrSymbol}, {self:createArray()}), self.generatedSpan));

	self.arrSymbol = nil;
	self.wrapperSymbol = nil;

	self.constants = nil;
	self.lookup = nil;
	self.generatedSpan = nil;
end

return ConstantArray;
`,"prometheus.steps.Cff":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- Cff.lua
--
-- Compile the script into Lua statements executed by a randomized block dispatcher.

local Step = require("prometheus.step");
local Compiler = require("prometheus.cff.compiler");
local flattenVm = require("prometheus.vm.flatten");
local shareStrings = require("prometheus.cff.strings");

local Cff = Step:extend();
Cff.Description = "Flattens control flow into Lua statements executed by a randomized block dispatcher.";
Cff.Name = "Cff";

Cff.SettingsDescriptor = {
    ExcludeVm = {type = "boolean", default = false},
}

function Cff:init(_) end

function Cff:apply(ast, pipeline)
    if self.ExcludeVm and ast.vmRuntime then
        local compiler = Compiler:new();
        compiler.sourceMap = pipeline and pipeline.SourceMap;
        compiler.nativeExpressions = {[ast.vmRuntime] = true};
        if ast.vmData then compiler.nativeExpressions[ast.vmData] = true; end
        local flattened = compiler:compile(ast);
        flattened.vmRuntime = compiler.nativeResults[ast.vmRuntime];
        flattened.vmData = compiler.nativeResults[ast.vmData];
        return shareStrings(flattened);
    end
    if ast.vmRuntime then
        local flattened = flattenVm(ast);
        if flattened then return shareStrings(flattened); end
    end
	local compiler = Compiler:new();
    compiler.sourceMap = pipeline and pipeline.SourceMap;

    return shareStrings(compiler:compile(ast));
end

return Cff;
`,"prometheus.steps.AntiTamper":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- AntiTamper.lua
--
-- This Script provides an Obfuscation Step, that breaks the script, when someone tries to tamper with it.

local Step = require("prometheus.step")
local RandomStrings = require("prometheus.randomStrings")
local Parser = require("prometheus.parser")
local Enums = require("prometheus.enums")
local logger = require("logger")
local Source = require("prometheus.source")

local AntiTamper = Step:extend()
AntiTamper.Description = "This Step Breaks your Script when it is modified. This is only effective when using the new VM."
AntiTamper.Name = "Anti Tamper"

AntiTamper.SettingsDescriptor = {
	UseDebug = {
		type = "boolean",
		default = true,
		description = "Use debug library. (Recommended, however scripts will not work without debug library.)",
	},
}

local function generateSanityCheck()
	local sanityCheckAnswers = {}
	local sanityPasses = math.random(1, 10)
	for i = 1, sanityPasses do
		sanityCheckAnswers[i] = (math.random(1, 2 ^ 24) % 2 == 1)
	end
	local primaryCheck = RandomStrings.randomString()
	local codeParts = {}
	local function addCode(fmt, ...)
		table.insert(codeParts, string.format(fmt, ...))
	end

	local function generateAssignment(idx)
		local index = math.min(idx, sanityPasses)
		addCode("            valid = %s;\\n", tostring(sanityCheckAnswers[index]))
	end
	local function generateValidation(idx)
		local index = math.min(idx - 1, sanityPasses)
		addCode("            if valid == %s then\\n", tostring(sanityCheckAnswers[index]))
		addCode("            else\\n")
		addCode("                while true do end\\n")
		addCode("            end\\n")
	end

	addCode("do local valid = '%s';", primaryCheck)
	addCode("for i = 0, %d do\\n", sanityPasses)
	for i = 0, sanityPasses do
		if i == 0 then
			addCode("        if i == 0 then\\n")
			addCode("            if valid ~= '%s' then\\n", primaryCheck)
			addCode("                while true do end\\n")
			addCode("            end\\n")
			addCode("            valid = %s;\\n", tostring(sanityCheckAnswers[1]))
		elseif i == 1 then
			addCode("        elseif i == 1 then\\n")
			addCode("            if valid == %s then\\n", tostring(sanityCheckAnswers[1]))
			addCode("            end\\n")
		else
			addCode("        elseif i == %d then\\n", i)

			--[[
                Basically, even iterations are used to assign a new sanity check value,
                and odd iterations are used to validate the previous sanity check value.
            ]]
			if i % 2 == 0 then
				generateAssignment(i)
			else
				generateValidation(i)
			end
		end
	end
	addCode("        end\\n")
	addCode("    end\\n")
	addCode("do valid = true end\\n")
	return table.concat(codeParts)
end

function AntiTamper:init(settings) end

function AntiTamper:apply(ast, pipeline)
	if pipeline.PrettyPrint or pipeline.SourceMap then
		local reason = pipeline.PrettyPrint and "PrettyPrint" or "SourceMap"
		logger:warn(string.format('"%s" cannot be used with %s, ignoring "%s"', self.Name, reason, self.Name))
		return ast
	end
	local code = generateSanityCheck()
	if self.UseDebug then
		local string = RandomStrings.randomString()
		code = code
			.. [[
            -- Anti Beautify
			local sethook = debug and debug.sethook or function() end;
			local allowedLine = nil;
			local called = 0;
			sethook(function(s, line)
				if not line then
					return
				end
				called = called + 1;
				if allowedLine then
					if allowedLine ~= line then
						sethook(error, "l", 5);
					end
				else
					allowedLine = line;
				end
			end, "l", 5);
			(function() end)();
			(function() end)();
			sethook();
			if called < 2 then
				valid = false;
			end
            if called < 2 then
                valid = false;
            end

            -- Anti Function Hook
            local funcs = {pcall, string.char, debug.getinfo, string.dump}
            for i = 1, #funcs do
                if debug.getinfo(funcs[i]).what ~= "C" then
                    valid = false;
                end

                if debug.getupvalue(funcs[i], 1) then
                    valid = false;
                end

                if pcall(string.dump, funcs[i]) then
                    valid = false;
                end
            end

            -- Anti Beautify
            local function getTraceback()
                local str = (function(arg)
                    return debug.traceback(arg)
                end)("]] .. string .. [[");
                return str;
            end

            local traceback = getTraceback();
            valid = valid and traceback:sub(1, traceback:find("\\n") - 1) == "]] .. string .. [[";
            local iter = traceback:gmatch(":(%d*):");
            local v, c = iter(), 1;
            for i in iter do
                valid = valid and i == v;
                c = c + 1;
            end
            valid = valid and c >= 2;
        ]]
    end
    code = code .. [[
    local gmatch = string.gmatch;
    local err = function() error("Tamper Detected!") end;

    local pcallIntact2 = false;
    local pcallIntact = pcall(function()
        pcallIntact2 = true;
    end) and pcallIntact2;

    local random = math.random;
    local tblconcat = table.concat;
    local unpkg = table and table.unpack or unpack;
    local n = random(3, 65);
    local acc1 = 0;
    local acc2 = 0;
    local pcallRet = {pcall(function() local a = ]] .. tostring(math.random(1, 2^24)) .. [[ - "]] .. RandomStrings.randomString() .. [[" ^ ]] .. tostring(math.random(1, 2^24)) .. [[ return "]] .. RandomStrings.randomString() .. [[" / a; end)};
    local origMsg = pcallRet[2];
    local line = tonumber(gmatch(tostring(origMsg), ':(%d*):')());
    for i = 1, n do
        local len = math.random(1, 100);
        local n2 = random(0, 255);
        local pos = random(1, len);
        local shouldErr = random(1, 2) == 1;
        local msg = origMsg:gsub(':(%d*):', ':' .. tostring(random(0, 10000)) .. ':');
        local arr = {pcall(function()
            if random(1, 2) == 1 or i == n then
                local line2 = tonumber(gmatch(tostring(({pcall(function() local a = ]] .. tostring(math.random(1, 2^24)) .. [[ - "]] .. RandomStrings.randomString() .. [[" ^ ]] .. tostring(math.random(1, 2^24)) .. [[ return "]] .. RandomStrings.randomString() .. [[" / a; end)})[2]), ':(%d*):')());
                valid = valid and line == line2;
            end
            if shouldErr then
                error(msg, 0);
            end
            local arr = {};
            for i = 1, len do
                arr[i] = random(0, 255);
            end
            arr[pos] = n2;
            return unpkg(arr);
        end)};
        if shouldErr then
            valid = valid and arr[1] == false and arr[2] == msg;
        else
            valid = valid and arr[1];
            acc1 = (acc1 + arr[pos + 1]) % 256;
            acc2 = (acc2 + n2) % 256;
        end
    end
    valid = valid and acc1 == acc2;

    if valid then else
        repeat
            return (function()
                while true do
                    l1, l2 = l2, l1;
                    err();
                end
            end)();
        until true;
        while true do
            l2 = random(1, 6);
            if l2 > 2 then
                l2 = tostring(l1);
            else
                l1 = l2;
            end
        end
        return;
    end
end

    -- Anti Function Arg Hook
    local obj = setmetatable({}, {
        __tostring = err,
    });
    obj[math.random(1, 100)] = obj;
    (function() end)(obj);

    repeat until valid;
    ]]

	local parsed = Parser:new({LuaVersion = Enums.LuaVersion.Lua51}):parse(code, Source.internal("AntiTamper", code));
    local doStat = parsed.body.statements[1];
    table.insert(ast.body.statements, 1, doStat);

    return ast;
end

return AntiTamper;
`,"prometheus.steps.AddVararg":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- AddVararg.lua
--
-- This Script provides a Simple Obfuscation Step that wraps the entire Script into a function

local Step = require("prometheus.step");
local Ast = require("prometheus.ast");
local visitast = require("prometheus.visitast");
local AstKind = Ast.AstKind;
local Source = require("prometheus.source");

local AddVararg = Step:extend();
AddVararg.Description = "This Step Adds Vararg to all Functions";
AddVararg.Name = "Add Vararg";

AddVararg.SettingsDescriptor = {}

function AddVararg:init(_) end

function AddVararg:apply(ast)
	local generatedSpan = Source.generated("AddVararg");
	visitast(ast, nil, function(node)
        if node.kind == AstKind.FunctionDeclaration or node.kind == AstKind.LocalFunctionDeclaration or node.kind == AstKind.FunctionLiteralExpression then
            if #node.args < 1 or node.args[#node.args].kind ~= AstKind.VarargExpression then
				node.args[#node.args + 1] = Source.fill(Ast.VarargExpression(), generatedSpan);
            end
        end
    end)
end

return AddVararg;
`,"prometheus.namegenerators.number":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- namegenerators/number.lua
--
-- This Script provides a function for generation of simple up counting names but with hex numbers

local PREFIX = "_";

return function(id, _)
	return PREFIX .. tostring(id);
end
`,"prometheus.namegenerators.mangled_shuffled":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- namegenerators/mangled_shuffled.lua
--
-- This Script provides a function for generation of mangled names with shuffled character order


local util = require("prometheus.util");
local chararray = util.chararray;

local VarDigits = chararray("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_");
local VarStartDigits = chararray("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ");

local function generateName(id, _)
	local name = ''
	local d = id % #VarStartDigits
	id = (id - d) / #VarStartDigits
	name = name..VarStartDigits[d+1]
	while id > 0 do
		local e = id % #VarDigits
		id = (id - e) / #VarDigits
		name = name..VarDigits[e+1]
	end
	return name
end

local function prepare(_)
	util.shuffle(VarDigits);
	util.shuffle(VarStartDigits);
end

return {
	generateName = generateName,
	prepare = prepare
};`,"prometheus.namegenerators.mangled":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- namegenerators/mangled.lua
--
-- This Script provides a function for generation of mangled names


local util = require("prometheus.util");
local chararray = util.chararray;

local VarDigits = chararray("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_");
local VarStartDigits = chararray("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ");

return function(id, _)
	local name = ''
	local d = id % #VarStartDigits
	id = (id - d) / #VarStartDigits
	name = name..VarStartDigits[d+1]
	while id > 0 do
		local e = id % #VarDigits
		id = (id - e) / #VarDigits
		name = name..VarDigits[e+1]
	end
	return name
end`,"prometheus.namegenerators.confuse":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- namegenerators/confuse.lua
--
-- This Script provides a function for generation of confusing variable names

local util = require("prometheus.util");

local varNames = {
    "index",
    "iterator",
    "length",
    "size",
    "key",
    "value",
    "data",
    "count",
    "increment",
    "include",
    "string",
    "number",
    "type",
    "void",
    "int",
    "float",
    "bool",
    "char",
    "double",
    "long",
    "short",
    "unsigned",
    "signed",
    "program",
    "factory",
    "Factory",
    "new",
    "delete",
    "table",
    "array",
    "object",
    "class",
    "arr",
    "obj",
    "cls",
    "dir",
    "directory",
    "isWindows",
    "isLinux",
    "game",
    "roblox",
    "gmod",
    "gsub",
    "gmatch",
    "gfind",
    "onload",
    "load",
    "loadstring",
    "loadfile",
    "dofile",
    "require",
    "parse",
    "byte",
    "code",
    "bytecode",
    "idx",
    "const",
    "loader",
    "loaders",
    "module",
    "export",
    "exports",
    "import",
    "imports",
    "package",
    "packages",
    "_G",
    "math",
    "os",
    "io",
    "write",
    "print",
    "read",
    "readline",
    "readlines",
    "close",
    "flush",
    "open",
    "popen",
    "tmpfile",
    "tmpname",
    "rename",
    "remove",
    "seek",
    "setvbuf",
    "lines",
    "call",
    "apply",
    "raise",
    "pcall",
    "xpcall",
    "coroutine",
    "create",
    "resume",
    "status",
    "wrap",
    "yield",
    "debug",
    "traceback",
    "getinfo",
    "getlocal",
    "setlocal",
    "getupvalue",
    "setupvalue",
    "getuservalue",
    "setuservalue",
    "upvalueid",
    "upvaluejoin",
    "sethook",
    "gethook",
    "hookfunction",
    "hooks",
    "error",
    "setmetatable",
    "getmetatable",
    "rand",
    "randomseed",
    "next",
    "ipairs",
    "hasnext",
    "loadlib",
    "searchpath",
    "oldpath",
    "newpath",
    "path",
    "rawequal",
    "rawset",
    "rawget",
    "rawnew",
    "rawlen",
    "select",
    "tonumber",
    "tostring",
    "assert",
    "collectgarbage",
    "a", "b", "c", "i", "j", "m",
}

local function generateName(id, _)
    local name = {};
    local d = id % #varNames
	id = (id - d) / #varNames
	table.insert(name, varNames[d + 1]);
	while id > 0 do
		local e = id % #varNames
		id = (id - e) / #varNames
		table.insert(name, varNames[e + 1]);
	end
	return table.concat(name, "_");
end

local function prepare(_)
    util.shuffle(varNames);
end

return {
	generateName = generateName,
	prepare = prepare
};
`,"prometheus.namegenerators.Il":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- namegenerators/il.lua
--
-- This Script provides a function for generation of weird names consisting of I, l and 1

local MIN_CHARACTERS = 5;
local MAX_INITIAL_CHARACTERS = 10;


local util = require("prometheus.util");
local chararray = util.chararray;

local offset = 0;
local VarDigits = chararray("Il1");
local VarStartDigits = chararray("Il");

local function generateName(id, _)
	local name = ''
	id = id + offset;
	local d = id % #VarStartDigits
	id = (id - d) / #VarStartDigits
	name = name..VarStartDigits[d+1]
	while id > 0 do
		local e = id % #VarDigits
		id = (id - e) / #VarDigits
		name = name..VarDigits[e+1]
	end
	return name
end

local function prepare(_)
	util.shuffle(VarDigits);
	util.shuffle(VarStartDigits);
	offset = math.random(3 ^ MIN_CHARACTERS, 3 ^ MAX_INITIAL_CHARACTERS);
end

return {
	generateName = generateName,
	prepare = prepare
};
`,"prometheus.cff.upvalue":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- upvalue.lua
--
-- This Script contains the upvalue and GC management for the compiler.

local Ast = require("prometheus.ast");
local util = require("prometheus.util");

local unpack = unpack or table.unpack;

return function(Compiler)
    function Compiler:createUpvaluesGcFunc()
        local selfVar = Ast.LocalSymbol();

        local iteratorVar = Ast.LocalSymbol();
        local valueVar = Ast.LocalSymbol();
        return Ast.FunctionLiteralExpression({Ast.VariableExpression(selfVar)}, Ast.Block({
            Ast.LocalVariableDeclaration({iteratorVar, valueVar}, {Ast.NumberExpression(1), Ast.IndexExpression(Ast.VariableExpression(selfVar), Ast.NumberExpression(1))}),
            Ast.WhileStatement(Ast.Block({
                Ast.AssignmentStatement({
                    Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(valueVar)),
                    Ast.AssignmentVariable(iteratorVar),
                }, {
                    Ast.SubExpression(Ast.IndexExpression(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(valueVar)), Ast.NumberExpression(1)),
                    Ast.AddExpression(unpack(util.shuffle{Ast.VariableExpression(iteratorVar), Ast.NumberExpression(1)})),
                }),
                Ast.IfStatement(Ast.EqualsExpression(unpack(util.shuffle{Ast.IndexExpression(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(valueVar)), Ast.NumberExpression(0)})), Ast.Block({
                    Ast.AssignmentStatement({
                        Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(valueVar)),
                        Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesTable), Ast.VariableExpression(valueVar)),
                    }, {
                        Ast.NilExpression(),
                        Ast.NilExpression(),
                    })
                }), {}, nil),
                Ast.AssignmentStatement({
                    Ast.AssignmentVariable(valueVar),
                }, {
                    Ast.IndexExpression(Ast.VariableExpression(selfVar), Ast.VariableExpression(iteratorVar)),
                }),
            }), Ast.VariableExpression(valueVar));
        }));
    end

    function Compiler:createFreeUpvalueFunc()
        local argVar = Ast.LocalSymbol();
        return Ast.FunctionLiteralExpression({Ast.VariableExpression(argVar)}, Ast.Block({
            Ast.AssignmentStatement({
                Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(argVar))
            }, {
                Ast.SubExpression(Ast.IndexExpression(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(argVar)), Ast.NumberExpression(1));
            }),
            Ast.IfStatement(Ast.EqualsExpression(unpack(util.shuffle{Ast.IndexExpression(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(argVar)), Ast.NumberExpression(0)})), Ast.Block({
                Ast.AssignmentStatement({
                    Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(argVar)),
                    Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesTable), Ast.VariableExpression(argVar)),
                }, {
                    Ast.NilExpression(),
                    Ast.NilExpression(),
                })
            }), {}, nil)
        }))
    end

    function Compiler:createUpvaluesProxyFunc()
        local entriesVar = Ast.LocalSymbol();
        local proxyVar = Ast.LocalSymbol();
        local metatableVar = Ast.LocalSymbol();
        local forArg = Ast.LocalSymbol();

        return Ast.FunctionLiteralExpression({Ast.VariableExpression(entriesVar)}, Ast.Block({
            Ast.ForStatement(forArg, Ast.NumberExpression(1), Ast.LenExpression(Ast.VariableExpression(entriesVar)), Ast.NumberExpression(1), Ast.Block({
                Ast.AssignmentStatement({
                    Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.IndexExpression(Ast.VariableExpression(entriesVar), Ast.VariableExpression(forArg)))
                }, {
                    Ast.AddExpression(unpack(util.shuffle{
                        Ast.IndexExpression(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.IndexExpression(Ast.VariableExpression(entriesVar), Ast.VariableExpression(forArg))),
                        Ast.NumberExpression(1),
                    }))
                })
            }));
            Ast.IfStatement(Ast.VariableExpression(self.newproxyVar), Ast.Block({
                Ast.LocalVariableDeclaration({proxyVar}, {
                    Ast.FunctionCallExpression(Ast.VariableExpression(self.newproxyVar), {
                        Ast.BooleanExpression(true)
                    });
                });
                Ast.LocalVariableDeclaration({metatableVar}, {
                    Ast.FunctionCallExpression(Ast.VariableExpression(self.getmetatableVar), {
                        Ast.VariableExpression(proxyVar);
                    });
                });
                Ast.AssignmentStatement({
                    Ast.AssignmentIndexing(Ast.VariableExpression(metatableVar), Ast.StringExpression("__index")),
                    Ast.AssignmentIndexing(Ast.VariableExpression(metatableVar), Ast.StringExpression("__gc")),
                    Ast.AssignmentIndexing(Ast.VariableExpression(metatableVar), Ast.StringExpression("__len")),
                }, {
                    Ast.VariableExpression(entriesVar),
                    Ast.VariableExpression(self.upvaluesGcFunctionVar),
                    Ast.FunctionLiteralExpression({}, Ast.Block({
                        Ast.ReturnStatement({Ast.NumberExpression(self.upvalsProxyLenReturn)})
                    }));
                });
                Ast.ReturnStatement({
                    Ast.VariableExpression(proxyVar)
                })
            }), {}, Ast.Block({
                Ast.ReturnStatement({Ast.FunctionCallExpression(Ast.VariableExpression(self.setmetatableVar), {
                    Ast.TableConstructorExpression({}),
                    Ast.TableConstructorExpression({
                        Ast.KeyedTableEntry(Ast.StringExpression("__gc"), Ast.VariableExpression(self.upvaluesGcFunctionVar)),
                        Ast.KeyedTableEntry(Ast.StringExpression("__index"), Ast.VariableExpression(entriesVar)),
                        Ast.KeyedTableEntry(Ast.StringExpression("__len"), Ast.FunctionLiteralExpression({}, Ast.Block({
                            Ast.ReturnStatement({Ast.NumberExpression(self.upvalsProxyLenReturn)})
                        }))),
                    })
                })})
            }));
        }));
    end

    function Compiler:createAllocUpvalFunction()
        return Ast.FunctionLiteralExpression({}, Ast.Block({
            Ast.AssignmentStatement({
                    Ast.AssignmentVariable(self.currentUpvalId),
                },{
                    Ast.AddExpression(unpack(util.shuffle({
                        Ast.VariableExpression(self.currentUpvalId),
                        Ast.NumberExpression(1),
                    }))),
                }
            ),
            Ast.AssignmentStatement({
                Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesReferenceCountsTable), Ast.VariableExpression(self.currentUpvalId)),
            }, {
                Ast.NumberExpression(1),
            }),
            Ast.ReturnStatement({
                Ast.VariableExpression(self.currentUpvalId),
            })
        }));
    end
end

`,"prometheus.cff.strings":`-- Share repeated literals after Cff has introduced its own helper strings.
local Ast = require('prometheus.ast')
local visitast = require('prometheus.visitast')
local shuffle = require('prometheus.util').shuffle
local Source = require('prometheus.source')
local Kind = Ast.AstKind

return function(ast)
    local counts, strings = {}, {}
    visitast(ast, function(node)
        if node.kind == Kind.StringExpression then
            local value = node.value
            counts[value] = (counts[value] or 0) + 1
            if counts[value] == 2 then strings[#strings + 1] = value end
        end
    end)
    if #strings == 0 then return ast end

    shuffle(strings)
    local scope = ast.body.scope
    local pool = Ast.LocalSymbol()
    local generatedSpan = Source.generated('Cff.StringPool')
    local indices, entries = {}, {}
    for i, value in ipairs(strings) do
        indices[value] = i
        entries[i] = Ast.TableEntry(Ast.StringExpression(value))
    end
    -- Track blocks explicitly: strings after a nested function literal still
    -- belong to the enclosing block, regardless of the visitor's last scope.
    local scopes = {}
    visitast(ast, function(node)
        if node.kind == Kind.Block then scopes[#scopes + 1] = node.scope end
    end, function(node)
        if node.kind == Kind.Block then
            scopes[#scopes] = nil
        elseif node.kind == Kind.StringExpression then
            local index = indices[node.value]
            if index then
                return Source.inherit(Ast.IndexExpression(Ast.VariableExpression(pool), Ast.NumberExpression(index)), node)
            end
        end
    end)
    -- Insert only after replacement so each pooled value remains embedded once.
    table.insert(ast.body.statements, 1,
        Source.fill(Ast.LocalVariableDeclaration({pool}, {Ast.TableConstructorExpression(entries)}), generatedSpan))
    return ast
end
`,"prometheus.cff.statements":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- statements.lua
--
-- This Script contains the statement handlers: exports handler table keyed by AstKind.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

local handlers = {};
local statements = "prometheus.cff.statements.";
local function requireStatement(name)
    return require(statements .. name);
end

handlers[AstKind.ReturnStatement] = requireStatement("return");
handlers[AstKind.LocalVariableDeclaration] = requireStatement("local_variable_declaration");
handlers[AstKind.FunctionCallStatement] = requireStatement("function_call");
handlers[AstKind.PassSelfFunctionCallStatement] = requireStatement("pass_self_function_call");
handlers[AstKind.LocalFunctionDeclaration] = requireStatement("local_function_declaration");
handlers[AstKind.FunctionDeclaration] = requireStatement("function_declaration");
handlers[AstKind.AssignmentStatement] = requireStatement("assignment");
handlers[AstKind.IfStatement] = requireStatement("if_statement");
handlers[AstKind.DoStatement] = requireStatement("do_statement");
handlers[AstKind.WhileStatement] = requireStatement("while_statement");
handlers[AstKind.RepeatStatement] = requireStatement("repeat_statement");
handlers[AstKind.ForStatement] = requireStatement("for_statement");
handlers[AstKind.ForInStatement] = requireStatement("for_in_statement");
handlers[AstKind.BreakStatement] = requireStatement("break_statement");
handlers[AstKind.ContinueStatement] = requireStatement("continue_statement");

-- Compound statements share one handler
local compoundHandler = requireStatement("compound");
handlers[AstKind.CompoundAddStatement] = compoundHandler;
handlers[AstKind.CompoundSubStatement] = compoundHandler;
handlers[AstKind.CompoundMulStatement] = compoundHandler;
handlers[AstKind.CompoundDivStatement] = compoundHandler;
handlers[AstKind.CompoundModStatement] = compoundHandler;
handlers[AstKind.CompoundPowStatement] = compoundHandler;
handlers[AstKind.CompoundConcatStatement] = compoundHandler;

return handlers;

`,"prometheus.cff.register":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- register.lua
--
-- This Script contains the register management for the compiler.

local Ast = require("prometheus.ast");
local constants = require("prometheus.cff.constants");

local MAX_REGS = constants.MAX_REGS;

return function(Compiler)
    function Compiler:freeRegister(id, force)
        if force or not (self.registers[id] == self.VAR_REGISTER) then
            -- Releasing an allocator slot must also release its runtime reference.
            -- Control/return slots are reserved and never contain temporaries.
            if id ~= self.POS_REGISTER and id ~= self.RETURN_REGISTER then
                self:addStatement(self:setRegister(id, Ast.NilExpression()), {id}, {}, false, true);
            end
            self.usedRegisters = self.usedRegisters - 1;
            self.registers[id] = false
        end
    end

    function Compiler:isVarRegister(id)
        return self.registers[id] == self.VAR_REGISTER;
    end

    function Compiler:allocRegister(isVar)
        self.usedRegisters = self.usedRegisters + 1;

        -- Dispatch position and final returns outlive ordinary temporary slots.

        local id = 0;
        if self.usedRegisters < MAX_REGS * constants.MAX_REGS_MUL then
            repeat
                id = math.random(1, MAX_REGS - 1);
            until not self.registers[id];
        else
            repeat
                id = id + 1;
            until not self.registers[id];
        end

        if id > self.maxUsedRegister then
            self.maxUsedRegister = id;
        end

        if(isVar) then
            self.registers[id] = self.VAR_REGISTER;
        else
            self.registers[id] = true
        end
        return id;
    end

    function Compiler:isUpvalue(scope, id)
        return self.upvalVars[scope] and self.upvalVars[scope][id];
    end

    function Compiler:makeUpvalue(scope, id)
        if(not self.upvalVars[scope]) then
            self.upvalVars[scope] = {}
        end
        self.upvalVars[scope][id] = true;
    end

    function Compiler:getVarRegister(scope, id, functionDepth, potentialId)
        if(not self.registersForVar[scope]) then
            self.registersForVar[scope] = {};
            self.scopeFunctionDepths[scope] = functionDepth;
        end

        local reg = self.registersForVar[scope][id];
        if not reg then
            if potentialId and self.registers[potentialId] ~= self.VAR_REGISTER and potentialId ~= self.POS_REGISTER and potentialId ~= self.RETURN_REGISTER then
                self.registers[potentialId] = self.VAR_REGISTER;
                reg = potentialId;
            else
                reg = self:allocRegister(true);
            end
            self.registersForVar[scope][id] = reg;
        end
        return reg;
    end

    function Compiler:getRegisterVarId(id)
        local varId = self.registerVars[id];
        if not varId then
            varId = Ast.LocalSymbol();
            self.registerVars[id] = varId;
        end
        return varId;
    end

    function Compiler:register(id)
        if id == self.POS_REGISTER then
            return self:pos();
        end

        if id == self.RETURN_REGISTER then
            return self:getReturn();
        end

        if id < MAX_REGS then
            local vid = self:getRegisterVarId(id);
            return Ast.VariableExpression(vid);
        end

        local vid = self:getRegisterVarId(MAX_REGS);
        return Ast.IndexExpression(Ast.VariableExpression(vid), Ast.NumberExpression((id - MAX_REGS) + 1));
    end

    function Compiler:registerList(ids)
        local l = {};
        for i, id in ipairs(ids) do
            table.insert(l, self:register(id));
        end
        return l;
    end

    function Compiler:registerAssignment(id)
        if id == self.POS_REGISTER then
            return self:posAssignment();
        end
        if id == self.RETURN_REGISTER then
            return self:returnAssignment();
        end

        if id < MAX_REGS then
            local vid = self:getRegisterVarId(id);
            return Ast.AssignmentVariable(vid);
        end

        local vid = self:getRegisterVarId(MAX_REGS);
        return Ast.AssignmentIndexing(Ast.VariableExpression(vid), Ast.NumberExpression((id - MAX_REGS) + 1));
    end

    function Compiler:setRegister(id, val, compundArg)
        if(compundArg) then
            return compundArg(self:registerAssignment(id), val);
        end
        return Ast.AssignmentStatement({
            self:registerAssignment(id)
        }, {
            val
        });
    end

    function Compiler:setRegisters(ids, vals)
        local idStats = {};
        for i, id in ipairs(ids) do
            table.insert(idStats, self:registerAssignment(id));
        end

        return Ast.AssignmentStatement(idStats, vals);
    end

    function Compiler:copyRegisters(to, from)
        local idStats = {};
        local vals = {};
        for i, id in ipairs(to) do
            local fromId = from[i];
            if(fromId ~= id) then
                table.insert(idStats, self:registerAssignment(id));
                table.insert(vals, self:register(fromId));
            end
        end

        if(#idStats > 0 and #vals > 0) then
            return Ast.AssignmentStatement(idStats, vals);
        end
    end

    function Compiler:resetRegisters()
        self.registers = {};
    end

    function Compiler:pos()
        return Ast.VariableExpression(self.posVar);
    end

    function Compiler:posAssignment()
        return Ast.AssignmentVariable(self.posVar);
    end

    function Compiler:args()
        return Ast.VariableExpression(self.argsVar);
    end

    function Compiler:unpack()
        return Ast.VariableExpression(self.unpackPackedVar);
    end

    function Compiler:pack(values)
        return Ast.FunctionCallExpression(Ast.VariableExpression(self.packVar), values);
    end

    function Compiler:env()
        return Ast.VariableExpression(self.currentEnvVar);
    end

    function Compiler:functionCall(reg, args)
        local callArgs = {self:register(reg), self:env()};
        for _, arg in ipairs(args) do table.insert(callArgs, arg); end
        return Ast.FunctionCallExpression(Ast.VariableExpression(self.callFunctionVar), callArgs);
    end

    function Compiler:jmp(to)
        return Ast.AssignmentStatement({Ast.AssignmentVariable(self.posVar)},{to});
    end

    function Compiler:setPos(val)
        if not val then
            return Ast.AssignmentStatement({Ast.AssignmentVariable(self.posVar)}, {Ast.NilExpression()});
        end
        return Ast.AssignmentStatement({Ast.AssignmentVariable(self.posVar)}, {Ast.NumberExpression(val) or Ast.NilExpression()});
    end

    function Compiler:setReturn(val)
        return Ast.AssignmentStatement({Ast.AssignmentVariable(self.returnVar)}, {val});
    end

    function Compiler:getReturn()
        return Ast.VariableExpression(self.returnVar);
    end

    function Compiler:returnAssignment()
        return Ast.AssignmentVariable(self.returnVar);
    end

    function Compiler:setUpvalueMember(idExpr, valExpr, compoundConstructor)
        if compoundConstructor then
            return compoundConstructor(Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesTable), idExpr), valExpr);
        end
        return Ast.AssignmentStatement({Ast.AssignmentIndexing(Ast.VariableExpression(self.upvaluesTable), idExpr)}, {valExpr});
    end

    function Compiler:getUpvalueMember(idExpr)
        return Ast.IndexExpression(Ast.VariableExpression(self.upvaluesTable), idExpr);
    end
end

`,"prometheus.cff.native":`-- Keep selected expressions native, bridging captures through Cff's shared cells.
local Ast = require('prometheus.ast')
local Kind = Ast.AstKind

local function walk(expression, previsit, postvisit)
    return require('prometheus.visitast')(Ast.TopNode(Ast.Block({
        Ast.ReturnStatement({expression}),
    })), previsit, postvisit)
end

local function captures(expression)
    local owned, variables, seen = {}, {}, {}
    walk(expression, function(node)
        if node.kind == Kind.Block and node.scope then
            owned[node.scope] = true
        end
    end)
    walk(expression, function(node)
        local isGlobal = node.kind == Kind.GlobalVariableExpression
            or node.kind == Kind.AssignmentGlobalVariable
            or (node.kind == Kind.FunctionDeclaration and not node.symbol)
        if (node.kind == Kind.VariableExpression or node.kind == Kind.AssignmentVariable
            or node.kind == Kind.FunctionDeclaration) and not isGlobal and node.symbol
            and not owned[node.symbol.scope] then
            local scope, id = node.symbol.scope, node.symbol.id
            seen[scope] = seen[scope] or {}
            if not seen[scope][id] then
                variables[#variables + 1] = {scope = scope, id = id, symbol = node.symbol}
                seen[scope][id] = #variables
            end
        end
    end)
    return variables, seen, owned
end

return function(Compiler)
    function Compiler:prepareNativeExpressions()
        self.nativeResults = {}
        for expression in pairs(self.nativeExpressions) do
            local variables = captures(expression)
            for _, variable in ipairs(variables) do
                self:makeUpvalue(variable.scope, variable.id)
            end
        end
    end

    function Compiler:compileNativeExpression(expression, funcDepth, numReturns)
        local variables, lookup, owned = captures(expression)
        local entries, reads = {}, {}
        for _, variable in ipairs(variables) do
            local depth = self.scopeFunctionDepths[variable.scope]
            local id
            if depth == funcDepth then
                local register = self:getVarRegister(variable.scope, variable.id, funcDepth)
                id = self:register(register)
                reads[#reads + 1] = register
            else
                local index = self:getUpvalueId(variable.scope, variable.id)
                id = Ast.IndexExpression(Ast.VariableExpression(self.currentUpvaluesVar), Ast.NumberExpression(index))
            end
            entries[#entries + 1] = Ast.TableEntry(id)
        end

        -- The bridge parameters are bindings, so native locals can keep their
        -- symbols even when preferred names collide with each other or helpers.
        local proxySymbol = Ast.LocalSymbol('native_proxy')
        local envSymbol = Ast.LocalSymbol('native_env')
        local valuesSymbol = Ast.LocalSymbol('native_values')
        local resultSymbol = Ast.LocalSymbol('native_result')
        local function access(node, assignment)
            local base, index
            if node.kind == Kind.GlobalVariableExpression or node.kind == Kind.AssignmentGlobalVariable
                or (node.kind == Kind.FunctionDeclaration and not node.symbol) then
                local name = node.name
                if name == '_ENV' and not assignment then return Ast.VariableExpression(envSymbol) end
                base, index = Ast.VariableExpression(envSymbol), Ast.StringExpression(name)
            else
                local symbol = node.symbol
                local scope, id = symbol and symbol.scope, symbol and symbol.id
                local slot = scope and lookup[scope] and lookup[scope][id]
                if not slot then return end
                base = Ast.VariableExpression(valuesSymbol)
                index = Ast.IndexExpression(Ast.VariableExpression(proxySymbol), Ast.NumberExpression(slot))
            end
            if assignment then return Ast.AssignmentIndexing(base, index) end
            return Ast.IndexExpression(base, index)
        end
        walk(expression, nil, function(node)
            if node.kind == Kind.VariableExpression or node.kind == Kind.GlobalVariableExpression then return access(node, false) end
            if node.kind == Kind.AssignmentVariable or node.kind == Kind.AssignmentGlobalVariable then return access(node, true) end
            if node.kind == Kind.FunctionDeclaration and not owned[node.scope] then
                local target = access(node, false)
                if target then
                    for _, key in ipairs(node.indices) do
                        target = Ast.IndexExpression(target, Ast.StringExpression(key))
                    end
                    return Ast.AssignmentStatement({Ast.AssignmentIndexing(target.base, target.index)},
                        {Ast.FunctionLiteralExpression(node.args, node.body)})
                end
            end
        end)

        local statements = {Ast.LocalVariableDeclaration({resultSymbol}, {expression})}
        if expression.kind == Kind.FunctionLiteralExpression then
            statements[#statements + 1] = Ast.IfStatement(
                Ast.VariableExpression(self.setfenvVar), Ast.Block({
                    Ast.FunctionCallStatement(Ast.VariableExpression(self.setfenvVar), {
                        Ast.VariableExpression(resultSymbol), Ast.VariableExpression(envSymbol),
                    }),
                }), {})
        end
        statements[#statements + 1] = Ast.ReturnStatement({Ast.VariableExpression(resultSymbol)})
        local factory = Ast.FunctionLiteralExpression({proxySymbol, envSymbol, valuesSymbol}, Ast.Block(statements))
        self.nativeResults[expression] = expression
        local proxy = Ast.NilExpression()
        if #entries > 0 then
            proxy = Ast.FunctionCallExpression(Ast.VariableExpression(self.upvaluesProxyFunctionVar), {Ast.TableConstructorExpression(entries)})
        end
        local value = Ast.FunctionCallExpression(factory, {proxy, self:env(),
            Ast.VariableExpression(self.upvaluesTable)})
        local result = self:allocRegister(false)
        self:addStatement(self:setRegister(result, value), {result}, reads, true)
        local registers = {result}
        for i = 2, numReturns do
            registers[i] = self:allocRegister(false)
            self:addStatement(self:setRegister(registers[i], Ast.NilExpression()),
                {registers[i]}, {}, false)
        end
        return registers
    end
end
`,"prometheus.cff.expressions":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- expressions.lua
--
-- This Script contains the expression handlers: exports handler table keyed by AstKind.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

local handlers = {};
local expressions = "prometheus.cff.expressions.";
local function requireExpression(name)
    return require(expressions .. name);
end
handlers[AstKind.StringExpression] = requireExpression("string");
handlers[AstKind.NumberExpression] = requireExpression("number");
handlers[AstKind.BooleanExpression] = requireExpression("boolean");
handlers[AstKind.NilExpression] = requireExpression("nil");
handlers[AstKind.VariableExpression] = requireExpression("variable");
handlers[AstKind.GlobalVariableExpression] = requireExpression("variable");
handlers[AstKind.FunctionCallExpression] = requireExpression("function_call");
handlers[AstKind.PassSelfFunctionCallExpression] = requireExpression("pass_self_function_call");
handlers[AstKind.IndexExpression] = requireExpression("index");
handlers[AstKind.NotExpression] = requireExpression("not");
handlers[AstKind.NegateExpression] = requireExpression("negate");
handlers[AstKind.LenExpression] = requireExpression("len");
handlers[AstKind.OrExpression] = requireExpression("or");
handlers[AstKind.AndExpression] = requireExpression("and");
handlers[AstKind.TableConstructorExpression] = requireExpression("table_constructor");
handlers[AstKind.FunctionLiteralExpression] = requireExpression("function_literal");
handlers[AstKind.VarargExpression] = requireExpression("vararg");
handlers[AstKind.IfElseExpression] = requireExpression("if_else");

-- Binary ops share one handler
local binaryHandler = requireExpression("binary");
handlers[AstKind.LessThanExpression] = binaryHandler;
handlers[AstKind.GreaterThanExpression] = binaryHandler;
handlers[AstKind.LessThanOrEqualsExpression] = binaryHandler;
handlers[AstKind.GreaterThanOrEqualsExpression] = binaryHandler;
handlers[AstKind.NotEqualsExpression] = binaryHandler;
handlers[AstKind.EqualsExpression] = binaryHandler;
handlers[AstKind.StrCatExpression] = binaryHandler;
handlers[AstKind.AddExpression] = binaryHandler;
handlers[AstKind.SubExpression] = binaryHandler;
handlers[AstKind.MulExpression] = binaryHandler;
handlers[AstKind.DivExpression] = binaryHandler;
handlers[AstKind.ModExpression] = binaryHandler;
handlers[AstKind.PowExpression] = binaryHandler;

return handlers;

`,"prometheus.cff.emit":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- emit.lua
--
-- This Script contains the container function body emission for the compiler.

local Ast = require("prometheus.ast");
local util = require("prometheus.util");
local constants = require("prometheus.cff.constants");
local Source = require("prometheus.source");
local AstKind = Ast.AstKind;

local MAX_REGS = constants.MAX_REGS;

return function(Compiler)
    local function hasAnyEntries(tbl)
        return type(tbl) == "table" and next(tbl) ~= nil;
    end

    local function unionLookupTables(a, b)
        local out = {};
        for k, v in pairs(a or {}) do
            out[k] = v;
        end
        for k, v in pairs(b or {}) do
            out[k] = v;
        end
        return out;
    end

    local function assignmentSlotCost(statement)
        local slots = #statement.rhs;
        for _, target in ipairs(statement.lhs) do
            -- Indexed targets may keep both their table and key in temporary
            -- slots while Lua evaluates the right-hand values.
            if target.kind == AstKind.AssignmentIndexing then
                slots = slots + 2;
            end
        end
        return slots;
    end

    local function canMergeParallelAssignmentStatements(statA, statB, sourceMap)
        if type(statA) ~= "table" or type(statB) ~= "table" then
            return false;
        end
        if statA.isCleanup ~= statB.isCleanup then
            return false;
        end

        if statA.usesUpvals or statB.usesUpvals then
            return false;
        end

        local a = statA.statement;
        local b = statB.statement;
        if type(a) ~= "table" or type(b) ~= "table" then
            return false;
        end
        if sourceMap and not Source.sameLine(a.sourceSpan, b.sourceSpan) then
            return false;
        end
        if a.kind ~= AstKind.AssignmentStatement or b.kind ~= AstKind.AssignmentStatement then
            return false;
        end

        if type(a.lhs) ~= "table" or type(a.rhs) ~= "table" or type(b.lhs) ~= "table" or type(b.rhs) ~= "table" then
            return false;
        end
        -- Leave room for the container's locals by keeping merged assignments'
        -- temporary slot cost within the register budget, including spill targets.
        if assignmentSlotCost(a) + assignmentSlotCost(b) > MAX_REGS then
            return false;
        end

        if #a.lhs ~= #a.rhs or #b.lhs ~= #b.rhs then
            return false;
        end

        -- Avoid merging vararg/call assignments because they can affect multi-return behavior.
        local function hasUnsafeRhs(rhsList)
            for _, rhsExpr in ipairs(rhsList) do
                if type(rhsExpr) ~= "table" then
                    return true;
                end
                local kind = rhsExpr.kind;
                if kind == AstKind.FunctionCallExpression or kind == AstKind.PassSelfFunctionCallExpression or kind == AstKind.VarargExpression then
                    return true;
                end
            end
            return false;
        end
        if hasUnsafeRhs(a.rhs) or hasUnsafeRhs(b.rhs) then
            return false;
        end

        local aReads = type(statA.reads) == "table" and statA.reads or {};
        local aWrites = type(statA.writes) == "table" and statA.writes or {};
        local bReads = type(statB.reads) == "table" and statB.reads or {};
        local bWrites = type(statB.writes) == "table" and statB.writes or {};

        -- Allow merging even if one statement has no writes (e.g., x = o(x) style assignments)
        -- Only require that at least one of them has writes
        if not hasAnyEntries(aWrites) and not hasAnyEntries(bWrites) then
            return false;
        end

        for r in pairs(aReads) do
            if bWrites[r] then
                return false;
            end
        end

        for r, b in pairs(aWrites) do
            if bWrites[r] or bReads[r] then
                return false;
            end
        end

        return true;
    end

    local function mergeParallelAssignmentStatements(statA, statB)
        local lhs = {};
        local rhs = {};
        local aLhs, bLhs = statA.statement.lhs, statB.statement.lhs;
        local aRhs, bRhs = statA.statement.rhs, statB.statement.rhs;
        for i = 1, #aLhs do lhs[i] = aLhs[i]; end
        for i = 1, #bLhs do lhs[#aLhs + i] = bLhs[i]; end
        for i = 1, #aRhs do rhs[i] = aRhs[i]; end
        for i = 1, #bRhs do rhs[#aRhs + i] = bRhs[i]; end

        return {
            statement = Source.inherit(Ast.AssignmentStatement(lhs, rhs), statA.statement),
            writes = unionLookupTables(statA.writes, statB.writes),
            reads = unionLookupTables(statA.reads, statB.reads),
            usesUpvals = statA.usesUpvals or statB.usesUpvals,
            isCleanup = statA.isCleanup,
        };
    end

    local function mergeAdjacentParallelAssignments(blockstats, sourceMap)
        local merged = {};
        local i = 1;
        while i <= #blockstats do
            local stat = blockstats[i];
            i = i + 1;

            while i <= #blockstats and canMergeParallelAssignmentStatements(stat, blockstats[i], sourceMap) do
                stat = mergeParallelAssignmentStatements(stat, blockstats[i]);
                i = i + 1;
            end

            table.insert(merged, stat);
        end
        return merged;
    end

    function Compiler:emitContainerFuncBody()
        local blocks = {};

        util.shuffle(self.blocks);

        for i, block in ipairs(self.blocks) do
            local id = block.id;
            local blockstats = block.statements;

            for i = 2, #blockstats do
                local stat = blockstats[i];
                local reads = stat.reads;
                local writes = stat.writes;
                local maxShift = 0;
                local usesUpvals = stat.usesUpvals;
                for shift = 1, i - 1 do
                    local stat2 = blockstats[i - shift];

                    -- Collection may happen during any operation, including allocation.
                    if stat.isCleanup or stat2.isCleanup then
                        break;
                    end

                    if stat2.usesUpvals and usesUpvals then
                        break;
                    end

                    local reads2 = stat2.reads;
                    local writes2 = stat2.writes;
                    local f = true;

                    for r, b in pairs(reads2) do
                        if(writes[r]) then
                            f = false;
                            break;
                        end
                    end

                    if f then
                        for r, b in pairs(writes2) do
                            if(writes[r]) then
                                f = false;
                                break;
                            end
                            if(reads[r]) then
                                f = false;
                                break;
                            end
                        end
                    end

                    if not f then
                        break
                    end

                    maxShift = shift;
                end

                local shift = math.random(0, maxShift);
                for j = 1, shift do
                    blockstats[i - j], blockstats[i - j + 1] = blockstats[i - j + 1], blockstats[i - j];
                end
            end

            local mergedBlockStats = mergeAdjacentParallelAssignments(blockstats, self.sourceMap);
            for _=1, 7 do
                mergedBlockStats = mergeAdjacentParallelAssignments(mergedBlockStats, self.sourceMap);
            end

            blockstats = {};
            for _, stat in ipairs(mergedBlockStats) do
                table.insert(blockstats, stat.statement);
            end

            local block = { id = id, index = i, block = Ast.Block(blockstats) }
            -- Block IDs can overlap list indices; keep this table an ordered list.
            table.insert(blocks, block);
        end

        table.sort(blocks, function(a, b) return a.id < b.id end);

        -- Build a strict threshold condition between adjacent block IDs.
        -- Using a midpoint avoids exact-id comparisons while preserving dispatch.
        local function buildBlockThresholdCondition(leftId, rightId, useAndOr)
            -- Keep the midpoint strictly between the IDs, even when consecutive.
            local bound = (leftId + rightId) / 2;
            local posExpr = self:pos();
            local boundExpr = Ast.NumberExpression(bound);

            if useAndOr then
                -- Kept for compatibility with caller variations.
                return Ast.LessThanExpression(posExpr, boundExpr);
            else
                local variant = math.random(1, 2);
                if variant == 1 then
                    return Ast.LessThanExpression(posExpr, boundExpr);
                else
                    return Ast.GreaterThanExpression(boundExpr, posExpr);
                end
            end
        end

        -- Build an elseif chain for a range of blocks
        local function buildElseifChain(tb, l, r)
            -- Handle invalid range by returning an empty block
            if r < l then
                return Ast.Block({});
            end

            local len = r - l + 1;

            -- For single block
            if len == 1 then
                return tb[l].block;
            end

            -- For small ranges, use elseif chain
            if len <= 4 then
                local elseifs = {};

                -- First block uses the first midpoint threshold
                local firstCondition = buildBlockThresholdCondition(tb[l].id, tb[l + 1].id, false);
                local firstBlock = tb[l].block;

                -- Middle blocks use their upper midpoint threshold
                for i = l + 1, r - 1 do
                    local condition = buildBlockThresholdCondition(tb[i].id, tb[i + 1].id, false);
                    table.insert(elseifs, {
                        condition = condition,
                        body = tb[i].block
                    });
                end

                -- Last block becomes else
                local elseBlock = tb[r].block;

                return Ast.Block({
                    Ast.IfStatement(firstCondition, firstBlock, elseifs, elseBlock);
                });
            end

            -- For larger ranges, use binary split with and/or chaining
            local mid = l + math.ceil(len / 2);
            local leftMaxId = tb[mid - 1].id;
            local rightMinId = tb[mid].id;
            -- IDs are 24-bit integers, so half-integer midpoints are exact.
            -- Rounding would make consecutive IDs share a dispatch branch.
            local bound = (leftMaxId + rightMinId) / 2;
            local lBlock = buildElseifChain(tb, l, mid - 1);
            local rBlock = buildElseifChain(tb, mid, r);

            -- Randomly choose between different condition styles
            local condStyle = math.random(1, 3);
            local condition;
            local trueBlock, falseBlock;

            if condStyle == 1 then
                -- pos < bound
                condition = Ast.LessThanExpression(self:pos(), Ast.NumberExpression(bound));
                trueBlock, falseBlock = lBlock, rBlock;
            elseif condStyle == 2 then
                -- bound > pos
                condition = Ast.GreaterThanExpression(Ast.NumberExpression(bound), self:pos());
                trueBlock, falseBlock = lBlock, rBlock;
            else
                -- Equivalent split using strict > with branches reversed.
                condition = Ast.GreaterThanExpression(self:pos(), Ast.NumberExpression(bound));
                trueBlock, falseBlock = rBlock, lBlock;
            end

            return Ast.Block({
                Ast.IfStatement(condition, trueBlock, {}, falseBlock);
            });
        end

        local whileBody = buildElseifChain(blocks, 1, #blocks);



        local declarations = {
            self.returnVar,
        }

        for i, var in pairs(self.registerVars) do
            if(i ~= MAX_REGS) then
                table.insert(declarations, var);
            end
        end

        local stats = {}

        if self.maxUsedRegister >= MAX_REGS then
            table.insert(stats, Ast.LocalVariableDeclaration({self.registerVars[MAX_REGS]}, {Ast.TableConstructorExpression({})}));
        end

        table.insert(stats, Ast.LocalVariableDeclaration(util.shuffle(declarations), {}));

        table.insert(stats, Ast.WhileStatement(whileBody, Ast.VariableExpression(self.posVar)));


        table.insert(stats, Ast.AssignmentStatement({
            Ast.AssignmentVariable(self.posVar)
        }, {
            Ast.LenExpression(Ast.VariableExpression(self.detectGcCollectVar))
        }));

        table.insert(stats, Ast.ReturnStatement{
            Ast.FunctionCallExpression(self:unpack(), {
                Ast.VariableExpression(self.returnVar)
            });
        });

        return Ast.Block(stats);
    end
end
`,"prometheus.cff.constants":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- constants.lua
--
-- This Script contains the compiler constants shared across modules.

return {
    MAX_REGS = 100,
    MAX_REGS_MUL = 0,
}

`,"prometheus.cff.compiler":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- compiler.lua
--
-- This Script is the main compiler module.

local Ast = require("prometheus.ast");
local analyzeBindings = require("prometheus.bindinganalysis");
local util = require("prometheus.util");
local Source = require("prometheus.source");

local lookupify = util.lookupify;
local AstKind = Ast.AstKind;

local unpack = unpack or table.unpack;

local blockModule = require("prometheus.cff.block");
local registerModule = require("prometheus.cff.register");
local upvalueModule = require("prometheus.cff.upvalue");
local emitModule = require("prometheus.cff.emit");
local compileCoreModule = require("prometheus.cff.compile_core");

local Compiler = {};

function Compiler:new()
    local compiler = {
        blocks = {};
        registers = {};
        activeBlock = nil;
        registersForVar = {};
        usedRegisters = 0;
        maxUsedRegister = 0;
        registerVars = {};

        VAR_REGISTER = newproxy(false);
        RETURN_ALL = newproxy(false);
        POS_REGISTER = newproxy(false);
        RETURN_REGISTER = newproxy(false);
        UPVALUE = newproxy(false);

        BIN_OPS = lookupify{
            AstKind.LessThanExpression,
            AstKind.GreaterThanExpression,
            AstKind.LessThanOrEqualsExpression,
            AstKind.GreaterThanOrEqualsExpression,
            AstKind.NotEqualsExpression,
            AstKind.EqualsExpression,
            AstKind.StrCatExpression,
            AstKind.AddExpression,
            AstKind.SubExpression,
            AstKind.MulExpression,
            AstKind.DivExpression,
            AstKind.ModExpression,
            AstKind.PowExpression,
        };
    };

    setmetatable(compiler, self);
    self.__index = self;

    return compiler;
end

blockModule(Compiler);
registerModule(Compiler);
upvalueModule(Compiler);
emitModule(Compiler);
compileCoreModule(Compiler);
require("prometheus.cff.native")(Compiler);

function Compiler:pushRegisterUsageInfo()
    table.insert(self.registerUsageStack, {
        usedRegisters = self.usedRegisters;
        registers = self.registers;
    });
    self.usedRegisters = 0;
    self.registers = {};
end

function Compiler:popRegisterUsageInfo()
    local info = table.remove(self.registerUsageStack);
    self.usedRegisters = info.usedRegisters;
    self.registers = info.registers;
end

function Compiler:compile(ast)
    self.currentOrigin = nil;
    analyzeBindings(ast);
    self.blocks = {};
    self.registers = {};
    self.activeBlock = nil;
    self.registersForVar = {};
    self.scopeFunctionDepths = {};
    self.maxUsedRegister = 0;
    self.usedRegisters = 0;
    self.registerVars = {};
    self.usedBlockIds = {};

    self.upvalVars = {};
    self.registerUsageStack = {};

    self.upvalsProxyLenReturn = math.random(-2^22, 2^22);

    local getfenvVar, setfenvVar = "getfenv", "setfenv";
    local tableVar, unpackVar, envVar = "table", "unpack", "_ENV";
    local newproxyVar, setmetatableVar, getmetatableVar = "newproxy", "setmetatable", "getmetatable";
    local selectVar, tonumberVar, errorVar = "select", "tonumber", "error";
    self.envVar = Ast.LocalSymbol();
    self.getfenvVar = Ast.LocalSymbol();
    self.setfenvVar = Ast.LocalSymbol();
    self.callFunctionVar = Ast.LocalSymbol();
    self.containerFuncVar = Ast.LocalSymbol();
    self.unpackVar = Ast.LocalSymbol();
    self.packVar = Ast.LocalSymbol();
    self.unpackPackedVar = Ast.LocalSymbol();
    self.newproxyVar = Ast.LocalSymbol();
    self.setmetatableVar = Ast.LocalSymbol();
    self.getmetatableVar = Ast.LocalSymbol();
    self.selectVar = Ast.LocalSymbol();
    self.tonumberVar = Ast.LocalSymbol();
    self.errorVar = Ast.LocalSymbol();

    local argVar = Ast.LocalSymbol();


    self.posVar = Ast.LocalSymbol();
    self.argsVar = Ast.LocalSymbol();
    self.currentUpvaluesVar = Ast.LocalSymbol();
    self.detectGcCollectVar = Ast.LocalSymbol();
    self.currentEnvVar = Ast.LocalSymbol();
    self.returnVar = Ast.LocalSymbol();

    self.upvaluesTable = Ast.LocalSymbol();
    self.upvaluesReferenceCountsTable = Ast.LocalSymbol();
    self.allocUpvalFunction = Ast.LocalSymbol();
    self.currentUpvalId = Ast.LocalSymbol();

    self.upvaluesProxyFunctionVar = Ast.LocalSymbol();
    self.upvaluesGcFunctionVar = Ast.LocalSymbol();
    self.freeUpvalueFunc = Ast.LocalSymbol();

    self.createClosureVars = {};
    self.createVarargClosureVar = Ast.LocalSymbol();

    local createClosurePosArg = Ast.LocalSymbol();
    local createClosureUpvalsArg = Ast.LocalSymbol();
    local createClosureEnvArg = Ast.LocalSymbol();
    local createClosureProxyObject = Ast.LocalSymbol();
    local createClosureFuncVar = Ast.LocalSymbol();

    local upvalEntries = {};
    local upvalueIds = {};
    self.getUpvalueId = function(self, scope, id)
        local expression;
        local scopeFuncDepth = self.scopeFunctionDepths[scope];
        if(scopeFuncDepth == 0) then
            if upvalueIds[id] then
                return upvalueIds[id];
            end
            expression = Ast.FunctionCallExpression(Ast.VariableExpression(self.allocUpvalFunction), {});
        else
            require("logger"):error("Unresolved Upvalue, this error should not occur!");
        end
        table.insert(upvalEntries, Ast.TableEntry(expression));
        local uid = #upvalEntries;
        upvalueIds[id] = uid;
        return uid;
    end


    self:compileTopNode(ast);

    -- VM value lists carry an explicit count: table length loses trailing nils.


    local unpackValuesVar = Ast.LocalSymbol();

    -- Keep query handling shared: a per-call closure would capture the frame's
    -- environment and delay its collection when another Cff pass wraps it.
    -- Ordinary functions receive exactly their original arguments via a tail call.

    local callFuncVar, callEnvVar = Ast.LocalSymbol(), Ast.LocalSymbol();

    local levelVar = Ast.LocalSymbol();

    local functionNodeAssignments = {
        {
            var = Ast.AssignmentVariable(self.callFunctionVar),
            val = Ast.FunctionLiteralExpression({
                Ast.VariableExpression(callFuncVar),
                Ast.VariableExpression(callEnvVar),
                Ast.VarargExpression(),
            }, Ast.Block({
                Ast.IfStatement(Ast.AndExpression(
                    Ast.VariableExpression(self.getfenvVar),
                    Ast.EqualsExpression(Ast.VariableExpression(callFuncVar), Ast.VariableExpression(self.getfenvVar))
                ), Ast.Block({
                    Ast.LocalVariableDeclaration({levelVar}, {Ast.VarargExpression()}),
                    Ast.IfStatement(Ast.OrExpression(
                        Ast.EqualsExpression(Ast.VariableExpression(levelVar), Ast.NilExpression()),
                        Ast.EqualsExpression(Ast.VariableExpression(levelVar), Ast.NumberExpression(1))
                    ), Ast.Block({Ast.ReturnStatement{Ast.VariableExpression(callEnvVar)}}), {}),
                }), {}),
                Ast.ReturnStatement{Ast.FunctionCallExpression(Ast.VariableExpression(callFuncVar), {Ast.VarargExpression()})},
            })),
        },
        {
            var = Ast.AssignmentVariable(self.packVar),
            val = Ast.FunctionLiteralExpression({Ast.VarargExpression()}, Ast.Block({
                Ast.ReturnStatement{Ast.TableConstructorExpression({
                    Ast.KeyedTableEntry(Ast.StringExpression("n"), Ast.FunctionCallExpression(
                        Ast.VariableExpression(self.selectVar),
                        {Ast.StringExpression("#"), Ast.VarargExpression()})),
                    Ast.TableEntry(Ast.VarargExpression()),
                })},
            })),
        }, {
            var = Ast.AssignmentVariable(self.unpackPackedVar),
            val = Ast.FunctionLiteralExpression({Ast.VariableExpression(unpackValuesVar)}, Ast.Block({
                Ast.ReturnStatement{Ast.FunctionCallExpression(Ast.VariableExpression(self.unpackVar), {
                    Ast.VariableExpression(unpackValuesVar),
                    Ast.NumberExpression(1),
                    Ast.IndexExpression(Ast.VariableExpression(unpackValuesVar), Ast.StringExpression("n")),
                })},
            })),
        },
        {
            var = Ast.AssignmentVariable(self.containerFuncVar),
            val = Ast.FunctionLiteralExpression({
                Ast.VariableExpression(self.posVar),
                Ast.VariableExpression(self.argsVar),
                Ast.VariableExpression(self.currentUpvaluesVar),
                Ast.VariableExpression(self.detectGcCollectVar),
                Ast.VariableExpression(self.currentEnvVar)
            }, self:emitContainerFuncBody());
        }, {
            var = Ast.AssignmentVariable(self.createVarargClosureVar),
            val = Ast.FunctionLiteralExpression({
                    Ast.VariableExpression(createClosurePosArg),
                    Ast.VariableExpression(createClosureUpvalsArg),
                    Ast.VariableExpression(createClosureEnvArg),
                },
                Ast.Block({
                    Ast.LocalVariableDeclaration({
                        createClosureProxyObject
                    }, {
                        Ast.FunctionCallExpression(Ast.VariableExpression(self.upvaluesProxyFunctionVar), {
                            Ast.VariableExpression(createClosureUpvalsArg)
                        })
                    }),
                    Ast.LocalVariableDeclaration({createClosureFuncVar},{
                        Ast.FunctionLiteralExpression({
                            Ast.VarargExpression();
                        },
                        Ast.Block({
                            Ast.ReturnStatement{
                                Ast.FunctionCallExpression(Ast.VariableExpression(self.containerFuncVar), {
                                    Ast.VariableExpression(createClosurePosArg),
                                    self:pack({Ast.VarargExpression()}),
                                    Ast.VariableExpression(createClosureUpvalsArg),
                                    Ast.VariableExpression(createClosureProxyObject),
                                    self:closureEnvironment(createClosureEnvArg)
                                })
                            }
                        })
                        );
                    });
                    self:inheritClosureEnvironment(createClosureFuncVar, createClosureEnvArg);
                    Ast.ReturnStatement{Ast.VariableExpression(createClosureFuncVar)};
                })
            );
        }, {
            var = Ast.AssignmentVariable(self.upvaluesTable),
            val = Ast.TableConstructorExpression({}),
        }, {
            var = Ast.AssignmentVariable(self.upvaluesReferenceCountsTable),
            val = Ast.TableConstructorExpression({}),
        }, {
            var = Ast.AssignmentVariable(self.allocUpvalFunction),
            val = self:createAllocUpvalFunction(),
        }, {
            var = Ast.AssignmentVariable(self.currentUpvalId),
            val = Ast.NumberExpression(0),
        }, {
            var = Ast.AssignmentVariable(self.upvaluesProxyFunctionVar),
            val = self:createUpvaluesProxyFunc(),
        }, {
            var = Ast.AssignmentVariable(self.upvaluesGcFunctionVar),
            val = self:createUpvaluesGcFunc(),
        }, {
            var = Ast.AssignmentVariable(self.freeUpvalueFunc),
            val = self:createFreeUpvalueFunc(),
        },
    }

    local tbl = {
        Ast.VariableExpression(self.callFunctionVar),
        Ast.VariableExpression(self.packVar),
        Ast.VariableExpression(self.unpackPackedVar),
        Ast.VariableExpression(self.containerFuncVar),
        Ast.VariableExpression(self.createVarargClosureVar),
        Ast.VariableExpression(self.upvaluesTable),
        Ast.VariableExpression(self.upvaluesReferenceCountsTable),
        Ast.VariableExpression(self.allocUpvalFunction),
        Ast.VariableExpression(self.currentUpvalId),
        Ast.VariableExpression(self.upvaluesProxyFunctionVar),
        Ast.VariableExpression(self.upvaluesGcFunctionVar),
        Ast.VariableExpression(self.freeUpvalueFunc),
    };
    for i, entry in pairs(self.createClosureVars) do
        table.insert(functionNodeAssignments, entry);
        table.insert(tbl, Ast.VariableExpression(entry.symbol));
    end

    util.shuffle(functionNodeAssignments);
    local assignmentStatLhs, assignmentStatRhs = {}, {};
    for i, v in ipairs(functionNodeAssignments) do
        assignmentStatLhs[i] = v.var;
        assignmentStatRhs[i] = v.val;
    end


    -- NEW: Position Shuffler
    local ids = util.shuffle({1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11});

    local items = {
        Ast.VariableExpression(self.envVar),
        Ast.VariableExpression(self.unpackVar),
        Ast.VariableExpression(self.newproxyVar),
        Ast.VariableExpression(self.setmetatableVar),
        Ast.VariableExpression(self.getmetatableVar),
        Ast.VariableExpression(self.selectVar),
        Ast.VariableExpression(argVar),
        Ast.VariableExpression(self.tonumberVar),
        Ast.VariableExpression(self.errorVar),
        Ast.VariableExpression(self.getfenvVar),
        Ast.VariableExpression(self.setfenvVar),
    }

    local astItems = {
        Ast.OrExpression(Ast.AndExpression(Ast.GlobalVariableExpression(getfenvVar), Ast.FunctionCallExpression(Ast.GlobalVariableExpression(getfenvVar), {})), Ast.GlobalVariableExpression(envVar));
        Ast.OrExpression(Ast.GlobalVariableExpression(unpackVar), Ast.IndexExpression(Ast.GlobalVariableExpression(tableVar), Ast.StringExpression("unpack")));
        Ast.GlobalVariableExpression(newproxyVar);
        Ast.GlobalVariableExpression(setmetatableVar);
        Ast.GlobalVariableExpression(getmetatableVar);
        Ast.GlobalVariableExpression(selectVar);
        Ast.TableConstructorExpression({
            Ast.KeyedTableEntry(Ast.StringExpression("n"), Ast.FunctionCallExpression(
                Ast.GlobalVariableExpression(selectVar), {Ast.StringExpression("#"), Ast.VarargExpression()})),
            Ast.TableEntry(Ast.VarargExpression());
        });
        Ast.GlobalVariableExpression(tonumberVar);
        Ast.GlobalVariableExpression(errorVar);
        Ast.GlobalVariableExpression(getfenvVar);
        Ast.GlobalVariableExpression(setfenvVar);
    }

    local functionNode = Ast.FunctionLiteralExpression({
      items[ids[1]], items[ids[2]], items[ids[3]], items[ids[4]],
      items[ids[5]], items[ids[6]], items[ids[7]], items[ids[8]], items[ids[9]],
      items[ids[10]], items[ids[11]],
      unpack(util.shuffle(tbl))
    }, Ast.Block({
        Ast.AssignmentStatement(assignmentStatLhs, assignmentStatRhs);
        Ast.ReturnStatement{
            Ast.FunctionCallExpression(Ast.FunctionCallExpression(Ast.VariableExpression(self.createVarargClosureVar), {
                    Ast.NumberExpression(self.startBlockId);
                    Ast.TableConstructorExpression(upvalEntries);
                    Ast.VariableExpression(self.envVar);
                }), {Ast.FunctionCallExpression(self:unpack(), {Ast.VariableExpression(argVar)})});
        }
    }));

    return Source.fill(Ast.TopNode(Ast.Block({
        Ast.ReturnStatement{Ast.FunctionCallExpression(functionNode, {
            astItems[ids[1]], astItems[ids[2]], astItems[ids[3]], astItems[ids[4]],
            astItems[ids[5]], astItems[ids[6]], astItems[ids[7]], astItems[ids[8]], astItems[ids[9]],
            astItems[ids[10]], astItems[ids[11]],
        })};
    })), Source.generated('Cff'));
end

-- Each wrapper reads its own environment at entry, before tail-calling the VM.
-- The VM keeps this table in its call frame so recursion and yields are isolated.
function Compiler:closureEnvironment(inheritedVar)
    return Ast.OrExpression(Ast.AndExpression(
        Ast.VariableExpression(self.getfenvVar),
        Ast.FunctionCallExpression(Ast.VariableExpression(self.getfenvVar), {Ast.NumberExpression(1)})
    ), Ast.VariableExpression(inheritedVar));
end

function Compiler:inheritClosureEnvironment(funcVar, envVar)

    return Ast.IfStatement(Ast.VariableExpression(self.setfenvVar), Ast.Block({
        Ast.FunctionCallStatement(Ast.VariableExpression(self.setfenvVar), {
            Ast.VariableExpression(funcVar),
            Ast.VariableExpression(envVar),
        }),
    }), {});
end

function Compiler:getCreateClosureVar(argCount)
    if not self.createClosureVars[argCount] then
        local var = Ast.LocalSymbol();


        local createClosurePosArg = Ast.LocalSymbol();
        local createClosureUpvalsArg = Ast.LocalSymbol();
        local createClosureEnvArg = Ast.LocalSymbol();
        local createClosureProxyObject = Ast.LocalSymbol();
        local createClosureFuncVar = Ast.LocalSymbol();


        local  argsTb, argsTb2 = {}, {};
        for i = 1, argCount do
            local arg = Ast.LocalSymbol()
            argsTb[i] = Ast.VariableExpression(arg);
            argsTb2[i] = Ast.TableEntry(Ast.VariableExpression(arg));
        end
        table.insert(argsTb2, Ast.KeyedTableEntry(Ast.StringExpression("n"), Ast.NumberExpression(argCount)));

        local val = Ast.FunctionLiteralExpression({
            Ast.VariableExpression(createClosurePosArg),
            Ast.VariableExpression(createClosureUpvalsArg),
            Ast.VariableExpression(createClosureEnvArg),
        }, Ast.Block({
                Ast.LocalVariableDeclaration({
                    createClosureProxyObject
                }, {
                    Ast.FunctionCallExpression(Ast.VariableExpression(self.upvaluesProxyFunctionVar), {
                        Ast.VariableExpression(createClosureUpvalsArg)
                    })
                }),
                Ast.LocalVariableDeclaration({createClosureFuncVar},{
                    Ast.FunctionLiteralExpression(argsTb,
                    Ast.Block({
                        Ast.ReturnStatement{
                            Ast.FunctionCallExpression(Ast.VariableExpression(self.containerFuncVar), {
                                Ast.VariableExpression(createClosurePosArg),
                                Ast.TableConstructorExpression(argsTb2),
                                Ast.VariableExpression(createClosureUpvalsArg),
                                Ast.VariableExpression(createClosureProxyObject),
                                self:closureEnvironment(createClosureEnvArg)
                            })
                        }
                    })
                    );
                });
                self:inheritClosureEnvironment(createClosureFuncVar, createClosureEnvArg);
                Ast.ReturnStatement{Ast.VariableExpression(createClosureFuncVar)}
            })
        );
        self.createClosureVars[argCount] = {
            symbol = var,
            var = Ast.AssignmentVariable(var),
            val = val,
        }
    end


    local var = self.createClosureVars[argCount].symbol;
    return var;
end

return Compiler;
`,"prometheus.cff.compile_top":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- compile_top.lua
--
-- This Script contains the compilation of the top node, function, and block.

local Ast = require("prometheus.ast");
local util = require("prometheus.util");
local visitast = require("prometheus.visitast");

local lookupify = util.lookupify;
local AstKind = Ast.AstKind;

return function(Compiler)
    function Compiler:compileTopNode(node)
        if self.nativeExpressions then self:prepareNativeExpressions(); end
        local startBlock = self:createBlock();
        self.startBlockId = startBlock.id;
        self:setActiveBlock(startBlock);

        local varAccessLookup = lookupify{
            AstKind.AssignmentVariable,
            AstKind.AssignmentGlobalVariable,
            AstKind.VariableExpression,
            AstKind.GlobalVariableExpression,
            AstKind.FunctionDeclaration,
            AstKind.LocalFunctionDeclaration,
        }

        local functionLookup = lookupify{
            AstKind.FunctionDeclaration,
            AstKind.LocalFunctionDeclaration,
            AstKind.FunctionLiteralExpression,
            AstKind.TopNode,
        }
        visitast(node, function(node, data)
            if node.kind == AstKind.Block then
                node.scope.__depth = data.functionData.depth;
            end

            if varAccessLookup[node.kind] then
                if not node.scope.isGlobal then
                    if node.scope.__depth < data.functionData.depth then
                        if not self:isUpvalue(node.scope, node.id) then
                            self:makeUpvalue(node.scope, node.id);
                        end
                    end
                end
            end
        end, nil, nil)

        self.varargReg = self:allocRegister(true);
        self:addStatement(self:setRegister(self.varargReg, Ast.VariableExpression(self.argsVar)), {self.varargReg}, {}, false);

        self:compileBlock(node.body, 0);
        if(self.activeBlock.advanceToNextBlock) then
            self:addStatement(self:setPos(nil), {self.POS_REGISTER}, {}, false);
            self:addStatement(self:setReturn(self:pack({})), {self.RETURN_REGISTER}, {}, false)
            self.activeBlock.advanceToNextBlock = false;
        end

        self:resetRegisters();
    end

    function Compiler:compileFunction(node, funcDepth)
        funcDepth = funcDepth + 1;
        local oldActiveBlock = self.activeBlock;

        local upperVarargReg = self.varargReg;
        self.varargReg = nil;

        local upvalueExpressions = {};
        local upvalueIds = {};
        local usedRegs = {};

        local oldGetUpvalueId = self.getUpvalueId;
        self.getUpvalueId = function(self, scope, id)
            if(not upvalueIds[scope]) then
                upvalueIds[scope] = {};
            end
            if(upvalueIds[scope][id]) then
                return upvalueIds[scope][id];
            end
            local scopeFuncDepth = self.scopeFunctionDepths[scope];
            local expression;
            if(scopeFuncDepth == funcDepth) then
                expression = Ast.FunctionCallExpression(Ast.VariableExpression(self.allocUpvalFunction), {});
            elseif(scopeFuncDepth == funcDepth - 1) then
                local varReg = self:getVarRegister(scope, id, scopeFuncDepth, nil);
                expression = self:register(varReg);
                table.insert(usedRegs, varReg);
            else
                local higherId = oldGetUpvalueId(self, scope, id);
                expression = Ast.IndexExpression(Ast.VariableExpression(self.currentUpvaluesVar), Ast.NumberExpression(higherId));
            end
            table.insert(upvalueExpressions, Ast.TableEntry(expression));
            local uid = #upvalueExpressions;
            upvalueIds[scope][id] = uid;
            return uid;
        end

        local block = self:createBlock();
        self:setActiveBlock(block);
        self:pushRegisterUsageInfo();
        for i, arg in ipairs(node.args) do
            if(arg.kind == AstKind.VariableExpression or arg.kind == AstKind.GlobalVariableExpression) then
                if(self:isUpvalue(arg.scope, arg.id)) then
                    local argReg = self:getVarRegister(arg.scope, arg.id, funcDepth, nil);
                    self:addStatement(self:setRegister(argReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.allocUpvalFunction), {})), {argReg}, {}, false);
                    self:addStatement(self:setUpvalueMember(self:register(argReg), Ast.IndexExpression(Ast.VariableExpression(self.argsVar), Ast.NumberExpression(i))), {}, {argReg}, true);
                else
                    local argReg = self:getVarRegister(arg.scope, arg.id, funcDepth, nil);
                    self:addStatement(self:setRegister(argReg, Ast.IndexExpression(Ast.VariableExpression(self.argsVar), Ast.NumberExpression(i))), {argReg}, {}, false);
                end
            else
                self.varargReg = self:allocRegister(true);
                self:addStatement(self:setRegister(self.varargReg, self:pack({
                    Ast.FunctionCallExpression(Ast.VariableExpression(self.selectVar), {
                        Ast.NumberExpression(i);
                        Ast.FunctionCallExpression(self:unpack(), {
                            Ast.VariableExpression(self.argsVar),
                        });
                    }),
                })), {self.varargReg}, {}, false);
            end
        end

        self:compileBlock(node.body, funcDepth);
        if(self.activeBlock.advanceToNextBlock) then
            self:addStatement(self:setPos(nil), {self.POS_REGISTER}, {}, false);
            self:addStatement(self:setReturn(self:pack({})), {self.RETURN_REGISTER}, {}, false);
            self.activeBlock.advanceToNextBlock = false;
        end

        if(self.varargReg) then
            self:freeRegister(self.varargReg, true);
        end
        self.varargReg = upperVarargReg;
        self.getUpvalueId = oldGetUpvalueId;

        self:popRegisterUsageInfo();
        self:setActiveBlock(oldActiveBlock);
        local retReg = self:allocRegister(false);

        local isVarargFunction = #node.args > 0 and node.args[#node.args].kind == AstKind.VarargExpression;

        local retrieveExpression
        if isVarargFunction then
            retrieveExpression = Ast.FunctionCallExpression(Ast.VariableExpression(self.createVarargClosureVar), {
                Ast.NumberExpression(block.id),
                Ast.TableConstructorExpression(upvalueExpressions),
                self:env()
            });
        else
            local var = self:getCreateClosureVar(#node.args + math.random(0, 5));
            retrieveExpression = Ast.FunctionCallExpression(Ast.VariableExpression(var), {
                Ast.NumberExpression(block.id),
                Ast.TableConstructorExpression(upvalueExpressions),
                self:env()
            });
        end

        self:addStatement(self:setRegister(retReg, retrieveExpression), {retReg}, usedRegs, false);
        return retReg;
    end

    function Compiler:compileBlock(block, funcDepth)
        for i, stat in ipairs(block.statements) do
            self:compileStatement(stat, funcDepth);
        end
        for id, name in ipairs(block.scope.variables) do
            local varReg = self:getVarRegister(block.scope, id, funcDepth, nil);
            if self:isUpvalue(block.scope, id) then
                self:addStatement(self:setRegister(varReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.freeUpvalueFunc), {
                    self:register(varReg)
                })), {varReg}, {varReg}, false);
            else
                self:addStatement(self:setRegister(varReg, Ast.NilExpression()), {varReg}, {}, false);
            end
            self:freeRegister(varReg, true);
        end
    end
end

`,"prometheus.cff.compile_core":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- compile_core.lua
-- This Script contains the core compilation functions: compileTopNode, compileFunction, compileBlock,
-- compileStatement, and compileExpression

local compileTop = require("prometheus.cff.compile_top");
local statementHandlers = require("prometheus.cff.statements");
local expressionHandlers = require("prometheus.cff.expressions");
local Ast = require("prometheus.ast");
local logger = require("logger");

return function(Compiler)
    compileTop(Compiler);

    function Compiler:compileStatement(statement, funcDepth)
        local handler = statementHandlers[statement.kind];
        if handler then
            handler(self, statement, funcDepth);
            return;
        end
        logger:error(string.format("%s is not a compileable statement!", statement.kind));
    end

    function Compiler:compileExpression(expression, funcDepth, numReturns)
        if self.nativeExpressions and self.nativeExpressions[expression] then
            return self:compileNativeExpression(expression, funcDepth, numReturns);
        end
        local handler = expressionHandlers[expression.kind];
        if handler then
            local kind = expression.kind;
            if expression.isParenthesizedExpression and
                (kind == Ast.AstKind.FunctionCallExpression or kind == Ast.AstKind.PassSelfFunctionCallExpression or kind == Ast.AstKind.VarargExpression) and
                (numReturns == self.RETURN_ALL or numReturns > 1) then
                -- Parentheses collapse multiple values to one, even when it is nil.
                local regs = handler(self, expression, funcDepth, 1);
                if numReturns == self.RETURN_ALL then
                    local packed = self:allocRegister(false);
                    self:addStatement(self:setRegister(packed, self:pack({self:register(regs[1])})), {packed}, {regs[1]}, false);
                    self:freeRegister(regs[1], false);
                    return {packed};
                end
                for i = 2, numReturns do
                    regs[i] = self:allocRegister(false);
                    self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
                end
                return regs;
            end
            return handler(self, expression, funcDepth, numReturns);
        end
        logger:error(string.format("%s is not an compliable expression!", expression.kind));
    end

    -- Each handler emits operations for its input node. Nested compilation
    -- temporarily selects the child's origin and restores the enclosing one.
    for _, method in ipairs({'compileStatement', 'compileExpression'}) do
        local compile = Compiler[method]
        Compiler[method] = function(self, node, ...)
            local previous = self.currentOrigin
            self.currentOrigin = node.sourceSpan or previous
            local result = compile(self, node, ...)
            self.currentOrigin = previous
            return result
        end
    end
end
`,"prometheus.cff.block":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- block.lua
--
-- Block management for the compiler
local util = require("prometheus.util");
local Source = require("prometheus.source");

local lookupify = util.lookupify;

return function(Compiler)
    function Compiler:createBlock()
        local id;
        repeat
            id = math.random(0, 2^24)
        until not self.usedBlockIds[id];
        self.usedBlockIds[id] = true;
        local block = {
            id = id;
            statements = {};
            advanceToNextBlock = true;
        };
        table.insert(self.blocks, block);
        return block;
    end

    function Compiler:setActiveBlock(block)
        self.activeBlock = block;
    end

    function Compiler:addStatement(statement, writes, reads, usesUpvals, isCleanup)
        if(self.activeBlock.advanceToNextBlock) then
            Source.fill(statement, self.currentOrigin);
            table.insert(self.activeBlock.statements, {
                statement = statement,
                writes = lookupify(writes),
                reads = lookupify(reads),
                usesUpvals = usesUpvals or false,
                isCleanup = isCleanup or false,
            });
        end
    end
end

`,"prometheus.cff.statements.while_statement":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- while_statement.lua
--
-- This Script contains the statement handler for the WhileStatement

local Ast = require("prometheus.ast");

return function(self, statement, funcDepth)
    local innerBlock = self:createBlock();
    local finalBlock = self:createBlock();
    local checkBlock = self:createBlock();

    statement.__start_block = checkBlock;
    statement.__final_block = finalBlock;

    self:addStatement(self:setPos(checkBlock.id), {self.POS_REGISTER}, {}, false);

    self:setActiveBlock(checkBlock);
    local conditionReg = self:compileExpression(statement.condition, funcDepth, 1)[1];
    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(Ast.AndExpression(self:register(conditionReg), Ast.NumberExpression(innerBlock.id)), Ast.NumberExpression(finalBlock.id))), {self.POS_REGISTER}, {conditionReg}, false);
    self:freeRegister(conditionReg, false);

    self:setActiveBlock(innerBlock);
    self:compileBlock(statement.body, funcDepth);
    self:addStatement(self:setPos(checkBlock.id), {self.POS_REGISTER}, {}, false);
    self:setActiveBlock(finalBlock);
end;
`,"prometheus.cff.statements.return":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- return.lua
--
-- This Script contains the statement handler for the ReturnStatement.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

return function(self, statement, funcDepth)
    local entries = {};
    local regs = {};

    for i, expr in ipairs(statement.args) do
        if i == #statement.args and (expr.kind == AstKind.FunctionCallExpression or expr.kind == AstKind.PassSelfFunctionCallExpression or expr.kind == AstKind.VarargExpression) then
            local reg = self:compileExpression(expr, funcDepth, self.RETURN_ALL)[1];
            table.insert(entries, Ast.FunctionCallExpression(
                self:unpack(),
                {self:register(reg)}));
            table.insert(regs, reg);
        else
            local reg = self:compileExpression(expr, funcDepth, 1)[1];
            table.insert(entries, self:register(reg));
            table.insert(regs, reg);
        end
    end

    self:addStatement(self:setReturn(self:pack(entries)), {self.RETURN_REGISTER}, regs, false);
    for _, reg in ipairs(regs) do
        self:freeRegister(reg, false);
    end
    self:addStatement(self:setPos(nil), {self.POS_REGISTER}, {}, false);
    self.activeBlock.advanceToNextBlock = false;
end;
`,"prometheus.cff.statements.repeat_statement":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- repeat_statement.lua
--
-- This Script contains the statement handler for the RepeatStatement.

local Ast = require("prometheus.ast");

return function(self, statement, funcDepth)
    local innerBlock = self:createBlock();
    local finalBlock = self:createBlock();
    statement.__start_block = innerBlock;
    statement.__final_block = finalBlock;

    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(innerBlock.id)), {self.POS_REGISTER}, {}, false);
    self:setActiveBlock(innerBlock);

    for _, stat in ipairs(statement.body.statements) do
        self:compileStatement(stat, funcDepth);
    end;
    local conditionReg = (self:compileExpression(statement.condition, funcDepth, 1))[1];
    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(Ast.AndExpression(self:register(conditionReg), Ast.NumberExpression(finalBlock.id)), Ast.NumberExpression(innerBlock.id))), { self.POS_REGISTER }, { conditionReg }, false);
    self:freeRegister(conditionReg, false);

    for id, _ in ipairs(statement.body.scope.variables) do
        local varReg = self:getVarRegister(statement.body.scope, id, funcDepth, nil);
        if self:isUpvalue(statement.body.scope, id) then
            self:addStatement(self:setRegister(varReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.freeUpvalueFunc), { self:register(varReg) })), { varReg }, { varReg }, false);
        else
            self:addStatement(self:setRegister(varReg, Ast.NilExpression()), { varReg }, {}, false);
        end;
        self:freeRegister(varReg, true);
    end;

    self:setActiveBlock(finalBlock);
end;
`,"prometheus.cff.statements.pass_self_function_call":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- pass_self_function_call.lua
--
-- This Script contains the statement handler for the PassSelfFunctionCallStatement.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

return function(self, statement, funcDepth)
    local baseReg = self:compileExpression(statement.base, funcDepth, 1)[1];
    local tmpReg = self:allocRegister(false);
    local args = { self:register(baseReg) };
    local regs = { baseReg };

    for i, expr in ipairs(statement.args) do
        if i == #statement.args and (expr.kind == AstKind.FunctionCallExpression or expr.kind == AstKind.PassSelfFunctionCallExpression or expr.kind == AstKind.VarargExpression) then
            local reg = self:compileExpression(expr, funcDepth, self.RETURN_ALL)[1];
            table.insert(args, Ast.FunctionCallExpression(
                self:unpack(),
                {self:register(reg)}));
            table.insert(regs, reg);
        else
            local reg = self:compileExpression(expr, funcDepth, 1)[1];
            table.insert(args, self:register(reg));
            table.insert(regs, reg);
        end
    end
    self:addStatement(self:setRegister(tmpReg, Ast.StringExpression(statement.passSelfFunctionName)), {tmpReg}, {}, false);
    self:addStatement(self:setRegister(tmpReg, Ast.IndexExpression(self:register(baseReg), self:register(tmpReg))), {tmpReg}, {tmpReg, baseReg}, true);

    self:addStatement(self:setRegister(tmpReg, self:functionCall(tmpReg, args)), {tmpReg}, {tmpReg, unpack(regs)}, true);

    self:freeRegister(tmpReg, false);
    for _, reg in ipairs(regs) do
        self:freeRegister(reg, false);
    end
end;

`,"prometheus.cff.statements.local_variable_declaration":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- local_variable_declaration.lua
--
-- This Script contains the statement handler for the LocalVariableDeclaration

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

local function isSideEffectFreeLiteral(expression)
    local kind = expression.kind;
    return kind == AstKind.NilExpression or kind == AstKind.BooleanExpression or
        kind == AstKind.NumberExpression or kind == AstKind.StringExpression;
end

return function(self, statement, funcDepth)
    local exprregs = {};
    for i, expr in ipairs(statement.expressions) do
        if(i == #statement.expressions and #statement.ids > #statement.expressions) then
            local regs = self:compileExpression(expr, funcDepth, #statement.ids - #statement.expressions + 1);
            for i, reg in ipairs(regs) do
                table.insert(exprregs, reg);
            end
        else
            if statement.ids[i] then
                local reg = self:compileExpression(expr, funcDepth, 1)[1];
                table.insert(exprregs, reg);
            else
                -- Initializers past the declared names are discarded, but
                -- Lua still evaluates them for their effects and errors.
                if not isSideEffectFreeLiteral(expr) then
                    local reg = self:compileExpression(expr, funcDepth, 1)[1];
                    self:freeRegister(reg, false);
                end
            end
        end
    end

    if #exprregs == 0 then
        for _=1, #statement.ids do
            table.insert(exprregs, self:compileExpression(Ast.NilExpression(), funcDepth, 1)[1]);
        end
    end

    for i, id in ipairs(statement.ids) do
        if(exprregs[i]) then
            if(self:isUpvalue(statement.scope, id)) then
                local varreg = self:getVarRegister(statement.scope, id, funcDepth);
                local varReg = self:getVarRegister(statement.scope, id, funcDepth, nil);
                self:addStatement(self:setRegister(varReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.allocUpvalFunction), {})), {varReg}, {}, false);
                self:addStatement(self:setUpvalueMember(self:register(varReg), self:register(exprregs[i])), {}, {varReg, exprregs[i]}, true);
                self:freeRegister(exprregs[i], false);
            else
                local varreg = self:getVarRegister(statement.scope, id, funcDepth, exprregs[i]);
                self:addStatement(self:copyRegisters({varreg}, {exprregs[i]}), {varreg}, {exprregs[i]}, false);
                self:freeRegister(exprregs[i], false);
            end
        end
    end

    if not self.scopeFunctionDepths[statement.scope] then
        self.scopeFunctionDepths[statement.scope] = funcDepth;
    end
end;

`,"prometheus.cff.statements.local_function_declaration":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- local_function_declaration.lua
--
-- This Script contains the statement handler for the LocalFunctionDeclaration

local Ast = require("prometheus.ast");

return function(self, statement, funcDepth)
    if(self:isUpvalue(statement.scope, statement.id)) then
        local varReg = self:getVarRegister(statement.scope, statement.id, funcDepth, nil);
        self:addStatement(self:setRegister(varReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.allocUpvalFunction), {})), {varReg}, {}, false);
        local retReg = self:compileFunction(statement, funcDepth);
        self:addStatement(self:setUpvalueMember(self:register(varReg), self:register(retReg)), {}, {varReg, retReg}, true);
        self:freeRegister(retReg, false);
    else
        local retReg = self:compileFunction(statement, funcDepth);
        local varReg = self:getVarRegister(statement.scope, statement.id, funcDepth, retReg);

        self:addStatement(self:copyRegisters({varReg}, {retReg}), {varReg}, {retReg}, false);
        self:freeRegister(retReg, false);
    end
end;

`,"prometheus.cff.statements.if_statement":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- if_statement.lua
--
-- This Script contains the statement handler for the IfStatement.

local Ast = require("prometheus.ast");

return function(self, statement, funcDepth)
    local conditionReg = self:compileExpression(statement.condition, funcDepth, 1)[1];
    local finalBlock = self:createBlock();

    local nextBlock
    if statement.elsebody or #statement.elseifs > 0 then
        nextBlock = self:createBlock();
    else
        nextBlock = finalBlock;
    end
    local innerBlock = self:createBlock();


    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(Ast.AndExpression(self:register(conditionReg), Ast.NumberExpression(innerBlock.id)), Ast.NumberExpression(nextBlock.id))), {self.POS_REGISTER}, {conditionReg}, false);

    self:freeRegister(conditionReg, false);

    self:setActiveBlock(innerBlock);
    self:compileBlock(statement.body, funcDepth);
    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(finalBlock.id)), {self.POS_REGISTER}, {}, false);

    for i, eif in ipairs(statement.elseifs) do
        self:setActiveBlock(nextBlock);
        conditionReg = self:compileExpression(eif.condition, funcDepth, 1)[1];
        local innerBlock = self:createBlock();
        if statement.elsebody or i < #statement.elseifs then
            nextBlock = self:createBlock();
        else
            nextBlock = finalBlock;
        end
        self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(Ast.AndExpression(self:register(conditionReg), Ast.NumberExpression(innerBlock.id)), Ast.NumberExpression(nextBlock.id))), {self.POS_REGISTER}, {conditionReg}, false);


        self:freeRegister(conditionReg, false);

        self:setActiveBlock(innerBlock);
        self:compileBlock(eif.body, funcDepth);
        self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(finalBlock.id)), {self.POS_REGISTER}, {}, false);
    end

    if statement.elsebody then
        self:setActiveBlock(nextBlock);
        self:compileBlock(statement.elsebody, funcDepth);
        self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(finalBlock.id)), {self.POS_REGISTER}, {}, false);
    end

    self:setActiveBlock(finalBlock);
end;
`,"prometheus.cff.statements.function_declaration":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- function_declaration.lua
--
-- This Script contains the statement handler for the FunctionDeclaration.

local Ast = require("prometheus.ast");

return function(self, statement, funcDepth)
    local retReg = self:compileFunction(statement, funcDepth);
    if(#statement.indices > 0) then
        local tblReg;
        if not statement.symbol then
            tblReg = self:allocRegister(false);
            self:addStatement(self:setRegister(tblReg, Ast.StringExpression(statement.name)), {tblReg}, {}, false);
            self:addStatement(self:setRegister(tblReg, Ast.IndexExpression(self:env(), self:register(tblReg))), {tblReg}, {tblReg}, true);
        else
            if self.scopeFunctionDepths[statement.scope] == funcDepth then
                if self:isUpvalue(statement.scope, statement.id) then
                    tblReg = self:allocRegister(false);
                    local reg = self:getVarRegister(statement.scope, statement.id, funcDepth);
                    self:addStatement(self:setRegister(tblReg, self:getUpvalueMember(self:register(reg))), {tblReg}, {reg}, true);
                else
                    tblReg = self:getVarRegister(statement.scope, statement.id, funcDepth, retReg);
                end
            else
                tblReg = self:allocRegister(false);
                local upvalId = self:getUpvalueId(statement.scope, statement.id);
                self:addStatement(self:setRegister(tblReg, self:getUpvalueMember(Ast.IndexExpression(Ast.VariableExpression(self.currentUpvaluesVar), Ast.NumberExpression(upvalId)))), {tblReg}, {}, true);
            end
        end

        for i = 1, #statement.indices - 1 do
            local index = statement.indices[i];
            local indexReg = self:compileExpression(Ast.StringExpression(index), funcDepth, 1)[1];
            local tblRegOld = tblReg;
            tblReg = self:allocRegister(false);
            self:addStatement(self:setRegister(tblReg, Ast.IndexExpression(self:register(tblRegOld), self:register(indexReg))), {tblReg}, {tblRegOld, indexReg}, false);
            self:freeRegister(tblRegOld, false);
            self:freeRegister(indexReg, false);
        end

        local index = statement.indices[#statement.indices];
        local indexReg = self:compileExpression(Ast.StringExpression(index), funcDepth, 1)[1];
        self:addStatement(Ast.AssignmentStatement({
            Ast.AssignmentIndexing(self:register(tblReg), self:register(indexReg)),
        }, {
            self:register(retReg),
        }), {}, {tblReg, indexReg, retReg}, true);
        self:freeRegister(indexReg, false);
        self:freeRegister(tblReg, false);
        self:freeRegister(retReg, false);

        return;
    end
    if not statement.symbol then
        local tmpReg = self:allocRegister(false);
        self:addStatement(self:setRegister(tmpReg, Ast.StringExpression(statement.name)), {tmpReg}, {}, false);
        self:addStatement(Ast.AssignmentStatement({Ast.AssignmentIndexing(self:env(), self:register(tmpReg))},
         {self:register(retReg)}), {}, {tmpReg, retReg}, true);
        self:freeRegister(tmpReg, false);
    else
        if self.scopeFunctionDepths[statement.scope] == funcDepth then
            if self:isUpvalue(statement.scope, statement.id) then
                local reg = self:getVarRegister(statement.scope, statement.id, funcDepth);
                self:addStatement(self:setUpvalueMember(self:register(reg), self:register(retReg)), {}, {reg, retReg}, true);
            else
                local reg = self:getVarRegister(statement.scope, statement.id, funcDepth, retReg);
                if reg ~= retReg then
                    self:addStatement(self:setRegister(reg, self:register(retReg)), {reg}, {retReg}, false);
                end
            end
        else
            local upvalId = self:getUpvalueId(statement.scope, statement.id);
            self:addStatement(self:setUpvalueMember(Ast.IndexExpression(Ast.VariableExpression(self.currentUpvaluesVar), Ast.NumberExpression(upvalId)), self:register(retReg)), {}, {retReg}, true);
        end
    end
    self:freeRegister(retReg, false);
end;

`,"prometheus.cff.statements.function_call":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- function_call.lua
--
-- This Script contains the statement handler for the FunctionCallStatement.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

return function(self, statement, funcDepth)
    local baseReg = self:compileExpression(statement.base, funcDepth, 1)[1];
    local retReg = self:allocRegister(false);
    local regs = {};
    local args = {};

    for i, expr in ipairs(statement.args) do
        if i == #statement.args and (expr.kind == AstKind.FunctionCallExpression or expr.kind == AstKind.PassSelfFunctionCallExpression or expr.kind == AstKind.VarargExpression) then
            local reg = self:compileExpression(expr, funcDepth, self.RETURN_ALL)[1];
            table.insert(args, Ast.FunctionCallExpression(
                self:unpack(),
                {self:register(reg)}));
            table.insert(regs, reg);
        else
            local reg = self:compileExpression(expr, funcDepth, 1)[1];
            local argExpr = self:register(reg);
            table.insert(args, argExpr);
            table.insert(regs, reg);
        end
    end

    self:addStatement(self:setRegister(retReg, self:functionCall(baseReg, args)), {retReg}, {baseReg, unpack(regs)}, true);
    self:freeRegister(baseReg, false);
    self:freeRegister(retReg, false);
    for _, reg in ipairs(regs) do
        self:freeRegister(reg, false);
    end
end;

`,"prometheus.cff.statements.for_statement":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- for_statement.lua
--
-- This Script contains the statement handler for the ForStatement

local Ast = require("prometheus.ast");
local util = require("prometheus.util");

return function(self, statement, funcDepth)
    local checkBlock = self:createBlock();
    local innerBlock = self:createBlock();
    local finalBlock = self:createBlock();

    statement.__start_block = checkBlock;
    statement.__final_block = finalBlock;

    local posState = self.registers[self.POS_REGISTER];
    self.registers[self.POS_REGISTER] = self.VAR_REGISTER;

    local initialExprReg = self:compileExpression(statement.initialValue, funcDepth, 1)[1];
    local initialReg = self:allocRegister(false);
    self:addStatement(self:copyRegisters({initialReg}, {initialExprReg}), {initialReg}, {initialExprReg}, false);
    self:freeRegister(initialExprReg);

    local finalExprReg = self:compileExpression(statement.finalValue, funcDepth, 1)[1];
    local finalReg = self:allocRegister(false);
    self:addStatement(self:copyRegisters({finalReg}, {finalExprReg}), {finalReg}, {finalExprReg}, false);
    self:freeRegister(finalExprReg);

    local incrementExprReg = self:compileExpression(statement.incrementBy, funcDepth, 1)[1];
    local incrementReg = self:allocRegister(false);
    self:addStatement(self:copyRegisters({incrementReg}, {incrementExprReg}), {incrementReg}, {incrementExprReg}, false);
    self:freeRegister(incrementExprReg);

    -- Lua evaluates all three expressions before coercing and validating them.
    -- Use captured builtins so replacing globals cannot change loop semantics.
    for _, input in ipairs({
        {initialReg, "initial value"},
        {finalReg, "limit"},
        {incrementReg, "step"},
    }) do
        local reg, name = input[1], input[2];
        self:addStatement(self:setRegister(reg, Ast.OrExpression(
            Ast.FunctionCallExpression(Ast.VariableExpression(self.tonumberVar), {
                self:register(reg),
            }),
            Ast.FunctionCallExpression(Ast.VariableExpression(self.errorVar), {
                Ast.StringExpression("'for' " .. name .. " must be a number"),
            })
        )), {reg}, {reg}, true);
    end

    local tmpReg = self:allocRegister(false);
    self:addStatement(self:setRegister(tmpReg, Ast.NumberExpression(0)), {tmpReg}, {}, false);
    local incrementIsNegReg = self:allocRegister(false);

    local shouldSwap3 = math.random(1, 2) == 2;
    local shuffledRegs4 = shouldSwap3 and {incrementReg, tmpReg} or {tmpReg, incrementReg};
    self:addStatement(self:setRegister(incrementIsNegReg, Ast[shouldSwap3 and "LessThanExpression" or "GreaterThanExpression"](self:register(shuffledRegs4[1]), self:register(shuffledRegs4[2]))), {incrementIsNegReg}, {shuffledRegs4[1], shuffledRegs4[2]}, false);

    self:freeRegister(tmpReg);

    local currentReg = self:allocRegister(true);
    self:addStatement(self:setRegister(currentReg, Ast.SubExpression(self:register(initialReg), self:register(incrementReg))), {currentReg}, {initialReg, incrementReg}, false);
    self:freeRegister(initialReg);

    self:addStatement(self:jmp(Ast.NumberExpression(checkBlock.id)), {self.POS_REGISTER}, {}, false);

    self:setActiveBlock(checkBlock);
    -- x = x + y or x = y + x instead of just x = x + y.
    --> NEW: In an attempt to thwart deobfuscations, despite this being a simple comparison... Shuffling these causes problems for decompilers.
    --> NOTE: This isn't unstable code, I've tested it multiple times.

    local shuffledRegs = util.shuffle({currentReg, incrementReg});
    self:addStatement(self:setRegister(currentReg, Ast.AddExpression(self:register(shuffledRegs[1]), self:register(shuffledRegs[2]))), {currentReg}, {shuffledRegs[1], shuffledRegs[2]}, false);
    local tmpReg1 = self:allocRegister(false);
    local tmpReg2 = self:allocRegister(false);
    self:addStatement(self:setRegister(tmpReg2, Ast.NotExpression(self:register(incrementIsNegReg))), {tmpReg2}, {incrementIsNegReg}, false);

    local shouldSwap = math.random(1, 2) == 2;
    local shuffledRegs2 = shouldSwap and {currentReg, finalReg} or {finalReg, currentReg};
    self:addStatement(self:setRegister(tmpReg1, Ast[shouldSwap and "LessThanOrEqualsExpression" or "GreaterThanOrEqualsExpression"](self:register(shuffledRegs2[1]), self:register(shuffledRegs2[2]))), {tmpReg1}, {shuffledRegs2[1], shuffledRegs2[2]}, false);
    self:addStatement(self:setRegister(tmpReg1, Ast.AndExpression(self:register(tmpReg2), self:register(tmpReg1))), {tmpReg1}, {tmpReg1, tmpReg2}, false);

    local shouldSwap2 = math.random(1, 2) == 2;
    local shuffledRegs3 = shouldSwap2 and {currentReg, finalReg} or {finalReg, currentReg};
    self:addStatement(self:setRegister(tmpReg2, Ast[shouldSwap2 and "GreaterThanOrEqualsExpression" or "LessThanOrEqualsExpression"](self:register(shuffledRegs3[1]), self:register(shuffledRegs3[2]))), {tmpReg2}, {shuffledRegs3[1], shuffledRegs3[2]}, false);

    self:addStatement(self:setRegister(tmpReg2, Ast.AndExpression(self:register(incrementIsNegReg), self:register(tmpReg2))), {tmpReg2}, {tmpReg2, incrementIsNegReg}, false);
    self:addStatement(self:setRegister(tmpReg1, Ast.OrExpression(self:register(tmpReg2), self:register(tmpReg1))), {tmpReg1}, {tmpReg1, tmpReg2}, false);
    self:freeRegister(tmpReg2);
    tmpReg2 = self:compileExpression(Ast.NumberExpression(innerBlock.id), funcDepth, 1)[1];
    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.AndExpression(self:register(tmpReg1), self:register(tmpReg2))), {self.POS_REGISTER}, {tmpReg1, tmpReg2}, false);
    self:freeRegister(tmpReg2);
    self:freeRegister(tmpReg1);
    tmpReg2 = self:compileExpression(Ast.NumberExpression(finalBlock.id), funcDepth, 1)[1];
    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(self:register(self.POS_REGISTER), self:register(tmpReg2))), {self.POS_REGISTER}, {self.POS_REGISTER, tmpReg2}, false);
    self:freeRegister(tmpReg2);

    self:setActiveBlock(innerBlock);
    self.registers[self.POS_REGISTER] = posState;

    local varReg = self:getVarRegister(statement.scope, statement.id, funcDepth, nil);

    if(self:isUpvalue(statement.scope, statement.id)) then
        self:addStatement(self:setRegister(varReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.allocUpvalFunction), {})), {varReg}, {}, false);
        self:addStatement(self:setUpvalueMember(self:register(varReg), self:register(currentReg)), {}, {varReg, currentReg}, true);
    else
        self:addStatement(self:setRegister(varReg, self:register(currentReg)), {varReg}, {currentReg}, false);
    end


    self:compileBlock(statement.body, funcDepth);
    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(checkBlock.id)), {self.POS_REGISTER}, {}, false);

    -- Loop state is live on the back edge; release it only after exiting.
    self:setActiveBlock(finalBlock);
    self.registers[self.POS_REGISTER] = self.VAR_REGISTER;
    self:freeRegister(finalReg);
    self:freeRegister(incrementIsNegReg);
    self:freeRegister(incrementReg);
    self:freeRegister(currentReg, true);

    self.registers[self.POS_REGISTER] = posState;
end;

`,"prometheus.cff.statements.for_in_statement":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- for_in_statement.lua
--
-- This Script contains the statement handler for the ForInStatement

local Ast = require("prometheus.ast");

return function(self, statement, funcDepth)
    local expressionsLength = #statement.expressions;
    local exprregs = {};
    for i, expr in ipairs(statement.expressions) do
        if(i == expressionsLength and expressionsLength < 3) then
            local regs = self:compileExpression(expr, funcDepth, 4 - expressionsLength);
            for i = 1, 4 - expressionsLength do
                table.insert(exprregs, regs[i]);
            end
        else
            if i <= 3 then
                table.insert(exprregs, self:compileExpression(expr, funcDepth, 1)[1])
            else
                self:freeRegister(self:compileExpression(expr, funcDepth, 1)[1], false);
            end
        end
    end

    for i, reg in ipairs(exprregs) do
        if reg and self.registers[reg] ~= self.VAR_REGISTER and reg ~= self.POS_REGISTER and reg ~= self.RETURN_REGISTER then
            self.registers[reg] = self.VAR_REGISTER;
        else
            exprregs[i] = self:allocRegister(true);
            self:addStatement(self:copyRegisters({exprregs[i]}, {reg}), {exprregs[i]}, {reg}, false);
        end
    end

    local checkBlock = self:createBlock();
    local bodyBlock = self:createBlock();
    local finalBlock = self:createBlock();

    statement.__start_block = checkBlock;
    statement.__final_block = finalBlock;

    self:addStatement(self:setPos(checkBlock.id), {self.POS_REGISTER}, {}, false);

    self:setActiveBlock(checkBlock);
    local varRegs = {};
    for i, id in ipairs(statement.ids) do
        varRegs[i] = self:getVarRegister(statement.scope, id, funcDepth)
    end



    -- Keep the control result separate from the visible first loop variable.
    -- Native multiple assignment preserves nils and pads missing results.
    local resultRegs = {exprregs[3]};
    local resultTargets = {self:registerAssignment(exprregs[3])};
    for i = 2, #varRegs do
        resultRegs[i] = varRegs[i];
        resultTargets[i] = self:registerAssignment(varRegs[i]);
    end

    self:addStatement(Ast.AssignmentStatement(resultTargets, {
        Ast.FunctionCallExpression(self:register(exprregs[1]), {
            self:register(exprregs[2]),
            self:register(exprregs[3]),
        })
    }), resultRegs, {exprregs[1], exprregs[2], exprregs[3]}, true);



    self:addStatement(Ast.AssignmentStatement({
        self:posAssignment()
    }, {
        Ast.OrExpression(Ast.AndExpression(self:register(exprregs[3]), Ast.NumberExpression(bodyBlock.id)), Ast.NumberExpression(finalBlock.id))
    }), {self.POS_REGISTER}, {exprregs[3]}, false);

    self:setActiveBlock(bodyBlock);
    self:addStatement(self:copyRegisters({varRegs[1]}, {exprregs[3]}), {varRegs[1]}, {exprregs[3]}, false);

    for i, id in ipairs(statement.ids) do
        if(self:isUpvalue(statement.scope, id)) then
            local varreg = varRegs[i];
            local tmpReg = self:allocRegister(false);
            self:addStatement(self:setRegister(tmpReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.allocUpvalFunction), {})), {tmpReg}, {}, false);
            self:addStatement(self:setUpvalueMember(self:register(tmpReg), self:register(varreg)), {}, {tmpReg, varreg}, true);
            self:addStatement(self:copyRegisters({varreg}, {tmpReg}), {varreg}, {tmpReg}, false);
            self:freeRegister(tmpReg, false);
        end
    end

    self:compileBlock(statement.body, funcDepth);
    self:addStatement(self:setPos(checkBlock.id), {self.POS_REGISTER}, {}, false);
    self:setActiveBlock(finalBlock);

    for i, _ in ipairs(exprregs) do
        self:freeRegister(exprregs[i], true)
    end
end;
`,"prometheus.cff.statements.do_statement":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- do_statement.lua
--
-- This Script contains the statement handler for the DoStatement.

return function(self, statement, funcDepth)
    self:compileBlock(statement.body, funcDepth);
end;

`,"prometheus.cff.statements.continue_statement":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- continue_statement.lua
--
-- This Script contains the statement handler for the ContinueStatement.

local Ast = require("prometheus.ast");

return function(self, statement, funcDepth)
    local toFreeVars = {};
    local statScope;
    repeat
        statScope = statScope and statScope.parentScope or statement.scope;
        for id, _ in pairs(statScope.variables) do
            table.insert(toFreeVars, {
                scope = statScope,
                id = id;
            });
        end
    until statScope == statement.loop.body.scope;

    for _, var in ipairs(toFreeVars) do
        local varScope, id = var.scope, var.id;
        local varReg = self:getVarRegister(varScope, id, nil, nil);
        if self:isUpvalue(varScope, id) then
            self:addStatement(self:setRegister(varReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.freeUpvalueFunc), {
                self:register(varReg)
            })), {varReg}, {varReg}, false);
        else
            self:addStatement(self:setRegister(varReg, Ast.NilExpression()), {varReg}, {}, false);
        end
    end


    self:addStatement(self:setPos(statement.loop.__start_block.id), {self.POS_REGISTER}, {}, false);
    self.activeBlock.advanceToNextBlock = false;
end;
`,"prometheus.cff.statements.compound":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- compound.lua
--
-- This Script contains the statement handler for the Compound statements (compound add, sub, mul, etc.)

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

local compoundConstructors = {
    [AstKind.CompoundAddStatement] = Ast.CompoundAddStatement,
    [AstKind.CompoundSubStatement] = Ast.CompoundSubStatement,
    [AstKind.CompoundMulStatement] = Ast.CompoundMulStatement,
    [AstKind.CompoundDivStatement] = Ast.CompoundDivStatement,
    [AstKind.CompoundModStatement] = Ast.CompoundModStatement,
    [AstKind.CompoundPowStatement] = Ast.CompoundPowStatement,
    [AstKind.CompoundConcatStatement] = Ast.CompoundConcatStatement,
};

return function(self, statement, funcDepth)
    local compoundConstructor = compoundConstructors[statement.kind];
    if statement.lhs.kind == AstKind.AssignmentIndexing then
        local indexing = statement.lhs;
        local baseReg = self:compileExpression(indexing.base, funcDepth, 1)[1];
        local indexReg = self:compileExpression(indexing.index, funcDepth, 1)[1];
        local valueReg = self:compileExpression(statement.rhs, funcDepth, 1)[1];

        self:addStatement(compoundConstructor(Ast.AssignmentIndexing(self:register(baseReg), self:register(indexReg)), self:register(valueReg)), {}, {baseReg, indexReg, valueReg}, true);
        self:freeRegister(baseReg, false);
        self:freeRegister(indexReg, false);
        self:freeRegister(valueReg, false);
    else
        local valueReg = self:compileExpression(statement.rhs, funcDepth, 1)[1];
        local primaryExpr = statement.lhs;
        if primaryExpr.kind == AstKind.AssignmentGlobalVariable then
            local tmpReg = self:allocRegister(false);
            self:addStatement(self:setRegister(tmpReg, Ast.StringExpression(primaryExpr.name)), {tmpReg}, {}, false);
            self:addStatement(compoundConstructor(Ast.AssignmentIndexing(self:env(), self:register(tmpReg)),
             self:register(valueReg)), {}, {tmpReg, valueReg}, true);
            self:freeRegister(tmpReg, false);
            self:freeRegister(valueReg, false);
        else
            if self.scopeFunctionDepths[primaryExpr.scope] == funcDepth then
                if self:isUpvalue(primaryExpr.scope, primaryExpr.id) then
                    local reg = self:getVarRegister(primaryExpr.scope, primaryExpr.id, funcDepth);
                    self:addStatement(self:setUpvalueMember(self:register(reg), self:register(valueReg), compoundConstructor), {}, {reg, valueReg}, true);
                else
                    local reg = self:getVarRegister(primaryExpr.scope, primaryExpr.id, funcDepth, valueReg);
                    if reg ~= valueReg then
                        self:addStatement(self:setRegister(reg, self:register(valueReg), compoundConstructor), {reg}, {valueReg}, false);
                    end
                end
            else
                local upvalId = self:getUpvalueId(primaryExpr.scope, primaryExpr.id);
                self:addStatement(self:setUpvalueMember(Ast.IndexExpression(Ast.VariableExpression(self.currentUpvaluesVar), Ast.NumberExpression(upvalId)), self:register(valueReg), compoundConstructor), {}, {valueReg}, true);
            end
            self:freeRegister(valueReg, false);
        end
    end
end;
`,"prometheus.cff.statements.break_statement":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- break_statement.lua
--
-- This Script contains the statement handler for the BreakStatement.

local Ast = require("prometheus.ast");

return function(self, statement, funcDepth)
    local toFreeVars = {};
    local statScope;
    repeat
        statScope = statScope and statScope.parentScope or statement.scope;
        for id, name in ipairs(statScope.variables) do
            table.insert(toFreeVars, {
                scope = statScope,
                id = id;
            });
        end
    until statScope == statement.loop.body.scope;

    for i, var in pairs(toFreeVars) do
        local varScope, id = var.scope, var.id;
        local varReg = self:getVarRegister(varScope, id, nil, nil);
        if self:isUpvalue(varScope, id) then
            self:addStatement(self:setRegister(varReg, Ast.FunctionCallExpression(Ast.VariableExpression(self.freeUpvalueFunc), {
                self:register(varReg)
            })), {varReg}, {varReg}, false);
        else
            self:addStatement(self:setRegister(varReg, Ast.NilExpression()), {varReg}, {}, false);
        end
    end


    self:addStatement(self:setPos(statement.loop.__final_block.id), {self.POS_REGISTER}, {}, false);
    self.activeBlock.advanceToNextBlock = false;
end;
`,"prometheus.cff.statements.assignment":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- assignment.lua
--
-- This Script contains the statement handler for the AssignmentStatement.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

local function isSideEffectFreeLiteral(expression)
    local kind = expression.kind;
    return kind == AstKind.NilExpression or kind == AstKind.BooleanExpression or
        kind == AstKind.NumberExpression or kind == AstKind.StringExpression;
end

return function(self, statement, funcDepth)
    local exprregs = {};
    local assignmentIndexingRegs = {};
    local function captureTarget(expression)
        local reg = self:compileExpression(expression, funcDepth, 1)[1];
        if self:isVarRegister(reg) then
            local snapshot = self:allocRegister(false);
            self:addStatement(self:copyRegisters({snapshot}, {reg}), {snapshot}, {reg}, false);
            reg = snapshot;
        end
        return reg;
    end

    for i, primaryExpr in ipairs(statement.lhs) do
        if(primaryExpr.kind == AstKind.AssignmentIndexing) then
            -- Later target/RHS evaluation and writes may replace these locals.
            assignmentIndexingRegs [i] = {
                base = captureTarget(primaryExpr.base),
                index = captureTarget(primaryExpr.index),
            };
        end
    end

    for i, expr in ipairs(statement.rhs) do
        if(i == #statement.rhs and #statement.lhs > #statement.rhs) then
            local regs = self:compileExpression(expr, funcDepth, #statement.lhs - #statement.rhs + 1);

            for i, reg in ipairs(regs) do
                if(self:isVarRegister(reg)) then
                    local ro = reg;
                    reg = self:allocRegister(false);
                    self:addStatement(self:copyRegisters({reg}, {ro}), {reg}, {ro}, false);
                end
                table.insert(exprregs, reg);
            end
        else
            if statement.lhs[i] then
                local reg = self:compileExpression(expr, funcDepth, 1)[1];
                if(self:isVarRegister(reg)) then
                    local ro = reg;
                    reg = self:allocRegister(false);
                    self:addStatement(self:copyRegisters({reg}, {ro}), {reg}, {ro}, false);
                end
                table.insert(exprregs, reg);
            else
                -- Lua evaluates every RHS expression, including values that
                -- have no corresponding assignment target.
                if not isSideEffectFreeLiteral(expr) then
                    local reg = self:compileExpression(expr, funcDepth, 1)[1];
                    self:freeRegister(reg, false);
                end
            end
        end
    end

    for i = #statement.lhs, 1, -1 do
        local primaryExpr = statement.lhs[i];
        if primaryExpr.kind == AstKind.AssignmentVariable or primaryExpr.kind == AstKind.AssignmentGlobalVariable then
            if primaryExpr.kind == AstKind.AssignmentGlobalVariable then
                local tmpReg = self:allocRegister(false);
                self:addStatement(self:setRegister(tmpReg, Ast.StringExpression(primaryExpr.name)), {tmpReg}, {}, false);
                self:addStatement(Ast.AssignmentStatement({Ast.AssignmentIndexing(self:env(), self:register(tmpReg))},
                 {self:register(exprregs[i])}), {}, {tmpReg, exprregs[i]}, true);
                self:freeRegister(tmpReg, false);
            else
                if self.scopeFunctionDepths[primaryExpr.scope] == funcDepth then
                    if self:isUpvalue(primaryExpr.scope, primaryExpr.id) then
                        local reg = self:getVarRegister(primaryExpr.scope, primaryExpr.id, funcDepth);
                        self:addStatement(self:setUpvalueMember(self:register(reg), self:register(exprregs[i])), {}, {reg, exprregs[i]}, true);
                    else
                        local reg = self:getVarRegister(primaryExpr.scope, primaryExpr.id, funcDepth, exprregs[i]);
                        if reg ~= exprregs[i] then
                            self:addStatement(self:setRegister(reg, self:register(exprregs[i])), {reg}, {exprregs[i]}, false);
                        end
                    end
                else
                    local upvalId = self:getUpvalueId(primaryExpr.scope, primaryExpr.id);
                    self:addStatement(self:setUpvalueMember(Ast.IndexExpression(Ast.VariableExpression(self.currentUpvaluesVar), Ast.NumberExpression(upvalId)), self:register(exprregs[i])), {}, {exprregs[i]}, true);
                end
            end
        elseif primaryExpr.kind == AstKind.AssignmentIndexing then
            local baseReg = assignmentIndexingRegs[i].base;
            local indexReg = assignmentIndexingRegs[i].index;
            self:addStatement(Ast.AssignmentStatement({
                Ast.AssignmentIndexing(self:register(baseReg), self:register(indexReg))
            }, {
                self:register(exprregs[i])
            }), {}, {exprregs[i], baseReg, indexReg}, true);
            self:freeRegister(baseReg, false);
            self:freeRegister(indexReg, false);
        else
            error(string.format("Invalid Assignment lhs: %s", statement.lhs));
        end
        self:freeRegister(exprregs[i], false);
    end
end;
`,"prometheus.cff.expressions.variable":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- variable.lua
--
-- This Script contains the expression handler for the VariableExpression

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        if i == 1 then
            if expression.kind == Ast.AstKind.GlobalVariableExpression then
                regs[i] = self:allocRegister(false);
                local tmpReg = self:allocRegister(false);
                self:addStatement(self:setRegister(tmpReg, Ast.StringExpression(expression.name)), {tmpReg}, {}, false);
                self:addStatement(self:setRegister(regs[i], Ast.IndexExpression(self:env(), self:register(tmpReg))), {regs[i]}, {tmpReg}, true);
                self:freeRegister(tmpReg, false);
            else
                if self.scopeFunctionDepths[expression.scope] == funcDepth then
                    if self:isUpvalue(expression.scope, expression.id) then
                        local reg = self:allocRegister(false);
                        local varReg = self:getVarRegister(expression.scope, expression.id, funcDepth, nil);
                        self:addStatement(self:setRegister(reg, self:getUpvalueMember(self:register(varReg))), {reg}, {varReg}, true);
                        regs[i] = reg;
                    else
                        regs[i] = self:getVarRegister(expression.scope, expression.id, funcDepth, nil);
                    end
                else
                    local reg = self:allocRegister(false);
                    local upvalId = self:getUpvalueId(expression.scope, expression.id);
                    self:addStatement(self:setRegister(reg, self:getUpvalueMember(Ast.IndexExpression(Ast.VariableExpression(self.currentUpvaluesVar), Ast.NumberExpression(upvalId)))), {reg}, {}, true);
                    regs[i] = reg;
                end
            end
        else
            regs[i] = self:allocRegister();
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;

`,"prometheus.cff.expressions.vararg":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- vararg.lua
--
-- This Script contains the expression handler for the VarargExpression

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    if numReturns == self.RETURN_ALL then
        return {self.varargReg};
    end
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister(false);
        self:addStatement(self:setRegister(regs[i], Ast.IndexExpression(self:register(self.varargReg), Ast.NumberExpression(i))), {regs[i]}, {self.varargReg}, false);
    end
    return regs;
end;

`,"prometheus.cff.expressions.table_constructor":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- table_constructor.lua
--
-- This Script contains the expression handler for the TableConstructorExpression.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i == 1 then
            local entries = {};
            local entryRegs = {};
            for i, entry in ipairs(expression.entries) do
                if entry.kind == AstKind.TableEntry then
                    local value = entry.value;
                    if i == #expression.entries and (value.kind == AstKind.FunctionCallExpression or value.kind == AstKind.PassSelfFunctionCallExpression or value.kind == AstKind.VarargExpression) then
                        local reg = self:compileExpression(entry.value, funcDepth, self.RETURN_ALL)[1];
                        table.insert(entries, Ast.TableEntry(Ast.FunctionCallExpression(
                            self:unpack(),
                            {self:register(reg)})));
                        table.insert(entryRegs, reg);
                    else
                        local reg = self:compileExpression(entry.value, funcDepth, 1)[1];
                        table.insert(entries, Ast.TableEntry(self:register(reg)));
                        table.insert(entryRegs, reg);
                    end
                else
                    local keyReg = self:compileExpression(entry.key, funcDepth, 1)[1];
                    local valReg = self:compileExpression(entry.value, funcDepth, 1)[1];
                    table.insert(entries, Ast.KeyedTableEntry(self:register(keyReg), self:register(valReg)));
                    table.insert(entryRegs, valReg);
                    table.insert(entryRegs, keyReg);
                end
            end
            self:addStatement(self:setRegister(regs[i], Ast.TableConstructorExpression(entries)), {regs[i]}, entryRegs, false);
            for i, reg in ipairs(entryRegs) do
                self:freeRegister(reg, false);
            end
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;
`,"prometheus.cff.expressions.string":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- string.lua
--
-- This Script contains the expression handler for the StringExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns, 1 do
        regs[i] = self:allocRegister();
        if i == 1 then
            self:addStatement(self:setRegister(regs[i], Ast.StringExpression(expression.value)), {regs[i]}, {}, false);
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;

`,"prometheus.cff.expressions.pass_self_function_call":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- pass_self_function_call.lua
--
-- This Script contains the expression handler for the PassSelfFunctionCallExpression.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

return function(self, expression, funcDepth, numReturns)
    local baseReg = self:compileExpression(expression.base, funcDepth, 1)[1];
    local retRegs = {};
    local returnAll = numReturns == self.RETURN_ALL;
    if returnAll then
        retRegs[1] = self:allocRegister(false);
    else
        for i = 1, numReturns do
            retRegs[i] = self:allocRegister(false);
        end
    end

    local args = { self:register(baseReg) };
    local regs = { baseReg };

    for i, expr in ipairs(expression.args) do
        if i == #expression.args and (expr.kind == AstKind.FunctionCallExpression or expr.kind == AstKind.PassSelfFunctionCallExpression or expr.kind == AstKind.VarargExpression) then
            local reg = self:compileExpression(expr, funcDepth, self.RETURN_ALL)[1];
            table.insert(args, Ast.FunctionCallExpression(
                self:unpack(),
                {self:register(reg)}));
            table.insert(regs, reg);
        else
            local reg = self:compileExpression(expr, funcDepth, 1)[1];
            table.insert(args, self:register(reg));
            table.insert(regs, reg);
        end
    end

    if returnAll or numReturns > 1 then
        local tmpReg = self:allocRegister(false);

        self:addStatement(self:setRegister(tmpReg, Ast.StringExpression(expression.passSelfFunctionName)), {tmpReg}, {}, false);
        self:addStatement(self:setRegister(tmpReg, Ast.IndexExpression(self:register(baseReg), self:register(tmpReg))), {tmpReg}, {baseReg, tmpReg}, true);

        if returnAll then
            self:addStatement(self:setRegister(retRegs[1], self:pack({self:functionCall(tmpReg, args)})), {retRegs[1]}, {tmpReg, unpack(regs)}, true);
        else
            self:addStatement(self:setRegister(tmpReg, Ast.TableConstructorExpression{Ast.TableEntry(self:functionCall(tmpReg, args))}), {tmpReg}, {tmpReg, unpack(regs)}, true);

            for i, reg in ipairs(retRegs) do
                self:addStatement(self:setRegister(reg, Ast.IndexExpression(self:register(tmpReg), Ast.NumberExpression(i))), {reg}, {tmpReg}, false);
            end
        end

        self:freeRegister(tmpReg, false);
    else
        local tmpReg = retRegs[1] or self:allocRegister(false);

        self:addStatement(self:setRegister(tmpReg, Ast.StringExpression(expression.passSelfFunctionName)), {tmpReg}, {}, false);
        self:addStatement(self:setRegister(tmpReg, Ast.IndexExpression(self:register(baseReg), self:register(tmpReg))), {tmpReg}, {baseReg, tmpReg}, true);
        self:addStatement(self:setRegister(retRegs[1], self:functionCall(tmpReg, args)), {retRegs[1]}, {baseReg, unpack(regs)}, true);
    end

    for i, reg in ipairs(regs) do
        self:freeRegister(reg, false);
    end

    return retRegs;
end;
`,"prometheus.cff.expressions.or":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- or.lua
--
-- This Script contains the expression handler for the OrExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local posState = self.registers[self.POS_REGISTER];
    self.registers[self.POS_REGISTER] = self.VAR_REGISTER;

    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i ~= 1 then
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end

    local resReg = regs[1];
    local tmpReg;

    if posState then
        tmpReg = self:allocRegister(false);
        self:addStatement(self:copyRegisters({tmpReg}, {self.POS_REGISTER}), {tmpReg}, {self.POS_REGISTER}, false);
    end

    local lhsReg = self:compileExpression(expression.lhs, funcDepth, 1)[1];
    if expression.rhs.isConstant then
        local rhsReg = self:compileExpression(expression.rhs, funcDepth, 1)[1];
        self:addStatement(self:setRegister(resReg, Ast.OrExpression(self:register(lhsReg), self:register(rhsReg))), {resReg}, {lhsReg, rhsReg}, false);
        if tmpReg then
            self:freeRegister(tmpReg, false);
        end
        self:freeRegister(lhsReg, false);
        self:freeRegister(rhsReg, false);
        return regs;
    end

    local block1, block2 = self:createBlock(), self:createBlock();
    self:addStatement(self:copyRegisters({resReg}, {lhsReg}), {resReg}, {lhsReg}, false);
    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(Ast.AndExpression(self:register(lhsReg), Ast.NumberExpression(block2.id)), Ast.NumberExpression(block1.id))), {self.POS_REGISTER}, {lhsReg}, false);
    self:freeRegister(lhsReg, false);

    do
        self:setActiveBlock(block1);
        local rhsReg = self:compileExpression(expression.rhs, funcDepth, 1)[1];
        self:addStatement(self:copyRegisters({resReg}, {rhsReg}), {resReg}, {rhsReg}, false);
        self:freeRegister(rhsReg, false);


        self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(block2.id)), {self.POS_REGISTER}, {}, false);
    end

    self.registers[self.POS_REGISTER] = posState;

    self:setActiveBlock(block2);
    if tmpReg then
        self:addStatement(self:copyRegisters({self.POS_REGISTER}, {tmpReg}), {self.POS_REGISTER}, {tmpReg}, false);
        self:freeRegister(tmpReg, false);
    end

    return regs;
end;
`,"prometheus.cff.expressions.number":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- number.lua
--
-- This Script contains the expression handler for the NumberExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i == 1 then
            if type(expression.value) == "number" and expression.value == 0 and 1 / expression.value < 0 then
                -- Keep negative zero out of native Lua 5.1 numeric constants.
                -- The register read makes this runtime negation distinct from a -0 literal.
                self:addStatement(self:setRegister(regs[i], Ast.NumberExpression(0)), {regs[i]}, {}, false);
                self:addStatement(self:setRegister(regs[i], Ast.NegateExpression(self:register(regs[i]))), {regs[i]}, {regs[i]}, false);
            else
                self:addStatement(self:setRegister(regs[i], Ast.NumberExpression(expression.value)), {regs[i]}, {}, false);
            end
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;

`,"prometheus.cff.expressions.not":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- not.lua
--
-- This Script contains the expression handler for the NotExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i == 1 then
            local rhsReg = self:compileExpression(expression.rhs, funcDepth, 1)[1];

            self:addStatement(self:setRegister(regs[i], Ast.NotExpression(self:register(rhsReg))), {regs[i]}, {rhsReg}, false);
            self:freeRegister(rhsReg, false);
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;

`,"prometheus.cff.expressions.nil":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- nil.lua
--
-- This Script contains the expression handler for the NilExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
    end
    return regs;
end;

`,"prometheus.cff.expressions.negate":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- negate.lua
--
-- This Script contains the expression handler for the NegateExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i == 1 then
            local rhsReg = self:compileExpression(expression.rhs, funcDepth, 1)[1];

            self:addStatement(self:setRegister(regs[i], Ast.NegateExpression(self:register(rhsReg))), {regs[i]}, {rhsReg}, true);
            self:freeRegister(rhsReg, false);
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;

`,"prometheus.cff.expressions.len":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- len.lua
--
-- This Script contains the expression handler for the LenExpression

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i == 1 then
            local rhsReg = self:compileExpression(expression.rhs, funcDepth, 1)[1];

            self:addStatement(self:setRegister(regs[i], Ast.LenExpression(self:register(rhsReg))), {regs[i]}, {rhsReg}, true);
            self:freeRegister(rhsReg, false);
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;

`,"prometheus.cff.expressions.index":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- index.lua
--
-- This Script contains the expression handler for the IndexExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i == 1 then
            local baseReg = self:compileExpression(expression.base, funcDepth, 1)[1];
            local indexReg = self:compileExpression(expression.index, funcDepth, 1)[1];



            self:addStatement(self:setRegister(regs[i], Ast.IndexExpression(self:register(baseReg), self:register(indexReg))), {regs[i]}, {baseReg, indexReg}, true);

            self:freeRegister(baseReg, false);
            self:freeRegister(indexReg, false);
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;
`,"prometheus.cff.expressions.if_else":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- if_else.lua
--
-- This Script contains the statement handler for the IfElseExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
	local posState = self.registers[self.POS_REGISTER];
    self.registers[self.POS_REGISTER] = self.VAR_REGISTER;

	local regs = {};
	for i = 1, numReturns do
		regs[i] = self:allocRegister();
		if i ~= 1 then
			self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
		end
	end

	local resReg = regs[1];
	local tmpReg;

	if posState then
        tmpReg = self:allocRegister(false);
        self:addStatement(self:copyRegisters({tmpReg}, {self.POS_REGISTER}), {tmpReg}, {self.POS_REGISTER}, false);
    end

	local conditionReg = self:compileExpression(expression.condition, funcDepth, 1)[1];

	local finalBlock = self:createBlock();
	local nextBlock = self:createBlock();
	local innerBlock = self:createBlock();

	self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(Ast.AndExpression(self:register(conditionReg), Ast.NumberExpression(innerBlock.id)), Ast.NumberExpression(nextBlock.id))), {self.POS_REGISTER}, {conditionReg}, false);
	self:freeRegister(conditionReg, false);

	self:setActiveBlock(innerBlock);
	local trueReg = self:compileExpression(expression.true_value, funcDepth, 1)[1];
	self:addStatement(self:copyRegisters({resReg}, {trueReg}), {resReg}, {trueReg}, false);
	self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(finalBlock.id)), {self.POS_REGISTER}, {}, false);

	for _, elif in ipairs(expression.elseifs) do
		self:setActiveBlock(nextBlock);
		conditionReg = self:compileExpression(elif.condition, funcDepth, 1)[1];
		local elifBlock = self:createBlock();
		nextBlock = self:createBlock();
		self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(Ast.AndExpression(self:register(conditionReg), Ast.NumberExpression(elifBlock.id)), Ast.NumberExpression(nextBlock.id))), {self.POS_REGISTER}, {conditionReg}, false);
		self:freeRegister(conditionReg, false);

		self:setActiveBlock(elifBlock);
		local valueReg = self:compileExpression(elif.value, funcDepth, 1)[1];
		self:addStatement(self:copyRegisters({resReg}, {valueReg}), {resReg}, {valueReg}, false);
		self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(finalBlock.id)), {self.POS_REGISTER}, {}, false);
	end

	self:setActiveBlock(nextBlock);
	local falseReg = self:compileExpression(expression.false_value, funcDepth, 1)[1];
	self:addStatement(self:copyRegisters({resReg}, {falseReg}), {resReg}, {falseReg}, false);
	self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(finalBlock.id)), {self.POS_REGISTER}, {}, false);

	self.registers[self.POS_REGISTER] = posState;

	self:setActiveBlock(finalBlock);
    if tmpReg then
        self:addStatement(self:copyRegisters({self.POS_REGISTER}, {tmpReg}), {self.POS_REGISTER}, {tmpReg}, false);
        self:freeRegister(tmpReg, false);
    end

	return regs;
end`,"prometheus.cff.expressions.function_literal":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- function_literal.lua
--
-- This Script contains the expression handler for the FunctionLiteralExpression

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        if i == 1 then
            regs[i] = self:compileFunction(expression, funcDepth);
        else
            regs[i] = self:allocRegister();
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;

`,"prometheus.cff.expressions.function_call":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- function_call.lua
--
-- This Script contains the expression handler for the FunctionCallExpression.

local Ast = require("prometheus.ast");
local AstKind = Ast.AstKind;

return function(self, expression, funcDepth, numReturns)
    local baseReg = self:compileExpression(expression.base, funcDepth, 1)[1];

    local retRegs = {};
    local returnAll = numReturns == self.RETURN_ALL;
    if returnAll then
        retRegs[1] = self:allocRegister(false);
    else
        for i = 1, numReturns do
            retRegs[i] = self:allocRegister(false);
        end
    end

    local regs = {};
    local args = {};
    for i, expr in ipairs(expression.args) do
        if i == #expression.args and (expr.kind == AstKind.FunctionCallExpression or expr.kind == AstKind.PassSelfFunctionCallExpression or expr.kind == AstKind.VarargExpression) then
            local reg = self:compileExpression(expr, funcDepth, self.RETURN_ALL)[1];
            table.insert(args, Ast.FunctionCallExpression(
                self:unpack(),
                {self:register(reg)}));
            table.insert(regs, reg);
        else
            local reg = self:compileExpression(expr, funcDepth, 1)[1];
            table.insert(args, self:register(reg));
            table.insert(regs, reg);
        end
    end

    if returnAll then
        self:addStatement(self:setRegister(retRegs[1], self:pack({self:functionCall(baseReg, args)})), {retRegs[1]}, {baseReg, unpack(regs)}, true);
    else
        if numReturns > 1 then
            local tmpReg = self:allocRegister(false);

            self:addStatement(self:setRegister(tmpReg, Ast.TableConstructorExpression{Ast.TableEntry(self:functionCall(baseReg, args))}), {tmpReg}, {baseReg, unpack(regs)}, true);


            for i, reg in ipairs(retRegs) do
                self:addStatement(self:setRegister(reg, Ast.IndexExpression(self:register(tmpReg), Ast.NumberExpression(i))), {reg}, {tmpReg}, false);
            end

            self:freeRegister(tmpReg, false);
        else
            self:addStatement(self:setRegister(retRegs[1], self:functionCall(baseReg, args)), {retRegs[1]}, {baseReg, unpack(regs)}, true);
        end
    end

    self:freeRegister(baseReg, false);
    for i, reg in ipairs(regs) do
        self:freeRegister(reg, false);
    end

    return retRegs;
end;
`,"prometheus.cff.expressions.boolean":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- boolean.lua
--
-- This Script contains the expression handler for the BooleanExpression.

local Ast = require("prometheus.ast");

local expressionEvaluators = {
    [Ast.GreaterThanExpression] = function(left, right)
        return left > right
    end,
    [Ast.LessThanExpression] = function(left, right)
        return left < right
    end,
    [Ast.GreaterThanOrEqualsExpression] = function(left, right)
        return left >= right
    end,
    [Ast.LessThanOrEqualsExpression] = function(left, right)
        return left <= right
    end,
    [Ast.NotEqualsExpression] = function(left, right)
        return left ~= right
    end,
}

local function createRandomASTCFlowExpression(resultBool)
    local expTB = {
        Ast.GreaterThanExpression,
        Ast.LessThanExpression,
        Ast.GreaterThanOrEqualsExpression,
        Ast.LessThanOrEqualsExpression,
        Ast.NotEqualsExpression
    }

    local leftInt, rightInt, boolResult, randomExp
    repeat
        randomExp = expTB[math.random(1, #expTB)]
        leftInt = Ast.NumberExpression(math.random(1, 2^24))
        rightInt = Ast.NumberExpression(math.random(1, 2^24))
        boolResult = expressionEvaluators[randomExp](leftInt.value, rightInt.value)
    until boolResult == resultBool

    return randomExp(leftInt, rightInt, false)
end

return function(self, expression, _, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i == 1 then
            self:addStatement(self:setRegister(regs[i], createRandomASTCFlowExpression(expression.value)), {regs[i]}, {}, false);
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;
`,"prometheus.cff.expressions.binary":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- binary.lua
--
-- This Script contains the expression handler for the Binary operations (Add, Sub, Mul, Div, etc.).

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i == 1 then
            local lhsReg = self:compileExpression(expression.lhs, funcDepth, 1)[1];
            local rhsReg = self:compileExpression(expression.rhs, funcDepth, 1)[1];

            local binaryExpr = Ast[expression.kind](self:register(lhsReg), self:register(rhsReg));
            self:addStatement(self:setRegister(regs[i], binaryExpr), {regs[i]}, {lhsReg, rhsReg}, true);
            self:freeRegister(rhsReg, false);
            self:freeRegister(lhsReg, false);
        else
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end
    return regs;
end;
`,"prometheus.cff.expressions.and":`-- This Script is Part of the Prometheus Obfuscator by levno-710
--
-- and.lua
--
-- This Script contains the expression handler for the AndExpression.

local Ast = require("prometheus.ast");

return function(self, expression, funcDepth, numReturns)
    local posState = self.registers[self.POS_REGISTER];
    self.registers[self.POS_REGISTER] = self.VAR_REGISTER;

    local regs = {};
    for i = 1, numReturns do
        regs[i] = self:allocRegister();
        if i ~= 1 then
            self:addStatement(self:setRegister(regs[i], Ast.NilExpression()), {regs[i]}, {}, false);
        end
    end

    local resReg = regs[1];
    local tmpReg;

    if posState then
        tmpReg = self:allocRegister(false);
        self:addStatement(self:copyRegisters({tmpReg}, {self.POS_REGISTER}), {tmpReg}, {self.POS_REGISTER}, false);
    end

    local lhsReg = self:compileExpression(expression.lhs, funcDepth, 1)[1];
    if expression.rhs.isConstant then
        local rhsReg = self:compileExpression(expression.rhs, funcDepth, 1)[1];
        self:addStatement(self:setRegister(resReg, Ast.AndExpression(self:register(lhsReg), self:register(rhsReg))), {resReg}, {lhsReg, rhsReg}, false);
        if tmpReg then
            self:freeRegister(tmpReg, false);
        end
        self:freeRegister(lhsReg, false);
        self:freeRegister(rhsReg, false);
        return regs;
    end

    local block1, block2 = self:createBlock(), self:createBlock();
    self:addStatement(self:copyRegisters({resReg}, {lhsReg}), {resReg}, {lhsReg}, false);
    self:addStatement(self:setRegister(self.POS_REGISTER, Ast.OrExpression(Ast.AndExpression(self:register(lhsReg), Ast.NumberExpression(block1.id)), Ast.NumberExpression(block2.id))), {self.POS_REGISTER}, {lhsReg}, false);
    self:freeRegister(lhsReg, false);
    do
        self:setActiveBlock(block1);
        local rhsReg = self:compileExpression(expression.rhs, funcDepth, 1)[1];
        self:addStatement(self:copyRegisters({resReg}, {rhsReg}), {resReg}, {rhsReg}, false);
        self:freeRegister(rhsReg, false);

        self:addStatement(self:setRegister(self.POS_REGISTER, Ast.NumberExpression(block2.id)), {self.POS_REGISTER}, {}, false);
    end

    self.registers[self.POS_REGISTER] = posState;

    self:setActiveBlock(block2);
    if tmpReg then
        self:addStatement(self:copyRegisters({self.POS_REGISTER}, {tmpReg}), {self.POS_REGISTER}, {tmpReg}, false);
        self:freeRegister(tmpReg, false);
    end

    return regs;
end;
`};function Tn(m){let C="";for(;m.includes("]"+C+"]");)C+="=";return"["+C+`[
`+m+"]"+C+"]"}var ys=Object.entries(St).map(([m,C])=>`package.preload[ ${Tn(m)} ]=function(...) local chunk,err=load(${Tn(C)},${Tn("@/src/"+m.replaceAll(".","/")+".lua")},"t");if not chunk then error(err) end;return chunk(...) end`).join(`
`);async function Es(m,C,z){let H;try{H=await new _t.LuaFactory(z).createEngine({openStandardLibs:!0}),H.global.set("__nexus_source",m),H.global.set("__nexus_preset",C);let W=1+Math.floor(Math.random()*2e9),q=await H.doString(`_G.arg={}
${ys}
 if not math.log10 then math.log10=function(v) return math.log(v,10) end end
 local P=require("prometheus");P.colors.enabled=false;P.Logger.logLevel=P.Logger.LogLevel.Info
 P.Logger.debugCallback=function() end;P.Logger.logCallback=function() end;P.Logger.warnCallback=function() end
 P.Logger.errorCallback=function(...) local t={};for i=1,select("#",...) do t[#t+1]=tostring(select(i,...)) end;error(table.concat(t," ")) end
 local ok,result=xpcall(function()
  local config={};for k,v in pairs(P.Presets.Weak) do config[k]=v end
  if __nexus_preset=="Guard" then config.Steps={{Name="EncryptStrings",Settings={}},{Name="ConstantArray",Settings={Threshold=1,StringsOnly=true,Shuffle=true,Rotate=true,LocalWrapperThreshold=0}},{Name="WrapInFunction",Settings={}}} end
  config.LuaVersion="LuaU";config.PrettyPrint=false;config.Seed=${W}
  return P.Pipeline:fromConfig(config):apply(__nexus_source,"script.luau")
 end,debug.traceback)
 return {ok=ok,output=ok and result or "",error=ok and "" or result}`);return!q||q.ok!==!0?{ok:!1,error:String(q?.error||"Prometheus failed")}:{ok:!0,output:String(q.output)}}catch(W){return{ok:!1,error:String(W&&W.message||W)}}finally{H&&H.global.close()}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=async m=>{let{source:C,preset:z}=m.data,H=new URL("./glue.wasm",self.location.href).href,W=await Es(C,z,H);self.postMessage(W)});})();
