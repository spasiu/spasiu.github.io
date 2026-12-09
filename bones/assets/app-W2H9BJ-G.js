const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./rig-Pw-KD6k-.js","./data-CjmAYTzV.js","./postures-B-uRMTjQ.js","./MeshBVH-BjqWBy41.js","./feature-data-BlS-PJpM.js","./features-D5ifXNuN.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,An as n,B as r,Bn as i,C as a,Dn as o,Dt as s,E as c,En as l,Et as u,F as d,Fn as f,G as p,Gn as m,H as h,Hn as g,I as _,In as v,J as y,Jn as b,Kn as x,Ln as S,M as C,Mn as w,N as T,O as E,On as D,P as ee,Pn as te,Q as ne,Qn as O,R as re,Rn as k,S as A,St as ie,T as ae,Tn as j,Un as M,V as oe,Vn as N,W as P,Wn as se,X as F,Xn as ce,Y as le,Yn as I,Z as ue,Zn as de,_ as fe,_n as L,_t as R,an as pe,at as me,b as he,bn as ge,bt as z,ct as _e,d as ve,dn as ye,dt as be,er as B,et as xe,f as Se,ft as Ce,g as V,gt as we,h as Te,ht as Ee,i as De,in as Oe,it as ke,j as Ae,kn as je,l as Me,ln as Ne,lt as Pe,m as Fe,mt as Ie,n as Le,nt as H,o as U,on as Re,ot as ze,pt as Be,qn as Ve,r as W,rn as He,rt as Ue,s as G,sn as K,st as We,t as Ge,tr as Ke,tt as q,u as qe,un as Je,ut as Ye,v as Xe,vn as Ze,vt as Qe,w as $e,wn as et,x as tt,y as nt,yn as rt,yt as it,z as at,zn as J}from"./data-CjmAYTzV.js";import{a as ot,c as Y,d as st,f as ct,i as lt,l as ut,n as dt,o as ft,r as pt,s as mt,t as ht,u as gt}from"./MeshBVH-BjqWBy41.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function _t(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Z={common:{diffuse:{value:new V(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new V(16777215)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},yt={basic:{uniforms:O([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:O([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:O([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:O([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:O([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new V(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:O([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:O([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:O([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:O([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:O([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:O([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:O([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:O([Z.lights,Z.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};yt.physical={uniforms:O([yt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var bt={r:0,b:0,g:0},xt=new Ue,St=new H;St.set(-1,0,0,0,1,0,0,0,1);function Ct(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ke(new qe(1,1,1),new ge({name:`BackgroundCubeMaterial`,uniforms:se(yt.backgroundCube.uniforms),vertexShader:yt.backgroundCube.vertexShader,fragmentShader:yt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(St),l.material.toneMapped=fe.getTransfer(i.colorSpace)!==Ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ke(new R(2,2),new ge({name:`BackgroundMaterial`,uniforms:se(yt.background.uniforms),vertexShader:yt.background.vertexShader,fragmentShader:yt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fe.getTransfer(i.colorSpace)!==Ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(bt,ce(e)),n.buffers.color.setClear(bt.r,bt.g,bt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function wt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Tt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Et(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Dt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new we,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ot=class extends g{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new he(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qe(5,5,5),i=new ge({name:`CubemapFromEquirect`,uniforms:se(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ke(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=F),new Xe(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},kt=256,At=3,jt=20,Mt=256,Nt=16,Pt=3,Ft=new J,It=new V,Lt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xe(1,10,null),this._boxMesh=new ke(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ft}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(It));let h=new Xe(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ut(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kt,b(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?kt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rt(e,!1,!1),n=Math.log2(e)-At;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ut()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bt(),this._integrationMaterial=Vt());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Nt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Pt)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Mt*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ht());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Rt(t,n,r){return new Ot(t,{minFilter:ue,generateMipmaps:n,type:at,colorSpace:e,depthBuffer:r})}function zt(e,t,n){return new ge({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Bt(){return zt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mt}u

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
	`)}function Vt(){return zt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nt}},`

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
	`)}function Ht(){return zt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jt}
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
	`)}function Ut(){return zt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Wt(){return zt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ot(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Lt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Lt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Kt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ke(`WebGLRenderer: `+e+` extension not supported.`),t}}}function qt(e,t,n,r){let i={},a=new WeakMap,s=new FinalizationRegistry(e=>delete i[e]);function c(e){l(e.target)}function l(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,c),delete i[e.id],s.unregister(e);let o=a.get(e);o&&(t.remove(o),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function u(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,c),i[t.id]=new WeakRef(t),s.register(t,t.id,t),n.memory.geometries++),t}function d(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function f(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let s=n===null?r.array.length/3-1:n.array.length,c=new(r.count>=65535?D:o)(Math.ceil(s/3)*6,1),l=c.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<s;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{i=r.version;for(let e=0,t=0;e<s;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=i;let u=a.get(e);u&&t.remove(u),a.set(e,c)}function p(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&f(e)}else f(e);return a.get(e)}function m(){for(let e in i){let t=i[e].deref();t!==void 0&&l(t)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function Jt(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Yt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ve(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Xt(e,t,n){let r=new WeakMap,a=new i;function o(i,o,s){let c=i.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,i=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),i===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new A(h,p,m,u);g.type=ee,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(a.fromBufferAttribute(r,t),h[d+s+0]=a.x,h[d+s+1]=a.y,h[d+s+2]=a.z,h[d+s+3]=0),n===!0&&(a.fromBufferAttribute(o,t),h[d+s+4]=a.x,h[d+s+5]=a.y,h[d+s+6]=a.z,h[d+s+7]=0),i===!0&&(a.fromBufferAttribute(u,t),h[d+s+8]=a.x,h[d+s+9]=a.y,h[d+s+10]=a.z,h[d+s+11]=u.itemSize===4?a.w:1)}}d={count:u,texture:g,size:new k(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(i.isInstancedMesh===!0&&i.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,i.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:o}}function Zt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Qt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function $t(e,t,n,r,i,a){let o=new g(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,u=null,d=new Se;d.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new T([0,2,0,0,2,0],2));let f=new pe({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ke(d,f),m=new Ie(-1,1,1,-1,0,1),h=null,_=null,v=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new g(t,n,{type:at,depthBuffer:!1,stencilBuffer:!1}),l=new g(t,n,{type:at,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new c(t,n),a===!0&&(u.format=ae,u.type=w)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,v=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?l:s))}if(h!==e.outputColorSpace||_!==e.toneMapping){h=e.outputColorSpace,_=e.toneMapping,f.defines={},fe.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Qt[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(p,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var en=new j,tn=new c(1,1),nn=new nt(1),rn=new A,an=new tt,on=new he,sn=[],cn=[],ln=new Float32Array(16),un=new Float32Array(9),dn=new Float32Array(4);function fn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sn[i];if(a===void 0&&(a=new Float32Array(i),sn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hn(e,t){let n=cn[t];n===void 0&&(n=new Int32Array(t),cn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pn(n,t))return;e.uniform2fv(this.addr,t),mn(n,t)}}function vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pn(n,t))return;e.uniform3fv(this.addr,t),mn(n,t)}}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pn(n,t))return;e.uniform4fv(this.addr,t),mn(n,t)}}function bn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mn(n,t)}else{if(pn(n,r))return;dn.set(r),e.uniformMatrix2fv(this.addr,!1,dn),mn(n,r)}}function xn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mn(n,t)}else{if(pn(n,r))return;un.set(r),e.uniformMatrix3fv(this.addr,!1,un),mn(n,r)}}function Sn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mn(n,t)}else{if(pn(n,r))return;ln.set(r),e.uniformMatrix4fv(this.addr,!1,ln),mn(n,r)}}function Cn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pn(n,t))return;e.uniform2iv(this.addr,t),mn(n,t)}}function Tn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pn(n,t))return;e.uniform3iv(this.addr,t),mn(n,t)}}function En(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pn(n,t))return;e.uniform4iv(this.addr,t),mn(n,t)}}function Dn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function On(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pn(n,t))return;e.uniform2uiv(this.addr,t),mn(n,t)}}function kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pn(n,t))return;e.uniform3uiv(this.addr,t),mn(n,t)}}function An(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pn(n,t))return;e.uniform4uiv(this.addr,t),mn(n,t)}}function jn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Mn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?jn(tn):en,n.setTexture2D(t||a,i)}function Nn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||an,i)}function Pn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?jn(nn):on,n.setTextureCube(t||a,i)}function Fn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rn,i)}function In(e){switch(e){case 5126:return gn;case 35664:return _n;case 35665:return vn;case 35666:return yn;case 35674:return bn;case 35675:return xn;case 35676:return Sn;case 5124:case 35670:return Cn;case 35667:case 35671:return wn;case 35668:case 35672:return Tn;case 35669:case 35673:return En;case 5125:return Dn;case 36294:return On;case 36295:return kn;case 36296:return An;case 35678:case 36198:case 36298:case 36306:case 35682:return Mn;case 35679:case 36299:case 36307:return Nn;case 35680:case 36300:case 36308:case 36293:return Pn;case 36289:case 36303:case 36311:case 36292:return Fn}}function Ln(e,t){e.uniform1fv(this.addr,t)}function Rn(e,t){let n=fn(t,this.size,2);e.uniform2fv(this.addr,n)}function zn(e,t){let n=fn(t,this.size,3);e.uniform3fv(this.addr,n)}function Bn(e,t){let n=fn(t,this.size,4);e.uniform4fv(this.addr,n)}function Vn(e,t){let n=fn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Hn(e,t){let n=fn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Un(e,t){let n=fn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Wn(e,t){e.uniform1iv(this.addr,t)}function Gn(e,t){e.uniform2iv(this.addr,t)}function Kn(e,t){e.uniform3iv(this.addr,t)}function qn(e,t){e.uniform4iv(this.addr,t)}function Jn(e,t){e.uniform1uiv(this.addr,t)}function Yn(e,t){e.uniform2uiv(this.addr,t)}function Xn(e,t){e.uniform3uiv(this.addr,t)}function Zn(e,t){e.uniform4uiv(this.addr,t)}function Qn(e,t,n){let r=this.cache,i=t.length,a=hn(n,i);pn(r,a)||(e.uniform1iv(this.addr,a),mn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?jn(tn):en;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function $n(e,t,n){let r=this.cache,i=t.length,a=hn(n,i);pn(r,a)||(e.uniform1iv(this.addr,a),mn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||an,a[e])}function er(e,t,n){let r=this.cache,i=t.length,a=hn(n,i);pn(r,a)||(e.uniform1iv(this.addr,a),mn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?jn(nn):on;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tr(e,t,n){let r=this.cache,i=t.length,a=hn(n,i);pn(r,a)||(e.uniform1iv(this.addr,a),mn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rn,a[e])}function nr(e){switch(e){case 5126:return Ln;case 35664:return Rn;case 35665:return zn;case 35666:return Bn;case 35674:return Vn;case 35675:return Hn;case 35676:return Un;case 5124:case 35670:return Wn;case 35667:case 35671:return Gn;case 35668:case 35672:return Kn;case 35669:case 35673:return qn;case 5125:return Jn;case 36294:return Yn;case 36295:return Xn;case 36296:return Zn;case 35678:case 36198:case 36298:case 36306:case 35682:return Qn;case 35679:case 36299:case 36307:return $n;case 35680:case 36300:case 36308:case 36293:return er;case 36289:case 36303:case 36311:case 36292:return tr}}var rr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=In(t.type)}},ir=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nr(t.type)}},ar=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},or=/(\w+)(\])?(\[|\.)?/g;function sr(e,t){e.seq.push(t),e.map[t.id]=t}function cr(e,t,n){let r=e.name,i=r.length;for(or.lastIndex=0;;){let a=or.exec(r),o=or.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){sr(n,l===void 0?new rr(s,e,t):new ir(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ar(s),sr(n,e)),n=e}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ur(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var dr=37297,fr=0;function pr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var mr=new H;function hr(e){fe._getMatrix(mr,fe.workingColorSpace,e);let t=`mat3( ${mr.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(e)){case xe:return[t,`LinearTransferOETF`];case Ze:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function gr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+pr(e.getShaderSource(t),r)}return i}function _r(e,t){let n=hr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var vr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function yr(e,t){let n=vr[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var br=new J;function xr(){return fe.getLuminanceCoefficients(br),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${br.x.toFixed(4)}, ${br.y.toFixed(4)}, ${br.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Sr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Tr).join(`
`)}function Cr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Tr(e){return e!==``}function Er(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Or=/^[ \t]*#include +<([\w\d./]+)>/gm;function kr(e){return e.replace(Or,Ar)}function Ar(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return kr(n)}var jr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mr(e){return e.replace(jr,Nr)}function Nr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Pr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Fr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ir(e){return Fr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Lr={302:`ENVMAP_MODE_REFRACTION`};function Rr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Lr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var zr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Br(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:zr[e.combine]||`ENVMAP_BLENDING_NONE`}function Vr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ir(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Rr(n),d=Br(n),f=Sr(n),p=Cr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tr).join(`
`),g.length>0&&(g+=`
`)):(h=[Pr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Tr).join(`
`),g=[Pr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:yr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,_r(`linearToOutputTexel`,n.outputColorSpace),xr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Tr).join(`
`)),o=kr(o),o=Er(o,n),o=Dr(o,n),s=kr(s),s=Er(s,n),s=Dr(s,n),o=Mr(o),s=Mr(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ur(i,i.VERTEX_SHADER,v),x=ur(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gr(i,b,`vertex`),n=gr(i,x,`fragment`);Ve(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new lr(i,m),w=wr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,dr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Hr=0,Ur=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wr(e),t.set(e,n)),n}},Wr=class{constructor(e){this.id=Hr++,this.code=e,this.usedTimes=0}};function Gr(e){return e===1030||e===37490||e===36285}function Kr(e,t,n,r,i,a){let o=new P,s=new Ur,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,te;if(x){let e=yt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,te=t.id}let ne=e.getRenderTarget(),O=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,k=m.isBatchedMesh===!0,A=!!i.map,ie=!!i.matcap,ae=!!b,j=ae&&b.isPMREMTexture===!0,M=!!i.aoMap,oe=!!i.lightMap,N=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,se=!!i.displacementMap,F=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,I=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,L=i.dispersion>0,R=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=I&&!!i.anisotropyMap,z=ue&&!!i.clearcoatMap,_e=ue&&!!i.clearcoatNormalMap,ve=ue&&!!i.clearcoatRoughnessMap,ye=de&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,V=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=he&&!!i.transmissionMap,De=he&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=j?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:k,batchingColor:k&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:A,matcap:ie,envMap:ae,envMapMode:ae&&b.mapping,envMapPMREM:j,envMapMaxLod:j?Pe.length-1:null,envMapSize:j?Pe[0].width:null,aoMap:M,lightMap:oe,bumpMap:N,normalMap:P,displacementMap:se,emissiveMap:F,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&Gr(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:I,anisotropyMap:ge,clearcoat:ue,clearcoatMap:z,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:de,diffuseRoughnessMap:ye,dispersion:L,retroreflection:R,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:V,specularColorMap:we,specularIntensityMap:Te,transmission:he,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:A&&p(i.map.channel),aoMapUv:M&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:N&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:F&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:z&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:V&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(P||I),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(A||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:A&&i.map.isVideoTexture===!0&&fe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:F&&i.emissiveMap.isVideoTexture===!0&&fe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||k)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=yt[t];n=je.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Vr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function qr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Jr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Jr),r.length>1&&r.sort(t||Yr),i.length>1&&i.sort(t||Yr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Zr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Xr,e.set(t,[i])):n>=r.length?(i=new Xr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new V};break;case`SpotLight`:n={position:new J,direction:new J,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function $r(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ei=0;function ti(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ni(e){let t=new Qr,n=$r(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new Ue,o=new Ue;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ti);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ei++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ri(e){let t=new ni(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ii(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ri(e),t.set(n,[a])):r>=i.length?(a=new ri(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ai=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oi=`uniform sampler2D shadow_pass;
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
}`,si=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],ci=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],li=new Ue,ui=new J,di=new J;function fi(e,t,n){let r=new d,a=new k,o=new k,s=new i,l=new ze,u=new We,f={},p=n.maxTextureSize,m={0:1,1:0,2:2},h=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new k},radius:{value:4}},vertexShader:ai,fragmentShader:oi}),_=h.clone();_.defines.HORIZONTAL_PASS=1;let v=new Se;v.setAttribute(`position`,new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(v,h),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,i){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=x!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],d=u.shadow;if(d===void 0){B(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;a.copy(d.mapSize);let h=d.getFrameExtents();a.multiply(h),o.copy(d.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(o.x=Math.floor(p/h.x),a.x=o.x*h.x,d.mapSize.x=o.x),a.y>p&&(o.y=Math.floor(p/h.y),a.y=o.y*h.y,d.mapSize.y=o.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new g(a.x,a.y,{format:He,type:at,minFilter:F,magFilter:F,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new c(a.x,a.y,ee),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=$e,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=be,d.map.depthTexture.magFilter=be}else u.isPointLight?(d.map=new Ot(a.x),d.map.depthTexture=new nt(a.x,te)):(d.map=new g(a.x,a.y),d.map.depthTexture=new c(a.x,a.y,te)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=$e,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=be,d.map.depthTexture.magFilter=be);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==a.x||d.map.height!==a.y)&&d.map.setSize(a.x,a.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,i);let y=d.camera.layers.mask&4294967294?d.camera.layers:i.layers;for(let t=0;t<v;t++){let a=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ui.setFromMatrixPosition(u.matrixWorld),e.position.copy(ui),di.copy(e.position),di.add(si[t]),e.up.copy(ci[t]),e.lookAt(di),e.updateMatrixWorld(),n.makeTranslation(-ui.x,-ui.y,-ui.z),li.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(li,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),f.viewport(s)}r=d.getFrustum(t),w(n,i,a,u,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&S(d,i),d.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,d)};function S(n,r){let i=t.update(y);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new g(a.x,a.y,{format:He,type:at}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,h,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pi(e,t){function n(){let t=!1,n=new i,r=null,a=new i(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,i,o,s){s===!0&&(t*=o,r*=o,i*=o),n.set(t,r,i,o),a.equals(n)===!1&&(e.clearColor(t,r,i,o),a.copy(n))},reset:function(){t=!1,r=null,a.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ye[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new n,s=new r,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new V(0,0,0),E=0,D=!1,ee=null,te=null,ne=null,O=null,re=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ie=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),A=ie>=2):(ie=parseFloat(/^WebGL (\d)/.exec(ae)[1]),A=ie>=1);let j=null,M={},oe=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),P=new i().fromArray(oe),se=new i().fromArray(N);function F(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),le(e.DEPTH_TEST),s.setFunc(3),he(!1),ge(1),le(e.CULL_FACE),pe(0);function le(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function I(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function ue(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return g!==t&&(e.useProgram(t),g=t,!0)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let R={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(I(e.BLEND),_=!1);else if(_===!1&&(le(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ve(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ve(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ve(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a=a||n,o=o||r,s=s||i,(n!==y||a!==S)&&(e.blendEquationSeparate(L[n],L[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(R[r],R[i],R[o],R[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function me(t,n){t.side===2?I(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function ge(t){t===0?I(e.CULL_FACE):(le(e.CULL_FACE),t!==te&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),te=t}function z(t){t!==ne&&(A&&e.lineWidth(t),ne=t)}function _e(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(O!==n||re!==r)&&(O=n,re=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):I(e.POLYGON_OFFSET_FILL)}function ve(t){t?le(e.SCISSOR_TEST):I(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)}function B(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function xe(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){Ve(`WebGLState:`,e)}}function Me(t){return f[t]===void 0?e.getParameter(t):f[t]}function Ne(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Pe(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))}function Fe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Ie(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function H(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},j=null,M={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new V(0,0,0),E=0,D=!1,ee=null,te=null,ne=null,O=null,re=null,P.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:le,disable:I,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:z,setPolygonOffset:_e,setScissorTest:ve,activeTexture:be,bindTexture:B,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Pe,viewport:Fe,reset:H}}function mi(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new k,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):x(`canvas`)}function v(e,t,n){let r=1,i=H(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xe:fe.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ee(e){O(e.target)}function te(e){re(e.target)}function O(e){e.removeEventListener(`dispose`,ee),D(e),ie(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function re(e){e.removeEventListener(`dispose`,te),D(e),M(e)}function A(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):O(t))}m.clear(),d.clear()}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&O(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let oe=0;function N(){oe=0}function P(){return oe}function se(e){oe=e}function ce(){let e=oe;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&Ie(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function R(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?V(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[Je]:e.REPEAT,[Te]:e.CLAMP_TO_EDGE,[Ye]:e.MIRRORED_REPEAT},he={[be]:e.NEAREST,[Be]:e.NEAREST_MIPMAP_NEAREST,[Ce]:e.NEAREST_MIPMAP_LINEAR,[F]:e.LINEAR,[ne]:e.LINEAR_MIPMAP_NEAREST,[ue]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function z(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),E(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=fe.getPrimaries(fe.workingColorSpace),r=o.colorSpace===``?null:fe.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Le(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=C(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);z(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,S=u.dataReady,E=T(o,t);if(o.isDepthTexture)m=w(o.format===ae,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),S&&ye(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(S){if(o.layerUpdates.size>0){let t=I(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),S){if(o.layerUpdates.size>0){let i=I(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=H(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=H(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function V(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=fe.getPrimaries(fe.workingColorSpace),r=o.colorSpace===``?null:fe.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Le(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=C(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,ee=T(o,h);z(e.TEXTURE_CUBE_MAP,o);let te;if(o.isDepthTexture){if(x=w(o.format===ae,o.type),E){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){S&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ee,x,h.width,h.height);for(let t=0;t<6;t++){te=m[t].mipmaps;for(let r=0;r<te.length;r++){let i=te[r];o.format===1023?S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(te=o.mipmaps,S&&E){te.length>0&&ee++;let t=H(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ee,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<te.length;r++){let i=te[r].image[t].image;S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<te.length;r++){let i=te[r];S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=C(o.internalFormat,c,l,o.normalized,o.colorSpace);Fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=Pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)De(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?De(i.__webglFramebuffer[0],t,0):De(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ee(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(t,n,i){let a=r.get(t);n!==void 0&&we(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Oe(t)}function Ae(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),z(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)we(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),z(c,a),we(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),z(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else we(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Oe(t)}function je(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let Me=[];function Ne(t){if(t.samples>0){if(Fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Me.length=0,Me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Pe(e){return Math.min(i.maxSamples,e.samples)}function Fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ie(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ve(`WebGLTextures: Unsupported texture color space:`,n)),t}function H(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=N,this.getTextureUnits=P,this.setTextureUnits=se,this.setTexture2D=de,this.setTexture2DArray=L,this.setTexture3D=R,this.setTextureCube=pe,this.rebindTextures=ke,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Fe,this.dispose=A}function hi(e,t){function n(n,r=``){let i,a=fe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var gi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_i=`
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

}`,vi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new C(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ge({vertexShader:gi,fragmentShader:_i,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new R(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yi=class extends Ae{constructor(e,t){super();let r=this,a=null,o=1,s=null,l=`local-floor`,d=1,f=null,p=null,m=null,h=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new vi,x={},S=t.getContextAttributes(),T=null,E=null,D=[],ee=[],ne=new k,O=null,re=null,A=new Ee;A.viewport=new i;let j=new Ee;j.viewport=new i;let oe=[A,j],N=new U,P=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=D[e];return t===void 0&&(t=new M,D[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=D[e];return t===void 0&&(t=new M,D[e]=t),t.getGripSpace()},this.getHand=function(e){let t=D[e];return t===void 0&&(t=new M,D[e]=t),t.getHandSpace()};function F(e){let t=ee.indexOf(e.inputSource);if(t===-1)return;let n=D[t];n!==void 0&&(n.update(e.inputSource,e.frame,f||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ce(){a.removeEventListener(`select`,F),a.removeEventListener(`selectstart`,F),a.removeEventListener(`selectend`,F),a.removeEventListener(`squeeze`,F),a.removeEventListener(`squeezestart`,F),a.removeEventListener(`squeezeend`,F),a.removeEventListener(`end`,ce),a.removeEventListener(`inputsourceschange`,le);for(let e=0;e<D.length;e++){let t=ee[e];t!==null&&(ee[e]=null,D[e].disconnect(t))}P=null,se=null,b.reset();for(let e in x)delete x[e];if(e.setRenderTarget(T),_=null,h=null,m=null,a=null,E=null,L.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(ne.width,ne.height,!1),re!==null){let e=re.camera;e.fov=re.fov,e.zoom=re.zoom,e.updateProjectionMatrix(),re=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,r.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,r.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return f||s},this.setReferenceSpace=function(e){f=e},this.getBaseLayer=function(){return h===null?_:h},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(a,t)),m},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(i){if(a=i,a!==null){if(T=e.getRenderTarget(),a.addEventListener(`select`,F),a.addEventListener(`selectstart`,F),a.addEventListener(`selectend`,F),a.addEventListener(`squeeze`,F),a.addEventListener(`squeezestart`,F),a.addEventListener(`squeezeend`,F),a.addEventListener(`end`,ce),a.addEventListener(`inputsourceschange`,le),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ne),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,i=null,s=null;S.depth&&(s=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,r=S.stencil?ae:$e,i=S.stencil?w:te);let l={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:o};m=this.getBinding(),h=m.createProjectionLayer(l),a.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new g(h.textureWidth,h.textureHeight,{format:u,type:n,depthTexture:new c(h.textureWidth,h.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let r={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(a,t,r),a.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new g(_.framebufferWidth,_.framebufferHeight,{format:u,type:n,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(d),f=null,s=await a.requestReferenceSpace(l),L.setContext(a),L.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function le(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=ee.indexOf(n);r>=0&&(ee[r]=null,D[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=ee.indexOf(n);if(r===-1){for(let e=0;e<D.length;e++)if(e>=ee.length){ee.push(n),r=e;break}else if(ee[e]===null){ee[e]=n,r=e;break}if(r===-1)break}let i=D[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(P!==N.near||se!==N.far)&&(a.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,se=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let r=e.parent,i=N.cameras;I(N,r);for(let e=0;e<i.length;e++)I(i[e],r);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),re===null&&e.isPerspectiveCamera&&(re={camera:e,fov:e.fov,zoom:e.zoom}),ue(e,N,r)};function ue(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ie*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(h!==null||_!==null)return d},this.setFoveation=function(e){d=e,h!==null&&(h.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(N)},this.getCameraTexture=function(e){return x[e]};let de=null;function fe(t,n){if(p=n.getViewerPose(f||s),v=n,p!==null){let t=p.views;_!==null&&(e.setRenderTargetFramebuffer(E,_.framebuffer),e.setRenderTarget(E));let n=!1;t.length!==N.cameras.length&&(N.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let a=t[r],o=null;if(_!==null)o=_.getViewport(a);else{let t=m.getViewSubImage(h,a);o=t.viewport,r===0&&(e.setRenderTargetTextures(E,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(E))}let s=oe[r];s===void 0&&(s=new Ee,s.layers.enable(r),s.viewport=new i,oe[r]=s),s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(a.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),r===0&&(N.matrix.copy(s.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),n===!0&&N.cameras.push(s)}let o=a.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&y){m=r.getBinding();let e=m.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,a.renderState)}if(o&&o.includes(`camera-access`)&&y){e.state.unbindTexture(),m=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new C,x[n]=e);let t=m.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<D.length;e++){let t=ee[e],r=D[e];t!==null&&r!==void 0&&r.update(t,n,f||s)}de&&de(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),v=null}let L=new _t;L.setAnimationLoop(fe),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},bi=new Ue,xi=new H;xi.set(-1,0,0,0,1,0,0,0,1);function Si(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ce(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ci(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var wi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Ei(){return Ti===null&&(Ti=new a(wi,16,16,He,at),Ti.name=`DFG_LUT`,Ti.minFilter=F,Ti.magFilter=F,Ti.wrapS=Te,Ti.wrapT=Te,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Di=class{constructor(e={}){let{canvas:r=m(),context:a=null,depth:o=!0,stencil:c=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:h=!1,powerPreference:y=`default`,failIfMajorPerformanceCaveat:b=!1,reversedDepthBuffer:x=!1,outputBufferType:C=n}=e;this.isWebGLRenderer=!0;let T;if(a!==null){if(typeof WebGLRenderingContext<`u`&&a instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);T=a.getContextAttributes().alpha}else T=l;let E=C,D=new Set([s,Oe,Ne]),ee=new Set([n,te,S,w,f,v]),ne=new Uint32Array(4),O=new Int32Array(4),re={textures:[],min:[],max:[],resolution:[]},k=null,A=null,ie=[],ae=[],j=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,P=null,se=null,F=null,ce=null;this._outputColorSpace=L;let le=0,I=0,R=null,pe=-1,me=null,he=new i,ge=new i,z=null,_e=new V(0),ve=0,ye=r.width,be=r.height,xe=1,Se=null,Ce=null,we=new i(0,0,ye,be),Te=new i(0,0,ye,be),Ee=!1,De=new d,ke=new _,Ae=!1,je=!1,Me=new Ue,Pe=new J,Fe=new i,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function H(){return R===null?xe:1}let U=a;function Re(e,t){return r.getContext(e,t)}let ze,Be,W,He,G,K,We,Ge,Ke,q,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,ot;try{let e={alpha:!0,depth:o,stencil:c,antialias:u,premultipliedAlpha:p,preserveDrawingBuffer:h,powerPreference:y,failIfMajorPerformanceCaveat:b};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r187`),r.addEventListener(`webglcontextlost`,ct,!1),r.addEventListener(`webglcontextrestored`,lt,!1),r.addEventListener(`webglcontextcreationerror`,ut,!1),U===null){let t=`webgl2`;if(U=Re(t,e),U===null)throw Re(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Y()}catch(e){throw r.removeEventListener(`webglcontextlost`,ct,!1),r.removeEventListener(`webglcontextrestored`,lt,!1),r.removeEventListener(`webglcontextcreationerror`,ut,!1),Ve(`WebGLRenderer: `+e.message),e}function Y(){ze=new Kt(U),ze.init(),rt=new hi(U,ze),Be=new Et(U,ze,e,rt),W=new pi(U,ze),Be.reversedDepthBuffer&&x&&W.buffers.depth.setReversed(!0),se=U.createFramebuffer(),F=U.createFramebuffer(),ce=U.createFramebuffer(),He=new Yt(U),G=new qr,K=new mi(U,ze,W,G,Be,rt,He),We=new Gt(M),Ge=new vt(U),it=new wt(U,Ge),Ke=new qt(U,Ge,He,it),q=new Zt(U,Ke,Ge,it,He),et=new Xt(U,Be,K),Ze=new Dt(G),qe=new Kr(M,We,ze,Be,it,Ze),Je=new Si(M,G),Ye=new Zr,Xe=new ii(ze),$e=new Ct(M,We,W,q,T,p),Qe=new fi(M,q,Be),ot=new Ci(U,He,Be,W),tt=new Tt(U,ze,He),nt=new Jt(U,ze,He),He.programs=qe.programs,M.capabilities=Be,M.extensions=ze,M.properties=G,M.renderLists=Ye,M.shadowMap=Qe,M.state=W,M.info=He}E!==1009&&(j=new $t(E,r.width,r.height,u,o,c));let st=new yi(M,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,t,n=!0){st.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=t,r.width=Math.floor(e*xe),r.height=Math.floor(t*xe),n===!0&&(r.style.width=e+`px`,r.style.height=t+`px`),j!==null&&j.setSize(r.width,r.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,t,n){ye=e,be=t,xe=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(E===1009)Ve(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),W.viewport(he.copy(we).multiplyScalar(H()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),W.scissor(ge.copy(Te).multiplyScalar(H()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){W.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=D.has(t)}if(e){let e=R.texture.type,t=ee.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ne[0]=i,ne[1]=a,ne[2]=o,ne[3]=r,U.clearBufferuiv(U.COLOR,0,ne)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,U.clearBufferiv(U.COLOR,0,O))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,ct,!1),r.removeEventListener(`webglcontextrestored`,lt,!1),r.removeEventListener(`webglcontextcreationerror`,ut,!1),$e.dispose(),Ye.dispose(),Xe.dispose(),K.dispose(),G.dispose(),We.dispose(),q.dispose(),Ke.dispose(),it.dispose(),ot.dispose(),qe.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,X),st.removeEventListener(`sessionend`,Z),yt.stop()};function ct(e){e.preventDefault(),de(`WebGLRenderer: Context Lost.`),oe=!0}function lt(){de(`WebGLRenderer: Context Restored.`),oe=!1;let e=He.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;Y(),He.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function ut(e){Ve(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),G.remove(e)}function pt(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ie);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Ge.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*H()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*H()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(ze.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ge.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ae===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),A=Xe.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),je=this.localClippingEnabled,Ae=Ze.init(this.clippingPlanes,je),Ae===!0&&Ze.setGlobalState(this.clippingPlanes,t),P!==null&&Qe.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),A=ae.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ze.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function X(){yt.stop()}function Z(){yt.start()}let yt=new _t;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,st.setAnimationLoop(e),e===null?yt.stop():yt.start()},st.addEventListener(`sessionstart`,X),st.addEventListener(`sessionend`,Z),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ve(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;P!==null&&P.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=j!==null&&(R===null||n)&&j.begin(M,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,R),A=Xe.get(e,ae.length),A.init(t),A.state.textureUnits=K.getTextureUnits(),ae.push(A),Me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ke.setFromArrayCamera(t):De.setFromProjectionMatrix(Me,N,t.reversedDepth),je=this.localClippingEnabled,Ae=Ze.init(this.clippingPlanes,je),k=Ye.get(e,ie.length),k.init(),ie.push(k),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,M.sortObjects)}bt(e,t,0,M.sortObjects),k.finish(),P!==null&&P.updateLights(A.state.lightsArray),M.sortObjects===!0&&k.sort(Se,Ce),Le=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Le&&$e.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Ze.beginShadows();let i=A.state.shadowsArray;if(Qe.render(i,e,t),Ae===!0&&Ze.endShadows(),(r&&j.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];St(n,r,e,a)}Le&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(k,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Le&&$e.render(e),xt(k,e,t)}R!==null&&I===0&&(K.updateMultisampleRenderTarget(R),K.updateRenderTargetMipmap(R)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),it.resetDefaultState(),pe=-1,me=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],K.setTextureUnits(A.state.textureUnits),Ae===!0&&Ze.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,ie.pop(),k=ie.length>0?ie[ie.length-1]:null,P!==null&&P.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ke:De;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Me);let i=q.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Fe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ke:De;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=q.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Fe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Fe.copy(e.boundingSphere.center)),Fe.applyMatrix4(e.matrixWorld).applyMatrix4(Me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Fe.z,s,t)}}else a.visible&&k.push(e,i,a,n,Fe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ae===!0&&Ze.setGlobalState(M.clippingPlanes,n),r&&W.viewport(he.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function St(e,t,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[i.id]===void 0){let e=ze.has(`EXT_color_buffer_half_float`)||ze.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[i.id]=new g(1,1,{generateMipmaps:!0,type:e?at:n,minFilter:ue,samples:Math.max(4,Be.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let a=A.state.transmissionRenderTarget[i.id],o=i.viewport||he;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),l=M.getActiveCubeFace(),u=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(_e),ve=M.getClearAlpha(),ve<1&&M.setClearColor(16777215,.5),M.clear(),Le&&$e.render(r);let d=M.toneMapping;M.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),A.setupLightsView(i),Ae===!0&&Ze.setGlobalState(M.clippingPlanes,i),Ot(e,r,i),K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a),ze.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let n=0,a=t.length;n<a;n++){let{object:a,geometry:o,material:s,group:c}=t[n];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a))}M.setRenderTarget(s,l,u),M.setClearColor(_e,ve),f!==void 0&&(i.viewport=f),M.toneMapping=d}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Ie);let r=G.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=We.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=qe.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,M),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),Pt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=lr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Ie),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=We.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=A.state.lights;if(Ae===!0&&(je===!0||e!==me)){let t=e===me&&r.id===pe;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Mt(r,t,i,s,h):jt(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(W.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==pe&&(pe=r.id,w=!0),C||me!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(U,`projectionMatrix`,e.projectionMatrix),E.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(U,Pe.setFromMatrixPosition(e.matrixWorld)),Be.logarithmicDepthBuffer&&E.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(U,`sunShadowMap`,y.state.sunShadowMap,K),y.state.directionalShadowMap.length>0&&E.setValue(U,`directionalShadowMap`,y.state.directionalShadowMap,K),y.state.spotShadowMap.length>0&&E.setValue(U,`spotShadowMap`,y.state.spotShadowMap,K),y.state.pointShadowMap.length>0&&E.setValue(U,`pointShadowMap`,y.state.pointShadowMap,K)),i.isSkinnedMesh){E.setOptional(U,i,`bindMatrix`),E.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(U,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(E.setOptional(U,i,`batchingTexture`),E.setValue(U,`batchingTexture`,i._matricesTexture,K),E.setOptional(U,i,`batchingIdTexture`),E.setValue(U,`batchingIdTexture`,i._indirectTexture,K),E.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(U,`batchingColorTexture`,i._colorsTexture,K));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Ei()),w){if(E.setValue(U,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&It(D,T),a&&r.fog===!0&&Je.refreshFogUniforms(D,a),Je.refreshMaterialUniforms(D,r,xe,be,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=re,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}lr.upload(U,Nt(v),D,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(lr.upload(U,Nt(v),D,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(U,`center`,i.center),E.setValue(U,`modelViewMatrix`,i.modelViewMatrix),E.setValue(U,`normalMatrix`,i.normalMatrix),E.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,le=t,I=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),z=e.scissorTest,W.viewport(he),W.scissor(ge),W.setScissorTest(z),pe=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),z=e.scissorTest}else he.copy(we).multiplyScalar(xe).floor(),ge.copy(Te).multiplyScalar(xe).floor(),z=Ee;if(n!==0&&(r=se),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(he),W.scissor(ge),W.setScissorTest(z),i){let r=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function Rt(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Be.textureFormatReadable(e.format),t.__typeReadable=Be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ve(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){Ve(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ve(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=R===null?null:G.get(R).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,n,r,i,a,o,s,c=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let l=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s],Array.isArray(l)&&(l=l[0])),l){if(n>=0&&n<=e.width-i&&r>=0&&r<=e.height-a){W.bindFramebuffer(U.FRAMEBUFFER,l);let s=e.textures[c],u=s.format,d=s.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+c);let f=Rt(s);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.bufferData(U.PIXEL_PACK_BUFFER,o.byteLength,U.STREAM_READ),U.readPixels(n,r,i,a,rt.convert(u),rt.convert(d),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let m=R===null?null:G.get(R).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,m);let h=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await t(U,h,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,o),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(p),U.deleteSync(h),o}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,F),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){le=0,I=0,R=null,W.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return N}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(e),t.unpackColorSpace=fe._getUnpackColorSpace()}},Oi=new URL(`fascia-bvn17C12.bin`,import.meta.url).href,ki=new URL(`features-U6rLF67g.bin`,import.meta.url).href,Ai=new URL(`lymph-t5L3UJtv.bin`,import.meta.url).href,ji=new URL(`muscles-BMiijIOp.bin`,import.meta.url).href,Mi=new URL(`organs-BB7pUh0d.bin`,import.meta.url).href,Ni=new URL(`skeleton-DtM5b-8G.bin`,import.meta.url).href,Pi=new URL(`vessels-Cqds3_EK.bin`,import.meta.url).href,Fi=new URL(`nerves-CzId0I4i.bin`,import.meta.url).href,Ii=new URL(`sen-BEq3FtkJ.bin`,import.meta.url).href,Li=new URL(`rig-B41HFoz-.bin`,import.meta.url).href,Ri={note:`One entry per kind of bone (left and right share one). 'about' is written for this app from the linked English Wikipedia article; it is not quoted from it. 'wiki' is the article path, with a #section where one fits better: https://en.wikipedia.org/wiki/<wiki>. Check the links with: npm run links`,bones:JSON.parse(`{"frontal":{"about":"The forehead bone. It also forms the roofs of both eye sockets, and it holds the frontal sinuses, the air spaces just above the eyebrows.","wiki":"Frontal_bone"},"parietal":{"about":"One of the two curved, roughly square plates that make the roof and upper sides of the skull. The pair meet along the top of the head at the sagittal suture.","wiki":"Parietal_bone"},"occipital":{"about":"The back and base of the skull. The spinal cord passes through its large opening, the foramen magnum, and the two knobs beside that opening rest on the atlas.","wiki":"Occipital_bone"},"temporal":{"about":"Forms the side and part of the base of the skull, under the temple. It houses the middle and inner ear, carries the mastoid process behind the ear, and holds the socket of the jaw joint.","wiki":"Temporal_bone"},"sphenoid":{"about":"A winged bone set across the middle of the skull base, behind the eyes, that helps build both eye sockets. A saddle-shaped dip on top, the sella turcica, cradles the pituitary gland.","wiki":"Sphenoid_bone"},"ethmoid":{"about":"A light, spongy bone between the eye sockets, at the roof of the nose. Its name means sieve: the nerves for smell pass up through the holes in its cribriform plate.","wiki":"Ethmoid_bone"},"vomer":{"about":"A thin, flat bone named after a ploughshare. It stands in the midline and forms the lower part of the nasal septum, the wall between the two sides of the nose.","wiki":"Vomer"},"mandible":{"about":"The lower jaw, and the only bone of the skull that moves. It holds the lower teeth, its two halves are fused at the chin, and it hinges on the temporal bones just in front of the ears.","wiki":"Mandible"},"maxilla":{"about":"One half of the upper jaw; the two meet in the middle. It holds the upper teeth, forms the front of the hard palate and the floor of the eye socket, and contains the maxillary sinus.","wiki":"Maxilla"},"zygomatic":{"about":"The cheekbone. It gives the cheek its shape, forms part of the outer wall and floor of the eye socket, and joins the temporal bone to make the zygomatic arch.","wiki":"Zygomatic_bone"},"nasal":{"about":"One of two small oblong bones that meet side by side to form the bony bridge at the top of the nose. Below them, the nose is shaped by cartilage.","wiki":"Nasal_bone"},"lacrimal":{"about":"A thin, fragile bone no bigger than a fingernail, at the inner corner of the eye socket. A hollow in it holds the tear sac, which drains tears down into the nose.","wiki":"Lacrimal_bone"},"palatine":{"about":"An L-shaped bone at the back of the nose and mouth. Its flat lower plate forms the back of the hard palate, behind the maxilla, and its upright plate is part of the side wall of the nose.","wiki":"Palatine_bone"},"concha":{"about":"A thin, scroll-shaped bone along the side wall of the nose. Its moist lining warms, humidifies and cleans the air you breathe in. Unlike the two conchae above it, it is a bone of its own.","wiki":"Inferior_nasal_concha"},"malleus":{"about":"The hammer, first of the three tiny bones of the middle ear. Its handle is fixed to the eardrum, so it picks up sound vibrations and hands them on to the incus.","wiki":"Malleus"},"incus":{"about":"The anvil, the middle link of the three middle-ear bones. It passes vibrations from the malleus on to the stapes.","wiki":"Incus"},"stapes":{"about":"The stirrup. No bone in the body is smaller or lighter. Its footplate sits in the oval window and pushes sound vibrations into the fluid of the inner ear.","wiki":"Stapes"},"hyoid":{"about":"A horseshoe-shaped bone in the front of the neck, just above the voice box. It is the only bone that touches no other bone: muscles and ligaments hold it, and it anchors the tongue and helps you swallow.","wiki":"Hyoid_bone"},"c1":{"about":"The atlas, the top vertebra, named after the Titan who held up the heavens. It is a ring with no body; the skull rests on it, and it takes part in nodding and turning the head.","wiki":"Atlas_(anatomy)"},"c2":{"about":"The axis, the second vertebra. A peg called the dens rises from its body into the ring of the atlas, making the pivot the head turns on when you shake it.","wiki":"Axis_(anatomy)"},"c3":{"about":"A typical neck vertebra: small, with a hole in each side process for the vertebral artery and a short, forked spine. It sits about level with the hyoid bone.","wiki":"Cervical_vertebrae"},"c4":{"about":"A typical neck vertebra, with openings in its side processes for the vertebral artery. The common carotid artery usually divides in two at about this level.","wiki":"Cervical_vertebrae"},"c5":{"about":"A typical neck vertebra, small and broad, with a short forked spine. It lies about level with the thyroid cartilage, the Adam's apple.","wiki":"Cervical_vertebrae"},"c6":{"about":"The lowest typical neck vertebra. At its level the larynx becomes the trachea and the throat becomes the esophagus, and the carotid pulse can be pressed against its side process.","wiki":"Cervical_vertebrae"},"c7":{"about":"The vertebra prominens: its long spine is the bump you can feel at the base of the back of your neck. Occasionally it carries an extra rib, called a cervical rib.","wiki":"Cervical_vertebrae#Vertebra_prominens"},"t1":{"about":"The first thoracic vertebra. Its body still looks like a neck vertebra's, and each side has a full joint surface for the first rib and half of one for the second.","wiki":"Thoracic_vertebrae#First_thoracic_vertebra_(T1)"},"t2":{"about":"The second thoracic vertebra, a little larger than the first. Like most thoracic vertebrae, it meets ribs at joint surfaces on its body and on its side processes.","wiki":"Thoracic_vertebrae#Second_thoracic_vertebra_(T2)"},"t3":{"about":"A thoracic vertebra with a long spine that slants steeply down. It sits about level with the inner end of the ridge (the spine) of the shoulder blade.","wiki":"Thoracic_vertebrae#Third_thoracic_vertebra_(T3)"},"t4":{"about":"A typical thoracic vertebra. Together with T5 it lies level with the sternal angle, the ridge where the top section of the breastbone meets its body.","wiki":"Thoracic_vertebrae#Fourth_thoracic_vertebra_(T4)"},"t5":{"about":"A typical thoracic vertebra. The trachea usually splits into the two main bronchi, one for each lung, at about this level.","wiki":"Thoracic_vertebrae#Fifth_thoracic_vertebra_(T5)"},"t6":{"about":"A typical mid-back vertebra, with a heart-shaped body, a long spine pointing steeply down, and joint surfaces on both its body and its side processes for the ribs.","wiki":"Thoracic_vertebrae#Sixth_thoracic_vertebra_(T6)"},"t7":{"about":"A typical mid-back vertebra. It lies about level with the bottom tip of the shoulder blade, and its broad laminae overlap the ones below.","wiki":"Thoracic_vertebrae#Seventh_thoracic_vertebra_(T7)"},"t8":{"about":"A typical thoracic vertebra. Together with T9 it lies level with the xiphoid process, the small tip at the bottom of the breastbone.","wiki":"Thoracic_vertebrae#Eighth_thoracic_vertebra_(T8)"},"t9":{"about":"A lower thoracic vertebra. It may have no half joint surfaces on its lower edge, because each rib below it attaches to just one vertebra.","wiki":"Thoracic_vertebrae#Ninth_thoracic_vertebra_(T9)"},"t10":{"about":"A lower thoracic vertebra with one whole joint surface on each side for the tenth rib and none below it, since the ribs from here down each meet a single vertebra.","wiki":"Thoracic_vertebrae#Tenth_thoracic_vertebra_(T10)"},"t11":{"about":"A transitional vertebra whose body is shaped and sized almost like a lumbar one. Its rib joints sit on thick pedicles, and its side processes have none.","wiki":"Thoracic_vertebrae#Eleventh_thoracic_vertebra_(T11)"},"t12":{"about":"The last thoracic vertebra, built much like a lumbar one: its lower joint surfaces face outward, as in the lower back. It carries the twelfth rib, a floating rib.","wiki":"Thoracic_vertebrae#Twelfth_thoracic_vertebra_(T12)"},"l1":{"about":"The first lumbar vertebra. It lies at the level of the transpyloric plane, where the stomach empties into the intestine, and the spinal cord usually ends about here.","wiki":"Lumbar_vertebrae#First_and_fifth_lumbar_vertebrae"},"l2":{"about":"A lumbar vertebra. Lumbar vertebrae are the largest in the spine, with broad, heavy bodies and short, square spines, and they bear the weight of everything above them.","wiki":"Lumbar_vertebrae"},"l3":{"about":"The middle lumbar vertebra. Unlike a neck vertebra it has no holes in its side processes, and unlike a thoracic one it has no joint surfaces for ribs.","wiki":"Lumbar_vertebrae"},"l4":{"about":"A lower lumbar vertebra. The highest points of the hip bones' iliac crests line up with it, a landmark for counting vertebrae from the back.","wiki":"Lumbar_vertebrae"},"l5":{"about":"The lowest lumbar vertebra, deeper in front than behind where it rests on the sacrum. It is the commonest site of spondylolysis, a stress crack in the back of a vertebra.","wiki":"Lumbar_vertebrae#First_and_fifth_lumbar_vertebrae"},"sacrum":{"about":"Five vertebrae that fuse into one triangle between about ages 18 and 30, at the bottom of the spine. It wedges between the hip bones at the sacroiliac joints.","wiki":"Sacrum"},"coccyx":{"about":"The tailbone: three to five small vertebrae, separate or fused, at the very bottom of the spine. It is what remains of a tail, and pelvic muscles and ligaments attach to it.","wiki":"Coccyx"},"sternum":{"about":"The breastbone, a long, flat bone down the middle of the chest, in three parts: the manubrium, the body and the small xiphoid process. The top seven ribs join it through cartilage.","wiki":"Sternum"},"rib1":{"about":"The first rib: the shortest and most sharply curved rib, broad and flat. The subclavian artery and vein cross its upper surface on their way to the arm.","wiki":"Rib_cage#Ribs_and_vertebrae"},"rib2":{"about":"The second rib, much longer than the first but curved in a similar way. A rough patch on its outer surface anchors part of the serratus anterior muscle.","wiki":"Rib_cage#Ribs_and_vertebrae"},"rib3":{"about":"A true rib: its own strip of cartilage joins it directly to the sternum. It has the typical parts of a rib: a head, neck and tubercle at the spine, then a long, curved shaft.","wiki":"Rib_cage#Parts_of_rib"},"rib4":{"about":"A true rib, joined to the sternum by its own cartilage. At the back it meets the spine twice: its head between two vertebral bodies, its tubercle on a side process.","wiki":"Rib_cage#Parts_of_rib"},"rib5":{"about":"A true rib. Its head fits against two vertebrae at once, T4 and T5, and the groove under its shaft shelters a nerve, an artery and a vein.","wiki":"Rib_cage#Parts_of_rib"},"rib6":{"about":"A true rib in the middle of the cage, curving down and forward from the spine. Its own cartilage joins the lower part of the sternum's body.","wiki":"Rib_cage#Attachment"},"rib7":{"about":"The last true rib: the lowest whose own cartilage reaches the sternum, near where the body of the sternum meets the xiphoid process.","wiki":"Rib_cage#Attachment"},"rib8":{"about":"The first false rib. Its cartilage doesn't reach the sternum but joins the cartilage of the rib above, helping form the lower edge of the rib cage.","wiki":"Rib_cage#Attachment"},"rib9":{"about":"A false rib, linked to the sternum only through the cartilage above it. That springy connection lets the lower ribs swing out and up when you breathe in.","wiki":"Rib_cage#Attachment"},"rib10":{"about":"The last false rib. It attaches to the body of T10 alone, rather than between two vertebrae like the ribs above, and its cartilage joins the one above it.","wiki":"Rib_cage#Ribs_and_vertebrae"},"rib11":{"about":"A floating rib: attached only to the spine, with its tip ending free in the muscles of the side of the body. Its head has a single, fairly large joint surface.","wiki":"Rib_cage#Ribs_and_vertebrae"},"rib12":{"about":"The lowest rib and the shorter of the two floating ribs. It is attached only to T12 and ends free in the muscles at the back of the abdomen.","wiki":"Rib_cage#Ribs_and_vertebrae"},"clavicle":{"about":"The collarbone. Shaped like a shallow S, it braces the shoulder out from the breastbone, and it is the only long bone that lies horizontally. It breaks more often than any other bone.","wiki":"Clavicle"},"scapula":{"about":"The shoulder blade, a flat triangle on the upper back. Its shallow glenoid socket takes the head of the humerus, and its acromion forms the tip of the shoulder.","wiki":"Scapula"},"humerus":{"about":"The upper arm bone, from shoulder to elbow. Its rounded head fits the shoulder socket, and the tingle of hitting your funny bone comes from a nerve that runs behind its inner elbow knob.","wiki":"Humerus"},"radius":{"about":"The forearm bone on the thumb side. It rolls over the ulna when you turn your palm down and back up, and a break just above its wrist end is called a Colles' fracture.","wiki":"Radius_(bone)"},"ulna":{"about":"The forearm bone on the little-finger side, longer but slimmer than the radius. Its hooked upper end, the olecranon, is the point of the elbow.","wiki":"Ulna"},"scaphoid":{"about":"The biggest bone in the first row of the wrist, on the thumb side; you can feel it in the hollow at the base of the thumb. It is the wrist bone most often broken, and it can be slow to heal.","wiki":"Scaphoid_bone"},"lunate":{"about":"A crescent-shaped wrist bone in the middle of the first row, between the scaphoid and the triquetrum. It is the wrist bone that most often dislocates.","wiki":"Lunate_bone"},"triquetrum":{"about":"A pyramid-shaped wrist bone on the little-finger side of the first row. The pisiform sits on its front, and it is the second most often broken wrist bone.","wiki":"Triquetral_bone"},"pisiform":{"about":"A pea-shaped wrist bone that sits on the front of the triquetrum, inside the tendon of the flexor carpi ulnaris. It is the bump at the heel of the hand on the little-finger side.","wiki":"Pisiform_bone"},"trapezium":{"about":"The wrist bone at the base of the thumb. Its saddle-shaped joint with the thumb's metacarpal lets the thumb swing across the palm to meet the fingertips.","wiki":"Trapezium_(bone)"},"trapezoid":{"about":"The smallest bone in the second row of the wrist, a little wedge between the trapezium and the capitate. The index finger's metacarpal stands on it.","wiki":"Trapezoid_bone"},"capitate":{"about":"The largest wrist bone, in the centre of the wrist. Its rounded head nests in the scaphoid and lunate, and the middle finger's metacarpal stands on it.","wiki":"Capitate_bone"},"hamate":{"about":"A wedge-shaped wrist bone on the little-finger side, known by the hook that juts from its palm side. The ring and little finger metacarpals sit on it.","wiki":"Hamate_bone"},"mc1":{"about":"The thumb's metacarpal, short and thick. It meets the trapezium at a saddle-shaped joint, which gives the thumb its wide range of movement.","wiki":"First_metacarpal_bone"},"mc2":{"about":"The index finger's metacarpal, the longest of the five, with the biggest base. Its base fits against the trapezoid, with the trapezium and capitate on either side.","wiki":"Second_metacarpal_bone"},"mc3":{"about":"The middle finger's metacarpal, a little shorter than the index finger's. A small styloid process on its base reaches up behind the capitate.","wiki":"Third_metacarpal_bone"},"mc4":{"about":"The ring finger's metacarpal, shorter and slimmer than the middle finger's. Its small base meets both the hamate and the capitate.","wiki":"Fourth_metacarpal_bone"},"mc5":{"about":"The little finger's metacarpal, along the outer edge of the palm. A break through its neck, often from a punch, is called a boxer's fracture.","wiki":"Fifth_metacarpal_bone"},"thumb_proximal":{"about":"The thumb's first phalanx. The thumb has two phalanges instead of three, so this bone runs from the knuckle to the thumb's only other joint.","wiki":"Phalanx_bone#Bone_anatomy"},"thumb_distal":{"about":"The tip bone of the thumb. Its flared tip supports the nail and pad, and the tendon of the long thumb flexor pulls on its base when you pinch or grip.","wiki":"Phalanx_bone#Distal_phalanx"},"index_proximal":{"about":"The first and longest phalanx of the index finger. Its hollowed base takes the rounded head of the second metacarpal to form the knuckle.","wiki":"Phalanx_bone#Bone_anatomy"},"index_middle":{"about":"The middle phalanx of the index finger, between its two finger joints. Its base has a central ridge that fits the grooved head of the phalanx before it, making a hinge.","wiki":"Phalanx_bone#Bone_anatomy"},"index_distal":{"about":"The fingertip bone of the index finger. Its flat tip spreads into a tuft that supports the fingertip pad and the nail.","wiki":"Phalanx_bone#Distal_phalanx"},"middle_proximal":{"about":"The first phalanx of the middle finger, the longest finger. Like every proximal phalanx, its base forms the knuckle joint with the head of a metacarpal.","wiki":"Phalanx_bone#Bone_anatomy"},"middle_middle":{"about":"The middle phalanx of the middle finger. Rough ridges along its sides anchor the sheath that keeps the flexor tendons close to the bone.","wiki":"Phalanx_bone#Bone_anatomy"},"middle_distal":{"about":"The fingertip bone of the middle finger, smaller than the bones before it, with a broad tuft under the nail and pad.","wiki":"Phalanx_bone#Distal_phalanx"},"ring_proximal":{"about":"The first phalanx of the ring finger. Its base meets the head of the fourth metacarpal at the knuckle, and its head forms the finger's middle joint.","wiki":"Phalanx_bone#Bone_anatomy"},"ring_middle":{"about":"The middle phalanx of the ring finger, flat on the palm side and rounded on the back, linking the finger's two hinge joints.","wiki":"Phalanx_bone#Bone_anatomy"},"ring_distal":{"about":"The fingertip bone of the ring finger. A rough, horseshoe-shaped area on its palm side supports the fleshy pad of the fingertip.","wiki":"Phalanx_bone#Distal_phalanx"},"little_proximal":{"about":"The first phalanx of the little finger, joined to the fifth metacarpal at the knuckle. It is the longest of the little finger's three bones.","wiki":"Phalanx_bone#Bone_anatomy"},"little_middle":{"about":"The middle phalanx of the little finger. Its base has two shallow hollows with a ridge between them that fit the head of the bone before it.","wiki":"Phalanx_bone#Bone_anatomy"},"little_distal":{"about":"The fingertip bone of the little finger: a tiny bone whose flattened tip supports the nail and the fingertip pad.","wiki":"Phalanx_bone#Distal_phalanx"},"hip":{"about":"Three bones, the ilium, ischium and pubis, fused into one by the end of puberty. Its deep cup, the acetabulum, holds the head of the femur, and with the sacrum the two hip bones form the pelvis.","wiki":"Hip_bone"},"femur":{"about":"The thigh bone, the longest and thickest bone in the body. Its ball-shaped head fits the hip socket, and its lower end forms the knee with the tibia and the kneecap.","wiki":"Femur"},"patella":{"about":"The kneecap, the largest sesamoid bone in the body, set in the tendon of the quadriceps. It shields the front of the knee and gives the thigh muscles more leverage to straighten the leg.","wiki":"Patella"},"tibia":{"about":"The shinbone: the larger, weight-bearing bone of the lower leg and the second-largest bone in the body. The knob on the inside of the ankle, the medial malleolus, is its lower end.","wiki":"Tibia"},"fibula":{"about":"The slender bone on the outer side of the lower leg. It carries almost none of the body's weight, but it anchors muscles and forms the knob on the outside of the ankle.","wiki":"Fibula"},"talus":{"about":"The ankle bone. It carries the whole weight of the body from the leg to the foot, sitting between the tibia and fibula above and the heel bone below. No muscles attach to it.","wiki":"Talus_bone"},"calcaneus":{"about":"The heel bone, the largest bone of the foot. The Achilles tendon attaches to its back, and it takes the first impact of each step when you walk.","wiki":"Calcaneus"},"navicular":{"about":"A boat-shaped bone on the inner side of the foot, between the talus and the three cuneiforms. The tibialis posterior tendon attaches to it and helps hold up the arch.","wiki":"Navicular_bone"},"cuboid":{"about":"A cube-like bone on the outer side of the foot, in front of the heel bone. The fourth and fifth metatarsals sit on it, and a groove underneath carries the fibularis longus tendon.","wiki":"Cuboid_bone"},"cuneiform_med":{"about":"The largest of the three wedge-shaped cuneiforms, on the inner side of the foot behind the big toe's metatarsal. The tibialis anterior and fibularis longus tendons attach to it.","wiki":"Cuneiform_bones#Structure"},"cuneiform_int":{"about":"The smallest cuneiform, a wedge with its thin edge pointing down, set between the other two. The base of the second metatarsal sits in front of it, locked in among all three.","wiki":"Cuneiform_bones#Structure"},"cuneiform_lat":{"about":"The middle-sized cuneiform, a wedge with its broad side up, between the intermediate cuneiform and the cuboid. The third metatarsal sits in front of it.","wiki":"Cuneiform_bones#Structure"},"mt1":{"about":"The big toe's metatarsal: the shortest of the five, yet much the thickest and strongest. Two small sesamoid bones, not counted among the 206, glide in grooves under its head.","wiki":"First_metatarsal_bone"},"mt2":{"about":"The longest metatarsal. Its base reaches back into a slot formed by the three cuneiforms, which holds it firmly in place.","wiki":"Second_metatarsal_bone"},"mt3":{"about":"The third metatarsal, second in length only to the second. Its base meets the lateral cuneiform, and its head carries the third toe.","wiki":"Third_metatarsal_bone"},"mt4":{"about":"The fourth metatarsal, a little smaller than the third. Its base meets the cuboid, and its head carries the fourth toe.","wiki":"Fourth_metatarsal_bone"},"mt5":{"about":"The little toe's metatarsal, along the outer edge of the foot. The bump on its base, the tuberosity, anchors the fibularis brevis tendon; a break a little further along is called a Jones fracture.","wiki":"Fifth_metatarsal_bone"},"bigtoe_proximal":{"about":"The big toe's first phalanx, short and stout. Like the thumb, the big toe has only two phalanges, so this bone runs from the ball of the foot to the toe's one joint.","wiki":"Phalanx_bone#Bone_anatomy"},"bigtoe_distal":{"about":"The tip bone of the big toe: broad, flat and much bigger than the tips of the other toes. It carries the toenail.","wiki":"Phalanx_bone#Bone_anatomy"},"toe2_proximal":{"about":"The first phalanx of the second toe. Toe phalanges are far shorter than finger ones, and the proximal ones are squeezed narrow from side to side.","wiki":"Phalanx_bone#Bone_anatomy"},"toe2_middle":{"about":"The middle phalanx of the second toe: very small and short, but a little broader than the bone before it.","wiki":"Phalanx_bone#Bone_anatomy"},"toe2_distal":{"about":"The tip bone of the second toe, flattened at the end where it carries the toenail.","wiki":"Phalanx_bone#Bone_anatomy"},"toe3_proximal":{"about":"The first phalanx of the third toe. Its base cups the head of the third metatarsal at the ball of the foot.","wiki":"Phalanx_bone#Bone_anatomy"},"toe3_middle":{"about":"The middle phalanx of the third toe, a short, stubby bone between the toe's two small joints.","wiki":"Phalanx_bone#Bone_anatomy"},"toe3_distal":{"about":"The tip bone of the third toe, a tiny bone that carries the toenail.","wiki":"Phalanx_bone#Bone_anatomy"},"toe4_proximal":{"about":"The first phalanx of the fourth toe, joined to the fourth metatarsal at the ball of the foot.","wiki":"Phalanx_bone#Bone_anatomy"},"toe4_middle":{"about":"The middle phalanx of the fourth toe: small and short, but broader than the phalanx behind it.","wiki":"Phalanx_bone#Bone_anatomy"},"toe4_distal":{"about":"The tip bone of the fourth toe, flattened where it supports the toenail.","wiki":"Phalanx_bone#Bone_anatomy"},"toe5_proximal":{"about":"The first phalanx of the little toe, joined to the fifth metatarsal at the outer edge of the ball of the foot.","wiki":"Phalanx_bone#Bone_anatomy"},"toe5_middle":{"about":"The middle phalanx of the little toe, a tiny bone. In many people it is fused with the tip bone into one.","wiki":"Phalanx_bone#Bone_anatomy"},"toe5_distal":{"about":"The tip bone of the little toe, one of the smallest bones in the foot. It is often fused with the middle phalanx.","wiki":"Phalanx_bone#Bone_anatomy"}}`)},zi=`https://en.wikipedia.org/wiki/`;function Bi(e){let t=Ri.bones[e.replace(/_[LR]$/,``)];if(!t)return null;let[n,r]=t.wiki.split(`#`),i=e=>e.replace(/_/g,` `);return{about:t.about,url:zi+t.wiki,title:r?`${i(n)}: ${i(r)}`:i(n)}}var Vi={note:`One entry per kind of muscle (left and right share one). 'about' is written for this app; it says what the muscle does (its attachments are listed in the panel above it) and is not quoted from the linked article. 'actions' lists its movements in anatomical terms. 'moves' has one entry per action: the movement the skeleton is shown making for it (an id from src/movements.js, with ':same' or ':opposite' after one of the midline that goes to a side: toward the muscle's own side or away from it), a list where the action names several, or null where it moves no bone. 'synergists' are the muscles that help it and 'antagonists' those that oppose it: a list, or lists by what they help or oppose it in, or a sentence where a list would mislead. An item is a kind of muscle by its id ("brachialis"), an id with a note after a colon and a space ("deltoid: back fibres"), or other words shown as they are, for a muscle the game does not have ("Tensor fasciae latae") or the same muscle on the other side. 'wiki' is the English Wikipedia article path, with a #section where one fits better: https://en.wikipedia.org/wiki/<wiki>. Check the entries and the links with: npm run links. 'heads' lists a muscle's heads, parts or bellies, each with a short note; a head's name matches the head of the muscle's ends, and 'part' names the source mesh a head was modelled as.`,muscles:JSON.parse(`{"masseter":{"about":"The main chewing muscle: thick and square, it bulges at the angle of the jaw when you clench your teeth, and closes the jaw with great force.","actions":["Elevates the mandible, closing the jaw","Its superficial part helps protrude the mandible"],"moves":["jaw.elevation",null],"synergists":{"closing the jaw":["temporalis","medial_pterygoid"],"protrusion":["lateral_pterygoid","medial_pterygoid"]},"antagonists":{"closing the jaw":["lateral_pterygoid","digastric","mylohyoid","geniohyoid"],"protrusion":["temporalis: back fibres"]},"wiki":"Masseter_muscle","heads":[{"name":"superficial part","note":"The larger, outer layer, running down and back from the front of the zygomatic arch to the angle of the jaw.","part":"Superficial part of masseter"},{"name":"deep part","note":"A smaller inner layer from the back of the arch, running almost straight down to the upper ramus.","part":"Deep part of masseter"}],"nerve":["Masseteric nerve, of the mandibular nerve (V3), trigeminal motor nucleus"]},"temporalis":{"about":"A fan-shaped muscle filling the temple. It closes the jaw, and its back fibres pull the jaw backward; you can feel it tighten above the ear when you bite.","actions":["Elevates the mandible, closing the jaw","Its back fibres retract the mandible, pulling the jaw back"],"moves":["jaw.elevation","jaw.retraction"],"synergists":{"closing the jaw":["masseter","medial_pterygoid"],"retraction":["masseter: deep part","digastric","geniohyoid"]},"antagonists":{"closing the jaw":["lateral_pterygoid","digastric","mylohyoid","geniohyoid"],"retraction":["lateral_pterygoid","medial_pterygoid","masseter: superficial part"]},"wiki":"Temporalis_muscle","nerve":["Deep temporal nerves, of the mandibular nerve (V3), trigeminal motor nucleus"]},"medial_pterygoid":{"about":"A thick muscle on the inner side of the jaw, mirroring the masseter outside it. It helps close the jaw and moves it from side to side when you grind food.","actions":["Elevates the mandible, closing the jaw","Helps protrude the mandible","One side alone swings the jaw toward the opposite side, for grinding"],"moves":["jaw.elevation","jaw.protrusion","jaw.swing:opposite"],"synergists":{"closing the jaw":["masseter","temporalis"],"protrusion and grinding":["lateral_pterygoid","masseter: superficial part"]},"antagonists":{"closing the jaw":["lateral_pterygoid","digastric","mylohyoid","geniohyoid"],"protrusion":["temporalis: back fibres"]},"wiki":"Medial_pterygoid_muscle","heads":[{"name":"deep head","note":"The larger head, from the medial surface of the lateral pterygoid plate."},{"name":"superficial head","note":"A small slip from the maxillary tuberosity."}],"nerve":["Nerve to medial pterygoid, of the mandibular nerve (V3), trigeminal motor nucleus"]},"lateral_pterygoid":{"about":"A short, two-headed muscle running forward from the jaw joint. It pulls the jaw forward and opens the mouth; one side at a time, it swings the jaw sideways.","actions":["Protrudes the mandible, pulling its head and the joint's disc forward","So helps open the jaw","One side alone swings the jaw toward the opposite side, for grinding"],"moves":["jaw.protrusion","jaw.depression","jaw.swing:opposite"],"synergists":{"protrusion and grinding":["medial_pterygoid","masseter: superficial part"],"opening the jaw":["digastric","mylohyoid","geniohyoid"]},"antagonists":{"protrusion":["temporalis: back fibres"],"opening the jaw":["masseter","temporalis","medial_pterygoid"]},"wiki":"Lateral_pterygoid_muscle","heads":[{"name":"upper head","note":"Also called the superior head. It arises from the greater wing of the sphenoid and pulls on the disc of the jaw joint."},{"name":"lower head","note":"Also called the inferior head. It arises from the lateral pterygoid plate and draws the jaw forward."}],"nerve":["Nerve to lateral pterygoid, of the mandibular nerve (V3), trigeminal motor nucleus"]},"digastric":{"about":"Two bellies joined by a tendon that slides through a sling on the hyoid bone. It opens the jaw, and lifts the hyoid when you swallow.","actions":["Depresses the mandible, opening the jaw, when the hyoid is held steady","Elevates the hyoid in swallowing when the jaw is held"],"moves":["jaw.depression","hyoid.elevation"],"synergists":{"opening the jaw":["lateral_pterygoid","mylohyoid","geniohyoid"],"raising the hyoid":["stylohyoid","mylohyoid","geniohyoid"]},"antagonists":{"opening the jaw":["masseter","temporalis","medial_pterygoid"],"raising the hyoid":["sternohyoid","omohyoid","thyrohyoid"]},"wiki":"Digastric_muscle","heads":[{"name":"anterior belly","note":"From the digastric fossa, behind the chin."},{"name":"posterior belly","note":"From the mastoid notch, longer than the anterior belly. The two meet at the intermediate tendon, held to the hyoid by a sling."}],"nerve":["Front belly: nerve to mylohyoid (V3), trigeminal motor nucleus","Back belly: facial nerve (VII), facial motor nucleus"]},"mylohyoid":{"about":"The thin sheet that forms the floor of the mouth, slung between the two sides of the jaw. It lifts the floor of the mouth and the tongue as you swallow.","actions":["Elevates the floor of the mouth and the hyoid in swallowing and speech","Helps depress the mandible when the hyoid is held steady"],"moves":["hyoid.elevation","jaw.depression"],"synergists":{"raising the hyoid":["digastric","stylohyoid","geniohyoid"],"opening the jaw":["lateral_pterygoid","digastric","geniohyoid"]},"antagonists":{"raising the hyoid":["sternohyoid","omohyoid","thyrohyoid"],"opening the jaw":["masseter","temporalis","medial_pterygoid"]},"wiki":"Mylohyoid_muscle","nerve":["Nerve to mylohyoid (V3), trigeminal motor nucleus"]},"geniohyoid":{"about":"A narrow strap just above the mylohyoid, from the inside of the chin to the hyoid bone. It draws the hyoid forward and up, widening the throat for swallowing.","actions":["Draws the hyoid up and forward in swallowing","Helps depress the mandible when the hyoid is held steady"],"moves":["hyoid.elevation_forward","jaw.depression"],"synergists":{"raising the hyoid":["digastric","stylohyoid","mylohyoid"],"opening the jaw":["lateral_pterygoid","digastric","mylohyoid"]},"antagonists":{"raising the hyoid":["sternohyoid","omohyoid","thyrohyoid"],"opening the jaw":["masseter","temporalis","medial_pterygoid"]},"wiki":"Geniohyoid_muscle","nerve":["C1, carried by the hypoglossal nerve, C1"]},"stylohyoid":{"about":"A slender muscle from the styloid process below the ear to the hyoid bone. It draws the hyoid up and back as swallowing begins.","actions":["Draws the hyoid up and back in swallowing"],"moves":["hyoid.elevation_back"],"synergists":["digastric","mylohyoid","geniohyoid"],"antagonists":["sternohyoid","omohyoid","thyrohyoid"],"wiki":"Stylohyoid_muscle","nerve":["Facial nerve (VII), facial motor nucleus"]},"sternohyoid":{"about":"A thin strap down the front of the neck, one of the infrahyoid or strap muscles. It pulls the hyoid bone back down after swallowing.","actions":["Depresses the hyoid after swallowing","Steadies the hyoid so the muscles above it can open the jaw"],"moves":["hyoid.depression",null],"synergists":["omohyoid","thyrohyoid","sternothyroid"],"antagonists":["digastric","stylohyoid","mylohyoid","geniohyoid"],"wiki":"Sternohyoid_muscle","nerve":["Ansa cervicalis, C1–C3"]},"sternothyroid":{"about":"A strap muscle lying beneath the sternohyoid. It pulls the larynx down, after it rises in swallowing or when you sing a low note.","actions":["Depresses the larynx (the thyroid cartilage) after swallowing"],"moves":["larynx.depression"],"synergists":["sternohyoid","omohyoid"],"antagonists":["thyrohyoid","digastric","stylohyoid","mylohyoid","geniohyoid"],"wiki":"Sternothyroid_muscle","nerve":["Ansa cervicalis, C1–C3"]},"thyrohyoid":{"about":"A short strap continuing the sternothyroid upward. It lowers the hyoid bone, or lifts the larynx toward it when the hyoid is held still.","actions":["Depresses the hyoid","Elevates the larynx toward the hyoid when the hyoid is held steady"],"moves":["hyoid.depression","larynx.elevation"],"synergists":{"lowering the hyoid":["sternohyoid","omohyoid"],"raising the larynx":["digastric","stylohyoid","mylohyoid","geniohyoid"]},"antagonists":{"lowering the hyoid":["digastric","stylohyoid","mylohyoid","geniohyoid"],"raising the larynx":["sternothyroid"]},"wiki":"Thyrohyoid_muscle","nerve":["C1, carried by the hypoglossal nerve, C1"]},"omohyoid":{"about":"A long strap with two bellies that crosses the neck from the shoulder blade to the hyoid, its middle tendon held down by a sling of fascia. It lowers the hyoid.","actions":["Depresses the hyoid and steadies it","Tightens the deep fascia of the neck"],"moves":["hyoid.depression",null],"synergists":["sternohyoid","thyrohyoid","sternothyroid"],"antagonists":["digastric","stylohyoid","mylohyoid","geniohyoid"],"wiki":"Omohyoid_muscle","heads":[{"name":"inferior belly","note":"From the superior border of the scapula, crossing the lower neck beneath the sternocleidomastoid."},{"name":"superior belly","note":"Runs up from the intermediate tendon to the body of the hyoid."}],"nerve":["Ansa cervicalis, C1–C3"]},"sternocleidomastoid":{"about":"The cord down the side of the neck. One alone turns the face to the other side and tilts the head to its own; the two together bend the neck forward.","actions":["One side: rotates the head, turning the face to the opposite side, and bends the neck to its own side","Both sides: flex the neck, drawing the head forward","Raises the sternum and clavicle in deep breathing in"],"moves":[["neck.rotation:opposite","neck.lateral:same"],"neck.flexion","ribs.elevation"],"synergists":{"flexing the neck":["longus_colli","longus_capitis","scalenus_anterior"],"bending the neck sideways":["scalenus_medius","splenius_capitis","levator_scapulae"],"turning the head":["Splenius capitis of the other side","Obliquus capitis inferior of the other side"],"deep breathing in":["scalenus_anterior","scalenus_medius","scalenus_posterior"]},"antagonists":{"flexing the neck":["semispinalis_capitis","splenius_capitis","trapezius: upper fibres"],"turning the head":["Sternocleidomastoid of the other side","splenius_capitis"]},"wiki":"Sternocleidomastoid_muscle","heads":[{"name":"sternal head","note":"A rounded tendon from the front of the manubrium."},{"name":"clavicular head","note":"A flat band from the medial third of the clavicle. The heads part low in the neck, leaving a small gap between them."}],"nerve":["Accessory nerve (XI), spinal accessory nucleus, C1–C5; feeling from C2–C3"]},"scalenus_anterior":{"about":"One of the scalene muscles at the side of the neck. It lifts the first rib in deep breathing and bends the neck to its side.","actions":["Elevates the first rib in breathing in","With the ribs fixed: flexes the neck and bends it to its own side"],"moves":["ribs.elevation",["neck.flexion","neck.lateral:same"]],"synergists":{"raising the ribs":["scalenus_medius","scalenus_posterior","external_intercostals","sternocleidomastoid"],"flexing the neck":["longus_colli","sternocleidomastoid"]},"antagonists":{"raising the ribs":["internal_intercostals","innermost_intercostals","transversus_thoracis"],"flexing the neck":["splenius_cervicis","semispinalis_cervicis","longissimus_cervicis"]},"wiki":"Scalene_muscles#Anterior_scalene","nerve":["Anterior rami of the cervical nerves, C4–C6"]},"scalenus_medius":{"about":"The largest and longest of the scalenes, behind the anterior scalene. It lifts the first rib in deep breathing and bends the neck to its side.","actions":["Elevates the first rib in breathing in","With the ribs fixed: bends the neck to its own side"],"moves":["ribs.elevation","neck.lateral:same"],"synergists":{"raising the ribs":["scalenus_anterior","scalenus_posterior","external_intercostals"],"bending the neck sideways":["scalenus_anterior","scalenus_posterior","sternocleidomastoid","levator_scapulae"]},"antagonists":{"raising the ribs":["internal_intercostals","innermost_intercostals","transversus_thoracis"],"bending the neck sideways":["The scalenes of the other side"]},"wiki":"Scalene_muscles#Middle_scalene","nerve":["Anterior rami of the cervical nerves, C3–C8"]},"scalenus_posterior":{"about":"The smallest and deepest scalene, and the only one that reaches the second rib. It lifts that rib in deep breathing and bends the neck to its side.","actions":["Elevates the second rib in breathing in","With the ribs fixed: bends the neck to its own side"],"moves":["ribs.elevation","neck.lateral:same"],"synergists":{"raising the ribs":["scalenus_anterior","scalenus_medius","external_intercostals"],"bending the neck sideways":["scalenus_anterior","scalenus_medius","levator_scapulae"]},"antagonists":{"raising the ribs":["internal_intercostals","innermost_intercostals","transversus_thoracis"],"bending the neck sideways":["The scalenes of the other side"]},"wiki":"Scalene_muscles#Posterior_scalene","nerve":["Anterior rami of the cervical nerves, C6–C8"]},"longus_colli":{"about":"A muscle lying on the front of the spine in the neck and upper chest. It bends the neck forward and holds it steady.","actions":["Flexes the neck","One side: helps bend the neck to its own side and rotate it"],"moves":["neck.flexion","neck.lateral:same"],"synergists":["longus_capitis","sternocleidomastoid","scalenus_anterior"],"antagonists":["splenius_cervicis","semispinalis_cervicis","longissimus_cervicis"],"wiki":"Longus_colli_muscle","heads":[{"name":"superior oblique part","note":"Runs up and in from the transverse processes of C3 to C5 to the anterior arch of the atlas.","part":"Superior oblique part of left longus colli"},{"name":"vertical part","note":"Runs from the bodies of the upper thoracic and lower cervical vertebrae to the bodies of C2 to C4.","part":"Vertical intermediate part of left longus colli"},{"name":"inferior oblique part","note":"Runs up and out from the bodies of T1 to T3 to the transverse processes of C5 and C6.","part":"Inferior oblique part of left longus colli"}],"nerve":["Anterior rami of the cervical nerves, C2–C6"]},"longus_capitis":{"about":"A muscle on the front of the upper neck vertebrae that reaches the base of the skull. It bends the head and neck forward.","actions":["Flexes the head and upper neck, as in nodding"],"moves":["head.flexion"],"synergists":["rectus_capitis_anterior","longus_colli","sternocleidomastoid"],"antagonists":["rectus_capitis_posterior_major","rectus_capitis_posterior_minor","obliquus_capitis_superior","semispinalis_capitis","splenius_capitis"],"wiki":"Longus_capitis_muscle","nerve":["Anterior rami of the cervical nerves, C1–C3"]},"rectus_capitis_anterior":{"about":"A short muscle between the front of the atlas and the base of the skull. It nods the head forward at the joint between skull and spine.","actions":["Flexes the head at the atlanto-occipital joint, as in nodding","Steadies that joint"],"moves":["head.flexion",null],"synergists":["longus_capitis","rectus_capitis_lateralis"],"antagonists":["rectus_capitis_posterior_major","rectus_capitis_posterior_minor","obliquus_capitis_superior"],"wiki":"Rectus_capitis_anterior_muscle","nerve":["Anterior rami of C1 and C2, C1–C2"]},"rectus_capitis_lateralis":{"about":"A small muscle from the side of the atlas to the base of the skull. It tilts the head toward its own shoulder.","actions":["Bends the head to its own side at the atlanto-occipital joint","Steadies that joint"],"moves":["head.lateral:same",null],"synergists":["obliquus_capitis_superior","rectus_capitis_anterior"],"antagonists":["Rectus capitis lateralis of the other side"],"wiki":"Rectus_capitis_lateralis_muscle","nerve":["Anterior rami of C1 and C2, C1–C2"]},"rectus_capitis_posterior_major":{"about":"One of the small suboccipital muscles under the back of the skull. It tips the head back and turns the face to its own side.","actions":["Extends the head","Rotates it, turning the face to its own side"],"moves":["head.extension","head.rotation:same"],"synergists":{"extending the head":["rectus_capitis_posterior_minor","obliquus_capitis_superior","semispinalis_capitis"],"turning the head":["obliquus_capitis_inferior","splenius_capitis"]},"antagonists":{"extending the head":["rectus_capitis_anterior","longus_capitis"],"turning the head":["sternocleidomastoid"]},"wiki":"Rectus_capitis_posterior_major_muscle","nerve":["Suboccipital nerve (posterior ramus of C1), C1"]},"rectus_capitis_posterior_minor":{"about":"The smallest suboccipital muscle, from the back of the atlas to the skull. It helps tip the head back and keeps the joint below the skull steady.","actions":["Extends the head at the atlanto-occipital joint","Senses the position of the head"],"moves":["head.extension",null],"synergists":["rectus_capitis_posterior_major","obliquus_capitis_superior","semispinalis_capitis"],"antagonists":["rectus_capitis_anterior","longus_capitis"],"wiki":"Rectus_capitis_posterior_minor_muscle","nerve":["Suboccipital nerve (posterior ramus of C1), C1"]},"obliquus_capitis_superior":{"about":"A suboccipital muscle running up and back from the atlas to the skull. It tips the head back and to its own side.","actions":["Extends the head","Bends it to its own side"],"moves":["head.extension","head.lateral:same"],"synergists":{"extending the head":["rectus_capitis_posterior_major","rectus_capitis_posterior_minor"],"bending the head sideways":["rectus_capitis_lateralis"]},"antagonists":{"extending the head":["rectus_capitis_anterior","longus_capitis"],"bending the head sideways":["Obliquus capitis superior of the other side"]},"wiki":"Obliquus_capitis_superior_muscle","nerve":["Suboccipital nerve (posterior ramus of C1), C1"]},"obliquus_capitis_inferior":{"about":"The largest suboccipital muscle, and the only one that never reaches the skull: it joins the axis to the atlas, and turns the atlas, and with it the head, to its own side.","actions":["Rotates the atlas on the axis, turning the face to its own side"],"moves":["head.rotation:same"],"synergists":["rectus_capitis_posterior_major","splenius_capitis","Sternocleidomastoid of the other side"],"antagonists":["Obliquus capitis inferior of the other side","sternocleidomastoid"],"wiki":"Obliquus_capitis_inferior_muscle","nerve":["Suboccipital nerve (posterior ramus of C1), C1"]},"splenius_capitis":{"about":"A broad strap at the back of the neck, under the trapezius. The pair together tip the head back; one alone turns the face to its own side.","actions":["Both sides: extend the head and neck","One side: rotates the head, turning the face to its own side, and bends it to that side"],"moves":["neck.extension",["neck.rotation:same","neck.lateral:same"]],"synergists":{"extending the head":["semispinalis_capitis","longissimus_capitis","splenius_cervicis","trapezius: upper fibres"],"turning the head":["obliquus_capitis_inferior","rectus_capitis_posterior_major","Sternocleidomastoid of the other side"]},"antagonists":{"extending the head":["longus_capitis","rectus_capitis_anterior","sternocleidomastoid"],"turning the head":["sternocleidomastoid","Splenius capitis of the other side"]},"wiki":"Splenius_capitis_muscle","nerve":["Posterior rami of the middle cervical nerves, C3–C4"]},"splenius_cervicis":{"about":"A narrow strap below and beside the splenius capitis that pulls on the upper neck vertebrae. It straightens the neck and turns it to its own side.","actions":["Both sides: extend the neck","One side: bends the neck to its own side and rotates it to that side"],"moves":["neck.extension",["neck.lateral:same","neck.rotation:same"]],"synergists":{"extending the neck":["splenius_capitis","semispinalis_cervicis","longissimus_cervicis"],"turning the neck":["splenius_capitis","levator_scapulae"]},"antagonists":{"extending the neck":["longus_colli","sternocleidomastoid","scalenus_anterior"],"turning the neck":["Splenius cervicis of the other side","sternocleidomastoid"]},"wiki":"Splenius_cervicis_muscle","nerve":["Posterior rami of the lower cervical nerves, C5–C7"]},"trapezius":{"about":"The large, flat muscle of the upper back and neck. Its upper fibres shrug the shoulders, its middle fibres draw the shoulder blades together, and its lower fibres pull them down.","actions":["Upper fibres: elevate the scapula; with the scapula held, extend the head and neck and bend them to their own side","Middle fibres: retract the scapula, drawing it toward the spine","Lower fibres: depress the scapula","Upper and lower fibres together: rotate the scapula upward, so the arm can rise overhead"],"moves":[["scapula.elevation","neck.extension","neck.lateral:same"],"scapula.retraction","scapula.depression","scapula.upward_rotation"],"synergists":{"elevation":["levator_scapulae","rhomboid_major","rhomboid_minor"],"retraction":["rhomboid_major","rhomboid_minor"],"depression":["pectoralis_minor","latissimus_dorsi","serratus_anterior: lower fibres"],"upward rotation":["serratus_anterior"]},"antagonists":{"elevation":["pectoralis_minor","latissimus_dorsi","serratus_anterior: lower fibres"],"retraction":["serratus_anterior","pectoralis_minor","pectoralis_major"],"depression":["levator_scapulae","rhomboid_major","rhomboid_minor"],"upward rotation":["levator_scapulae","rhomboid_major","rhomboid_minor","pectoralis_minor"]},"wiki":"Trapezius","heads":[{"name":"upper part","note":"The descending part, from the skull and the nuchal ligament down to the clavicle. It lifts the shoulder blade, as in a shrug."},{"name":"middle part","note":"The transverse part, from C7 to T3 across to the acromion and the spine of the scapula. It draws the shoulder blades together."},{"name":"lower part","note":"The ascending part, from T4 to T12 up to the root of the spine of the scapula. It draws the shoulder blade down."}],"nerve":["Accessory nerve (XI), spinal accessory nucleus; feeling from C3–C4"]},"latissimus_dorsi":{"about":"The broadest muscle of the back, sweeping from the lower spine and pelvis to the upper arm. It pulls the arm down and back, as in a pull-up or a swimming stroke.","actions":["Extends the arm at the shoulder","Adducts it","Rotates it medially","With the arms fixed overhead: pulls the trunk up toward them, as in climbing"],"moves":["shoulder.extension","shoulder.adduction","shoulder.medial_rotation",null],"synergists":{"extension":["teres_major","deltoid: back fibres","triceps_brachii: long head"],"adduction":["pectoralis_major","teres_major","coracobrachialis"],"medial rotation":["subscapularis","pectoralis_major","teres_major"]},"antagonists":{"extension":["deltoid: front fibres","pectoralis_major: clavicular head","coracobrachialis","biceps_brachii"],"adduction":["deltoid: middle fibres","supraspinatus"],"medial rotation":["infraspinatus","teres_minor","deltoid: back fibres"]},"wiki":"Latissimus_dorsi_muscle","nerve":["Thoracodorsal nerve, C6–C8"]},"rhomboid_major":{"about":"A flat muscle between the spine and the shoulder blade, under the trapezius. It draws the shoulder blade toward the spine and holds it flat against the ribs.","actions":["Retracts the scapula, drawing it toward the spine","Elevates it","Rotates it downward, so the socket tips down","Holds its inner border against the chest wall"],"moves":["scapula.retraction","scapula.elevation","scapula.downward_rotation",null],"synergists":{"retraction":["rhomboid_minor","trapezius: middle fibres"],"elevation":["levator_scapulae","rhomboid_minor","trapezius: upper fibres"],"downward rotation":["levator_scapulae","rhomboid_minor","pectoralis_minor"]},"antagonists":{"retraction":["serratus_anterior","pectoralis_minor"],"elevation":["trapezius: lower fibres","pectoralis_minor","latissimus_dorsi"],"downward rotation":["serratus_anterior","trapezius: upper and lower fibres"]},"wiki":"Rhomboid_major_muscle","nerve":["Dorsal scapular nerve, C4–C5"]},"rhomboid_minor":{"about":"The smaller rhomboid, just above the rhomboid major. The two work together to draw the shoulder blade toward the spine.","actions":["Retracts the scapula, drawing it toward the spine","Elevates it","Rotates it downward, so the socket tips down","Holds its inner border against the chest wall"],"moves":["scapula.retraction","scapula.elevation","scapula.downward_rotation",null],"synergists":{"retraction":["rhomboid_major","trapezius: middle fibres"],"elevation":["levator_scapulae","rhomboid_major","trapezius: upper fibres"],"downward rotation":["levator_scapulae","rhomboid_major","pectoralis_minor"]},"antagonists":{"retraction":["serratus_anterior","pectoralis_minor"],"elevation":["trapezius: lower fibres","pectoralis_minor","latissimus_dorsi"],"downward rotation":["serratus_anterior","trapezius: upper and lower fibres"]},"wiki":"Rhomboid_minor_muscle","nerve":["Dorsal scapular nerve, C4–C5"]},"levator_scapulae":{"about":"A strap at the back and side of the neck. As its name says, it lifts the shoulder blade; with the shoulder held still it bends the neck to its side.","actions":["Elevates the scapula","Rotates it downward, so the socket tips down","With the scapula held: bends the neck to its own side and rotates it to that side"],"moves":["scapula.elevation","scapula.downward_rotation",["neck.lateral:same","neck.rotation:same"]],"synergists":{"elevation":["trapezius: upper fibres","rhomboid_major","rhomboid_minor"],"downward rotation":["rhomboid_major","rhomboid_minor","pectoralis_minor"],"bending the neck sideways":["scalenus_medius","splenius_cervicis","sternocleidomastoid"]},"antagonists":{"elevation":["trapezius: lower fibres","pectoralis_minor","latissimus_dorsi"],"downward rotation":["serratus_anterior","trapezius: upper and lower fibres"],"bending the neck sideways":["Levator scapulae and the scalenes of the other side"]},"wiki":"Levator_scapulae_muscle","nerve":["Dorsal scapular nerve, and C3-C4, C3–C5"]},"serratus_posterior_superior":{"about":"A thin, saw-toothed muscle of the upper back, under the rhomboids. It is thought to lift the upper ribs slightly in breathing.","actions":["Elevates ribs 2 to 5; thought to help breathing in"],"moves":["ribs.elevation"],"synergists":["external_intercostals","levatores_costarum","scalenus_anterior","scalenus_medius","scalenus_posterior"],"antagonists":["serratus_posterior_inferior","internal_intercostals","innermost_intercostals","transversus_thoracis"],"wiki":"Serratus_posterior_superior_muscle","nerve":["Intercostal nerves 2 to 5, T2–T5"]},"serratus_posterior_inferior":{"about":"A thin sheet over the lower back that pulls the lowest four ribs down and back, holding them against the pull of the diaphragm.","actions":["Draws ribs 9 to 12 down and back; thought to help forced breathing out"],"moves":["ribs.depression"],"synergists":["internal_intercostals","quadratus_lumborum: holds the 12th rib down"],"antagonists":["serratus_posterior_superior","external_intercostals","levatores_costarum"],"wiki":"Serratus_posterior_inferior_muscle","nerve":["Intercostal nerves 9 to 11 and the subcostal nerve, T9–T12"]},"iliocostalis_lumborum":{"about":"The lowest part of the iliocostalis, the outermost of the three columns of the erector spinae. It straightens the lower back and bends it to its side.","actions":["Both sides: extend the lower back","One side: bends the trunk to its own side","Depresses the lower ribs"],"moves":["trunk.extension","trunk.lateral:same","ribs.depression"],"synergists":{"extension":["longissimus_thoracis","spinalis_thoracis","multifidus","quadratus_lumborum"],"bending sideways":["quadratus_lumborum","external_oblique","internal_oblique","longissimus_thoracis"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"bending sideways":["The erector spinae and the obliques of the other side"]},"wiki":"Iliocostalis","nerve":["Posterior rami of the spinal nerves, lumbar"]},"iliocostalis_thoracis":{"about":"The middle part of the iliocostalis, linking rib to rib up the back. It helps hold the spine upright and bend it to the side.","actions":["Both sides: extend the upper back","One side: bends it to its own side"],"moves":["trunk.extension","trunk.lateral:same"],"synergists":{"extension":["longissimus_thoracis","spinalis_thoracis","semispinalis_thoracis","multifidus"],"bending sideways":["iliocostalis_lumborum","longissimus_thoracis","quadratus_lumborum"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"bending sideways":["The erector spinae and the obliques of the other side"]},"wiki":"Iliocostalis","nerve":["Posterior rami of the spinal nerves, thoracic"]},"iliocostalis_cervicis":{"about":"The top part of the iliocostalis, from the upper ribs to the neck vertebrae. It straightens the neck and bends it to its side.","actions":["Both sides: extend the neck","One side: bends it to its own side"],"moves":["neck.extension","neck.lateral:same"],"synergists":{"extension":["splenius_cervicis","semispinalis_cervicis","longissimus_cervicis"],"bending sideways":["scalenus_medius","levator_scapulae","splenius_cervicis"]},"antagonists":{"extension":["longus_colli","sternocleidomastoid","scalenus_anterior"],"bending sideways":["The same muscles on the other side"]},"wiki":"Iliocostalis","nerve":["Posterior rami of the spinal nerves, cervical and upper thoracic"]},"longissimus_thoracis":{"about":"The longest and largest part of the erector spinae, beside the spine from the pelvis to the upper back. It straightens the back and holds it upright.","actions":["Both sides: extend the spine","One side: bends the trunk to its own side"],"moves":["trunk.extension","trunk.lateral:same"],"synergists":{"extension":["iliocostalis_lumborum","iliocostalis_thoracis","spinalis_thoracis","multifidus"],"bending sideways":["iliocostalis_lumborum","quadratus_lumborum","external_oblique","internal_oblique"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"bending sideways":["The erector spinae and the obliques of the other side"]},"wiki":"Longissimus","nerve":["Posterior rami of the spinal nerves, thoracic and lumbar"]},"longissimus_cervicis":{"about":"The neck part of the longissimus, from the upper chest vertebrae to the neck. It straightens the neck and bends it to its side.","actions":["Both sides: extend the neck","One side: bends it to its own side"],"moves":["neck.extension","neck.lateral:same"],"synergists":{"extension":["splenius_cervicis","semispinalis_cervicis","iliocostalis_cervicis"],"bending sideways":["iliocostalis_cervicis","scalenus_medius","levator_scapulae"]},"antagonists":{"extension":["longus_colli","sternocleidomastoid","scalenus_anterior"],"bending sideways":["The same muscles on the other side"]},"wiki":"Longissimus","nerve":["Posterior rami of the spinal nerves, cervical and upper thoracic"]},"longissimus_capitis":{"about":"The part of the longissimus that reaches the skull, just behind the ear. It tips the head back and turns the face to its own side.","actions":["Both sides: extend the head","One side: bends the head to its own side and rotates it, turning the face to that side"],"moves":["neck.extension",["neck.lateral:same","neck.rotation:same"]],"synergists":{"extending the head":["semispinalis_capitis","splenius_capitis","trapezius: upper fibres"],"turning the head":["splenius_capitis","obliquus_capitis_inferior"]},"antagonists":{"extending the head":["longus_capitis","rectus_capitis_anterior","sternocleidomastoid"],"turning the head":["sternocleidomastoid","Longissimus capitis of the other side"]},"wiki":"Longissimus","nerve":["Posterior rami of the spinal nerves, cervical"]},"spinalis_thoracis":{"about":"The innermost column of the erector spinae, linking the spinous processes of the lower and upper back. It straightens the spine.","actions":["Extends the upper back"],"moves":["trunk.extension"],"synergists":["longissimus_thoracis","iliocostalis_thoracis","semispinalis_thoracis","multifidus"],"antagonists":["rectus_abdominis","external_oblique","internal_oblique"],"wiki":"Spinalis","nerve":["Posterior rami of the spinal nerves, thoracic"]},"spinalis_cervicis":{"about":"The neck part of the spinalis: small, and in some people missing. It helps straighten the neck.","actions":["Extends the neck"],"moves":["neck.extension"],"synergists":["splenius_cervicis","semispinalis_cervicis","longissimus_cervicis","interspinales_cervicis"],"antagonists":["longus_colli","sternocleidomastoid","scalenus_anterior"],"wiki":"Spinalis","nerve":["Posterior rami of the spinal nerves, cervical"]},"semispinalis_capitis":{"about":"A thick muscle beneath the splenius at the back of the neck, reaching the skull. It is the main muscle that pulls the head back.","actions":["Both sides: extend the head and neck","One side: bends the head to its own side and rotates it toward the opposite side"],"moves":["neck.extension",["neck.lateral:same","neck.rotation:opposite"]],"synergists":["splenius_capitis","longissimus_capitis","trapezius: upper fibres","rectus_capitis_posterior_major"],"antagonists":["longus_capitis","rectus_capitis_anterior","sternocleidomastoid"],"wiki":"Semispinalis_muscles","nerve":["Posterior rami of the spinal nerves, with the greater occipital nerve (C2), cervical"]},"semispinalis_cervicis":{"about":"The neck part of the semispinalis, deep at the back of the neck. It straightens the neck and turns it toward the other side.","actions":["Both sides: extend the neck","One side: rotates the neck toward the opposite side"],"moves":["neck.extension","neck.rotation:opposite"],"synergists":{"extension":["semispinalis_capitis","splenius_cervicis","longissimus_cervicis","multifidus"],"rotation":["multifidus","rotatores_cervicis","sternocleidomastoid"]},"antagonists":{"extension":["longus_colli","sternocleidomastoid","scalenus_anterior"],"rotation":["splenius_cervicis","Semispinalis cervicis of the other side"]},"wiki":"Semispinalis_muscles","nerve":["Posterior rami of the spinal nerves, cervical"]},"semispinalis_thoracis":{"about":"The chest part of the semispinalis, each bundle spanning four to six vertebrae. It straightens the upper back and turns it toward the other side.","actions":["Both sides: extend the upper back","One side: rotates the trunk toward the opposite side"],"moves":["trunk.extension","trunk.rotation:opposite"],"synergists":{"extension":["spinalis_thoracis","longissimus_thoracis","iliocostalis_thoracis","multifidus"],"rotation":["multifidus","rotatores_thoracis","external_oblique"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"rotation":["internal_oblique","Semispinalis thoracis of the other side"]},"wiki":"Semispinalis_muscles","nerve":["Posterior rami of the spinal nerves, thoracic"]},"multifidus":{"about":"Many short bundles packed along the spine, thickest in the lower back. Each spans two to four vertebrae and steadies them as the spine moves.","actions":["Steadies each vertebra on the next as the spine moves","Both sides: extend the spine","One side: rotates the spine toward the opposite side"],"moves":[null,"trunk.extension","trunk.rotation:opposite"],"synergists":{"steadying the spine":["transversus_abdominis","rotatores_lumborum","interspinales_lumborum"],"extension":["longissimus_thoracis","iliocostalis_lumborum","semispinalis_thoracis"],"rotation":["rotatores_thoracis","semispinalis_thoracis","external_oblique"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"rotation":["internal_oblique","Multifidus of the other side"]},"wiki":"Multifidus_muscle","heads":[{"name":"cervical part","note":"In the neck, from the articular processes of C4 to C7.","part":"Multifidus colli muscle"},{"name":"thoracic part","note":"In the upper back, from the transverse processes of the thoracic vertebrae.","part":"Multifidus thoracis muscle"},{"name":"lumbar part","note":"The thickest part, in the lower back, from the sacrum and the mammillary processes of the lumbar vertebrae.","part":"Multifidus lumborum muscle"}],"nerve":["Posterior rami of the spinal nerves, each level it spans"]},"rotatores_cervicis":{"about":"Tiny muscles in the deepest layer of the back of the neck, each joining a vertebra to the one or two above. They steady the spine and sense how it is placed.","actions":["Steady neighbouring vertebrae of the neck on one another and sense their position","Help rotate the neck toward the opposite side"],"moves":[null,"neck.rotation:opposite"],"synergists":["multifidus","semispinalis_cervicis"],"antagonists":["Rotatores cervicis of the other side","splenius_cervicis"],"wiki":"Rotatores_muscles","nerve":["Posterior rami of the spinal nerves, cervical"]},"rotatores_thoracis":{"about":"The best developed rotatores: small muscles joining each chest vertebra to the one or two above. They steady the spine and help turn it.","actions":["Steady neighbouring thoracic vertebrae on one another and sense their position","Help rotate the trunk toward the opposite side"],"moves":[null,"trunk.rotation:opposite"],"synergists":["multifidus","semispinalis_thoracis","external_oblique"],"antagonists":["Rotatores thoracis of the other side","internal_oblique"],"wiki":"Rotatores_muscles","nerve":["Posterior rami of the spinal nerves, thoracic"]},"rotatores_lumborum":{"about":"Small, irregular rotatores of the lower back, joining vertebra to vertebra. They help steady the lumbar spine.","actions":["Steady neighbouring lumbar vertebrae on one another and sense their position","Help rotate the lower back toward the opposite side"],"moves":[null,"trunk.rotation:opposite"],"synergists":["multifidus"],"antagonists":["Rotatores lumborum of the other side"],"wiki":"Rotatores_muscles","nerve":["Posterior rami of the spinal nerves, lumbar"]},"interspinales_cervicis":{"about":"Short pairs of muscles between the spinous processes of neighbouring neck vertebrae. They help straighten the neck.","actions":["Help extend the neck, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["neck.extension",null],"synergists":["semispinalis_cervicis","spinalis_cervicis","multifidus"],"antagonists":["longus_colli"],"wiki":"Interspinales_muscles","nerve":["Posterior rami of the spinal nerves, cervical"]},"interspinales_thoracis":{"about":"Small muscles between the spinous processes at the top and bottom of the chest spine (most of its length has none). They help hold the spine straight.","actions":["Help extend the spine, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["trunk.extension",null],"synergists":["spinalis_thoracis","multifidus"],"antagonists":["rectus_abdominis"],"wiki":"Interspinales_muscles","nerve":["Posterior rami of the spinal nerves, thoracic"]},"interspinales_lumborum":{"about":"Short muscles between the spinous processes of the lumbar vertebrae. They help straighten the lower back.","actions":["Help extend the lower back, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["trunk.extension",null],"synergists":["multifidus","longissimus_thoracis","iliocostalis_lumborum"],"antagonists":["rectus_abdominis","psoas_major"],"wiki":"Interspinales_muscles","nerve":["Posterior rami of the spinal nerves, lumbar"]},"intertransversarii_cervicis":{"about":"Small slips between the transverse processes of neighbouring neck vertebrae. They bend the neck to the side.","actions":["Help bend the neck to their own side, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["neck.lateral:same",null],"synergists":["scalenus_anterior","scalenus_medius","scalenus_posterior"],"antagonists":["Intertransversarii cervicis of the other side"],"wiki":"Intertransversarii","heads":[{"name":"anterior set","note":"Between the anterior tubercles of neighbouring transverse processes.","part":"Set of anterior cervical intertransversarii"},{"name":"posterior set","note":"Between the posterior tubercles.","part":"Set of posterior cervical intertransversarii"}],"nerve":["Anterior and posterior rami of the cervical nerves, cervical"]},"intertransversarii_lumborum":{"about":"Small muscles between the transverse processes of the lumbar vertebrae. They help bend the lower back to the side.","actions":["Help bend the lower back to their own side, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["trunk.lateral:same",null],"synergists":["quadratus_lumborum","iliocostalis_lumborum"],"antagonists":["Intertransversarii lumborum of the other side"],"wiki":"Intertransversarii","heads":[{"name":"lateral set","note":"Between neighbouring transverse processes.","part":"Lateral lumbar intertransversarius"},{"name":"medial set","note":"Between the accessory process of one vertebra and the mammillary process of the next.","part":"Medial lumbar intertransversarius"}],"nerve":["Anterior and posterior rami of the lumbar nerves, lumbar"]},"levatores_costarum":{"about":"Twelve small muscles on each side, each running from a vertebra's transverse process to the rib below it. They lift the ribs slightly.","actions":["Elevate the ribs, helping breathing in"],"moves":["ribs.elevation"],"synergists":["external_intercostals","serratus_posterior_superior","scalenus_anterior","scalenus_medius","scalenus_posterior"],"antagonists":["internal_intercostals","innermost_intercostals","transversus_thoracis","serratus_posterior_inferior"],"wiki":"Levatores_costarum_muscles","heads":[{"name":"short levatores","note":"The levatores costarum breves, each to the rib just below its vertebra.","part":"Set of right levatores costarum breves"},{"name":"long levatores","note":"The levatores costarum longi, lower down, each skipping a rib to the second rib below.","part":"Set of right levatores costarum longi"}],"nerve":["Posterior rami of the spinal nerves, C8–T11"]},"quadratus_lumborum":{"about":"A deep, flat muscle of the lower back, between the pelvis and the lowest rib. It bends the trunk to the side, hitches up the hip, and holds the twelfth rib in breathing.","actions":["One side: bends the trunk to its own side, or hitches the hip up on that side","Both sides: extend the lower back and steady it","Holds the 12th rib down as the diaphragm contracts"],"moves":["trunk.lateral:same","trunk.extension",null],"synergists":{"bending sideways":["iliocostalis_lumborum","external_oblique","internal_oblique"],"extension":["iliocostalis_lumborum","longissimus_thoracis","multifidus"],"holding the 12th rib":["serratus_posterior_inferior"]},"antagonists":{"bending sideways":["Quadratus lumborum of the other side"],"extension":["rectus_abdominis","external_oblique","internal_oblique"]},"wiki":"Quadratus_lumborum_muscle","nerve":["Subcostal nerve and anterior rami of L1 to L4, T12–L4"]},"pectoralis_major":{"about":"The large fan-shaped muscle of the chest. It pulls the arm across the body and turns it inward, and its upper, clavicular part helps raise the arm forward.","actions":["Adducts the arm and rotates it medially","Clavicular head: flexes the arm","Sternocostal head: extends the arm from a flexed position, bringing it back down","Draws the arm across the chest (horizontal adduction)"],"moves":[["shoulder.adduction","shoulder.medial_rotation"],null,"shoulder.lowering","shoulder.horizontal_adduction"],"synergists":{"adduction":["latissimus_dorsi","teres_major","coracobrachialis"],"medial rotation":["subscapularis","latissimus_dorsi","teres_major","deltoid: front fibres"],"flexion":["deltoid: front fibres","coracobrachialis","biceps_brachii"],"horizontal adduction":["deltoid: front fibres","coracobrachialis"]},"antagonists":{"adduction":["deltoid: middle fibres","supraspinatus"],"medial rotation":["infraspinatus","teres_minor","deltoid: back fibres"],"flexion":["latissimus_dorsi","teres_major","deltoid: back fibres"],"horizontal adduction":["deltoid: back fibres","infraspinatus","teres_minor"]},"wiki":"Pectoralis_major","heads":[{"name":"clavicular head","note":"From the medial half of the clavicle. It helps raise the arm forward."},{"name":"sternocostal head","note":"The largest part, from the sternum and the upper six costal cartilages. It brings the raised arm down and across."},{"name":"abdominal part","note":"A small slip from the sheath of rectus abdominis. The parts twist as they converge, so the lowest fibres end highest on the humerus."}],"nerve":["Lateral and medial pectoral nerves, C5–T1"]},"pectoralis_minor":{"about":"A thin, triangular muscle beneath the pectoralis major. It pulls the shoulder blade forward and down, and can lift the ribs in forced breathing.","actions":["Protracts the scapula, drawing it forward round the chest","Depresses it","Rotates it downward, so the socket tips down","With the scapula held: elevates ribs 3 to 5 in deep breathing in"],"moves":["scapula.protraction","scapula.depression","scapula.downward_rotation","ribs.elevation"],"synergists":{"protraction":["serratus_anterior"],"depression":["trapezius: lower fibres","latissimus_dorsi","subclavius"],"downward rotation":["rhomboid_major","rhomboid_minor","levator_scapulae"],"raising the ribs":["external_intercostals","scalenus_anterior","scalenus_medius","scalenus_posterior"]},"antagonists":{"protraction":["trapezius: middle fibres","rhomboid_major","rhomboid_minor"],"depression":["trapezius: upper fibres","levator_scapulae"],"downward rotation":["serratus_anterior","trapezius: upper and lower fibres"]},"wiki":"Pectoralis_minor","nerve":["Medial pectoral nerve, C8–T1"]},"subclavius":{"about":"A small muscle tucked under the collarbone. It holds the collarbone steady against the breastbone as the shoulder moves.","actions":["Depresses the clavicle and draws it forward","Steadies the sternoclavicular joint as the shoulder moves"],"moves":["clavicle.depression",null],"synergists":["pectoralis_minor"],"antagonists":["trapezius: upper fibres","sternocleidomastoid: clavicular head"],"wiki":"Subclavius_muscle","nerve":["Nerve to subclavius, C5–C6"]},"serratus_anterior":{"about":"A saw-toothed sheet on the side of the chest that wraps around to the shoulder blade. It slides the shoulder blade forward around the ribs, as in a punch, and helps raise the arm overhead.","actions":["Protracts the scapula, drawing it forward round the chest, as in reaching and punching","Rotates it upward, so the arm can rise overhead","Holds its inner border against the chest wall"],"moves":["scapula.protraction","scapula.upward_rotation",null],"synergists":{"protraction":["pectoralis_minor","pectoralis_major"],"upward rotation":["trapezius: upper and lower fibres"]},"antagonists":{"protraction":["rhomboid_major","rhomboid_minor","trapezius: middle fibres"],"upward rotation":["levator_scapulae","rhomboid_major","rhomboid_minor","pectoralis_minor"]},"wiki":"Serratus_anterior_muscle","nerve":["Long thoracic nerve, C5–C7"]},"external_intercostals":{"about":"The outer layer of muscle between the ribs, its fibres running down and forward. They lift the ribs as you breathe in.","actions":["Elevate the ribs in breathing in","Stiffen the spaces between the ribs"],"moves":["ribs.elevation",null],"synergists":["diaphragm","levatores_costarum","scalenus_anterior","scalenus_medius","scalenus_posterior"],"antagonists":["internal_intercostals","innermost_intercostals","transversus_thoracis"],"wiki":"External_intercostal_muscles","nerve":["Intercostal nerves, T1–T11"]},"internal_intercostals":{"about":"The middle layer of muscle between the ribs, at right angles to the outer one. They pull the ribs down when you breathe out hard.","actions":["Depress the ribs in forced breathing out","Their front parts, between the costal cartilages, help elevate the ribs","Stiffen the spaces between the ribs"],"moves":["ribs.depression","ribs.elevation",null],"synergists":["innermost_intercostals","transversus_thoracis","rectus_abdominis","external_oblique","internal_oblique"],"antagonists":["external_intercostals","diaphragm","scalenus_anterior","scalenus_medius","scalenus_posterior"],"wiki":"Internal_intercostal_muscles","nerve":["Intercostal nerves, T1–T11"]},"innermost_intercostals":{"about":"The deepest and thinnest layer between the ribs, clearest at the sides of the chest. They work with the internal intercostals.","actions":["Depress the ribs in forced breathing out, with the internal intercostals"],"moves":["ribs.depression"],"synergists":["internal_intercostals","transversus_thoracis"],"antagonists":["external_intercostals","diaphragm"],"wiki":"Innermost_intercostal_muscle","nerve":["Intercostal nerves, T1–T11"]},"transversus_thoracis":{"about":"A thin sheet on the inside of the front of the chest, fanning from the breastbone to the costal cartilages. It draws the ribs down a little as you breathe out.","actions":["Depresses the costal cartilages in forced breathing out"],"moves":["ribs.depression"],"synergists":["internal_intercostals","innermost_intercostals"],"antagonists":["external_intercostals","diaphragm"],"wiki":"Transversus_thoracis_muscle","nerve":["Intercostal nerves 2 to 6, T2–T6"]},"diaphragm":{"about":"The dome of muscle between the chest and the belly, and the main muscle of breathing. As it contracts it flattens, drawing air into the lungs.","actions":["Its dome flattens and descends, drawing air into the lungs: the main muscle of breathing in","Raises the pressure in the belly, for straining, coughing and lifting"],"moves":["ribs.elevation",null],"synergists":{"breathing in":["external_intercostals","scalenus_anterior","scalenus_medius","scalenus_posterior","sternocleidomastoid: deep breathing"],"raising the pressure in the belly":["transversus_abdominis","internal_oblique","external_oblique","rectus_abdominis"]},"antagonists":{"breathing in":["transversus_abdominis","internal_oblique","external_oblique","rectus_abdominis","internal_intercostals"]},"wiki":"Thoracic_diaphragm","heads":[{"name":"sternal part","note":"Two small slips from the back of the xiphoid process."},{"name":"costal part","note":"The largest part, from the inner surfaces of the lower six ribs and their cartilages on both sides."},{"name":"lumbar part","note":"From the upper lumbar vertebrae through the right and left crura. All three parts end in the central tendon at the top of the dome."}],"nerve":["Phrenic nerve, C3–C5"]},"rectus_abdominis":{"about":"The long strap down the front of the belly, crossed by bands of tendon into the 'six-pack'. It bends the trunk forward.","actions":["Flexes the trunk, bringing the ribs and the pelvis together","Tilts the pelvis backward","Compresses the belly, for forced breathing out and straining"],"moves":["trunk.flexion","pelvis.posterior_tilt",null],"synergists":{"flexing the trunk":["external_oblique","internal_oblique","psoas_major"],"compressing the belly":["transversus_abdominis","internal_oblique","external_oblique"]},"antagonists":{"flexing the trunk":["iliocostalis_lumborum","longissimus_thoracis","spinalis_thoracis","multifidus","quadratus_lumborum"],"compressing the belly":["diaphragm: when breathing out"]},"wiki":"Rectus_abdominis_muscle","nerve":["Thoraco-abdominal nerves (intercostals 7 to 11) and the subcostal nerve, T7–T12"]},"external_oblique":{"about":"The outermost and largest of the flat belly muscles, its fibres running down and forward like hands in pockets. It bends and twists the trunk and tightens the belly.","actions":["Both sides: flex the trunk and compress the belly","One side: bends the trunk to its own side and rotates it toward the opposite side"],"moves":["trunk.flexion",["trunk.lateral:same","trunk.rotation:opposite"]],"synergists":{"flexing the trunk":["rectus_abdominis","internal_oblique"],"bending sideways":["internal_oblique","quadratus_lumborum","iliocostalis_lumborum"],"rotation":["Internal oblique of the other side","multifidus"],"compressing the belly":["transversus_abdominis","internal_oblique","rectus_abdominis"]},"antagonists":{"flexing the trunk":["iliocostalis_lumborum","longissimus_thoracis","spinalis_thoracis","multifidus"],"bending sideways":["The obliques and quadratus lumborum of the other side"],"rotation":["internal_oblique","External oblique of the other side"]},"wiki":"Abdominal_external_oblique_muscle","nerve":["Thoraco-abdominal nerves (intercostals 7 to 11) and the subcostal nerve, T7–T12"]},"internal_oblique":{"about":"The middle layer of the side of the belly, its fibres at right angles to the external oblique's. It twists the trunk toward its own side and supports the belly.","actions":["Both sides: flex the trunk and compress the belly","One side: bends the trunk to its own side and rotates it to that side"],"moves":["trunk.flexion",["trunk.lateral:same","trunk.rotation:same"]],"synergists":{"flexing the trunk":["rectus_abdominis","external_oblique"],"bending sideways":["external_oblique","quadratus_lumborum","iliocostalis_lumborum"],"rotation":["External oblique of the other side"],"compressing the belly":["transversus_abdominis","external_oblique","rectus_abdominis"]},"antagonists":{"flexing the trunk":["iliocostalis_lumborum","longissimus_thoracis","spinalis_thoracis","multifidus"],"bending sideways":["The obliques and quadratus lumborum of the other side"],"rotation":["external_oblique","multifidus","Internal oblique of the other side"]},"wiki":"Abdominal_internal_oblique_muscle","nerve":["Thoraco-abdominal nerves, the subcostal, iliohypogastric and ilio-inguinal nerves, T7–L1"]},"transversus_abdominis":{"about":"The deepest of the flat belly muscles, its fibres running across like a belt. It tightens the belly wall and steadies the lower spine.","actions":["Compresses the belly like a corset, raising the pressure inside it","Steadies the lower back and pelvis before the limbs move","Helps forced breathing out"],"moves":[null,null,null],"synergists":{"compressing the belly":["internal_oblique","external_oblique","rectus_abdominis"],"steadying the spine":["multifidus","internal_oblique","pubococcygeus","iliococcygeus"]},"antagonists":{"compressing the belly":["diaphragm: when breathing out"]},"wiki":"Transverse_abdominal_muscle","nerve":["Thoraco-abdominal nerves, the subcostal, iliohypogastric and ilio-inguinal nerves, T7–L1"]},"coccygeus":{"about":"A small muscle at the back of the pelvic floor, from the spine of the ischium to the coccyx. It supports the pelvic organs and pulls the coccyx forward.","actions":["Supports the pelvic organs from behind","Draws the coccyx forward again after defecation and childbirth"],"moves":[null,null],"synergists":["iliococcygeus","pubococcygeus"],"antagonists":"None in the usual sense. The pelvic floor holds against the pressure that the diaphragm and the abdominal wall raise, and lets go for urine, stool and childbirth.","wiki":"Coccygeus_muscle","nerve":["Anterior rami of S4 and S5, S4–S5"]},"iliococcygeus":{"about":"The back part of the levator ani, a thin sheet in the floor of the pelvis. It supports the pelvic organs.","actions":["Supports the pelvic organs, holding them up as the pressure in the belly rises","Elevates the pelvic floor"],"moves":[null,null],"synergists":["pubococcygeus","coccygeus"],"antagonists":"None in the usual sense. The pelvic floor holds against the pressure that the diaphragm and the abdominal wall raise, and lets go for urine, stool and childbirth.","wiki":"Levator_ani#Iliococcygeus_muscle","nerve":["Nerve to levator ani, and the pudendal nerve, S3–S4"]},"pubococcygeus":{"about":"The main part of the levator ani, running back from the pubis toward the coccyx. It supports the pelvic organs and helps control the bladder and bowel.","actions":["Supports the pelvic organs","Elevates the pelvic floor and helps keep the urethra, the vagina and the anal canal closed","Relaxes to let urine and stool pass"],"moves":[null,null,null],"synergists":["iliococcygeus","coccygeus","transversus_abdominis"],"antagonists":"None in the usual sense. The pelvic floor holds against the pressure that the diaphragm and the abdominal wall raise, and lets go for urine, stool and childbirth.","wiki":"Levator_ani#Pubococcygeus_muscle","nerve":["Nerve to levator ani, and the pudendal nerve, S3–S4"]},"deltoid":{"about":"The rounded muscle that caps the shoulder. Its middle part raises the arm to the side, its front part lifts it forward, and its back part draws it back.","actions":["Middle fibres: abduct the arm, with supraspinatus, which helps start the movement","Front fibres: flex the arm and rotate it medially","Back fibres: extend the arm and rotate it laterally"],"moves":["shoulder.abduction",["shoulder.flexion","shoulder.medial_rotation"],["shoulder.extension","shoulder.lateral_rotation"]],"synergists":{"abduction":["supraspinatus","trapezius: turns the scapula upward","serratus_anterior: turns the scapula upward"],"flexion":["pectoralis_major: clavicular head","coracobrachialis","biceps_brachii"],"extension":["latissimus_dorsi","teres_major","triceps_brachii: long head"]},"antagonists":{"abduction":["pectoralis_major","latissimus_dorsi","teres_major"],"flexion":["latissimus_dorsi","teres_major","Its own back fibres"],"extension":["pectoralis_major: clavicular head","coracobrachialis","Its own front fibres"]},"wiki":"Deltoid_muscle","heads":[{"name":"anterior part","note":"The clavicular part, from the lateral third of the clavicle. It lifts the arm forward and turns it inward."},{"name":"middle part","note":"The acromial part, from the acromion. It raises the arm out to the side."},{"name":"posterior part","note":"The spinal part, from the spine of the scapula. It draws the arm back and turns it outward."}],"nerve":["Axillary nerve, C5–C6"]},"supraspinatus":{"about":"A rotator cuff muscle above the spine of the shoulder blade. It starts raising the arm to the side and holds the head of the humerus in its socket.","actions":["Starts abduction of the arm and helps the deltoid continue it","Holds the head of the humerus in its socket (rotator cuff)"],"moves":["shoulder.abduction",null],"synergists":{"abduction":["deltoid: middle fibres"],"steadying the shoulder":["infraspinatus","teres_minor","subscapularis"]},"antagonists":{"abduction":["pectoralis_major","latissimus_dorsi","teres_major"]},"wiki":"Supraspinatus_muscle","nerve":["Suprascapular nerve, C5–C6"]},"infraspinatus":{"about":"A thick rotator cuff muscle below the spine of the shoulder blade. It turns the arm outward and steadies the shoulder joint.","actions":["Rotates the arm laterally","Holds the head of the humerus in its socket (rotator cuff)"],"moves":["shoulder.lateral_rotation",null],"synergists":{"lateral rotation":["teres_minor","deltoid: back fibres"],"steadying the shoulder":["supraspinatus","teres_minor","subscapularis"]},"antagonists":{"lateral rotation":["subscapularis","pectoralis_major","latissimus_dorsi","teres_major"]},"wiki":"Infraspinatus_muscle","nerve":["Suprascapular nerve, C5–C6"]},"teres_minor":{"about":"A narrow rotator cuff muscle along the outer edge of the shoulder blade. With the infraspinatus it turns the arm outward.","actions":["Rotates the arm laterally","Helps adduct it","Holds the head of the humerus in its socket (rotator cuff)"],"moves":["shoulder.lateral_rotation","shoulder.adduction",null],"synergists":{"lateral rotation":["infraspinatus","deltoid: back fibres"],"steadying the shoulder":["supraspinatus","infraspinatus","subscapularis"]},"antagonists":{"lateral rotation":["subscapularis","pectoralis_major","latissimus_dorsi","teres_major"]},"wiki":"Teres_minor_muscle","nerve":["Axillary nerve, C5–C6"]},"teres_major":{"about":"A thick muscle from the lower corner of the shoulder blade to the humerus. It pulls the arm down and back and turns it inward.","actions":["Extends the arm","Adducts it","Rotates it medially"],"moves":["shoulder.extension",null,"shoulder.medial_rotation"],"synergists":{"extension":["latissimus_dorsi","deltoid: back fibres","triceps_brachii: long head"],"adduction":["pectoralis_major","latissimus_dorsi"],"medial rotation":["subscapularis","pectoralis_major","latissimus_dorsi"]},"antagonists":{"extension":["deltoid: front fibres","pectoralis_major: clavicular head","coracobrachialis"],"adduction":["deltoid: middle fibres","supraspinatus"],"medial rotation":["infraspinatus","teres_minor"]},"wiki":"Teres_major_muscle","nerve":["Lower subscapular nerve, C5–C6"]},"subscapularis":{"about":"The largest rotator cuff muscle, lining the front of the shoulder blade against the ribs. It turns the arm inward and holds the shoulder joint together.","actions":["Rotates the arm medially","Holds the head of the humerus in its socket from the front (rotator cuff)"],"moves":["shoulder.medial_rotation",null],"synergists":{"medial rotation":["pectoralis_major","latissimus_dorsi","teres_major","deltoid: front fibres"],"steadying the shoulder":["supraspinatus","infraspinatus","teres_minor"]},"antagonists":{"medial rotation":["infraspinatus","teres_minor","deltoid: back fibres"]},"wiki":"Subscapularis_muscle","nerve":["Upper and lower subscapular nerves, C5–C6"]},"coracobrachialis":{"about":"A slender muscle on the inner upper arm, from the coracoid process to the middle of the humerus. It draws the arm forward and in toward the body.","actions":["Flexes the arm at the shoulder","Adducts it"],"moves":["shoulder.flexion","shoulder.adduction"],"synergists":{"flexion":["deltoid: front fibres","pectoralis_major: clavicular head","biceps_brachii"],"adduction":["pectoralis_major","latissimus_dorsi","teres_major"]},"antagonists":{"flexion":["latissimus_dorsi","teres_major","deltoid: back fibres"],"adduction":["deltoid: middle fibres","supraspinatus"]},"wiki":"Coracobrachialis_muscle","nerve":["Musculocutaneous nerve, C5–C7"]},"biceps_brachii":{"about":"The two-headed muscle on the front of the upper arm. It bends the elbow, and is the strongest muscle turning the forearm palm-up.","actions":["Flexes the forearm at the elbow","Supinates the forearm, most strongly with the elbow bent","Helps flex the arm at the shoulder"],"moves":["elbow.flexion","forearm.supination","shoulder.flexion"],"synergists":{"elbow flexion":["brachialis","brachioradialis"],"supination":["supinator"],"shoulder flexion":["deltoid: front fibres","pectoralis_major: clavicular head","coracobrachialis"]},"antagonists":{"elbow flexion":["triceps_brachii","anconeus"],"supination":["pronator_quadratus","pronator_teres"]},"wiki":"Biceps","heads":[{"name":"long head","note":"From the supraglenoid tubercle. Its tendon runs through the shoulder joint and down the intertubercular sulcus."},{"name":"short head","note":"From the tip of the coracoid process, beside the coracobrachialis."}],"nerve":["Musculocutaneous nerve, C5–C6"]},"brachialis":{"about":"The muscle beneath the biceps at the front of the elbow. It is the main bender of the elbow, whichever way the palm faces.","actions":["Flexes the forearm at the elbow, whatever the position of the forearm: the workhorse of elbow flexion"],"moves":["elbow.flexion"],"synergists":["biceps_brachii","brachioradialis","pronator_teres"],"antagonists":["triceps_brachii","anconeus"],"wiki":"Brachialis_muscle","nerve":["Musculocutaneous nerve, and a little of the radial nerve, C5–C7"]},"triceps_brachii":{"about":"The three-headed muscle that fills the back of the upper arm. It straightens the elbow, and its long head also helps draw the arm back.","actions":["Extends the forearm at the elbow","Long head: helps extend and adduct the arm at the shoulder"],"moves":["elbow.extension",["shoulder.extension","shoulder.adduction"]],"synergists":{"elbow extension":["anconeus"],"shoulder extension":["latissimus_dorsi","teres_major","deltoid: back fibres"]},"antagonists":{"elbow extension":["biceps_brachii","brachialis","brachioradialis"],"shoulder extension":["deltoid: front fibres","pectoralis_major: clavicular head","coracobrachialis"]},"wiki":"Triceps","heads":[{"name":"long head","note":"From the infraglenoid tubercle; the only head that crosses the shoulder."},{"name":"lateral head","note":"From the posterior humerus, above the radial groove."},{"name":"medial head","note":"The deepest head, from the posterior humerus below the radial groove."}],"nerve":["Radial nerve, C6–C8"]},"anconeus":{"about":"A small, triangular muscle at the back of the elbow. It helps the triceps straighten the elbow and steadies the joint.","actions":["Helps extend the forearm at the elbow","Steadies the elbow joint"],"moves":["elbow.extension",null],"synergists":["triceps_brachii"],"antagonists":["biceps_brachii","brachialis","brachioradialis"],"wiki":"Anconeus_muscle","nerve":["Radial nerve, C7–C8"]},"pronator_teres":{"about":"A muscle crossing the front of the upper forearm. It turns the forearm palm-down and helps bend the elbow.","actions":["Pronates the forearm","Helps flex the elbow"],"moves":["forearm.pronation","elbow.flexion"],"synergists":{"pronation":["pronator_quadratus"],"elbow flexion":["biceps_brachii","brachialis","brachioradialis"]},"antagonists":{"pronation":["supinator","biceps_brachii"],"elbow flexion":["triceps_brachii","anconeus"]},"wiki":"Pronator_teres_muscle","heads":[{"name":"humeral head","note":"The larger head, from the medial epicondyle (the common flexor origin)."},{"name":"ulnar head","note":"A small head from the coronoid process of the ulna. The median nerve passes between the two heads."}],"nerve":["Median nerve, C6–C7"]},"flexor_carpi_radialis":{"about":"A forearm muscle whose tendon stands out at the thumb side of the wrist. It bends the wrist and tilts the hand toward the thumb.","actions":["Flexes the hand at the wrist","Abducts it, bending the wrist toward the thumb side (radial deviation)"],"moves":["wrist.flexion","wrist.radial_deviation"],"synergists":{"wrist flexion":["flexor_carpi_ulnaris","Palmaris longus","flexor_digitorum_superficialis","flexor_digitorum_profundus"],"radial deviation":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","abductor_pollicis_longus"]},"antagonists":{"wrist flexion":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"],"radial deviation":["flexor_carpi_ulnaris","extensor_carpi_ulnaris"]},"wiki":"Flexor_carpi_radialis_muscle","nerve":["Median nerve, C6–C7"]},"flexor_carpi_ulnaris":{"about":"The flexor along the little-finger side of the forearm. It bends the wrist and tilts the hand toward the little finger.","actions":["Flexes the hand at the wrist","Adducts it, bending the wrist toward the little-finger side (ulnar deviation)"],"moves":["wrist.flexion","wrist.ulnar_deviation"],"synergists":{"wrist flexion":["flexor_carpi_radialis","Palmaris longus","flexor_digitorum_superficialis","flexor_digitorum_profundus"],"ulnar deviation":["extensor_carpi_ulnaris"]},"antagonists":{"wrist flexion":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"],"ulnar deviation":["flexor_carpi_radialis","extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","abductor_pollicis_longus"]},"wiki":"Flexor_carpi_ulnaris_muscle","heads":[{"name":"humeral head","note":"From the medial epicondyle (the common flexor origin)."},{"name":"ulnar head","note":"From the olecranon and the posterior border of the ulna. The ulnar nerve enters the forearm between the two heads."}],"nerve":["Ulnar nerve, C7–T1"]},"flexor_digitorum_superficialis":{"about":"A forearm muscle with four tendons, each splitting to let a tendon of the deeper flexor through. It bends the middle joints of the four fingers.","actions":["Flexes the middle joints of the four fingers","Helps flex their knuckles and the wrist"],"moves":["fingers.pip_flexion","wrist.flexion"],"synergists":{"finger flexion":["flexor_digitorum_profundus","Lumbricals: at the knuckles"],"wrist flexion":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"]},"antagonists":{"finger flexion":["extensor_digitorum","extensor_indicis","extensor_digiti_minimi"],"wrist flexion":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"]},"wiki":"Flexor_digitorum_superficialis_muscle","heads":[{"name":"humero-ulnar head","note":"From the medial epicondyle and the coronoid process of the ulna."},{"name":"radial head","note":"A thin sheet from the anterior oblique line of the radius."}],"nerve":["Median nerve, C7–T1"]},"flexor_digitorum_profundus":{"about":"The deep finger flexor, its tendons passing through the superficial flexor's to the fingertips. It is the only muscle that bends the last joint of the fingers.","actions":["Flexes the end joints of the four fingers: the only muscle that does","Helps flex their other joints and the wrist"],"moves":["fingers.flexion","wrist.flexion"],"synergists":{"finger flexion":["flexor_digitorum_superficialis","Lumbricals: at the knuckles"],"wrist flexion":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"]},"antagonists":{"finger flexion":["extensor_digitorum","extensor_indicis","extensor_digiti_minimi"],"wrist flexion":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"]},"wiki":"Flexor_digitorum_profundus_muscle","nerve":["Outer half: anterior interosseous nerve (median), C8–T1","Inner half: ulnar nerve, C8–T1"]},"flexor_pollicis_longus":{"about":"The long flexor of the thumb, deep in the forearm. It bends the thumb, and is the only muscle that bends its last joint.","actions":["Flexes the end joint of the thumb: the only muscle that does","Helps flex the thumb's other joints"],"moves":["thumb.flexion",null],"synergists":["flexor_pollicis_brevis"],"antagonists":["extensor_pollicis_longus","extensor_pollicis_brevis"],"wiki":"Flexor_pollicis_longus_muscle","nerve":["Anterior interosseous nerve (median), C7–C8"]},"pronator_quadratus":{"about":"A square muscle across the front of the forearm just above the wrist. It is the main muscle turning the forearm palm-down.","actions":["Pronates the forearm: the prime mover","Holds the radius and the ulna together at the wrist"],"moves":["forearm.pronation",null],"synergists":["pronator_teres"],"antagonists":["supinator","biceps_brachii"],"wiki":"Pronator_quadratus_muscle","nerve":["Anterior interosseous nerve (median), C7–C8"]},"brachioradialis":{"about":"The muscle forming the outer edge of the forearm. It bends the elbow, most strongly with the thumb pointing up, as when lifting a mug.","actions":["Flexes the forearm at the elbow, most strongly with the forearm midway between pronation and supination","Returns the forearm to that midway position"],"moves":["elbow.flexion","forearm.midprone"],"synergists":["biceps_brachii","brachialis"],"antagonists":["triceps_brachii","anconeus"],"wiki":"Brachioradialis","nerve":["Radial nerve, C5–C6"]},"extensor_carpi_radialis_longus":{"about":"A forearm extensor on the thumb side. It straightens the wrist and tilts the hand toward the thumb, and holds the wrist steady when you grip.","actions":["Extends the hand at the wrist","Abducts it, bending the wrist toward the thumb side (radial deviation)"],"moves":["wrist.extension","wrist.radial_deviation"],"synergists":{"wrist extension":["extensor_carpi_radialis_brevis","extensor_carpi_ulnaris","extensor_digitorum"],"radial deviation":["flexor_carpi_radialis","extensor_carpi_radialis_brevis","abductor_pollicis_longus"]},"antagonists":{"wrist extension":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"],"radial deviation":["flexor_carpi_ulnaris","extensor_carpi_ulnaris"]},"wiki":"Extensor_carpi_radialis_longus_muscle","nerve":["Radial nerve, C6–C7"]},"extensor_carpi_radialis_brevis":{"about":"The shorter companion of the long radial wrist extensor. It straightens the wrist; where it starts, at the elbow, is where tennis elbow usually hurts.","actions":["Extends the hand at the wrist","Abducts it, bending the wrist toward the thumb side (radial deviation)"],"moves":["wrist.extension","wrist.radial_deviation"],"synergists":{"wrist extension":["extensor_carpi_radialis_longus","extensor_carpi_ulnaris","extensor_digitorum"],"radial deviation":["flexor_carpi_radialis","extensor_carpi_radialis_longus","abductor_pollicis_longus"]},"antagonists":{"wrist extension":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"],"radial deviation":["flexor_carpi_ulnaris","extensor_carpi_ulnaris"]},"wiki":"Extensor_carpi_radialis_brevis_muscle","nerve":["Deep branch of the radial nerve, C7–C8"]},"extensor_digitorum":{"about":"The main extensor of the fingers, on the back of the forearm. Its four tendons fan out over the back of the hand to straighten the fingers.","actions":["Extends the four fingers at the knuckles and, with the small muscles of the hand, at their other joints","Helps extend the wrist"],"moves":["fingers.extension","wrist.extension"],"synergists":{"finger extension":["extensor_indicis","extensor_digiti_minimi","Lumbricals: at the finger joints","dorsal_interossei_hand: at the finger joints","palmar_interossei: at the finger joints"],"wrist extension":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"]},"antagonists":{"finger extension":["flexor_digitorum_superficialis","flexor_digitorum_profundus"],"wrist extension":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"]},"wiki":"Extensor_digitorum_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_digiti_minimi":{"about":"A slender muscle beside the extensor digitorum, with a tendon of its own to the little finger, which it straightens.","actions":["Extends the little finger","Helps extend the wrist"],"moves":["little.extension","wrist.extension"],"synergists":["extensor_digitorum"],"antagonists":["flexor_digitorum_superficialis","flexor_digitorum_profundus","flexor_digiti_minimi_hand"],"wiki":"Extensor_digiti_minimi_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_carpi_ulnaris":{"about":"A forearm extensor along the little-finger side. It straightens the wrist and tilts the hand toward the little finger.","actions":["Extends the hand at the wrist","Adducts it, bending the wrist toward the little-finger side (ulnar deviation)"],"moves":["wrist.extension","wrist.ulnar_deviation"],"synergists":{"wrist extension":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_digitorum"],"ulnar deviation":["flexor_carpi_ulnaris"]},"antagonists":{"wrist extension":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"],"ulnar deviation":["flexor_carpi_radialis","extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","abductor_pollicis_longus"]},"wiki":"Extensor_carpi_ulnaris_muscle","heads":[{"name":"humeral head","note":"From the lateral epicondyle (the common extensor origin)."},{"name":"ulnar head","note":"From the posterior border of the ulna."}],"nerve":["Posterior interosseous nerve (radial), C7–C8"]},"supinator":{"about":"A deep muscle wrapped around the top of the radius. It turns the forearm palm-up, and does most of that work when the elbow is straight.","actions":["Supinates the forearm, whatever the position of the elbow"],"moves":["forearm.supination"],"synergists":["biceps_brachii: strongest with the elbow bent"],"antagonists":["pronator_quadratus","pronator_teres"],"wiki":"Supinator_muscle","nerve":["Deep branch of the radial nerve, C5–C6"]},"abductor_pollicis_longus":{"about":"A deep forearm muscle whose tendon edges the hollow at the base of the thumb, the anatomical snuffbox. It draws the thumb out from the palm.","actions":["Abducts the thumb and extends it at its base (the carpometacarpal joint)","Helps bend the wrist toward the thumb side"],"moves":[["thumb.extension"],"wrist.radial_deviation"],"synergists":{"abducting the thumb":["abductor_pollicis_brevis"],"extending the thumb":["extensor_pollicis_brevis","extensor_pollicis_longus"]},"antagonists":{"abducting the thumb":["adductor_pollicis"],"extending the thumb":["flexor_pollicis_longus","flexor_pollicis_brevis"]},"wiki":"Abductor_pollicis_longus_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_pollicis_brevis":{"about":"A small forearm muscle running beside the long abductor of the thumb. It straightens the thumb at its knuckle.","actions":["Extends the thumb at its knuckle (the metacarpophalangeal joint) and at its base"],"moves":["thumb.extension"],"synergists":["extensor_pollicis_longus","abductor_pollicis_longus"],"antagonists":["flexor_pollicis_brevis","flexor_pollicis_longus"],"wiki":"Extensor_pollicis_brevis_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_pollicis_longus":{"about":"The long extensor of the thumb. Its tendon hooks round a bump on the radius and borders the anatomical snuffbox; it straightens the whole thumb.","actions":["Extends the end joint of the thumb, and its other joints with it"],"moves":["thumb.extension"],"synergists":["extensor_pollicis_brevis","abductor_pollicis_longus"],"antagonists":["flexor_pollicis_longus","flexor_pollicis_brevis"],"wiki":"Extensor_pollicis_longus_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_indicis":{"about":"A slim, deep forearm muscle whose tendon joins the extensor tendon of the index finger, so that finger can straighten on its own, as in pointing.","actions":["Extends the index finger on its own, as in pointing","Helps extend the wrist"],"moves":["index.extension","wrist.extension"],"synergists":["extensor_digitorum"],"antagonists":["flexor_digitorum_superficialis","flexor_digitorum_profundus"],"wiki":"Extensor_indicis_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"abductor_pollicis_brevis":{"about":"A small muscle in the fleshy ball of the thumb. It draws the thumb out from the palm.","actions":["Abducts the thumb, lifting it forward from the palm","Helps oppose it"],"moves":["thumb.abduction","thumb.opposition"],"synergists":{"abduction":["abductor_pollicis_longus"],"opposition":["opponens_pollicis","flexor_pollicis_brevis"]},"antagonists":{"abduction":["adductor_pollicis"]},"wiki":"Abductor_pollicis_brevis_muscle","nerve":["Recurrent branch of the median nerve, C8–T1"]},"flexor_pollicis_brevis":{"about":"A muscle in the ball of the thumb. It bends the thumb at its knuckle.","actions":["Flexes the thumb at its knuckle (the metacarpophalangeal joint)","Helps oppose it"],"moves":["thumb.mcp_flexion","thumb.opposition"],"synergists":{"flexion":["flexor_pollicis_longus"],"opposition":["opponens_pollicis","abductor_pollicis_brevis"]},"antagonists":{"flexion":["extensor_pollicis_brevis","extensor_pollicis_longus"]},"wiki":"Flexor_pollicis_brevis_muscle","heads":[{"name":"superficial head","note":"From the flexor retinaculum and the trapezium."},{"name":"deep head","note":"From the trapezoid and the capitate."}],"nerve":["Superficial head: recurrent branch of the median nerve, C8–T1","Deep head: deep branch of the ulnar nerve, C8–T1"]},"opponens_pollicis":{"about":"A muscle beneath the ball of the thumb. It swings the thumb across the palm to meet the fingertips, the movement behind every grip.","actions":["Opposes the thumb: swings its metacarpal across the palm and turns it, so the pad of the thumb can meet the fingers"],"moves":["thumb.opposition"],"synergists":["abductor_pollicis_brevis","flexor_pollicis_brevis","adductor_pollicis"],"antagonists":["extensor_pollicis_longus","extensor_pollicis_brevis","abductor_pollicis_longus"],"wiki":"Opponens_pollicis_muscle","nerve":["Recurrent branch of the median nerve, C8–T1"]},"adductor_pollicis":{"about":"A fan-shaped muscle deep in the palm. It pulls the thumb in toward the palm, as when pinching.","actions":["Adducts the thumb, drawing it back against the palm: the power of a pinch"],"moves":["thumb.adduction"],"synergists":["flexor_pollicis_brevis","dorsal_interossei_hand: the first"],"antagonists":["abductor_pollicis_longus","abductor_pollicis_brevis"],"wiki":"Adductor_pollicis_muscle","heads":[{"name":"oblique head","note":"From the capitate and the bases of the second and third metacarpals."},{"name":"transverse head","note":"From the front of the third metacarpal. The two heads meet at a sesamoid bone at the base of the thumb."}],"nerve":["Deep branch of the ulnar nerve, C8–T1"]},"abductor_digiti_minimi_hand":{"about":"The muscle along the little-finger edge of the palm. It spreads the little finger away from the others.","actions":["Abducts the little finger, spreading it from the ring finger","Helps flex it at the knuckle"],"moves":["little.abduction","little.mcp_flexion"],"synergists":["flexor_digiti_minimi_hand: flexing the knuckle"],"antagonists":["palmar_interossei: the one to the little finger"],"wiki":"Abductor_digiti_minimi_muscle_of_the_hand","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"flexor_digiti_minimi_hand":{"about":"A small muscle in the heel of the hand, beside the abductor of the little finger. It bends the little finger at its knuckle.","actions":["Flexes the little finger at its knuckle"],"moves":["little.mcp_flexion"],"synergists":["abductor_digiti_minimi_hand","Lumbricals","flexor_digitorum_superficialis","flexor_digitorum_profundus"],"antagonists":["extensor_digiti_minimi","extensor_digitorum"],"wiki":"Flexor_digiti_minimi_brevis_muscle_of_hand","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"opponens_digiti_minimi_hand":{"about":"A deep muscle under the ball of the little finger. It draws its metacarpal forward, cupping the palm.","actions":["Draws the little finger's metacarpal forward and turns it toward the thumb, cupping the palm"],"moves":["little.opposition"],"synergists":["flexor_digiti_minimi_hand","opponens_pollicis: from the other side of the palm"],"antagonists":["extensor_digiti_minimi"],"wiki":"Opponens_digiti_minimi_muscle_of_hand","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"palmar_interossei":{"about":"Small muscles between the metacarpals on the palm side. They draw the fingers together.","actions":["Adduct the index, ring and little fingers toward the middle finger","With the lumbricals, flex the knuckles while straightening the finger joints"],"moves":["fingers.adduction","fingers.mcp_flexion"],"synergists":{"flexing the knuckles with the fingers straight":["Lumbricals","dorsal_interossei_hand"]},"antagonists":{"adduction":["dorsal_interossei_hand","abductor_digiti_minimi_hand"]},"wiki":"Palmar_interossei_muscles","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"dorsal_interossei_hand":{"about":"Four two-headed muscles filling the spaces between the metacarpals. They spread the fingers apart.","actions":["Abduct the index, middle and ring fingers away from the line of the middle finger","With the lumbricals, flex the knuckles while straightening the finger joints"],"moves":["fingers.abduction",null],"synergists":{"abduction":["abductor_digiti_minimi_hand: for the little finger"],"flexing the knuckles with the fingers straight":["Lumbricals","palmar_interossei"]},"antagonists":{"abduction":["palmar_interossei"]},"wiki":"Dorsal_interossei_of_the_hand","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"iliacus":{"about":"A fan-shaped muscle filling the inner bowl of the hip bone. With the psoas major it is the strongest bender of the hip.","actions":["Flexes the thigh at the hip (with psoas major, as iliopsoas: the strongest hip flexor)","With the thigh fixed: tilts the pelvis forward and flexes the trunk on the hip"],"moves":["hip.flexion",["pelvis.anterior_tilt","hip.trunk_flexion"]],"synergists":["psoas_major","rectus_femoris","sartorius","Tensor fasciae latae","pectineus"],"antagonists":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"],"wiki":"Iliacus_muscle","nerve":["Femoral nerve, L2–L3"]},"psoas_major":{"about":"A long muscle beside the lumbar spine that passes over the brim of the pelvis to the thigh. It bends the hip, lifting the thigh, and steadies the lower back.","actions":["Flexes the thigh at the hip (with iliacus, as iliopsoas: the strongest hip flexor)","With the thigh fixed: flexes the trunk on the hip, as in sitting up","One side: bends the lower back to its own side"],"moves":["hip.flexion","hip.trunk_flexion","trunk.lateral:same"],"synergists":{"hip flexion":["iliacus","rectus_femoris","sartorius","Tensor fasciae latae","pectineus"],"flexing the trunk":["iliacus","rectus_abdominis"]},"antagonists":{"hip flexion":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"]},"wiki":"Psoas_major_muscle","nerve":["Anterior rami of the lumbar nerves, L1–L3"]},"gluteus_maximus":{"about":"The largest muscle in the body, forming the buttock. It straightens the hip powerfully, as when climbing stairs or rising from a chair.","actions":["Extends the thigh at the hip, most strongly from a bent position: climbing, rising from a seat","Rotates it laterally","Upper fibres abduct it; lower fibres adduct it","Through the iliotibial tract, steadies the straightened knee"],"moves":["hip.extension","hip.lateral_rotation",["hip.abduction","hip.adduction"],null],"synergists":{"hip extension":["biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"],"lateral rotation":["piriformis","obturator_internus","gemellus_superior","gemellus_inferior","quadratus_femoris","obturator_externus"]},"antagonists":{"hip extension":["iliacus","psoas_major","rectus_femoris","sartorius","Tensor fasciae latae"],"lateral rotation":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"]},"wiki":"Gluteus_maximus","nerve":["Inferior gluteal nerve, L5–S2"]},"gluteus_medius":{"about":"A thick, fan-shaped muscle on the side of the hip, under the gluteus maximus. It keeps the pelvis level when you stand on one leg.","actions":["Abducts the thigh at the hip","Front fibres rotate it medially; back fibres rotate it laterally","Keeps the pelvis level when the other foot is off the ground"],"moves":["hip.abduction",["hip.medial_rotation","hip.lateral_rotation"],null],"synergists":{"abduction":["gluteus_minimus","Tensor fasciae latae","sartorius"],"medial rotation":["gluteus_minimus","Tensor fasciae latae"]},"antagonists":{"abduction":["adductor_longus","adductor_brevis","adductor_magnus","gracilis","pectineus"],"medial rotation":["gluteus_maximus","piriformis","obturator_internus","quadratus_femoris"]},"wiki":"Gluteus_medius","nerve":["Superior gluteal nerve, L4–S1"]},"gluteus_minimus":{"about":"The smallest and deepest of the gluteal muscles, beneath the gluteus medius. It helps keep the pelvis level and turns the thigh inward.","actions":["Abducts the thigh at the hip","Rotates it medially","Keeps the pelvis level when the other foot is off the ground"],"moves":["hip.abduction",null,null],"synergists":{"abduction":["gluteus_medius","Tensor fasciae latae"],"medial rotation":["gluteus_medius: front fibres","Tensor fasciae latae"]},"antagonists":{"abduction":["adductor_longus","adductor_brevis","adductor_magnus","gracilis","pectineus"],"medial rotation":["gluteus_maximus","piriformis","obturator_internus","quadratus_femoris"]},"wiki":"Gluteus_minimus","nerve":["Superior gluteal nerve, L4–S1"]},"piriformis":{"about":"A pear-shaped muscle that leaves the pelvis through the greater sciatic foramen. It turns the thigh outward; the sciatic nerve usually passes just below it.","actions":["Rotates the extended thigh laterally","Abducts the flexed thigh","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation","hip.horizontal_abduction",null],"synergists":{"lateral rotation":["gluteus_maximus","obturator_internus","gemellus_superior","gemellus_inferior","quadratus_femoris","obturator_externus"],"abduction":["gluteus_medius","gluteus_minimus"]},"antagonists":{"lateral rotation":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"abduction":["adductor_longus","adductor_brevis","adductor_magnus"]},"wiki":"Piriformis_muscle","nerve":["Nerve to piriformis, S1–S2"]},"gemellus_superior":{"about":"A small muscle running alongside the tendon of the obturator internus, above it. It helps turn the thigh outward.","actions":["Rotates the extended thigh laterally, with obturator internus","Abducts the flexed thigh","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation","hip.horizontal_abduction",null],"synergists":["piriformis","obturator_internus","gemellus_inferior","quadratus_femoris","obturator_externus"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"Gemelli_muscles#Superior_gemellus_muscle","nerve":["Nerve to obturator internus, L5–S2"]},"gemellus_inferior":{"about":"A small muscle running alongside the tendon of the obturator internus, below it. It helps turn the thigh outward.","actions":["Rotates the extended thigh laterally, with obturator internus","Abducts the flexed thigh","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation","hip.horizontal_abduction",null],"synergists":["piriformis","obturator_internus","gemellus_superior","quadratus_femoris","obturator_externus"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"Gemelli_muscles#Inferior_gemellus_muscle","nerve":["Nerve to quadratus femoris, L4–S1"]},"obturator_internus":{"about":"A muscle lining the inside of the pelvis whose tendon turns sharply around the edge of the ischium to reach the hip. It turns the thigh outward.","actions":["Rotates the extended thigh laterally","Abducts the flexed thigh","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation","hip.horizontal_abduction",null],"synergists":["piriformis","gemellus_superior","gemellus_inferior","quadratus_femoris","obturator_externus"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"Internal_obturator_muscle","nerve":["Nerve to obturator internus, L5–S2"]},"obturator_externus":{"about":"A flat muscle covering the outside of the obturator foramen, the large opening in the hip bone. It turns the thigh outward.","actions":["Rotates the thigh laterally","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation",null],"synergists":["piriformis","obturator_internus","gemellus_superior","gemellus_inferior","quadratus_femoris"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"External_obturator_muscle","nerve":["Obturator nerve, posterior branch, L3–L4"]},"quadratus_femoris":{"about":"A flat, square muscle at the back of the hip, below the hip joint. It turns the thigh outward.","actions":["Rotates the thigh laterally","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation",null],"synergists":["piriformis","obturator_internus","gemellus_superior","gemellus_inferior","obturator_externus"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"Quadratus_femoris_muscle","nerve":["Nerve to quadratus femoris, L4–S1"]},"sartorius":{"about":"The longest muscle in the body, a strap running diagonally across the thigh. It helps cross the legs: it bends the hip and knee and turns the thigh outward.","actions":["At the hip: flexes the thigh, abducts it and rotates it laterally","At the knee: flexes the leg and, once it is bent, rotates it medially","Together these cross one leg over the other, the tailor's position"],"moves":[["hip.flexion","hip.abduction","hip.lateral_rotation"],["knee.flexion","knee.medial_rotation"],"hip.tailor"],"synergists":{"hip flexion":["iliacus","psoas_major","rectus_femoris","Tensor fasciae latae"],"knee flexion":["biceps_femoris","semitendinosus","semimembranosus","gracilis"],"medial rotation of the leg":["semitendinosus","semimembranosus","gracilis","popliteus"]},"antagonists":{"hip flexion":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"],"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"]},"wiki":"Sartorius_muscle","nerve":["Femoral nerve, L2–L3"]},"rectus_femoris":{"about":"The middle muscle of the quadriceps, and the only one that crosses the hip. It straightens the knee and helps bend the hip, as in a kick.","actions":["Extends the leg at the knee (with the three vasti, as quadriceps)","Flexes the thigh at the hip: the only part of quadriceps that crosses it"],"moves":["knee.extension","hip.flexion"],"synergists":{"knee extension":["vastus_lateralis","vastus_medialis","vastus_intermedius"],"hip flexion":["iliacus","psoas_major","sartorius","Tensor fasciae latae","pectineus"]},"antagonists":{"knee extension":["biceps_femoris","semitendinosus","semimembranosus"],"hip flexion":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"]},"wiki":"Rectus_femoris_muscle","heads":[{"name":"straight head","note":"From the anterior inferior iliac spine."},{"name":"reflected head","note":"From a groove just above the rim of the hip socket."}],"nerve":["Femoral nerve, L2–L4"]},"vastus_lateralis":{"about":"The largest part of the quadriceps, on the outer side of the thigh. It straightens the knee.","actions":["Extends the leg at the knee"],"moves":["knee.extension"],"synergists":["rectus_femoris","vastus_medialis","vastus_intermedius"],"antagonists":["biceps_femoris","semitendinosus","semimembranosus"],"wiki":"Vastus_lateralis_muscle","nerve":["Femoral nerve, L2–L4"]},"vastus_medialis":{"about":"The quadriceps muscle of the inner thigh, with a teardrop-shaped bulge above the knee. It straightens the knee and keeps the kneecap on track.","actions":["Extends the leg at the knee","Its lowest fibres keep the patella on track"],"moves":["knee.extension",null],"synergists":["rectus_femoris","vastus_lateralis","vastus_intermedius"],"antagonists":["biceps_femoris","semitendinosus","semimembranosus"],"wiki":"Vastus_medialis","nerve":["Femoral nerve, L2–L4"]},"vastus_intermedius":{"about":"The deepest part of the quadriceps, lying on the femur under the rectus femoris. It straightens the knee.","actions":["Extends the leg at the knee"],"moves":["knee.extension"],"synergists":["rectus_femoris","vastus_lateralis","vastus_medialis"],"antagonists":["biceps_femoris","semitendinosus","semimembranosus"],"wiki":"Vastus_intermedius_muscle","nerve":["Femoral nerve, L2–L4"]},"pectineus":{"about":"A flat, square muscle at the top of the inner thigh. It draws the thigh inward and bends the hip.","actions":["Adducts the thigh","Flexes it at the hip"],"moves":["hip.adduction","hip.flexion"],"synergists":{"adduction":["adductor_longus","adductor_brevis","adductor_magnus","gracilis"],"hip flexion":["iliacus","psoas_major","rectus_femoris","sartorius"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"],"hip flexion":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"]},"wiki":"Pectineus_muscle","nerve":["Femoral nerve, sometimes the obturator nerve as well, L2–L3"]},"adductor_longus":{"about":"A fan-shaped muscle of the inner thigh, the most forward of the adductors. It draws the thigh inward, and is the one usually hurt in a groin strain.","actions":["Adducts the thigh","Helps flex it at the hip"],"moves":["hip.adduction","hip.flexion"],"synergists":{"adduction":["adductor_brevis","adductor_magnus","gracilis","pectineus"],"hip flexion":["iliacus","psoas_major","pectineus"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"]},"wiki":"Adductor_longus_muscle","nerve":["Obturator nerve, anterior branch, L2–L4"]},"adductor_brevis":{"about":"A short adductor lying beneath the adductor longus. It draws the thigh inward.","actions":["Adducts the thigh","Helps flex it at the hip"],"moves":["hip.adduction",null],"synergists":{"adduction":["adductor_longus","adductor_magnus","gracilis","pectineus"],"hip flexion":["iliacus","psoas_major","pectineus"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"]},"wiki":"Adductor_brevis_muscle","nerve":["Obturator nerve, L2–L4"]},"adductor_magnus":{"about":"The largest of the adductors, a big triangular muscle of the inner thigh. It draws the thigh inward, and its hamstring part also straightens the hip.","actions":["Adducts the thigh","Its front (adductor) part helps flex the thigh at the hip","Its back (hamstring) part extends it"],"moves":["hip.adduction",null,"hip.extension"],"synergists":{"adduction":["adductor_longus","adductor_brevis","gracilis","pectineus"],"hip extension":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"],"hip extension":["iliacus","psoas_major","rectus_femoris"]},"wiki":"Adductor_magnus_muscle","heads":[{"name":"adductor part","note":"From the inferior pubic ramus and the ischial ramus, to the linea aspera. It draws the thigh in."},{"name":"hamstring part","note":"From the ischial tuberosity, to the adductor tubercle. It also straightens the hip."}],"nerve":["Adductor part: obturator nerve, posterior branch, L2–L4","Hamstring part: tibial part of the sciatic nerve, L4"]},"adductor_minimus":{"about":"The upper part of the adductor magnus, often separate from the rest. It draws the thigh inward.","actions":["Adducts the thigh and rotates it laterally: the uppermost part of adductor magnus"],"moves":[["hip.adduction","hip.lateral_rotation"]],"synergists":["adductor_magnus","adductor_brevis","adductor_longus","pectineus"],"antagonists":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"],"wiki":"Adductor_minimus_muscle","nerve":["Obturator nerve, posterior branch, L2–L4"]},"gracilis":{"about":"A long, thin muscle down the inside of the thigh. It draws the thigh inward and bends the knee.","actions":["Adducts the thigh","Flexes the leg at the knee","Rotates the bent leg medially"],"moves":["hip.adduction","knee.flexion","knee.medial_rotation"],"synergists":{"adduction":["adductor_longus","adductor_brevis","adductor_magnus","pectineus"],"knee flexion":["biceps_femoris","semitendinosus","semimembranosus","sartorius"],"medial rotation of the leg":["semitendinosus","semimembranosus","sartorius","popliteus"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"],"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"],"medial rotation of the leg":["biceps_femoris"]},"wiki":"Gracilis_muscle","nerve":["Obturator nerve, anterior branch, L2–L3"]},"biceps_femoris":{"about":"The outer hamstring, with a long head and a short head. It bends the knee and straightens the hip.","actions":["Flexes the leg at the knee","Rotates the bent leg laterally","Long head: extends the thigh at the hip"],"moves":["knee.flexion","knee.lateral_rotation","hip.extension"],"synergists":{"knee flexion":["semitendinosus","semimembranosus","gracilis","sartorius","gastrocnemius","popliteus"],"hip extension":["gluteus_maximus","semitendinosus","semimembranosus","adductor_magnus: hamstring part"]},"antagonists":{"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"],"hip extension":["iliacus","psoas_major","rectus_femoris"],"lateral rotation of the leg":["semitendinosus","semimembranosus","gracilis","sartorius","popliteus"]},"wiki":"Biceps_femoris_muscle","heads":[{"name":"long head","note":"From the ischial tuberosity, with the semitendinosus. It crosses the hip as well as the knee."},{"name":"short head","note":"From the lateral lip of the linea aspera. It crosses the knee only."}],"nerve":["Long head: tibial part of the sciatic nerve, L5–S2","Short head: common fibular part of the sciatic nerve, L5–S2"]},"semitendinosus":{"about":"One of the inner hamstrings, named for its long tendon. It bends the knee and straightens the hip.","actions":["Flexes the leg at the knee","Rotates the bent leg medially","Extends the thigh at the hip"],"moves":["knee.flexion","knee.medial_rotation","hip.extension"],"synergists":{"knee flexion":["biceps_femoris","semimembranosus","gracilis","sartorius","gastrocnemius","popliteus"],"hip extension":["gluteus_maximus","biceps_femoris: long head","semimembranosus","adductor_magnus: hamstring part"],"medial rotation of the leg":["semimembranosus","gracilis","sartorius","popliteus"]},"antagonists":{"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"],"hip extension":["iliacus","psoas_major","rectus_femoris"],"medial rotation of the leg":["biceps_femoris"]},"wiki":"Semitendinosus_muscle","nerve":["Tibial part of the sciatic nerve, L5–S2"]},"semimembranosus":{"about":"The broad, flat inner hamstring beneath the semitendinosus. It bends the knee and straightens the hip.","actions":["Flexes the leg at the knee","Rotates the bent leg medially","Extends the thigh at the hip"],"moves":["knee.flexion","knee.medial_rotation","hip.extension"],"synergists":{"knee flexion":["biceps_femoris","semitendinosus","gracilis","sartorius","gastrocnemius","popliteus"],"hip extension":["gluteus_maximus","biceps_femoris: long head","semitendinosus","adductor_magnus: hamstring part"],"medial rotation of the leg":["semitendinosus","gracilis","sartorius","popliteus"]},"antagonists":{"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"],"hip extension":["iliacus","psoas_major","rectus_femoris"],"medial rotation of the leg":["biceps_femoris"]},"wiki":"Semimembranosus_muscle","nerve":["Tibial part of the sciatic nerve, L5–S2"]},"tibialis_anterior":{"about":"The muscle down the front of the shin. It lifts the foot at the ankle and turns the sole inward; when it is weak, the toes drag.","actions":["Dorsiflexes the foot at the ankle","Inverts it, turning the sole inward","Holds up the inner arch of the foot"],"moves":["ankle.dorsiflexion","foot.inversion",null],"synergists":{"dorsiflexion":["extensor_digitorum_longus","extensor_hallucis_longus","fibularis_tertius"],"inversion":["tibialis_posterior","flexor_hallucis_longus","flexor_digitorum_longus"]},"antagonists":{"dorsiflexion":["gastrocnemius","soleus","tibialis_posterior"],"inversion":["fibularis_longus","fibularis_brevis","fibularis_tertius"]},"wiki":"Tibialis_anterior_muscle","nerve":["Deep fibular nerve, L4–L5"]},"extensor_hallucis_longus":{"about":"A thin muscle between the tibialis anterior and the long toe extensor. It lifts the big toe and helps lift the foot.","actions":["Extends the big toe","Helps dorsiflex the foot"],"moves":["bigtoe.extension","ankle.dorsiflexion"],"synergists":{"extending the big toe":["extensor_hallucis_brevis"],"dorsiflexion":["tibialis_anterior","extensor_digitorum_longus","fibularis_tertius"]},"antagonists":{"extending the big toe":["flexor_hallucis_longus","flexor_hallucis_brevis"],"dorsiflexion":["gastrocnemius","soleus"]},"wiki":"Extensor_hallucis_longus_muscle","nerve":["Deep fibular nerve, L5–S1"]},"extensor_digitorum_longus":{"about":"A muscle on the front of the leg whose four tendons fan out to the smaller toes. It lifts the toes and the foot.","actions":["Extends the four smaller toes","Helps dorsiflex the foot"],"moves":["toes.extension","ankle.dorsiflexion"],"synergists":{"extending the toes":["extensor_digitorum_brevis"],"dorsiflexion":["tibialis_anterior","extensor_hallucis_longus","fibularis_tertius"]},"antagonists":{"extending the toes":["flexor_digitorum_longus","flexor_digitorum_brevis"],"dorsiflexion":["gastrocnemius","soleus"]},"wiki":"Extensor_digitorum_longus_muscle","nerve":["Deep fibular nerve, L5–S1"]},"fibularis_tertius":{"about":"A small muscle split off the long toe extensor, going to the fifth metatarsal. It lifts the foot and turns the sole outward.","actions":["Helps dorsiflex the foot","Everts it, turning the sole outward"],"moves":["ankle.dorsiflexion","foot.eversion"],"synergists":{"dorsiflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"],"eversion":["fibularis_longus","fibularis_brevis"]},"antagonists":{"dorsiflexion":["gastrocnemius","soleus"],"eversion":["tibialis_anterior","tibialis_posterior"]},"wiki":"Fibularis_tertius","nerve":["Deep fibular nerve, L5–S1"]},"fibularis_longus":{"about":"A muscle on the outer side of the leg whose tendon passes behind the ankle and right across the sole. It turns the sole outward and supports the arches.","actions":["Everts the foot, turning the sole outward","Helps plantarflex it","Holds up the transverse arch and presses the ball of the big toe to the ground"],"moves":["foot.eversion",null,null],"synergists":{"eversion":["fibularis_brevis","fibularis_tertius"],"plantarflexion":["gastrocnemius","soleus","fibularis_brevis"]},"antagonists":{"eversion":["tibialis_anterior","tibialis_posterior"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Fibularis_longus","nerve":["Superficial fibular nerve, L5–S2"]},"fibularis_brevis":{"about":"A muscle lying under the fibularis longus, ending at the outer edge of the foot. It turns the sole outward.","actions":["Everts the foot, turning the sole outward","Helps plantarflex it"],"moves":["foot.eversion",null],"synergists":{"eversion":["fibularis_longus","fibularis_tertius"],"plantarflexion":["gastrocnemius","soleus","fibularis_longus"]},"antagonists":{"eversion":["tibialis_anterior","tibialis_posterior"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Fibularis_brevis","nerve":["Superficial fibular nerve, L5–S2"]},"gastrocnemius":{"about":"The two-headed muscle that shapes the calf. Through the Achilles tendon it points the foot, giving the push in walking, running and jumping.","actions":["Plantarflexes the foot at the ankle: rising on the toes, pushing off","Helps flex the leg at the knee"],"moves":["ankle.plantarflexion",null],"synergists":{"plantarflexion":["soleus","plantaris","tibialis_posterior","flexor_hallucis_longus","flexor_digitorum_longus","fibularis_longus","fibularis_brevis"],"knee flexion":["biceps_femoris","semitendinosus","semimembranosus","popliteus"]},"antagonists":{"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus","fibularis_tertius"],"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"]},"wiki":"Gastrocnemius_muscle","heads":[{"name":"medial head","note":"The larger head, from just above the medial condyle of the femur."},{"name":"lateral head","note":"From the lateral surface of the lateral condyle."}],"nerve":["Tibial nerve, S1–S2"]},"soleus":{"about":"A broad, flat calf muscle beneath the gastrocnemius, sharing its Achilles tendon. It points the foot, and keeps you from tipping forward as you stand.","actions":["Plantarflexes the foot at the ankle","Steadies the leg over the foot in standing"],"moves":["ankle.plantarflexion",null],"synergists":["gastrocnemius","plantaris","tibialis_posterior","flexor_hallucis_longus","flexor_digitorum_longus","fibularis_longus","fibularis_brevis"],"antagonists":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus","fibularis_tertius"],"wiki":"Soleus_muscle","nerve":["Tibial nerve, S1–S2"]},"plantaris":{"about":"A small muscle with a very long, thin tendon down the calf; some people have none. It weakly helps point the foot.","actions":["Weakly helps plantarflex the foot and flex the knee"],"moves":[["ankle.plantarflexion"]],"synergists":["gastrocnemius","soleus"],"antagonists":["tibialis_anterior"],"wiki":"Plantaris_muscle","nerve":["Tibial nerve, S1–S2"]},"popliteus":{"about":"A small muscle behind the knee. It unlocks the straightened knee, turning the femur on the tibia so the knee can bend.","actions":["Unlocks the straightened knee: rotates the tibia medially on the femur, or the femur laterally on the planted tibia","Helps flex the leg at the knee"],"moves":["knee.medial_rotation",null],"synergists":{"medial rotation of the leg":["semitendinosus","semimembranosus","gracilis","sartorius"],"knee flexion":["biceps_femoris","semitendinosus","semimembranosus"]},"antagonists":{"medial rotation of the leg":["biceps_femoris"],"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"]},"wiki":"Popliteus_muscle","nerve":["Tibial nerve, L4–S1"]},"flexor_hallucis_longus":{"about":"A deep calf muscle whose tendon runs under the foot to the big toe. It bends the big toe and gives the last push off the ground in walking.","actions":["Flexes the big toe: the push-off in walking","Helps plantarflex the foot and invert it","Holds up the inner arch of the foot"],"moves":["bigtoe.flexion",["ankle.plantarflexion","foot.inversion"],null],"synergists":{"flexing the big toe":["flexor_hallucis_brevis"],"plantarflexion":["gastrocnemius","soleus","tibialis_posterior","flexor_digitorum_longus"]},"antagonists":{"flexing the big toe":["extensor_hallucis_longus","extensor_hallucis_brevis"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Flexor_hallucis_longus_muscle","nerve":["Tibial nerve, S2–S3"]},"flexor_digitorum_longus":{"about":"A deep calf muscle whose tendon splits into four under the foot. It curls the smaller toes and helps point the foot.","actions":["Flexes the four smaller toes","Helps plantarflex the foot and invert it"],"moves":["toes.flexion",null],"synergists":{"flexing the toes":["flexor_digitorum_brevis","Quadratus plantae","Lumbricals of the foot: at the knuckles"],"plantarflexion":["gastrocnemius","soleus","tibialis_posterior","flexor_hallucis_longus"]},"antagonists":{"flexing the toes":["extensor_digitorum_longus","extensor_digitorum_brevis"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Flexor_digitorum_longus_muscle","nerve":["Tibial nerve, S2–S3"]},"tibialis_posterior":{"about":"The deepest calf muscle, its tendon passing behind the inner ankle. It points the foot, turns the sole inward and holds up the arch.","actions":["Inverts the foot, turning the sole inward","Helps plantarflex it","The main support of the inner arch of the foot"],"moves":["foot.inversion","ankle.plantarflexion",null],"synergists":{"inversion":["tibialis_anterior","flexor_hallucis_longus","flexor_digitorum_longus"],"plantarflexion":["gastrocnemius","soleus","flexor_hallucis_longus","flexor_digitorum_longus"]},"antagonists":{"inversion":["fibularis_longus","fibularis_brevis","fibularis_tertius"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Tibialis_posterior_muscle","nerve":["Tibial nerve, L4–L5"]},"extensor_digitorum_brevis":{"about":"A small muscle on the top of the foot. It helps straighten the second, third and fourth toes.","actions":["Helps extend the second, third and fourth toes"],"moves":["toes.extension"],"synergists":["extensor_digitorum_longus"],"antagonists":["flexor_digitorum_longus","flexor_digitorum_brevis"],"wiki":"Extensor_digitorum_brevis_muscle","nerve":["Deep fibular nerve, L5–S1"]},"extensor_hallucis_brevis":{"about":"The part of the short toe extensor that goes to the big toe. It straightens the big toe.","actions":["Helps extend the big toe at its knuckle"],"moves":["bigtoe.extension"],"synergists":["extensor_hallucis_longus"],"antagonists":["flexor_hallucis_brevis","flexor_hallucis_longus"],"wiki":"Extensor_hallucis_brevis_muscle","nerve":["Deep fibular nerve, L5–S1"]},"abductor_hallucis":{"about":"The muscle along the inner edge of the sole. It draws the big toe away from the others and supports the arch.","actions":["Abducts the big toe, away from the second toe","Helps flex it","Supports the inner arch of the foot"],"moves":["bigtoe.abduction","bigtoe.flexion",null],"synergists":["flexor_hallucis_brevis: flexing the big toe"],"antagonists":["adductor_hallucis"],"wiki":"Abductor_hallucis_muscle","nerve":["Medial plantar nerve, S2–S3"]},"flexor_digitorum_brevis":{"about":"The middle muscle of the sole. It bends the middle joints of the four smaller toes.","actions":["Flexes the four smaller toes at their middle joints","Supports the arch of the foot"],"moves":["toes.flexion",null],"synergists":["flexor_digitorum_longus","Quadratus plantae","Lumbricals of the foot: at the knuckles"],"antagonists":["extensor_digitorum_longus","extensor_digitorum_brevis"],"wiki":"Flexor_digitorum_brevis_muscle","nerve":["Medial plantar nerve, S2–S3"]},"abductor_digiti_minimi_foot":{"about":"The muscle along the outer edge of the sole. It draws the little toe away from the others and bends it.","actions":["Abducts the little toe and helps flex it","Supports the outer arch of the foot"],"moves":[["littletoe.abduction","littletoe.flexion"],null],"synergists":["flexor_digiti_minimi_foot: flexing the little toe"],"antagonists":["plantar_interossei: the one to the little toe"],"wiki":"Abductor_digiti_minimi_muscle_of_foot","nerve":["Lateral plantar nerve, S2–S3"]},"flexor_hallucis_brevis":{"about":"A two-headed muscle under the big toe's metatarsal. It bends the big toe at its base; two small sesamoid bones sit in its tendons.","actions":["Flexes the big toe at its knuckle"],"moves":["bigtoe.mtp_flexion"],"synergists":["flexor_hallucis_longus","abductor_hallucis","adductor_hallucis"],"antagonists":["extensor_hallucis_longus","extensor_hallucis_brevis"],"wiki":"Flexor_hallucis_brevis_muscle","heads":[{"name":"medial head","note":"Ends on the medial base of the big toe’s proximal phalanx, alongside the abductor hallucis."},{"name":"lateral head","note":"Ends on the lateral base, alongside the adductor hallucis. A sesamoid bone sits in each head’s tendon."}],"nerve":["Medial plantar nerve, S2–S3"]},"adductor_hallucis":{"about":"A deep muscle of the sole with two heads, one slanting and one running across. It draws the big toe toward the others and supports the arch.","actions":["Adducts the big toe, toward the second toe","Holds the heads of the metatarsals together, keeping the transverse arch"],"moves":["bigtoe.adduction",null],"synergists":["flexor_hallucis_brevis: flexing the big toe"],"antagonists":["abductor_hallucis"],"wiki":"Adductor_hallucis_muscle","heads":[{"name":"oblique head","note":"From the bases of the second to fourth metatarsals."},{"name":"transverse head","note":"From the plantar ligaments of the joints at the bases of the third to fifth toes, running across the sole."}],"nerve":["Deep branch of the lateral plantar nerve, S2–S3"]},"flexor_digiti_minimi_foot":{"about":"A small muscle under the fifth metatarsal. It bends the little toe at its base.","actions":["Flexes the little toe at its knuckle"],"moves":["littletoe.flexion"],"synergists":["abductor_digiti_minimi_foot","flexor_digitorum_longus","flexor_digitorum_brevis"],"antagonists":["extensor_digitorum_longus"],"wiki":"Flexor_digiti_minimi_brevis_muscle_of_foot","nerve":["Lateral plantar nerve, superficial branch, S2–S3"]},"plantar_interossei":{"about":"Three muscles on the underside of the foot, between the metatarsals. They draw the toes together.","actions":["Adduct the third, fourth and fifth toes toward the second toe","Flex their knuckles"],"moves":["toes.adduction",null],"synergists":{"flexing the knuckles":["Lumbricals of the foot","dorsal_interossei_foot"]},"antagonists":{"adduction":["dorsal_interossei_foot","abductor_digiti_minimi_foot"]},"wiki":"Plantar_interossei_muscles","heads":[{"name":"first plantar interosseous","note":"To the third toe.","part":"First plantar interosseous of right foot"},{"name":"second plantar interosseous","note":"To the fourth toe.","part":"Second plantar interosseous of right foot"},{"name":"third plantar interosseous","note":"To the little toe.","part":"Third plantar interosseous of right foot"}],"nerve":["Lateral plantar nerve, S2–S3"]},"dorsal_interossei_foot":{"about":"Four two-headed muscles between the metatarsals. They spread the toes apart.","actions":["Abduct the second, third and fourth toes away from the line of the second toe","Flex their knuckles"],"moves":["toes.abduction",null],"synergists":{"abduction":["abductor_digiti_minimi_foot: for the little toe","abductor_hallucis: for the big toe"],"flexing the knuckles":["Lumbricals of the foot","plantar_interossei"]},"antagonists":{"abduction":["plantar_interossei"]},"wiki":"Dorsal_interossei_of_the_foot","nerve":["Lateral plantar nerve, S2–S3"]}}`)},Hi=`https://en.wikipedia.org/wiki/`,Ui=/^[a-z0-9_]+$/;function Wi(e,t){let n=Vi.muscles[e];if(!n)return null;let[r,i]=n.wiki.split(`#`),a=e=>e.replace(/_/g,` `);return{about:n.about,url:Hi+n.wiki,title:i?`${a(r)}: ${a(i)}`:a(r),heads:n.heads??[],actions:n.actions??[],synergists:t?Ki(n.synergists,t):[],antagonists:t?Ki(n.antagonists,t):[],facts:n.nerve?.length?[[`Nerve`,n.nerve.map(e=>({text:e}))]]:[]}}function Gi(e){return(Vi.muscles[e]?.moves??[]).map(e=>e==null?[]:Array.isArray(e)?e:[e])}function Ki(e,t){if(!e)return[];if(typeof e==`string`)return[{text:e}];let n=e=>e.map(e=>qi(e,t)).join(`, `);return Array.isArray(e)?[{text:n(e)}]:Object.entries(e).map(([e,t])=>({label:ft(e),text:n(t)}))}function qi(e,t){let n=e.indexOf(`: `),r=n<0?e:e.slice(0,n),i=n<0?``:e.slice(n+2),a=Ui.test(r)&&t(r)||ft(r.replace(/_/g,` `));return i?a.endsWith(`)`)?`${a}, ${i}`:`${a} (${i})`:a}var Ji={organs:JSON.parse(`{"frontal_lobe":{"about":"The largest lobe of the cerebrum, in front of the central sulcus. It plans and starts movement, and handles judgement, attention and working memory; on the left it usually produces speech.","wiki":"Frontal_lobe"},"parietal_lobe":{"about":"The lobe behind the central sulcus. Its front strip receives touch, pain and position sense from the body; the rest brings the senses together to place the body and things around it in space.","wiki":"Parietal_lobe"},"temporal_lobe":{"about":"The lobe below the lateral sulcus, beside the ear. It holds the hearing cortex, helps understand language and recognise faces, and through the hippocampus inside it lays down new memories.","wiki":"Temporal_lobe"},"occipital_lobe":{"about":"The lobe at the back of the cerebrum, behind the parieto-occipital sulcus. It is the brain's centre for sight: the primary visual cortex lines the calcarine sulcus on its inner face.","wiki":"Occipital_lobe"},"insula":{"about":"A lobe of cortex folded deep in the lateral sulcus, hidden by the frontal, parietal and temporal lobes and ringed by the circular sulcus. It senses the body's inner state: heartbeat, gut, taste, pain.","wiki":"Insular_cortex"},"limbic_lobe":{"about":"The ring of cortex on the inner face of each hemisphere, curving around the corpus callosum: the cingulate and parahippocampal gyri, with the hippocampus. It is central to emotion and memory.","wiki":"Limbic_lobe"},"midbrain":{"about":"The top of the brainstem, between the diencephalon and the pons. Its back carries the colliculi, relays for sight and hearing; it holds nuclei that move the eyes and the substantia nigra.","wiki":"Midbrain"},"pons":{"about":"The bulging middle of the brainstem, between the midbrain and the medulla. It relays signals from the cerebrum to the cerebellum and holds nuclei for chewing, facial movement and breathing rhythm.","wiki":"Pons"},"medulla":{"about":"The lowest part of the brainstem, becoming the spinal cord at the foramen magnum. Its centres keep the heart beating, set blood pressure and drive breathing, and run swallowing and coughing.","wiki":"Medulla_oblongata"},"cerebellum":{"about":"The 'little brain' under the occipital lobes, behind the pons. It coordinates movement, balance and posture and fine-tunes skilled actions; three pairs of peduncles tie it to the brainstem.","wiki":"Cerebellum"},"lateral_ventricle":{"about":"The largest of the brain's four fluid-filled cavities, one in each hemisphere, curving from the frontal lobe back and down into the temporal lobe. Their choroid plexus makes most spinal fluid.","wiki":"Lateral_ventricles"},"choroid_plexus":{"about":"Tufts of capillaries wrapped in special lining cells inside the ventricles. They filter blood plasma into cerebrospinal fluid, about half a litre a day.","wiki":"Choroid_plexus"},"third_ventricle":{"about":"A narrow slit of a ventricle in the midline between the two thalami. Spinal fluid enters it from the lateral ventricles and leaves down the cerebral aqueduct.","wiki":"Third_ventricle"},"cerebral_aqueduct":{"about":"The narrow channel through the midbrain joining the third and fourth ventricles. If it narrows, fluid backs up in the ventricles above it: hydrocephalus.","wiki":"Cerebral_aqueduct"},"fourth_ventricle":{"about":"The tent-shaped ventricle between the pons and medulla in front and the cerebellum behind. Spinal fluid leaves it through three openings into the space round the brain.","wiki":"Fourth_ventricle"},"central_canal":{"about":"The tiny fluid-filled canal down the middle of the spinal cord, carrying on from the fourth ventricle. In adults it is often closed in places.","wiki":"Central_canal"},"cranial_subarachnoid_space":{"about":"The fluid-filled space between the arachnoid and the pia round the brain. Spinal fluid circulates here and drains into the venous sinuses through the arachnoid granulations.","wiki":"Meninges#Subarachnoid_space"},"spinal_subarachnoid_space":{"about":"The fluid-filled space round the spinal cord inside the dura, reaching down to the 2nd sacral vertebra. Below the cord's end, fluid is drawn from it by lumbar puncture.","wiki":"Meninges#Subarachnoid_space"},"nasal_mucosa":{"about":"The moist lining of the nasal cavity. Rich in blood vessels and mucous glands, it warms, moistens and filters the air, and its cilia sweep trapped dust back to the throat.","wiki":"Nasal_mucosa"},"eyeball":{"about":"The globe of the eye, about 24 mm across: the tough white sclera, with the clear cornea in front. The lens focuses light on the retina, whose signals leave through the optic nerve at the back.","wiki":"Human_eye"},"pituitary":{"about":"A pea-sized gland hanging from the hypothalamus by a stalk, seated in the sella turcica of the sphenoid. Its hormones govern growth, the thyroid and adrenal glands, reproduction and water balance.","wiki":"Pituitary_gland"},"pineal":{"about":"A small gland shaped like a pine cone, behind the third ventricle and above the midbrain. It makes melatonin, mostly at night, which helps set the daily rhythm of sleep and waking.","wiki":"Pineal_gland"},"parotid":{"about":"The largest salivary gland, wrapped around the ramus of the mandible in front of the ear. Its duct opens inside the cheek opposite the upper second molar; the facial nerve branches inside it.","wiki":"Parotid_gland"},"submandibular":{"about":"A salivary gland the size of a walnut, under the body of the mandible in the submandibular fossa. It makes most of the saliva at rest; its duct opens under the tongue, beside the frenulum.","wiki":"Submandibular_gland"},"sublingual":{"about":"The smallest of the three main salivary glands, under the tongue in the sublingual fossa of the mandible. It drains through many small ducts into the floor of the mouth.","wiki":"Sublingual_gland"},"thyroid":{"about":"A butterfly-shaped gland in the front of the neck: two lobes beside the larynx and trachea, joined by an isthmus across the second to fourth tracheal rings. Its hormones set the pace of metabolism.","wiki":"Thyroid"},"trachea":{"about":"The windpipe: a tube about 11 cm long, held open by C-shaped rings of cartilage, from the cricoid cartilage of the larynx down to the carina, where it divides into the two main bronchi.","wiki":"Trachea"},"right_bronchus":{"about":"The airway from the carina into the right lung. Shorter, wider and more upright than the left, it is where an inhaled object most often lodges; it divides into a bronchus for each of the three lobes.","wiki":"Bronchus"},"left_bronchus":{"about":"The airway from the carina into the left lung. Longer and more level than the right, it passes under the arch of the aorta and divides into a bronchus for each of the two lobes.","wiki":"Bronchus"},"right_upper_lobe":{"about":"The top lobe of the right lung, above the horizontal fissure. Its apex rises above the first rib into the root of the neck.","wiki":"Lung#Right_lung"},"right_middle_lobe":{"about":"The smallest lobe of the right lung, a wedge at the front between the horizontal and oblique fissures. The left lung has no middle lobe; the lingula of its upper lobe matches it.","wiki":"Lung#Right_lung"},"right_lower_lobe":{"about":"The lowest and largest lobe of the right lung, below and behind the oblique fissure. Its base rests on the dome of the diaphragm.","wiki":"Lung#Right_lung"},"left_upper_lobe":{"about":"The upper lobe of the left lung, above and in front of the oblique fissure. Its front edge has the cardiac notch, where the heart sits, and below it the tongue-like lingula.","wiki":"Lung#Left_lung"},"left_lower_lobe":{"about":"The lower lobe of the left lung, behind and below the oblique fissure, resting on the diaphragm. The left lung is smaller than the right, to make room for the heart.","wiki":"Lung#Left_lung"},"thymus":{"about":"A gland in the anterior mediastinum, behind the sternum and in front of the great vessels. T cells mature here; it is largest in childhood and slowly turns to fat after puberty.","wiki":"Thymus"},"right_atrium":{"about":"Receives blood returning from the body through the superior and inferior venae cavae and passes it through the tricuspid valve to the right ventricle. The heart's pacemaker, the sinoatrial node, is in its wall.","wiki":"Atrium_(heart)#Right_atrium"},"right_ventricle":{"about":"Pumps blood through the pulmonary valve into the pulmonary trunk and on to the lungs. It forms most of the front of the heart; its wall is thinner than the left's, as the lungs need little pressure.","wiki":"Ventricle_(heart)"},"left_atrium":{"about":"Receives oxygen-rich blood from the lungs through the four pulmonary veins and passes it through the mitral valve to the left ventricle. It forms the back of the heart, in front of the esophagus.","wiki":"Atrium_(heart)#Left_atrium"},"left_ventricle":{"about":"The heart's strongest chamber, its wall about three times as thick as the right's. It takes blood in through the mitral valve and pumps it through the aortic valve into the aorta.","wiki":"Ventricle_(heart)"},"ascending_aorta":{"about":"The first part of the aorta, rising about 5 cm from the aortic valve of the left ventricle. The coronary arteries, which feed the heart itself, branch from its root.","wiki":"Ascending_aorta"},"aortic_arch":{"about":"The aorta's curve over the root of the left lung, at the level of the sternal angle. Its branches, the brachiocephalic trunk and the left common carotid and subclavian arteries, feed the head, neck and arms.","wiki":"Aortic_arch"},"thoracic_aorta":{"about":"The descending aorta in the chest, beside the spine from the end of the arch (T4) to the aortic hiatus of the diaphragm (T12). It supplies the chest wall, the esophagus and the bronchi.","wiki":"Thoracic_aorta"},"abdominal_aorta":{"about":"The aorta in the abdomen, from the aortic hiatus at T12 to its bifurcation into the common iliac arteries at L4. Its branches supply the gut, the kidneys and the abdominal wall.","wiki":"Abdominal_aorta"},"pulmonary_trunk":{"about":"The great artery leaving the right ventricle through the pulmonary valve. About 5 cm long, it carries oxygen-poor blood up and back and divides into the right and left pulmonary arteries.","wiki":"Pulmonary_artery#Pulmonary_trunk"},"right_pulmonary_artery":{"about":"Carries oxygen-poor blood from the pulmonary trunk to the right lung, passing behind the ascending aorta and the superior vena cava to the hilum of the right lung.","wiki":"Pulmonary_artery"},"left_pulmonary_artery":{"about":"Carries oxygen-poor blood from the pulmonary trunk to the left lung, in front of the descending aorta. A cord, the ligamentum arteriosum, ties it to the arch of the aorta.","wiki":"Pulmonary_artery"},"right_upper_pulmonary_vein":{"about":"One of the four pulmonary veins, which bring oxygen-rich blood from the lungs to the left atrium. This one drains the upper and middle lobes of the right lung.","wiki":"Pulmonary_vein"},"right_lower_pulmonary_vein":{"about":"One of the four pulmonary veins, which bring oxygen-rich blood from the lungs to the left atrium. This one drains the lower lobe of the right lung.","wiki":"Pulmonary_vein"},"left_upper_pulmonary_vein":{"about":"One of the four pulmonary veins, which bring oxygen-rich blood from the lungs to the left atrium. This one drains the upper lobe of the left lung, with the lingula.","wiki":"Pulmonary_vein"},"left_lower_pulmonary_vein":{"about":"One of the four pulmonary veins, which bring oxygen-rich blood from the lungs to the left atrium. This one drains the lower lobe of the left lung.","wiki":"Pulmonary_vein"},"svc":{"about":"Returns blood from the head, neck, arms and chest to the heart. It forms where the two brachiocephalic veins join, behind the right first costal cartilage, and empties into the right atrium.","wiki":"Superior_vena_cava"},"ivc":{"about":"The body's largest vein, bringing blood from the legs, pelvis and abdomen to the right atrium. It forms from the common iliac veins at L5 and passes behind the liver and through the diaphragm.","wiki":"Inferior_vena_cava"},"esophagus":{"about":"The muscular tube, about 25 cm long, that carries swallowed food from the pharynx to the stomach. It runs behind the trachea and the heart and through the diaphragm to the cardia.","wiki":"Esophagus"},"stomach":{"about":"A J-shaped muscular bag under the left dome of the diaphragm, where food is stored, churned and digested by acid and enzymes. It runs from the cardia, where the esophagus enters, to the pylorus.","wiki":"Stomach"},"duodenum":{"about":"The first part of the small intestine, a C-shaped loop about 25 cm long around the head of the pancreas. Bile and pancreatic juice enter it at the major duodenal papilla.","wiki":"Duodenum"},"jejunum":{"about":"The middle part of the small intestine, from the duodenojejunal flexure. Wide, thick-walled and deeply folded inside, it absorbs most of the nutrients from food.","wiki":"Jejunum"},"ileum":{"about":"The last and longest part of the small intestine, mostly in the lower right abdomen. It absorbs vitamin B12 and bile salts, and empties into the cecum through the ileocecal valve.","wiki":"Ileum"},"cecum":{"about":"The pouch at the start of the large intestine, in the right iliac fossa, below where the ileum opens into it. The appendix hangs from it; above, it carries on as the ascending colon.","wiki":"Cecum"},"appendix":{"about":"A narrow tube, usually 6 to 10 cm long, closed at its tip and opening into the cecum. Its wall is rich in lymphoid tissue; blocked and inflamed, it causes appendicitis.","wiki":"Appendix_(anatomy)"},"ascending_colon":{"about":"The large intestine's climb up the right side of the abdomen, from the cecum to the underside of the liver, where it turns left at the right colic (hepatic) flexure.","wiki":"Ascending_colon"},"transverse_colon":{"about":"The longest and most mobile part of the large intestine, slung across the abdomen on its mesentery from the right colic flexure to the left colic (splenic) flexure.","wiki":"Transverse_colon"},"descending_colon":{"about":"The large intestine's run down the left side of the abdomen, from the left colic flexure to the pelvic brim, where it becomes the sigmoid colon.","wiki":"Descending_colon"},"sigmoid_colon":{"about":"The S-shaped loop of the large intestine in the pelvis, from the pelvic brim to the rectum at about the level of the third sacral vertebra. It holds stool until it moves on.","wiki":"Sigmoid_colon"},"rectum":{"about":"The last part of the large intestine, about 12 cm long, following the curve of the sacrum from the rectosigmoid junction to the anal canal. It holds stool until defecation.","wiki":"Rectum"},"liver_right":{"about":"The largest lobe of the liver, right of the falciform ligament and the gallbladder. Of the liver's eight functional segments it holds V to VIII.","wiki":"Lobes_of_liver#Right_lobe"},"liver_left":{"about":"The left lobe of the liver, a thinner part reaching across the stomach toward the spleen, left of the falciform ligament. It holds segments II and III.","wiki":"Lobes_of_liver#Left_lobe"},"liver_quadrate":{"about":"A square lobe on the underside of the liver, between the gallbladder and the fissure for the ligamentum teres, in front of the porta hepatis. Here it is shown with the rest of segment IV.","wiki":"Lobes_of_liver#Quadrate_lobe"},"liver_caudate":{"about":"A small lobe at the back of the liver, between the inferior vena cava and the fissure for the ligamentum venosum, behind the porta hepatis. It is segment I, with a blood supply of its own.","wiki":"Lobes_of_liver#Caudate_lobe"},"gallbladder":{"about":"A pear-shaped sac in the gallbladder fossa under the liver that stores and concentrates bile. After a fatty meal it squeezes bile through the cystic and common bile ducts into the duodenum.","wiki":"Gallbladder"},"pancreas":{"about":"A long gland behind the stomach. Its head sits in the curve of the duodenum, where its juice enters at the major duodenal papilla; its tail reaches the spleen. Its islets make insulin.","wiki":"Pancreas"},"spleen":{"about":"A fist-sized organ in the upper left abdomen, behind the stomach under ribs 9 to 11. It filters the blood, clearing old red cells, and is part of the immune system. Its vessels enter at the hilum.","wiki":"Spleen"},"right_kidney":{"about":"One of two bean-shaped organs on the back wall of the abdomen, about 11 cm long, that filter the blood into urine. The right kidney sits a little lower than the left, under the liver.","wiki":"Kidney"},"left_kidney":{"about":"One of two bean-shaped organs on the back wall of the abdomen, about 11 cm long, that filter the blood into urine. The left kidney sits a little higher than the right, near the spleen.","wiki":"Kidney"},"right_adrenal":{"about":"A small pyramid-shaped gland capping the upper pole of the right kidney. Its cortex makes cortisol and aldosterone; its medulla makes adrenaline and noradrenaline.","wiki":"Adrenal_gland"},"left_adrenal":{"about":"A small crescent-shaped gland on the upper pole of the left kidney, toward its inner edge. Its cortex makes cortisol and aldosterone; its medulla makes adrenaline and noradrenaline.","wiki":"Adrenal_gland"},"right_ureter":{"about":"The muscular tube, 25 to 30 cm long, that carries urine from the renal pelvis of the right kidney down to the bladder. Waves of contraction push the urine along.","wiki":"Ureter"},"left_ureter":{"about":"The muscular tube, 25 to 30 cm long, that carries urine from the renal pelvis of the left kidney down to the bladder. Waves of contraction push the urine along.","wiki":"Ureter"},"bladder":{"about":"The hollow muscular organ in the pelvis that stores urine. The ureters enter at its back and urine leaves at its neck, through the internal urethral orifice; the three openings mark the trigone.","wiki":"Bladder"},"right_testis":{"about":"The right testis, an oval gland in the scrotum that makes sperm and testosterone. Sperm leave by small ducts into the head of the epididymis, on its back.","wiki":"Testicle"},"left_testis":{"about":"The left testis, an oval gland in the scrotum that makes sperm and testosterone; it usually hangs a little lower than the right. Sperm leave into the head of the epididymis.","wiki":"Testicle"},"right_epididymis":{"about":"The tightly coiled tube along the back of the right testis, where sperm mature and are stored. It runs from its head at the top to its tail, which carries on as the ductus deferens.","wiki":"Epididymis"},"left_epididymis":{"about":"The tightly coiled tube along the back of the left testis, where sperm mature and are stored. It runs from its head at the top to its tail, which carries on as the ductus deferens.","wiki":"Epididymis"},"right_ductus_deferens":{"about":"The muscular tube that carries sperm from the right epididymis up the spermatic cord, through the groin and behind the bladder, where it meets the seminal vesicle's duct.","wiki":"Vas_deferens"},"left_ductus_deferens":{"about":"The muscular tube that carries sperm from the left epididymis up the spermatic cord, through the groin and behind the bladder, where it meets the seminal vesicle's duct.","wiki":"Vas_deferens"},"right_seminal_vesicle":{"about":"A coiled gland about 5 cm long behind the bladder that makes most of the fluid in semen. Its duct joins the ductus deferens as the ejaculatory duct, which runs through the prostate.","wiki":"Seminal_vesicles"},"left_seminal_vesicle":{"about":"A coiled gland about 5 cm long behind the bladder that makes most of the fluid in semen. Its duct joins the ductus deferens as the ejaculatory duct, which runs through the prostate.","wiki":"Seminal_vesicles"},"prostate":{"about":"The walnut-sized gland under the bladder that wraps the first part of the urethra and adds a thin fluid to semen. The two ejaculatory ducts pass through it into the urethra.","wiki":"Prostate"},"urethra":{"about":"The tube that takes urine from the bladder, and semen, out of the body: through the prostate and along the corpus spongiosum to the tip of the glans. In a man it is about 20 cm long.","wiki":"Urethra"},"corpus_cavernosum":{"about":"The two columns of erectile tissue along the top of the penis. At its root they part as the crura, fixed to the ischiopubic rami; filling with blood, they make the penis erect.","wiki":"Corpus_cavernosum_penis"},"corpus_spongiosum":{"about":"The column of erectile tissue along the underside of the penis, around the urethra. It starts at the bulb, on the perineal membrane, and widens at its end into the glans.","wiki":"Corpus_spongiosum"},"glans_penis":{"about":"The rounded tip of the penis: the widened end of the corpus spongiosum, capping the ends of the corpora cavernosa. The urethra opens at its tip.","wiki":"Glans_penis"},"uterus":{"about":"The hollow muscular organ between the bladder and the rectum where a pregnancy grows. The uterine tubes open into its upper corners; its neck, the cervix, opens into the vagina below.","wiki":"Uterus"},"right_uterine_tube":{"about":"The right of the two tubes, about 10 cm long, from the uterus out to the ovaries. Its fringed end, the fimbriae, takes up the egg the ovary releases; it is usually fertilized here.","wiki":"Fallopian_tube"},"left_uterine_tube":{"about":"The left of the two tubes, about 10 cm long, from the uterus out to the ovaries. Its fringed end, the fimbriae, takes up the egg the ovary releases; it is usually fertilized here.","wiki":"Fallopian_tube"},"right_ovary":{"about":"The right ovary, an almond-shaped gland beside the uterus that holds the eggs and makes estrogen and progesterone. The ovarian ligament ties it to the uterus.","wiki":"Ovary"},"left_ovary":{"about":"The left ovary, an almond-shaped gland beside the uterus that holds the eggs and makes estrogen and progesterone. The ovarian ligament ties it to the uterus.","wiki":"Ovary"},"right_mammary_gland":{"about":"The milk-making gland of the right breast: 15 to 20 lobes whose ducts widen into lactiferous sinuses and open at the nipple. It lies in the breast's fat, on the fascia of pectoralis major.","wiki":"Mammary_gland"},"left_mammary_gland":{"about":"The milk-making gland of the left breast: 15 to 20 lobes whose ducts widen into lactiferous sinuses and open at the nipple. It lies in the breast's fat, on the fascia of pectoralis major.","wiki":"Mammary_gland"}}`)},Yi=`https://en.wikipedia.org/wiki/`;function Xi(e){let t=Ji.organs[e];if(!t)return null;let[n,r]=t.wiki.split(`#`),i=e=>e.replace(/_/g,` `);return{about:t.about,url:Yi+t.wiki,title:r?`${i(n)}: ${i(r)}`:i(n)}}var Zi=16,Qi=.7,$i=.8,ea=.22,ta=.22,na=.7,ra=[Math.PI/3,-Math.PI/3,2*Math.PI/3,-2*Math.PI/3,Math.PI],ia=new K,aa=new J,oa=new J;function sa(e,t){return t.position?t.position():t.state===`placed`?t.home:e.positionOf?e.positionOf(t):t.mesh.position}function ca(e,t){let{stage:n,game:r}=e,{rig:i}=n,a=sa(r,t).clone(),o=la(t),s=r.solids?r.solids(t):[],c=(e,t,n)=>(aa.set(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)).multiplyScalar(n).add(a),ua(aa,o,s)),l=2*i.tanHalfFov*Math.min(1,i.camera.aspect),u=Math.min(Math.max(t.radius/(ea*l),ta),i.fitDistance()),d=e.inspector?.aside??0,f=n.project(a),p=t.radius*n.pixelsPerMetre(a),m=Math.min(i.width,i.height),h=t.radius*i.height/(2*u*i.tanHalfFov);if(f.visible&&f.x>2*d+.1*(i.width-2*d)&&f.x<.9*i.width&&f.y>.1*i.height&&f.y<.9*i.height&&p>=.5*h&&p<=.46*m){let e=ua(n.camera.position,o,s);if(e>=$i)return{moved:!1,share:e}}let g=new J(0,0,1).applyQuaternion(t.pose.clone().invert()),_={yaw:Math.atan2(g.x,g.z),tilt:Math.max(-.7,Math.min(na,Math.asin(Math.max(-1,Math.min(1,g.y)))))},v={..._,share:c(_.yaw,_.tilt,u)};if(v.share<Qi)for(let e of ra){let t=c(_.yaw+e,0,u);t>v.share+1e-6&&(v={yaw:_.yaw+e,tilt:0,share:t})}let y=2*u*i.tanHalfFov/i.height,b=a.clone().addScaledVector(oa.set(Math.cos(v.yaw),0,-Math.sin(v.yaw)),-d*y);return i.flyTo({target:b,dist:u,yaw:v.yaw,tilt:v.tilt,roll:0},560),{moved:!0,share:v.share}}function la(e){let{mesh:t}=e;t.updateMatrixWorld();let n=t.geometry.getAttribute(`position`),r=[];for(let e=0;e<Zi;e++){let i=Math.min(n.count-1,Math.floor((e+.5)*n.count/Zi));r.push(new J().fromBufferAttribute(n,i).applyMatrix4(t.matrixWorld))}return r}function ua(e,t,n){if(!n.length)return 1;let r=0;for(let i of t){let t=oa.subVectors(i,e).length();ia.set(e,oa.divideScalar(t)),ia.near=0,ia.far=t-.004;let a=!1;for(let e of n)if(ia.intersectObject(e,!1).length){a=!0;break}a||(r+=1)}return r/t.length}var da=30,fa=`(min-aspect-ratio: 5/4) and (min-width: 620px) and (min-height: 521px)`,pa={bone:`a bone`,muscle:`a muscle`,organ:`an organ`,feature:`a feature`},ma={tray:`in the drawer`,loose:`out of the drawer`,placed:`in place`},ha={bone:e=>Bi(e.id),muscle:e=>Wi(e.kind),organ:e=>Xi(e.kind)},ga=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,` `).trim();function _a(e,t){let n=` ${t}`,r=!0;for(let i of e){if(!t.includes(i))return-1;n.includes(` ${i}`)||(r=!1)}return t.startsWith(e.join(` `))?0:r?1:2}var va=class{constructor(e,t){this.app=e,this.els=t,this._indexes=new WeakMap,this._drawer=null,this._rows=[],this._active=-1,this._wide=window.matchMedia(fa),this._wide.addEventListener(`change`,()=>{this.compact||this._collapse()});let{input:n,list:r,open:i,close:a}=t;i.addEventListener(`click`,()=>this.open()),a.addEventListener(`click`,()=>this.close({refocus:!0})),n.addEventListener(`input`,()=>this._render()),n.addEventListener(`focus`,()=>{n.value.trim()&&this._render()}),n.addEventListener(`blur`,()=>this._leave()),n.addEventListener(`keydown`,e=>this._onKey(e)),r.addEventListener(`mousedown`,e=>e.preventDefault()),a.addEventListener(`mousedown`,e=>e.preventDefault()),r.addEventListener(`click`,e=>{let t=e.target.closest(`.find-row`);t&&this.pick(this._rows[Number(t.dataset.row)].item)}),r.addEventListener(`pointermove`,e=>{let t=e.target.closest(`.find-row`);t&&e.pointerType===`mouse`&&this._activate(Number(t.dataset.row),{scroll:!1})}),window.addEventListener(`keydown`,e=>{e.key!==`/`||e.ctrlKey||e.metaKey||e.altKey||t.root.hidden||(e.target instanceof HTMLElement?e.target:null)?.closest(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||(e.preventDefault(),this.open())}),e.onGame(`state`,()=>{r.hidden||this._syncWhere()}),e.onGame(`deal`,()=>{this.sync(),r.hidden||this._render()}),this.sync()}get compact(){return!this._wide.matches}_collapse(){this.els.drawer.classList.remove(`is-finding`),this.els.open.setAttribute(`aria-expanded`,`false`)}_named(e){return e.named?e.items.length>0&&e.items.every(t=>e.named(t)):this.app.settings.names}sync(){let{game:e}=this.app,{root:t,input:n,open:r,close:i,list:a}=this.els,o=`Find ${e.one??pa[e.noun]}`;t.hidden=!this._named(e),n.placeholder=o,n.setAttribute(`aria-label`,`${o} by name`),r.setAttribute(`aria-label`,`${o} by name`),r.title=`${o} by name`,i.setAttribute(`aria-label`,`Close the search`),i.title=`Close the search`,a.setAttribute(`aria-label`,`${ft(e.nouns??`${e.noun}s`)} found`);let s=e.drawerKey??e;(this._drawer!==s||t.hidden)&&this.close(),this._drawer=s}open(){let{drawer:e,open:t,input:n}=this.els;this.compact&&(e.classList.add(`is-finding`),t.setAttribute(`aria-expanded`,`true`)),n.focus(),n.select()}close({refocus:e=!1}={}){let{open:t,input:n}=this.els,r=this.compact;if(n.value=``,this._render(),this._collapse(),document.activeElement===n){if(e&&!r)return;n.blur()}e&&r&&t.focus()}pick(e,{byKey:t=!1}={}){let{app:n}=this;this.close(),n.game.select(e),e.state!==`shelf`&&(e.state===`tray`?n.tray.reveal(e,{focus:t}):(n.game.face?n.game.face(e):ca(n,e),n.hud.ring(e)))}_leave(){let{list:e,input:t}=this.els;e.hidden=!0,t.setAttribute(`aria-expanded`,`false`),!t.value.trim()&&this.els.drawer.classList.contains(`is-finding`)&&this.close(),(window.scrollX||window.scrollY)&&window.scrollTo(0,0)}_onKey(e){let{list:t}=this.els;if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(t.hidden||!this._rows.length)return;e.preventDefault();let n=this._rows.length;this._activate((this._active+(e.key===`ArrowDown`?1:n-1))%n)}else e.key===`Enter`?(e.preventDefault(),!t.hidden&&this._rows[this._active]&&this.pick(this._rows[this._active].item,{byKey:!0})):e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.close({refocus:this.els.input.value!==``||this.compact}))}_index(e){let t=e.drawerKey??e,{items:n}=e,r=this._indexes.get(t);if(!r||r.length!==n.length||r.some((e,t)=>e.item!==n[t])){let i=new Map(e.regions.map(e=>[e.id,e.name]));r=n.map(t=>{let{meta:n}=t,r=e.infoFor?e.infoFor(n):ha[e.noun]?.(n);return{item:t,region:i.get(n.region)??``,name:ga(n.name),plain:ga(n.name.replace(/^(Left|Right) /,``)),latin:n.latin?ga(n.latin):``,said:ga([r?.about,...r?.actions??[]].filter(Boolean).join(` `))}}),this._indexes.set(t,r)}return r}search(e){let t=ga(e).split(` `).filter(Boolean);if(!t.length)return{rows:[],more:0,mentions:!1};let n=this._index(this.app.game),r=t.join(` `),i=[];for(let e of n){let n=_a(t,e.name);if(n>0&&e.plain.startsWith(r)&&(n=0),e.latin){let r=_a(t,e.latin);r>=0&&(n<0||r+.5<n)&&(n=r+.5)}n>=0&&i.push([n,e])}let a=!i.length;if(a)for(let e of n){let n=_a(t,e.said);n>=0&&n<2&&i.push([0,e])}return i.sort((e,t)=>e[0]-t[0]||e[1].plain.localeCompare(t[1].plain,`en`,{numeric:!0})||e[1].name.localeCompare(t[1].name,`en`)),{rows:i.slice(0,da).map(([,e])=>e),more:Math.max(0,i.length-da),mentions:a}}_render(){let{list:e,input:t,count:n}=this.els,r=this.app.game.noun,i=t.value.trim(),{rows:a,more:o,mentions:s}=this.search(i);this._rows=a,this._active=a.length?0:-1;let c=i!==``&&document.activeElement===t;if(e.hidden=!c,t.setAttribute(`aria-expanded`,String(c)),!c){e.replaceChildren(),t.removeAttribute(`aria-activedescendant`),n.textContent=``;return}let l=a.length+o,u=[];l?s&&u.push(this._note(`No ${r} has that name. ${l===1?`This one mentions`:`These mention`} it:`)):u.push(this._note(`No ${r} found for “${i}”.`)),a.forEach((e,t)=>u.push(this._row(e,t))),o&&u.push(this._note(`${o} more. Type more of the name to narrow them down.`)),e.replaceChildren(...u),e.scrollTop=0,n.textContent=l?`${l} found`:`No ${r} found`,this._mark({scroll:!1})}_note(e){let t=document.createElement(`li`);return t.className=`find-note`,t.setAttribute(`role`,`presentation`),t.textContent=e,t}_row({item:e,region:t},n){let r=document.createElement(`li`);r.className=`find-row`,r.id=`find-row-${n}`,r.dataset.row=n,r.dataset.id=e.id,r.setAttribute(`role`,`option`);let i=document.createElement(`span`);if(i.className=`find-name`,i.textContent=e.meta.name,e.meta.latin){let t=document.createElement(`i`);t.lang=`la`,t.textContent=e.meta.latin,i.append(` `,t)}let a=document.createElement(`span`);return a.className=`find-where`,r.append(i,a),this._where(a,e,t),r}_where(e,t,n){e.dataset.state=t.state;let r=this.app.game.where?.(t)??ma[t.state]??``;e.textContent=n&&r?`${n}, ${r}`:n||ft(r)}_syncWhere(){this.els.list.querySelectorAll(`.find-row`).forEach(e=>{let t=this._rows[Number(e.dataset.row)];t&&this._where(e.querySelector(`.find-where`),t.item,t.region)})}_activate(e,t){this._active=e,this._mark(t)}_mark({scroll:e=!0}={}){let{list:t,input:n}=this.els,r=null;t.querySelectorAll(`.find-row`).forEach(e=>{let t=Number(e.dataset.row)===this._active;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-selected`,String(t)),t&&(r=e)}),r?(n.setAttribute(`aria-activedescendant`,r.id),e&&r.scrollIntoView({block:`nearest`})):n.removeAttribute(`aria-activedescendant`)}},ya={lift:8,set:12,done:12};function ba(e){let t=ya[e];if(t)try{navigator.vibrate?.(t)}catch{}}var xa={native:!1,enabled:!0,_play:ba,log:null,play(e){this.log?.push(e),this.enabled&&this._play(e)},use(e){this._play=e,this.native=!0}};function Sa(e){let t=null;e.onGame(`fit`,(n,r)=>{let{game:i}=e;if(i.dragging!==n){t!==n&&i.dragging||(t=null);return}let a=r.near&&i.mode.feedback;a&&t!==n&&xa.play(`near`),t=a?n:null}),e.onGame(`attach`,t=>{e.isApplying()||t.attached.size<t.ends.length&&xa.play(`attach`)}),e.onGame(`set`,()=>{e.isApplying()||xa.play(e.game.complete?`done`:`set`)}),e.onGame(`out`,()=>{e.isApplying()||xa.play(`lift`)}),e.onGame(`deal`,()=>{t=null})}function Ca(e){"@babel/helpers - typeof";return Ca=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Ca(e)}function wa(e,t){if(Ca(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(Ca(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Ta(e){var t=wa(e,`string`);return Ca(t)==`symbol`?t:t+``}function Ea(e,t,n){return(t=Ta(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Da=`bones206:v2`,Oa=`bones206:muscles:v1`,ka=`bones206:organs:v1`,Aa=`bones206:features:v1`,ja=`bones206:fascia:v1`,Ma=`bones206:vessels:v1`,Na=`bones206:nerves:v1`,Pa=`bones206:lymph:v1`,Fa=`bones206:sen:v1`,Ia=`bones206:v1`,La=`bones206:profile`,Ra=e=>e.replace(/^bones206:/,`bones206:whole:`),za=[Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa],Ba=e=>e.replace(/^bones206:/,`bones206:full:`),Va=za.filter(e=>e!==Aa),Ha=[...za,...Va.map(Ra),...Va.map(Ba),La],Ua=class e{constructor(e=Da){this.key=e,this.old=e===`bones206:v2`?Ia:null,this.available=Ka()}read(){return Ja(qa(this.key))??(this.old?Ja(qa(this.old)):null)}write(t){let n=JSON.stringify(t);try{localStorage.setItem(this.key,n),this.old&&!this._oldGone&&(localStorage.removeItem(this.old),this._oldGone=!0)}catch{return this.available=!1,!1}return e.mirror?.(this.key,n),!0}watch(e){window.addEventListener(`storage`,t=>{if(t.key!==this.key)return;let n=Ja(t.newValue);n&&e(n)})}};Ea(Ua,`mirror`,null);function Wa(){try{let e=JSON.parse(qa(La));return e?.full===!0?`full`:e?.whole===!0?`whole`:null}catch{return null}}function Ga(e){let t=JSON.stringify({v:1,whole:e===`whole`,full:e===`full`});try{localStorage.setItem(La,t)}catch{return!1}return Ua.mirror?.(La,t),!0}function Ka(){try{let e=`${Da}:probe`;return localStorage.setItem(e,`1`),localStorage.removeItem(e),!0}catch{return!1}}function qa(e){try{return localStorage.getItem(e)}catch{return null}}function Ja(e){try{let t=JSON.parse(e);return t&&typeof t==`object`&&Number.isInteger(t.seed)?t:null}catch{return null}}var Ya=`206 Bones`,Xa=4194304,Za=6e3,Qa=[`bones`,`muscles`,`organs`,`features`,`fascia`,`vessels`,`nerves`,`lymph`,`sen`,`postures`],$a=`bones206:v1`,eo=e=>typeof e==`boolean`,to=e=>Number.isFinite(e)&&e>=0,no=e=>typeof e==`string`&&e.length<=120,ro=e=>no(e)&&e.length>0,io=e=>Array.isArray(e)&&e.length<=Za&&e.every(ro),ao=e=>Array.isArray(e)&&e.length===3&&e.every(Number.isFinite),oo=e=>!!e&&typeof e==`object`&&!Array.isArray(e)&&Object.keys(e).length<=Za,so=e=>t=>oo(t)&&Object.entries(t).every(([t,n])=>ro(t)&&e(n)),co=e=>t=>e.includes(t),lo=e=>t=>t===null||e(t),uo=e=>Array.isArray(e)&&e.length<=Za&&e.every(e=>Array.isArray(e)&&e.length===4&&ro(e[0])&&ao(e.slice(1))),fo=e=>oo(e)&&[e.yaw,e.tilt,e.roll,e.dist].every(Number.isFinite)&&ao(e.target),po=e=>Array.isArray(e)&&e.length<=32&&e.every(e=>Number.isInteger(e)&&e>=0&&e<64),mo={v:Number.isFinite,seed:Number.isInteger,hints:to,ms:to,savedAt:Number.isFinite,region:lo(no),clear:io},ho={...mo,mode:co(Object.keys(st)),names:eo,haptics:eo,sex:co(ct),game:co(Qa),placed:io,loose:uo,about:lo(eo),view:fo,body:eo,out:io},go={...mo,placed:io,attached:so(po),loose:uo,bonesClear:eo,body:eo,out:io},_o={v:Number.isFinite,seed:Number.isInteger,ms:to,savedAt:Number.isFinite,region:lo(no),open:lo(ro),names:eo,bones:so(e=>oo(e)&&(e.placed===void 0||so(e=>e===0||e===1)(e.placed))&&(e.loose===void 0||so(ao)(e.loose))&&(e.hints===void 0||to(e.hints))&&(e.ms===void 0||to(e.ms)))},vo={v:Number.isFinite,whole:eo,full:eo};function yo(e){return e===`bones206:profile`?vo:e===`bones206:features:v1`?_o:/^bones206:(whole:|full:)?v2$/.test(e)?ho:go}function bo(e,t){let n=yo(e);if(!oo(t))return{record:null,field:``};let r={};for(let e of Object.keys(t))if(Object.prototype.hasOwnProperty.call(n,e)){if(!n[e](t[e]))return{record:null,field:e};r[e]=t[e]}return n!==vo&&!Number.isInteger(r.seed)?{record:null,field:`seed`}:{record:r,field:null}}function xo(){let e={};for(let t of Ha){let n=null;try{n=JSON.parse(localStorage.getItem(t))}catch{}oo(n)&&(e[t]=n)}return e}function So(e,{version:t=``,now:n=new Date}={}){return{name:`206-bones-progress-${`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}-${String(n.getDate()).padStart(2,`0`)}`}.json`,text:`${JSON.stringify({app:Ya,format:1,version:t,exported:n.toISOString(),records:e},null,1)}\n`}}function Co(e){if(typeof e!=`string`||!e.trim())return wo(`There is nothing in it.`);if(e.length>Xa)return wo(`It is too large to be a progress file.`);let t;try{t=JSON.parse(e)}catch{return wo(`It is not a JSON file (it could not be read as one).`)}if(!oo(t)||!oo(t.records)||t.app!==void 0&&t.app!==Ya||t.format!==void 0&&!(Number.isInteger(t.format)&&t.format>=1))return wo(`It is not a 206 Bones progress file.`);if(t.format>1)return wo(`It was made by a newer version of 206 Bones than this one. Update this one, then import it.`);let n={};for(let e of Ha){if(!Object.prototype.hasOwnProperty.call(t.records,e))continue;let{record:r,field:i}=bo(e,t.records[e]);if(!r)return wo(`Its record "${e}" is not in the form the app writes${i?` (${i})`:``}, so nothing was imported.`);n[e]=r}let r=Object.keys(n).filter(e=>e!==La);return r.length?{ok:!0,records:n,exported:typeof t.exported==`string`&&!Number.isNaN(Date.parse(t.exported))?new Date(t.exported):null,version:no(t.version)?t.version:``,profile:n[`bones206:profile`]?.full?`full`:n[`bones206:profile`]?.whole?`whole`:null,modes:r.filter(e=>!/^bones206:(whole|full):/.test(e)).length,whole:r.some(e=>e.startsWith(`bones206:whole:`)),full:r.some(e=>e.startsWith(`bones206:full:`))}:wo(`It holds no progress.`)}var wo=e=>({ok:!1,reason:e});function To(e){let t=new Map,n=[...Ha,$a];try{for(let e of n)t.set(e,localStorage.getItem(e));for(let t of n)e[t]?localStorage.setItem(t,JSON.stringify(e[t])):localStorage.removeItem(t)}catch{try{for(let[e,n]of t)n==null?localStorage.removeItem(e):localStorage.setItem(e,n)}catch{}return!1}return Promise.all(Ha.map(t=>Ua.mirror?.(t,e[t]?JSON.stringify(e[t]):null))).then(()=>!0,()=>!0)}var Eo=1600,Do=2400,Oo=3e3,ko={bone:`bones in place`,muscle:`muscles attached`,organ:`organs in place`},Ao={bone:1,muscle:.55,organ:.42},jo=class{constructor(e,t){this.app=e,this.els=t,this._setLabel=null,this._site=null,this._found=null,this._spin=!1;let{stage:n}=e;e.onGame(`progress`,()=>this._renderTally()),e.onGame(`set`,e=>this._announceSet(e)),e.onGame(`hint`,()=>n.invalidate()),e.onGame(`hintend`,()=>{t.beacon.hidden=!0}),e.onGame(`select`,()=>n.invalidate()),e.onGame(`complete`,()=>this._finish()),e.onGame(`fit`,(e,t)=>this._siteFit(e,t)),e.onGame(`attach`,(e,t)=>this._showSite(t,!0)),e.onGame(`select`,()=>{this._site&&!this._site.attached&&this._hideSite()}),e.onGame(`select`,e=>{e!==this._found&&this._unring()}),e.onGame(`deal`,()=>this._unfinish()),e.onGame(`out`,()=>{(!t.done.hidden||this._spin)&&this._unfinish()}),n.onRender(()=>this._placeMarkers()),t.views.addEventListener(`click`,e=>{let t=e.target.closest(`[data-view]`);t&&(this._spin=!1,n.rig.flyToView(t.dataset.view))}),n.canvas.addEventListener(`pointerdown`,()=>{this._spin=!1}),this._bindOptions(),this._renderTally()}switchGame(){this._unring(),this._unfinish(),this._renderTally(),this.app.game.complete&&this._finish({quiet:!0})}_renderTally(){let{game:e}=this.app,{els:t}=this,n=e.tally??{count:e.placedCount,total:e.items.length,noun:ko[e.noun]},r=n.count,i=n.total;t.tallyCount.textContent=r,t.tallyTotal.textContent=i,t.tallyNoun.textContent=n.noun,t.progress.setAttribute(`aria-label`,ft(n.noun)),t.progress.setAttribute(`aria-valuenow`,r),t.progress.setAttribute(`aria-valuemax`,i),t.progressFill.style.transform=`scaleX(${r/i})`}ring(e){let t=this.els.found;this._spin=!1,this._found=e,t.hidden=!0,t.offsetWidth,t.hidden=!1,clearTimeout(this._foundTimer),this._foundTimer=setTimeout(()=>this._unring(),Oo),this._endFlash=e.mesh?this.app.stage.flash(e.mesh,Y.brass,Oo):null,this.app.stage.invalidate()}_unring(){clearTimeout(this._foundTimer),this._endFlash?.(),this._endFlash=null,this._found=null,this.els.found.hidden=!0}_announceSet(e){let t=this.els.setLabel;t.textContent=e.meta.name,t.hidden=!1,t.classList.remove(`is-leaving`),this._setLabel={bone:e,until:performance.now()+Eo},clearTimeout(this._setLabelTimer),this._setLabelTimer=setTimeout(()=>{t.classList.add(`is-leaving`),this._setLabelTimer=setTimeout(()=>{t.hidden=!0,this._setLabel=null},260)},Eo),this.app.stage.invalidate()}_siteFit(e,t){let{game:n,settings:r}=this.app;e.ends&&(t?.near&&t.end&&n.mode.feedback&&r.names&&n.dragging===e?this._showSite(t.end,!1):this._site&&!this._site.attached&&this._hideSite())}_showSite(e,t){let n=this.els.siteLabel;(!this._site||this._site.end!==e||this._site.attached!==t||n.classList.contains(`is-leaving`))&&(n.textContent=ot(e.label),n.classList.toggle(`is-attached`,t),n.classList.remove(`is-leaving`),n.hidden=!1,this._site={anchor:new J().fromArray(e.site.anchor),end:e,attached:t}),clearTimeout(this._siteTimer),t&&(this._siteTimer=setTimeout(()=>this._hideSite(),Do)),this.app.stage.invalidate()}_hideSite(){let e=this.els.siteLabel;clearTimeout(this._siteTimer),this._site&&(e.classList.add(`is-leaving`),this._siteTimer=setTimeout(()=>{e.hidden=!0,this._site=null},260))}_placeMarkers(){let{game:e,stage:t}=this.app,{beacon:n,locator:r,found:i,setLabel:a,siteLabel:o}=this.els,s=e.hinted,c=s&&e.hintSpot(s);if(n.hidden=!c,c){let e=t.project(c.position),r=Math.max(44,2.4*c.radius*t.pixelsPerMetre(c.position));n.style.transform=`translate(${e.x}px, ${e.y}px)`,n.style.setProperty(`--size`,`${Math.min(r,240)}px`)}let l=e.selected,u=l&&l.state===`loose`&&(e.positionOf?e.positionOf(l):l.mesh.position),d=u&&l.radius*t.pixelsPerMetre(u)<13;if(r.hidden=!d,d){let e=t.project(u);r.style.transform=`translate(${e.x}px, ${e.y}px)`}if(this._found){let n=sa(e,this._found),r=t.project(n),a=Math.max(52,2.3*this._found.radius*t.pixelsPerMetre(n));i.style.transform=`translate(${r.x}px, ${r.y}px)`,i.style.setProperty(`--size`,`${Math.round(Math.min(a,.92*Math.min(t.rig.width,t.rig.height)))}px`)}if(this._site){let e=t.project(this._site.anchor);o.style.transform=`translate(${e.x}px, ${e.y-16}px) translate(-50%, -100%)`}if(this._setLabel){let e=t.project(this._setLabel.bone.home),n=14+this._setLabel.bone.radius*t.pixelsPerMetre(this._setLabel.bone.home)*.5;a.style.transform=`translate(${e.x}px, ${e.y-Math.min(n,90)}px) translate(-50%, -100%)`}}_bindOptions(){let{els:e,app:t}=this,{settings:n}=t;e.modes.replaceChildren(...Object.entries(st).map(([e,t])=>{let n=document.createElement(`label`);n.className=`mode`;let r=document.createElement(`input`);r.type=`radio`,r.name=`mode`,r.value=e,r.id=`mode-${e}`;let i=document.createElement(`span`),a=document.createElement(`strong`);a.textContent=t.label;let o=document.createElement(`small`);return o.textContent=t.blurb,i.append(a,o),n.append(r,i),n})),e.sexes.replaceChildren(...Object.entries(mt).map(([e,t])=>{let n=document.createElement(`label`);n.className=`mode`;let r=document.createElement(`input`);r.type=`radio`,r.name=`sex`,r.value=e,r.id=`sex-${e}`;let i=document.createElement(`span`),a=document.createElement(`strong`);a.textContent=t.label;let o=document.createElement(`small`);return o.textContent=t.blurb,i.append(a,o),n.append(r,i),n}));let r=()=>{var r;for(let t of e.modes.querySelectorAll(`input`))t.checked=t.value===n.mode;for(let t of e.sexes.querySelectorAll(`input`))t.checked=t.value===n.sex;e.names.checked=n.names,e.whole.checked=!!n.whole,e.full.checked=!!n.full,e.hapticsSection.hidden=!xa.native,e.haptics.checked=n.haptics;let{game:i}=t,a=i.placedCount,o=i.noun,s=i.nouns??`${o}s`,c=i.restartText?.();if(e.restartNote.textContent=c?c.note:a?`This puts all ${a} ${a===1?o:s} in place back in the drawer.`:`This reshuffles the drawer.`,e.restart.textContent=c?c.label:`Start the ${s} again`,(r=e.restartYes.dataset).text??(r.text=e.restartYes.textContent),e.restartYes.textContent=c?.confirm??e.restartYes.dataset.text,e.restartConfirm.hidden=!0,e.restart.hidden=!1,n.full){let t=i.items.length-a;e.restartNote.textContent=t?`${t===1?`1 ${o} is`:`${t} ${s} are`} out of the body. This puts ${t===1?`it`:`them all`} back in place.`:`Every ${o} is in place. Take one out from its panel (tap it in the body, then Take it out) to place it yourself.`,e.restart.textContent=t===1?`Put it back in place`:`Put them all back in place`,e.restart.hidden=!t}e.saveNote.textContent=t.slot.available?t.native?`Progress is saved as you go, on this device. Removing the app starts the game over.`:`Progress is saved as you go, in this browser on this device. Clearing this site's data starts the game over.`:`This browser is not letting the page save (a private window can do this), so progress will be lost when the page closes.`,e.saveNote.classList.toggle(`is-warning`,!t.slot.available)};e.open.addEventListener(`click`,()=>{r(),e.sheet.showModal()}),e.close.addEventListener(`click`,()=>e.sheet.close()),e.sheet.addEventListener(`click`,t=>{t.target===e.sheet&&e.sheet.close()}),e.modes.addEventListener(`change`,e=>{e.target.name===`mode`&&t.setMode(e.target.value)}),e.names.addEventListener(`change`,()=>t.setNames(e.names.checked)),e.whole.addEventListener(`change`,()=>{e.sheet.close(),t.setProfile(e.whole.checked?`whole`:null)}),e.full.addEventListener(`change`,()=>{e.sheet.close(),t.setProfile(e.full.checked?`full`:null)}),e.haptics.addEventListener(`change`,()=>t.setHaptics(e.haptics.checked)),e.sexes.addEventListener(`change`,n=>{n.target.name===`sex`&&(e.sheet.close(),t.setSex(n.target.value))}),e.restart.addEventListener(`click`,()=>{t.game.placedCount===0||n.full?(t.restart(),e.sheet.close()):(e.restart.hidden=!0,e.restartConfirm.hidden=!1)}),e.restartYes.addEventListener(`click`,()=>{t.restart(),e.sheet.close()}),e.restartNo.addEventListener(`click`,()=>{e.restartConfirm.hidden=!0,e.restart.hidden=!1}),e.again.addEventListener(`click`,()=>t.restart()),this._bindTransfer(),e.sheet.addEventListener(`close`,()=>this._resetTransfer())}_bindTransfer(){let{els:e,app:t}=this;e.exportProgress.addEventListener(`click`,async()=>{this._offer(null);let n=t.exportProgress();e.progressText.value=n.text,this._say(``),this._say(await this._handOver(n))}),e.importProgress.addEventListener(`click`,()=>e.importFile.click()),e.importFile.addEventListener(`change`,async()=>{let t=e.importFile.files?.[0];if(e.importFile.value=``,!t)return;if(t.size>8e6){this._offer({ok:!1,reason:`It is too large to be a progress file.`},t.name);return}let n=``;try{n=await t.text()}catch{}this._offer(Co(n),t.name)}),e.importText.addEventListener(`click`,()=>this._offer(Co(e.progressText.value))),e.copyProgress.addEventListener(`click`,async()=>{e.progressText.value||(e.progressText.value=t.exportProgress().text),this._say(await this._copy(e.progressText.value)?`Copied. Paste it somewhere to keep it: a note, a message to yourself.`:`This browser would not copy it. Select the text above and copy it by hand.`,!1)}),e.importYes.addEventListener(`click`,async()=>{let n=this._pending;n&&(e.importYes.disabled=!0,await t.importProgress(n.records)||(e.importYes.disabled=!1,this._offer(null),this._say(`Not imported: this browser is not letting the page save, so there is nowhere to put it.`,!0)))}),e.importNo.addEventListener(`click`,()=>{this._offer(null),this._say(`Nothing was changed.`)})}_say(e,t=!1){let{transferNote:n}=this.els;n.textContent=e,n.hidden=!e,n.classList.toggle(`is-warning`,t)}_offer(e,t=``){let{els:n}=this;if(this._pending=e?.ok?e:null,n.importConfirm.hidden=!this._pending,n.importYes.disabled=!1,!e)return;if(!e.ok){this._say(`Not imported. ${e.reason}`,!0);return}let r=e.exported?` exported on ${e.exported.toLocaleDateString(void 0,{dateStyle:`long`})} at ${e.exported.toLocaleTimeString(void 0,{timeStyle:`short`})}`:``,i=[`${e.modes===1?`1 mode`:`${e.modes} modes`}`,...e.whole?[`the whole body`]:[],...e.full?[`the body with everything in place`]:[]],a=i.length>1?`${i.slice(0,-1).join(`, `)} and ${i[i.length-1]}`:i[0];this._say(`${t?`${t}:`:`This text:`}${r}${e.version?`${r?`,`:``} from version ${e.version}`:``}. It holds progress in ${a}. Importing it replaces all progress on this device with that, and cannot be undone.`)}_resetTransfer(){this._offer(null),this._say(``)}async _handOver({name:e,text:t}){let{app:n,els:r}=this,i=null;try{i=new File([t],e,{type:`application/json`})}catch{}let a=n.native===`ios`||window.matchMedia(`(pointer: coarse)`).matches;if(i&&a&&navigator.canShare?.({files:[i]}))try{return await navigator.share({files:[i]}),`Handed over as ${e}.`}catch(e){if(e?.name===`AbortError`)return`Not exported: the share sheet was closed. Your progress is also under As text, below.`}if(i&&!n.native)try{let t=URL.createObjectURL(i),n=document.createElement(`a`);return n.href=t,n.download=e,n.hidden=!0,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),6e4),window.top!==window.self&&(r.transferText.open=!0),`Exported as ${e}, to where this browser keeps its downloads. If no file appeared, your progress is also under As text, below.`}catch{}return r.transferText.open=!0,await this._copy(t)?`Copied as text (this app cannot write a file from here). Paste it somewhere to keep it: a note, a message to yourself. It is also under As text, below.`:`This app cannot write a file from here. Your progress is under As text, below: copy it from there.`}async _copy(e){try{return await navigator.clipboard.writeText(e),!0}catch{}let{transferText:t,progressText:n}=this.els;try{t.open=!0,n.value=e,n.focus(),n.select();let r=document.execCommand(`copy`);return n.setSelectionRange(0,0),r}catch{return!1}}_finish({quiet:e=!1}={}){if(this.app.settings.full)return;let{app:t,els:n}=this,{stage:r,game:i}=t,a=i.hints;if(n.doneTitle.textContent=i.doneTitle?i.doneTitle():i.noun===`muscle`?`All ${i.items.length} muscles are attached`:`All ${i.items.length} ${i.nouns??`${i.noun}s`} are in place`,n.doneSummary.textContent=i.doneSummary?i.doneSummary(t.elapsed()):`${dt(t.elapsed())}, ${a===0?`no hints`:a===1?`1 hint`:`${a} hints`}.`,n.done.hidden=!1,e){r.setBodyOpacity(0);return}let o=r.materials.body.uniforms.uFade.value;if(r.tween(1400,e=>r.setBodyOpacity(o*(1-e))),r.rig.flyToView(`front`,900),!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){this._spin=!0;let e=0,t=n=>{this._spin&&i.complete&&(e&&!r.rig.flying&&r.rig.spin((n-e)*22e-5),e=n,requestAnimationFrame(t))};setTimeout(()=>requestAnimationFrame(t),950)}}_unfinish(){this._spin=!1,this.els.done.hidden=!0,this.app.stage.setBodyOpacity(this.app.game.bodyOpacity??Ao[this.app.game.noun])}},Mo=new J,No=new z,Po=new J(0,0,1);function Fo(e,t,n){let r=Math.hypot(e,t);return r===0?No.identity():(Mo.set(t,e,0).divideScalar(r),No.setFromAxisAngle(Mo,r/n*1.4))}function Io(e){return No.setFromAxisAngle(Po,-e)}function Lo(e,t){let n=e-t;return Math.atan2(Math.sin(n),Math.cos(n))}var Ro=.76,zo=320,Bo=`(min-width: 900px) and (min-height: 620px)`,Vo=1e3,Ho={bone:`Pull a bone out of the drawer and into the body.`,muscle:`Pull a muscle out of the drawer and put each of its ends where it attaches.`,organ:`Pull an organ out of the drawer and join each of its connections where it belongs.`},Uo=class{constructor(e,t){this.app=e,this.els=t,this._fit=null,this._view=new z,this._lensPending=!1,this._rimAngle=0,this._drag=null,this._lastTap=0,t.about.open=window.matchMedia(Bo).matches,t.about.addEventListener(`toggle`,()=>{this._renderReading(),e.persistSoon?.()}),this.label=t.root.querySelector(`.label`),this.label.addEventListener(`scroll`,()=>this._renderMore(),{passive:!0}),new ResizeObserver(()=>this._renderMore()).observe(this.label),e.onGame(`select`,()=>{this._fit=null,this.resetView(),this.label.scrollTop=0,this.render()}),e.onGame(`state`,t=>{t===e.game.selected&&this.render()}),e.onGame(`hold`,t=>{t===e.game.selected&&this.render()}),e.onGame(`mode`,()=>this.render()),e.onGame(`progress`,()=>{this.els.coach.hidden=!!e.game.selected||e.game.complete||!!e.game.note}),e.onGame(`fit`,(t,n)=>{t===e.game.selected&&(this._fit=n,this._renderFit())}),new ResizeObserver(()=>this._requestLens()).observe(t.lens),t.hint.addEventListener(`click`,()=>{e.game.selected&&e.game.showHint(e.game.selected)}),t.back.addEventListener(`click`,()=>{e.game.selected&&e.game.toTray(e.game.selected)}),t.out.addEventListener(`click`,()=>{e.game.selected&&e.game.takeOut?.(e.game.selected)}),t.clear.addEventListener(`click`,()=>{let t=e.game.selected;t&&e.game.setClear([t.id],!e.game.clear.has(t.id))}),e.onGame(`clear`,()=>this._renderClear()),this._bindViewer(),this._bindMover(),this.render()}render(){let{game:e,settings:t}=this.app,{els:n}=this,r=e.selected,i=(r&&e.nounOf?.(r))??e.noun;if(n.root.hidden=!r,n.root.parentElement?.classList.toggle(`is-holding`,!!r),n.root.setAttribute(`aria-label`,`${ft(i)} in hand`),n.coach.textContent=this.app.tray?.listing?`Pick a name in the list to find it in the body.`:e.coach??Ho[i],n.coach.hidden=!!r||e.complete||!!e.note,n.aboutSummary.textContent=`About this ${i}`,!r)return;let{meta:a,state:o}=r,s=!!r.ends,c=e.named?e.named(r):t.names||o===`placed`;n.name.textContent=c?a.name:`Unnamed ${i}`,n.latin.textContent=c&&a.latin?a.latin:``,n.latin.hidden=!c||!a.latin,n.length.textContent=a.detail??`${pt(a.len)} long`,n.lens.hidden=!r.geometry,n.note.hidden=!a.standin,n.hint.hidden=o===`placed`,n.back.hidden=o!==`loose`,n.out.hidden=o!==`placed`||!e.takeOut,n.out.title=`Take this ${i} out of the body and put it back in the drawer`,this._renderClear(),n.root.dataset.state=o,this._renderEnds(s?r:null,c);let l=e.info?e.info(r):i===`organ`?Xi(a.kind):s?Wi(a.kind,t=>e.kindNames.get(t)):Bi(a.id);this._renderAbout(c?l:null,s?r:null),this._renderMover(),this._renderFit(),this._renderMore(),this._requestLens()}_renderEnds(e,t){let{ends:n}=this.els;if(n.hidden=!e,!e)return;let r=e.heldEnd,i=e.ends.map(n=>{let i=document.createElement(`li`);i.dataset.role=n.role,i.dataset.index=n.index;let a=e.attached.has(n.index),o=t||a;i.classList.toggle(`is-on`,a),i.classList.toggle(`is-held`,n===r),i.classList.toggle(`is-head`,n.headIndex>=0&&n.headIndex===e.heldHead);let s=document.createElement(`b`);s.textContent=Wo[n.role]??`Insertion`,i.append(s);let c=o&&n.head?` of the ${n.head}`:``;if(o&&(n.label||c)){let e=document.createElement(`span`);e.className=`end-label`,e.textContent=n.label?`${c}: ${n.label}`:c,i.append(e)}let l=Go.has(n.role)?`, joined`:`, attached`;return i.setAttribute(`aria-label`,`${s.textContent}${c}${a?l:``}${o&&n.label?`: ${n.label}`:``}`),i});n.replaceChildren(...i)}_bindMover(){let{els:e,app:t}=this;this._chosen=new Map;let n=()=>t.game.motion,r=e=>n().playing?.m===e?n().playing:null,i=e=>{let t=this._moverKey(e);return r(e)?.key!==t&&n().begin(e,t),r(e)};e.moverMoves.addEventListener(`click`,e=>{let i=e.target.closest(`[data-key]`),a=t.game.selected;if(!i||!a||(this._chosen.set(a.id,i.dataset.key),r(a)?.key===i.dataset.key))return;let o=r(a)?.running;n().begin(a,i.dataset.key),o&&n().play(),this._renderMover()}),e.moverAmount.addEventListener(`input`,()=>{let r=t.game.selected;r&&i(r)&&(n().pause(),n().setAmount(e.moverAmount.valueAsNumber/Vo))}),e.moverPlay.addEventListener(`click`,()=>{let e=t.game.selected;e&&(r(e)?.running?n().pause():i(e)&&n().play())}),e.moverStop.addEventListener(`click`,()=>n().end()),t.onGame(`move`,()=>this._renderMover()),t.onGame(`moveamount`,e=>this._renderAmount(e))}_moverKey(e){let t=this.app.game.motion.movesOf(e),n=this.app.game.motion.playing;if(n?.m===e)return n.key;let r=this._chosen.get(e.id);return t.some(e=>e.key===r)?r:t[0]?.key}_renderMover(){let{els:e}=this,{game:t}=this.app,n=t.selected,r=t.noun===`muscle`&&!!t.motion&&n?.state===`placed`;if(e.mover.hidden=!r,e.root.parentElement?.classList.toggle(`is-posing`,!!t._motion?.playing),!r){e.root.classList.remove(`has-mover`),e.root.parentElement?.classList.remove(`has-mover`);return}let{motion:i}=t,a=i.movesOf(n);if(e.root.classList.toggle(`has-mover`,a.length>0),e.root.parentElement?.classList.toggle(`has-mover`,a.length>0),e.moverBody.hidden=!a.length,e.moverNone.hidden=a.length>0,!a.length)return;let o=this._moverKey(n),s=a.find(e=>e.key===o),c=i.playing?.m===n?i.playing:null,l=Wi(n.meta.kind);e.moverMoves.dataset.of!==n.id&&(e.moverMoves.dataset.of=n.id,e.moverMoves.replaceChildren(...a.map(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`mover-move`,t.dataset.key=e.key,t.setAttribute(`role`,`radio`),t.textContent=e.name;let n=e.lines.map(e=>l?.actions[e]).filter(Boolean);return n.length&&(t.title=n.join(`
`)),t})));for(let t of e.moverMoves.children)t.setAttribute(`aria-checked`,String(t.dataset.key===o));let{rest:u}=s.move;if(e.mover.style.setProperty(`--rest`,u.toFixed(4)),e.moverTrack.style.setProperty(`--rest`,u.toFixed(4)),e.mover.classList.toggle(`is-rest-end`,u<.12||u>.88),this._renderAmount(c?c.amount:u),e.moverPlay.setAttribute(`aria-pressed`,String(!!c?.running)),e.moverPlay.setAttribute(`aria-label`,c?.running?`Pause`:`Play: ${s.name}`),e.moverStop.hidden=!c,e.moverKey.hidden=!c,c){let t=(e,t,n)=>e===1?t:n.replace(`#`,e);e.moverWith.textContent=c.with.length?t(c.with.length,`1 working with it`,`# working with it`):``,e.moverAgainst.textContent=c.against.length?t(c.against.length,`1 against it`,`# against it`):``}}_renderAmount(e){let{moverAmount:t}=this.els,n=Math.round(e*Vo);t.valueAsNumber!==n&&(t.value=String(n));let r=this.app.game.selected,i=r&&this.app.game.motion?.movesOf(r).find(e=>e.key===this._moverKey(r));if(!i)return;let{rest:a}=i.move,o=`At rest`;e>a+.005?o=`Contracted, ${Math.round(100*(e-a)/Math.max(1-a,1e-6))}% of the way`:e<a-.005&&(o=`Stretched, ${Math.round(100*(a-e)/Math.max(a,1e-6))}% of the way`),t.setAttribute(`aria-valuetext`,`${i.name}: ${o}`)}_renderClear(){let{game:e}=this.app,t=e.selected,{clear:n}=this.els;if(n.hidden=!t||t.state!==`placed`||e.seeThrough===!1,n.hidden)return;let r=e.clear.has(t.id);n.setAttribute(`aria-pressed`,String(r));let i=e.nounOf?.(t)??e.noun;n.title=r?`Make this ${i} solid again`:`Make this ${i} see-through`}get aboutOpen(){return this.els.about.open}set aboutOpen(e){this.els.about.open=!!e,this._renderReading()}_renderAbout(e,t){let{about:n,aboutText:r,aboutLink:i,aboutHeads:a,aboutFacts:o}=this.els;n.hidden=!e,e&&(r.textContent=e.about,i.href=e.url,i.title=`${e.title} (Wikipedia)`,i.setAttribute(`aria-label`,`Read more on Wikipedia: ${e.title} (opens in a new tab)`));let s=e?.heads??[];if(a.hidden=!s.length,s.length){let e=document.createElement(`h3`);e.className=`about-heads-title`,e.textContent=s.every(e=>/head$/.test(e.name))?`Heads`:s.every(e=>/belly$/.test(e.name))?`Bellies`:`Parts`;let n=document.createElement(`ul`),r=t&&t.heldHead>=0?t.heads[t.heldHead]:null;for(let e of s){let t=document.createElement(`li`);t.classList.toggle(`is-held`,e.name===r);let i=document.createElement(`b`);i.textContent=ft(e.name),t.append(i,` ${e.note}`),n.append(t)}a.replaceChildren(e,n)}let c=[[`Action`,(e?.actions??[]).map(e=>({text:e}))],[`Synergists`,e?.synergists??[]],[`Antagonists`,e?.antagonists??[]],...e?.facts??[]].filter(([,e])=>e.length);o.hidden=!c.length,o.replaceChildren(...c.map(([e,t])=>{let n=document.createElement(`section`);n.dataset.fact=e.toLowerCase();let r=document.createElement(`h3`);r.className=`about-heads-title`,r.textContent=e;let i=document.createElement(`ul`);for(let{label:e,text:n}of t){let t=document.createElement(`li`);if(e){let n=document.createElement(`b`);n.textContent=e,t.append(n,` `)}t.append(n),i.append(t)}return n.append(r,i),n})),this._renderReading()}_renderReading(){let{about:e,root:t}=this.els;t.classList.toggle(`is-reading`,!e.hidden&&e.open),this._renderMore()}get aside(){let{root:e}=this.els;if(e.hidden)return 0;let t=e.getBoundingClientRect(),n=this.label.getBoundingClientRect(),r=n.right-t.left;return n.bottom>t.top+.45*t.height&&r<.55*t.width?r/2:0}_renderMore(){let{label:e}=this;e.classList.toggle(`is-more`,e.scrollHeight-e.scrollTop-e.clientHeight>8)}_renderFit(){let{game:e}=this.app,t=e.selected;if(!t)return;let n=t.state===`loose`?this._fit??e.fit(t):null;if(e.tip)return this._setTip(e.tip(t,n));if(t.ends)return this._setTip(this._muscleTip(t,n));let r;r=t.state===`placed`?`In place.`:t.state===`tray`?`Drag it into the body, or tap its place.`:e.mode.feedback?n.wrongSide?`Right place, wrong side.`:n.near?e.dragging===t?`It fits. Let go.`:`It fits. Tap it to set it.`:`Move it to its place, or tap there.`:`Move it to where it belongs.`,this._setTip(r)}_setTip(e){let{tip:t}=this.els;t.textContent!==e&&(t.textContent=e)}_muscleTip(e,t){let n=this.app.game;if(n.connects)return this._organTip(e,t);let r=e.ends.length,i=e.attached.size;if(e.state===`placed`)return`In place.`;if(e.state===`tray`)return r===1?`Drag it to where it attaches.`:`Drag it out by an end, and put each end where it attaches.`;let a=e.heldEnd,o=this.app.settings.names;if(n.dragging===e){if(t?.near&&n.mode.feedback)return o?`That's ${t.end.label}. Let go to attach it.`:`It fits. Let go.`;if(a)return`Take ${o&&a.head?`the ${a.head}'s ${Ko(a,!0)}`:`the ${Ko(a,!0)}`} to ${o?a.label:`where it attaches`}.`;let r=o&&e.heldHead>=0?e.heads[e.heldHead]:null;return r?`Holding the ${r}. To attach it, drag one of its ends by the handle.`:`Holding it by the middle. To attach it, grab an end by its handle.`}return i===0?r===1?`Drag it to where it attaches.`:`Drag an end to where it attaches.`:`${i} of ${r} ends attached. Drag ${r-i===1?`the last loose end`:`a loose end`} to its spot.`}_organTip(e,t){let n=this.app.game,r=e.ends.length,i=e.attached.size;if(e.state===`placed`)return`In place.`;if(e.state===`tray`)return r===1?`Drag it to where it joins.`:`Drag it out by a connection, and join each where it belongs.`;let a=e.heldEnd,o=this.app.settings.names;return n.dragging===e?t?.near&&n.mode.feedback?o&&t.end.label?`That's ${t.end.label}. Let go to join it there.`:`It fits. Let go.`:a?`Take this connection to ${(e=>o&&e.label?e.label:e.role===`end`?`where its far end lies`:`where it joins`)(a)}.`:`Holding it by the middle. To join it, drag a connection by its handle.`:i===0?r===1?`Drag it by its handle to where it joins.`:`Drag a connection by its handle to where it joins.`:`${i} of ${r} connections made. Drag ${r-i===1?`the last one`:`another`} to its spot.`}resetView(){let e=this.app.game.selected;e?.pose&&this._view.copy(e.pose),this._rimAngle=0,this.els.rim.style.transform=``,this._requestLens()}turnView(e){this.app.game.selected&&(this._view.premultiply(e).normalize(),this._requestLens())}_requestLens(){this._lensPending||(this._lensPending=!0,requestAnimationFrame(()=>{this._lensPending=!1;let{game:e,portraits:t}=this.app,n=e.selected;if(!n?.geometry)return;let r=this.els.lensCanvas,i=Math.round(r.clientWidth*Math.min(window.devicePixelRatio||1,2));i>0&&r.width!==i&&(r.width=r.height=i),t.draw(n,this._view,r,.9)}))}_bindViewer(){let{lens:e,rim:t}=this.els,{app:n}=this;e.addEventListener(`pointerdown`,t=>{if(!n.game.selected||this._drag)return;let r=e.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=r.width/2,s=t.clientX-i,c=t.clientY-a;this._drag={id:t.pointerId,cx:i,cy:a,radius:o,x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,onRim:Math.hypot(s,c)>o*Ro,angle:Math.atan2(c,s),moved:!1},e.setPointerCapture(t.pointerId),t.preventDefault()}),e.addEventListener(`pointermove`,e=>{let n=this._drag;if(n&&e.pointerId===n.id&&!(!n.moved&&Math.hypot(e.clientX-n.x0,e.clientY-n.y0)<4)){if(n.moved=!0,n.onRim){let r=Math.atan2(e.clientY-n.cy,e.clientX-n.cx),i=Lo(r,n.angle);n.angle=r,this._rimAngle+=i,t.style.transform=`rotate(${this._rimAngle}rad)`,this.turnView(Io(i))}else this.turnView(Fo(e.clientX-n.x,e.clientY-n.y,n.radius));n.x=e.clientX,n.y=e.clientY}});let r=(t,n)=>{let r=this._drag;if(!r||t.pointerId!==r.id)return;if(this._drag=null,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),r.moved||n){this._lastTap=0;return}let i=performance.now();i-this._lastTap<zo?(this._lastTap=0,this.resetView()):this._lastTap=i};e.addEventListener(`pointerup`,e=>r(e,!1)),e.addEventListener(`pointercancel`,e=>r(e,!0))}},Wo={attachment:`Attaches`,origin:`Origin`,insertion:`Insertion`,connection:`Joins`,from:`From`,into:`Into`,on:`On to`,end:`Far end`,lies:`Lies on`,drains:`Drains to`,ends:`Ends at`,at:`At`},Go=new Set([`connection`,`from`,`into`,`on`,`end`,`drains`,`ends`,`at`]);function Ko(e,t=!1){let n=e?e.role===`attachment`?`It`:e.role===`origin`?`Origin`:`Insertion`:`It`;return t?lt(n===`It`?`end`:n):n===`It`?`It`:`The ${lt(n)}`}async function qo(e,t){let{header:n,payload:r}=await Le(e,`MUSC`,t);return{header:n,kinds:n.muscles.map(e=>{let t=Ge(r,e,n.qbits),i=e.off+e.nbytes,a=r.slice(i,i+e.nv*4),o=r.slice(i+e.nv*4,i+e.nv*5),s=new Float32Array(e.nv);for(let t=0;t<e.nv;t++)s[t]=a[t*4+3]/255;return t.setAttribute(`tendon`,new ve(s,1)),{meta:e,geometry:t,skin:a,part:o}}),cartilages:n.cartilages.map(e=>({meta:e,geometry:Ge(r,e,n.qbits)}))}}function Jo(e){let t=e.clone(),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++)n.setX(e,-n.getX(e));let r=t.getIndex();for(let e=0;e<r.count;e+=3){let t=r.getX(e+1);r.setX(e+1,r.getX(e+2)),r.setX(e+2,t)}return t.computeVertexNormals(),t.computeBoundingSphere(),t}var Yo={Mesh:ke.prototype.raycast,Line:p.prototype.raycast,LineSegments:le.prototype.raycast,LineLoop:y.prototype.raycast,Points:Qe.prototype.raycast,BatchedMesh:G.prototype.raycast},Xo=new ke,Zo=[];function Qo(e,t){if(this.isBatchedMesh)$o.call(this,e,t);else{let{geometry:n}=this;if(n.boundsTree)n.boundsTree.raycastObject3D(this,e,t);else{let n;if(this instanceof ke)n=Yo.Mesh;else if(this instanceof le)n=Yo.LineSegments;else if(this instanceof y)n=Yo.LineLoop;else if(this instanceof p)n=Yo.Line;else if(this instanceof Qe)n=Yo.Points;else throw Error(`BVH: Fallback raycast function not found.`);n.call(this,e,t)}}}function $o(e,t){if(this.boundsTrees){let n=this.boundsTrees,r=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,a=this.matrixWorld;Xo.material=this.material,Xo.geometry=this.geometry;let o=Xo.geometry.boundsTree,s=Xo.geometry.drawRange;Xo.geometry.boundingSphere===null&&(Xo.geometry.boundingSphere=new et);for(let o=0,s=r.length;o<s;o++){if(!this.getVisibleAt(o))continue;let s=r[o].geometryIndex;if(Xo.geometry.boundsTree=n[s],this.getMatrixAt(o,Xo.matrixWorld).premultiply(a),!Xo.geometry.boundsTree){this.getBoundingBoxAt(s,Xo.geometry.boundingBox),this.getBoundingSphereAt(s,Xo.geometry.boundingSphere);let e=i[s];Xo.geometry.setDrawRange(e.start,e.count)}Xo.raycast(e,Zo);for(let e=0,n=Zo.length;e<n;e++){let n=Zo[e];n.object=this,n.batchId=o,t.push(n)}Zo.length=0}Xo.geometry.boundsTree=o,Xo.geometry.drawRange=s,Xo.material=null,Xo.geometry=null}else Yo.BatchedMesh.call(this,e,t)}var es=.03,ts=.004,ns=new J,rs=new J,is=new J,as=new J;new J,new J;var os=new J,ss=new Me,cs={point:new J,distance:0,faceIndex:0},ls=new l,us=new J,ds=class{constructor(e){this.bones=e.map(e=>{let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),{tree:t.boundsTree,position:t.getAttribute(`position`),normal:t.getAttribute(`normal`),index:t.index,origin:e.position.clone(),centre:t.boundingSphere.center.clone().add(e.position),radius:t.boundingSphere.radius}}),this._near=[]}contacts(e,t){let{x:n,pin:r,n:i,contact:a,touching:o}=e;o.fill(0),ss.makeEmpty();let s=0;for(let e=0;e<i;e++)r[e]||t[e]<=0||(ss.expandByPoint(ns.fromArray(n,3*e)),s=Math.max(s,t[e]));if(ss.isEmpty())return;ss.expandByScalar(s+es);let c=this._near;c.length=0;for(let e of this.bones)ss.distanceToPoint(e.centre)<=e.radius&&c.push(e);if(c.length)for(let e=0;e<i;e++){let i=t[e];if(r[e]||i<=0)continue;ns.fromArray(n,3*e);let s=1/0,l=1/0;for(let t of c){let n=this._nearest(t,ns,i+ts);if(!n)continue;let{distance:r}=n;r>=l||(r<s?(a.copyWithin(14*e+7,14*e,14*e+7),l=s,s=r,fs(a,14*e,n,i)):(l=r,fs(a,14*e+7,n,i)))}o[e]=(s<1/0)+(l<1/0)}}signedDistance(e,t=es){let n=1/0;for(let r of this.bones){let i=this._nearest(r,e,t,!0);i&&Math.abs(i.signed)<Math.abs(n)&&(n=i.signed)}return n}_nearest(e,t,n,r=!1){if(t.distanceTo(e.centre)>e.radius+Math.max(n,es))return null;rs.copy(t).sub(e.origin);let i=e.tree.closestPointToPoint(rs,cs,0,Math.max(n,es));if(!i)return null;ps(e,i.faceIndex,i.point,is);let a=os.copy(rs).sub(i.point).dot(is)<0;return!a&&i.distance>=n&&!r?null:(!a&&i.distance>1e-6&&is.copy(os).normalize(),as.copy(i.point).add(e.origin),{distance:i.distance,signed:a?-i.distance:i.distance,point:as,normal:is})}};function fs(e,t,n,r){e[t]=n.point.x,e[t+1]=n.point.y,e[t+2]=n.point.z,e[t+3]=n.normal.x,e[t+4]=n.normal.y,e[t+5]=n.normal.z,e[t+6]=r}function ps(e,t,n,r){let{position:i,normal:a,index:o}=e,s=o?o.getX(3*t):3*t,c=o?o.getX(3*t+1):3*t+1,l=o?o.getX(3*t+2):3*t+2;return ls.a.fromBufferAttribute(i,s),ls.b.fromBufferAttribute(i,c),ls.c.fromBufferAttribute(i,l),!a||!ls.getBarycoord(n,us)?ls.getNormal(r):(r.set(0,0,0),r.addScaledVector(as.fromBufferAttribute(a,s),us.x),r.addScaledVector(as.fromBufferAttribute(a,c),us.y),r.addScaledVector(as.fromBufferAttribute(a,l),us.z),r.lengthSq()>1e-12?r.normalize():ls.getNormal(r))}var ms={note:`Written by tools/build_motion.py from the bones in skeleton.bin and the landmarks in features.bin. Metres in the body at rest (x left, y up, z forward); a positive turn follows the right-hand rule about its axis.`,joints:[{id:`pelvis`,parent:null,bones:[`hip_R`,`hip_L`,`sacrum`,`coccyx`],c:[3e-5,.95695,-.06953],dofs:{tilt:{axis:[1,-.00178,-76e-5],at:[1e-4,.89026,-.02164]}}},{id:`l5`,parent:`pelvis`,bones:[`l5`],c:[0,.9973,-.03494],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.74426,-.66789]},rot:{axis:[0,.66789,.74426]}}},{id:`l4`,parent:`l5`,bones:[`l4`],c:[0,1.01965,-.01449],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.24891,-.96853]},rot:{axis:[0,.96853,.24891]}}},{id:`l3`,parent:`l4`,bones:[`l3`],c:[0,1.05168,-.00625],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.05932,-.99824]},rot:{axis:[0,.99824,.05932]}}},{id:`l2`,parent:`l3`,bones:[`l2`],c:[0,1.08476,-.00429],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.10079,-.99491]},rot:{axis:[0,.99491,-.10079]}}},{id:`l1`,parent:`l2`,bones:[`l1`],c:[0,1.11781,-.00764],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.05842,-.99829]},rot:{axis:[0,.99829,-.05842]}}},{id:`t12`,parent:`l1`,bones:[`t12`],c:[0,1.14965,-.0095],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.15551,-.98783]},rot:{axis:[0,.98783,-.15551]}}},{id:`t11`,parent:`t12`,bones:[`t11`],c:[0,1.17982,-.01425],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.34948,-.93694]},rot:{axis:[0,.93694,-.34948]}}},{id:`t10`,parent:`t11`,bones:[`t10`],c:[0,1.20731,-.0245],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.29689,-.95491]},rot:{axis:[0,.95491,-.29689]}}},{id:`t9`,parent:`t10`,bones:[`t9`],c:[0,1.23402,-.03281],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.22733,-.97382]},rot:{axis:[0,.97382,-.22733]}}},{id:`t8`,parent:`t9`,bones:[`t8`],c:[0,1.26008,-.03889],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.21629,-.97633]},rot:{axis:[0,.97633,-.21629]}}},{id:`t7`,parent:`t8`,bones:[`t7`],c:[0,1.28546,-.04451],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.14448,-.98951]},rot:{axis:[0,.98951,-.14448]}}},{id:`t6`,parent:`t7`,bones:[`t6`],c:[0,1.31147,-.04831],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.00625,-.99998]},rot:{axis:[0,.99998,-.00625]}}},{id:`t5`,parent:`t6`,bones:[`t5`],c:[0,1.33779,-.04848],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.07614,-.9971]},rot:{axis:[0,.9971,.07614]}}},{id:`t4`,parent:`t5`,bones:[`t4`],c:[0,1.36564,-.04635],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.19259,-.98128]},rot:{axis:[0,.98128,.19259]}}},{id:`t3`,parent:`t4`,bones:[`t3`],c:[0,1.3914,-.04129],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.31737,-.9483]},rot:{axis:[0,.9483,.31737]}}},{id:`t2`,parent:`t3`,bones:[`t2`],c:[0,1.41192,-.03442],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.26844,-.9633]},rot:{axis:[0,.9633,.26844]}}},{id:`t1`,parent:`t2`,bones:[`t1`],c:[0,1.43053,-.02924],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.35489,-.93491]},rot:{axis:[0,.93491,.35489]}}},{id:`c7`,parent:`t1`,bones:[`c7`],c:[0,1.44682,-.02306],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.30549,-.9522]},rot:{axis:[0,.9522,.30549]}}},{id:`c6`,parent:`c7`,bones:[`c6`],c:[0,1.46208,-.01816],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.00971,-.99995]},rot:{axis:[0,.99995,.00971]}}},{id:`c5`,parent:`c6`,bones:[`c5`],c:[0,1.47829,-.018],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.08171,-.99666]},rot:{axis:[0,.99666,-.08171]}}},{id:`c4`,parent:`c5`,bones:[`c4`],c:[0,1.49358,-.01926],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.09662,-.99532]},rot:{axis:[0,.99532,-.09662]}}},{id:`c3`,parent:`c4`,bones:[`c3`],c:[0,1.50827,-.02068],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.08972,-.99597]},rot:{axis:[0,.99597,-.08972]}}},{id:`c2`,parent:`c3`,bones:[`c2`],c:[0,1.52804,-.02246],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.08794,-.99613]},rot:{axis:[0,.99613,-.08794]}}},{id:`c1`,parent:`c2`,bones:[`c1`],c:[0,1.55317,-.02157],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.08794,-.99613]},rot:{axis:[0,.99613,-.08794]}}},{id:`head`,parent:`c1`,bones:`frontal.occipital.sphenoid.ethmoid.vomer.parietal_R.parietal_L.temporal_R.temporal_L.nasal_R.nasal_L.maxilla_R.maxilla_L.zygomatic_R.zygomatic_L.lacrimal_R.lacrimal_L.palatine_R.palatine_L.concha_R.concha_L.malleus_R.malleus_L.incus_R.incus_L.stapes_R.stapes_L`.split(`.`),c:[0,1.56353,-.03021],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,-0,-1]},rot:{axis:[0,1,0]}}},{id:`mandible`,parent:`head`,bones:[`mandible`],c:[-65e-5,1.58232,-.00589],dofs:{open:{axis:[.99999,79e-5,.00337]},fwd:{axis:[0,-.33035,.94386],slide:!0},protrude:{axis:[0,0,1],slide:!0},swingL:{axis:[0,1,0],at:[.04153,1.58235,-.00574]},swingR:{axis:[-0,-1,-0],at:[-.04282,1.58228,-.00603]}}},{id:`hyoid`,parent:`c3`,bones:[`hyoid`],c:[-39e-5,1.51101,.01318],dofs:{up:{axis:[0,1,0],slide:!0},fwd:{axis:[0,0,1],slide:!0}}},{id:`larynx`,parent:`hyoid`,bones:[`thyroid_cart`],c:[-39e-5,1.48101,.01318],dofs:{up:{axis:[0,1,0],slide:!0}}},{id:`sternum`,parent:`t4`,bones:[`sternum`],c:[51e-5,1.32261,.08065],dofs:{lift:{axis:[0,.75569,.65493],slide:!0}}},{id:`rib1_R`,parent:`t1`,bones:[`rib1_R`],c:[-.01751,1.44199,-.02946],dofs:{elev:{axis:[-.90956,.25116,-.33109]}}},{id:`rib1_L`,parent:`t1`,bones:[`rib1_L`],c:[.01683,1.44193,-.02983],dofs:{elev:{axis:[-.9134,-.26518,.30883]}}},{id:`rib2_R`,parent:`t2`,bones:[`rib2_R`],c:[-.01801,1.42788,-.03673],dofs:{elev:{axis:[-.78298,.2685,-.56111]}}},{id:`rib2_L`,parent:`t2`,bones:[`rib2_L`],c:[.01615,1.42768,-.03645],dofs:{elev:{axis:[-.77896,-.29978,.55078]}}},{id:`rib3_R`,parent:`t3`,bones:[`rib3_R`],c:[-.01413,1.41022,-.04796],dofs:{elev:{axis:[-.78377,-.17922,-.59464]}}},{id:`rib3_L`,parent:`t3`,bones:[`rib3_L`],c:[.0145,1.40997,-.04975],dofs:{elev:{axis:[-.78533,.16415,.59692]}}},{id:`rib4_R`,parent:`t4`,bones:[`rib4_R`],c:[-.01605,1.38767,-.0532],dofs:{elev:{axis:[-.68624,-.03217,-.72666]}}},{id:`rib4_L`,parent:`t4`,bones:[`rib4_L`],c:[.01478,1.38792,-.05367],dofs:{elev:{axis:[-.6913,.01514,.72241]}}},{id:`rib5_R`,parent:`t5`,bones:[`rib5_R`],c:[-.01569,1.35887,-.06072],dofs:{elev:{axis:[-.72868,.0385,-.68377]}}},{id:`rib5_L`,parent:`t5`,bones:[`rib5_L`],c:[.01429,1.35898,-.06049],dofs:{elev:{axis:[-.72255,-.03293,.69054]}}},{id:`rib6_R`,parent:`t6`,bones:[`rib6_R`],c:[-.01482,1.33154,-.06224],dofs:{elev:{axis:[-.64232,.03028,-.76584]}}},{id:`rib6_L`,parent:`t6`,bones:[`rib6_L`],c:[.01301,1.33318,-.06209],dofs:{elev:{axis:[-.66484,.09012,.74153]}}},{id:`rib7_R`,parent:`t7`,bones:[`rib7_R`],c:[-.01612,1.30492,-.06089],dofs:{elev:{axis:[-.61534,-.09728,-.78223]}}},{id:`rib7_L`,parent:`t7`,bones:[`rib7_L`],c:[.01482,1.3053,-.0608],dofs:{elev:{axis:[-.6246,.07183,.77763]}}},{id:`rib8_R`,parent:`t8`,bones:[`rib8_R`],c:[-.01619,1.28143,-.057],dofs:{elev:{axis:[-.54259,-.3814,-.74842]}}},{id:`rib8_L`,parent:`t8`,bones:[`rib8_L`],c:[.0146,1.28186,-.05724],dofs:{elev:{axis:[-.54391,.38385,.74621]}}},{id:`rib9_R`,parent:`t9`,bones:[`rib9_R`],c:[-.01857,1.25574,-.05078],dofs:{elev:{axis:[-.46749,-.36966,-.803]}}},{id:`rib9_L`,parent:`t9`,bones:[`rib9_L`],c:[.0165,1.25802,-.05157],dofs:{elev:{axis:[-.49123,.41292,.76694]}}},{id:`rib10_R`,parent:`t10`,bones:[`rib10_R`],c:[-.01744,1.22856,-.04671],dofs:{elev:{axis:[-.43289,-.41525,-.80011]}}},{id:`rib10_L`,parent:`t10`,bones:[`rib10_L`],c:[.01618,1.22861,-.04661],dofs:{elev:{axis:[-.42886,.39606,.81192]}}},{id:`rib11_R`,parent:`t11`,bones:[`rib11_R`],c:[-.01942,1.19638,-.04403],dofs:{elev:{axis:[-.30641,-.31966,-.89662]}}},{id:`rib11_L`,parent:`t11`,bones:[`rib11_L`],c:[.01759,1.1958,-.04397],dofs:{elev:{axis:[-.32864,.29516,.89715]}}},{id:`rib12_R`,parent:`t12`,bones:[`rib12_R`],c:[-.01982,1.16442,-.03548],dofs:{elev:{axis:[-.4543,-.32611,-.82901]}}},{id:`rib12_L`,parent:`t12`,bones:[`rib12_L`],c:[.01848,1.16464,-.03562],dofs:{elev:{axis:[-.43229,.40718,.80457]}}},{id:`clavicle_R`,parent:`sternum`,bones:[`clavicle_R`],c:[-.03063,1.41286,.03688],dofs:{elev:{axis:[.57144,-.10502,-.81389]},prot:{axis:[0,1,0]},roll:{axis:[-.80049,.14711,-.58101]}}},{id:`scapula_R`,parent:`clavicle_R`,bones:[`scapula_R`],c:[-.13368,1.4318,-.03791],dofs:{up:{axis:[-.56471,.18949,-.80324]},wing:{axis:[0,1,0]},tilt:{axis:[.82529,.12966,-.54962]}},frame:`sternum`},{id:`humerus_R`,parent:`scapula_R`,bones:[`humerus_R`],c:[-.16515,1.39718,-.02218],dofs:{flex:{axis:[-1,-0,-0]},abd:{axis:[-0,-0,-1]},rot:{axis:[-.17161,-.98467,-.03111]}}},{id:`ulna_R`,parent:`humerus_R`,bones:[`ulna_R`],c:[-.21301,1.12257,-.03086],dofs:{flex:{axis:[-.9652,.1737,-.19548]}}},{id:`radius_R`,parent:`ulna_R`,bones:[`radius_R`],c:[-.23073,1.10612,-.02932],dofs:{pro:{axis:[.03746,.97822,-.20414]}}},{id:`hand_R`,parent:`radius_R`,bones:[`scaphoid_R`,`lunate_R`,`triquetrum_R`,`pisiform_R`,`trapezium_R`,`trapezoid_R`,`capitate_R`,`hamate_R`,`mc2_R`,`mc3_R`,`mc4_R`],c:[-.25612,.87762,.01982],dofs:{flex:{axis:[-.99013,.09011,-.10735]},dev:{axis:[.07964,-.26856,-.95996]}}},{id:`mc5_R`,parent:`hand_R`,bones:[`mc5_R`],c:[-.24116,.86324,.02414],dofs:{flex:{axis:[-.97997,-.19742,-.02607]}}},{id:`index_proximal_R`,parent:`hand_R`,bones:[`index_proximal_R`],c:[-.28526,.8043,.0349],dofs:{flex:{axis:[-.95301,.26186,-.15232]},spread:{axis:[.07964,-.26856,-.95996]}}},{id:`index_middle_R`,parent:`index_proximal_R`,bones:[`index_middle_R`],c:[-.29749,.76837,.05224],dofs:{flex:{axis:[-.95394,.25888,-.15156]}}},{id:`index_distal_R`,parent:`index_middle_R`,bones:[`index_distal_R`],c:[-.30492,.75225,.06925],dofs:{flex:{axis:[-.98959,.09453,-.10854]}}},{id:`middle_proximal_R`,parent:`hand_R`,bones:[`middle_proximal_R`],c:[-.2656,.80523,.0356],dofs:{flex:{axis:[-.99056,.08646,-.10636]},spread:{axis:[.07964,-.26856,-.95996]}}},{id:`middle_middle_R`,parent:`middle_proximal_R`,bones:[`middle_middle_R`],c:[-.2717,.76618,.05958],dofs:{flex:{axis:[-.99151,.07792,-.10405]}}},{id:`middle_distal_R`,parent:`middle_middle_R`,bones:[`middle_distal_R`],c:[-.2755,.74344,.07768],dofs:{flex:{axis:[-.99544,.02934,-.09079]}}},{id:`ring_proximal_R`,parent:`hand_R`,bones:[`ring_proximal_R`],c:[-.24727,.80913,.03513],dofs:{flex:{axis:[-.99661,-.00164,-.08222]},spread:{axis:[.07964,-.26856,-.95996]}}},{id:`ring_middle_R`,parent:`ring_proximal_R`,bones:[`ring_middle_R`],c:[-.24865,.77165,.057],dofs:{flex:{axis:[-.99489,.03862,-.09334]}}},{id:`ring_distal_R`,parent:`ring_middle_R`,bones:[`ring_distal_R`],c:[-.2497,.75042,.077],dofs:{flex:{axis:[-.99525,.03269,-.09171]}}},{id:`little_proximal_R`,parent:`mc5_R`,bones:[`little_proximal_R`],c:[-.23111,.81609,.03738],dofs:{flex:{axis:[-.98947,-.13807,-.04346]},spread:{axis:[.07964,-.26856,-.95996]}}},{id:`little_middle_R`,parent:`little_proximal_R`,bones:[`little_middle_R`],c:[-.22635,.78458,.0552],dofs:{flex:{axis:[-.94942,-.31389,.00905]}}},{id:`little_distal_R`,parent:`little_middle_R`,bones:[`little_distal_R`],c:[-.22255,.76792,.06878],dofs:{flex:{axis:[-.98001,-.19722,-.02613]}}},{id:`mc1_R`,parent:`hand_R`,bones:[`mc1_R`],c:[-.27669,.87058,.02841],dofs:{flex:{axis:[.0965,.46296,.88111]},abd:{axis:[-.76581,.6,-.23139]},roll:{axis:[.63579,.65243,-.41243]}}},{id:`thumb_proximal_R`,parent:`mc1_R`,bones:[`thumb_proximal_R`],c:[-.30293,.84471,.04535],dofs:{flex:{axis:[-.0174,.41611,.90915]}}},{id:`thumb_distal_R`,parent:`thumb_proximal_R`,bones:[`thumb_distal_R`],c:[-.31395,.81834,.05908],dofs:{flex:{axis:[.02259,.48019,.87687]}}},{id:`femur_R`,parent:`pelvis`,bones:[`femur_R`],c:[-.08705,.89041,-.02158],dofs:{flex:{axis:[-1,-0,-0]},abd:{axis:[-0,-0,-1]},rot:{axis:[.03456,-.99937,-.00789]}}},{id:`tibia_R`,parent:`femur_R`,bones:[`tibia_R`,`fibula_R`],c:[-.07257,.47186,-.02488],dofs:{flex:{axis:[.99601,-.08216,-.0347]},rot:{axis:[.00131,-.99997,-.00805]}}},{id:`patella_R`,parent:`femur_R`,bones:[`patella_R`],c:[-.07257,.47186,-.02488],dofs:{flex:{axis:[.99601,-.08216,-.0347]}},follow:[`tibia_R`,`flex`,.6]},{id:`talus_R`,parent:`tibia_R`,bones:[`talus_R`],c:[-.07203,.06116,-.02819],dofs:{flex:{axis:[.69972,.47981,.52932]}}},{id:`foot_R`,parent:`talus_R`,bones:[`calcaneus_R`,`navicular_R`,`cuboid_R`,`cuneiform_med_R`,`cuneiform_int_R`,`cuneiform_lat_R`,`mt1_R`,`mt2_R`,`mt3_R`,`mt4_R`,`mt5_R`],c:[-.07083,.05332,-.031],dofs:{inv:{axis:[-.02349,.66913,.74277]}}},{id:`bigtoe_proximal_R`,parent:`foot_R`,bones:[`bigtoe_proximal_R`],c:[-.09453,.02136,.08475],dofs:{flex:{axis:[.81004,-0,.58637]},spread:{axis:[-0,-1,-0]}}},{id:`bigtoe_distal_R`,parent:`bigtoe_proximal_R`,bones:[`bigtoe_distal_R`],c:[-.10899,.01489,.11257],dofs:{flex:{axis:[.83191,-0,.55491]}}},{id:`toe2_proximal_R`,parent:`foot_R`,bones:[`toe2_proximal_R`],c:[-.11467,.01972,.07927],dofs:{flex:{axis:[.8644,-0,.5028]},spread:{axis:[-0,-1,-0]}}},{id:`toe2_middle_R`,parent:`toe2_proximal_R`,bones:[`toe2_middle_R`],c:[-.12864,.01529,.10729],dofs:{flex:{axis:[.91182,0,.41058]}}},{id:`toe2_distal_R`,parent:`toe2_middle_R`,bones:[`toe2_distal_R`],c:[-.13546,.01299,.12145],dofs:{flex:{axis:[.96289,0,.26991]}}},{id:`toe3_proximal_R`,parent:`foot_R`,bones:[`toe3_proximal_R`],c:[-.12701,.01938,.07322],dofs:{flex:{axis:[.89471,-0,.44665]},spread:{axis:[-0,-1,-0]}}},{id:`toe3_middle_R`,parent:`toe3_proximal_R`,bones:[`toe3_middle_R`],c:[-.14164,.01372,.09852],dofs:{flex:{axis:[.95855,0,.28492]}}},{id:`toe3_distal_R`,parent:`toe3_middle_R`,bones:[`toe3_distal_R`],c:[-.1482,.01181,.11294],dofs:{flex:{axis:[.97597,0,.21792]}}},{id:`toe4_proximal_R`,parent:`foot_R`,bones:[`toe4_proximal_R`],c:[-.13555,.01726,.06284],dofs:{flex:{axis:[.81398,0,.58089]},spread:{axis:[-0,-1,-0]}}},{id:`toe4_middle_R`,parent:`toe4_proximal_R`,bones:[`toe4_middle_R`],c:[-.15201,.01266,.08478],dofs:{flex:{axis:[.86223,0,.50652]}}},{id:`toe4_distal_R`,parent:`toe4_middle_R`,bones:[`toe4_distal_R`],c:[-.15801,.01274,.0957],dofs:{flex:{axis:[.93944,0,.34272]}}},{id:`toe5_proximal_R`,parent:`foot_R`,bones:[`toe5_proximal_R`],c:[-.14462,.01549,.04713],dofs:{flex:{axis:[.86,0,.51029]},spread:{axis:[-0,-1,-0]}}},{id:`toe5_middle_R`,parent:`toe5_proximal_R`,bones:[`toe5_middle_R`],c:[-.16061,.01135,.07079],dofs:{flex:{axis:[.06867,-0,.99764]}}},{id:`toe5_distal_R`,parent:`toe5_middle_R`,bones:[`toe5_distal_R`],c:[-.16617,.0102,.07381],dofs:{flex:{axis:[.97676,-0,.21431]}}},{id:`clavicle_L`,parent:`sternum`,bones:[`clavicle_L`],c:[.03012,1.41248,.03573],dofs:{elev:{axis:[.56148,.10562,.82072]},prot:{axis:[-0,-1,-0]},roll:{axis:[-.80658,-.15172,.57133]}}},{id:`scapula_L`,parent:`clavicle_L`,bones:[`scapula_L`],c:[.13352,1.43193,-.03751],dofs:{up:{axis:[-.5656,-.18791,.80299]},wing:{axis:[-0,-1,-0]},tilt:{axis:[.82468,-.12887,.55072]}},frame:`sternum`},{id:`humerus_L`,parent:`scapula_L`,bones:[`humerus_L`],c:[.16418,1.39239,-.02456],dofs:{flex:{axis:[-1,-0,-0]},abd:{axis:[0,0,1]},rot:{axis:[-.16983,.98523,.02189]}}},{id:`ulna_L`,parent:`humerus_L`,bones:[`ulna_L`],c:[.21074,1.12225,-.03056],dofs:{flex:{axis:[-.94447,-.15416,.29019]}}},{id:`radius_L`,parent:`ulna_L`,bones:[`radius_L`],c:[.23075,1.10515,-.02921],dofs:{pro:{axis:[.03836,-.97905,.19996]}}},{id:`hand_L`,parent:`radius_L`,bones:[`scaphoid_L`,`lunate_L`,`triquetrum_L`,`pisiform_L`,`trapezium_L`,`trapezoid_L`,`capitate_L`,`hamate_L`,`mc2_L`,`mc3_L`,`mc4_L`],c:[.25484,.87897,.01929],dofs:{flex:{axis:[-.98945,-.10002,.10477]},dev:{axis:[.07485,.26626,.96099]}}},{id:`mc5_L`,parent:`hand_L`,bones:[`mc5_L`],c:[.24166,.86296,.02393],dofs:{flex:{axis:[-.97816,.207,.01883]}}},{id:`index_proximal_L`,parent:`hand_L`,bones:[`index_proximal_L`],c:[.2852,.80434,.03505],dofs:{flex:{axis:[-.95315,-.26414,.14742]},spread:{axis:[.07485,.26626,.96099]}}},{id:`index_middle_L`,parent:`index_proximal_L`,bones:[`index_middle_L`],c:[.29747,.76829,.05268],dofs:{flex:{axis:[-.95805,-.24816,.14337]}}},{id:`index_distal_L`,parent:`index_middle_L`,bones:[`index_distal_L`],c:[.3048,.75204,.06949],dofs:{flex:{axis:[-.98764,-.11328,.10831]}}},{id:`middle_proximal_L`,parent:`hand_L`,bones:[`middle_proximal_L`],c:[.2655,.80512,.03514],dofs:{flex:{axis:[-.98918,-.10208,.10532]},spread:{axis:[.07485,.26626,.96099]}}},{id:`middle_middle_L`,parent:`middle_proximal_L`,bones:[`middle_middle_L`],c:[.27163,.76626,.05896],dofs:{flex:{axis:[-.99499,-.04414,.08972]}}},{id:`middle_distal_L`,parent:`middle_middle_L`,bones:[`middle_distal_L`],c:[.27548,.74326,.07743],dofs:{flex:{axis:[-.99691,-.00312,.07851]}}},{id:`ring_proximal_L`,parent:`hand_L`,bones:[`ring_proximal_L`],c:[.24729,.80907,.03469],dofs:{flex:{axis:[-.99718,.01441,.07367]},spread:{axis:[.07485,.26626,.96099]}}},{id:`ring_middle_L`,parent:`ring_proximal_L`,bones:[`ring_middle_L`],c:[.24865,.77166,.05739],dofs:{flex:{axis:[-.99686,.04488,.06521]}}},{id:`ring_distal_L`,parent:`ring_middle_L`,bones:[`ring_distal_L`],c:[.24969,.75053,.07727],dofs:{flex:{axis:[-.98286,-.14313,.1162]}}},{id:`little_proximal_L`,parent:`mc5_L`,bones:[`little_proximal_L`],c:[.23113,.81588,.03732],dofs:{flex:{axis:[-.97967,.1995,.02103]},spread:{axis:[.07485,.26626,.96099]}}},{id:`little_middle_L`,parent:`little_proximal_L`,bones:[`little_middle_L`],c:[.22645,.78466,.05526],dofs:{flex:{axis:[-.98001,.19779,.02153]}}},{id:`little_distal_L`,parent:`little_middle_L`,bones:[`little_distal_L`],c:[.22285,.76772,.0686],dofs:{flex:{axis:[-.98008,.19742,.02163]}}},{id:`mc1_L`,parent:`hand_L`,bones:[`mc1_L`],c:[.27719,.87032,.02767],dofs:{flex:{axis:[.14044,-.50032,-.85437]},abd:{axis:[-.76611,-.60154,.22633]},roll:{axis:[.62718,-.62276,.46778]}}},{id:`thumb_proximal_L`,parent:`mc1_L`,bones:[`thumb_proximal_L`],c:[.30293,.84534,.04556],dofs:{flex:{axis:[-.01363,-.43311,-.90124]}}},{id:`thumb_distal_L`,parent:`thumb_proximal_L`,bones:[`thumb_distal_L`],c:[.31374,.81819,.05888],dofs:{flex:{axis:[-.0151,-.40738,-.91313]}}},{id:`femur_L`,parent:`pelvis`,bones:[`femur_L`],c:[.08724,.8901,-.02171],dofs:{flex:{axis:[-1,-0,-0]},abd:{axis:[0,0,1]},rot:{axis:[.01197,.99989,.00864]}}},{id:`tibia_L`,parent:`femur_L`,bones:[`tibia_L`,`fibula_L`],c:[.08223,.47187,-.02532],dofs:{flex:{axis:[.99857,.05196,.01289]},rot:{axis:[.01773,.99982,.00743]}}},{id:`patella_L`,parent:`femur_L`,bones:[`patella_L`],c:[.08223,.47187,-.02532],dofs:{flex:{axis:[.99857,.05196,.01289]}},follow:[`tibia_L`,`flex`,.6]},{id:`talus_L`,parent:`tibia_L`,bones:[`talus_L`],c:[.07498,.06254,-.02837],dofs:{flex:{axis:[.84398,-.1287,-.52071]}}},{id:`foot_L`,parent:`talus_L`,bones:[`calcaneus_L`,`navicular_L`,`cuboid_L`,`cuneiform_med_L`,`cuneiform_int_L`,`cuneiform_lat_L`,`mt1_L`,`mt2_L`,`mt3_L`,`mt4_L`,`mt5_L`],c:[.06983,.05373,-.03098],dofs:{inv:{axis:[-.02993,-.66913,-.74254]}}},{id:`bigtoe_proximal_L`,parent:`foot_L`,bones:[`bigtoe_proximal_L`],c:[.09452,.02131,.08398],dofs:{flex:{axis:[.91226,0,-.40961]},spread:{axis:[0,1,0]}}},{id:`bigtoe_distal_L`,parent:`bigtoe_proximal_L`,bones:[`bigtoe_distal_L`],c:[.10895,.01501,.11297],dofs:{flex:{axis:[.85057,0,-.52586]}}},{id:`toe2_proximal_L`,parent:`foot_L`,bones:[`toe2_proximal_L`],c:[.11468,.01957,.0793],dofs:{flex:{axis:[.91774,-0,-.39719]},spread:{axis:[0,1,0]}}},{id:`toe2_middle_L`,parent:`toe2_proximal_L`,bones:[`toe2_middle_L`],c:[.12859,.01534,.10727],dofs:{flex:{axis:[.92807,0,-.37242]}}},{id:`toe2_distal_L`,parent:`toe2_middle_L`,bones:[`toe2_distal_L`],c:[.13519,.01298,.12147],dofs:{flex:{axis:[.9677,0,-.2521]}}},{id:`toe3_proximal_L`,parent:`foot_L`,bones:[`toe3_proximal_L`],c:[.12701,.01944,.07359],dofs:{flex:{axis:[.85855,0,-.51273]},spread:{axis:[0,1,0]}}},{id:`toe3_middle_L`,parent:`toe3_proximal_L`,bones:[`toe3_middle_L`],c:[.14168,.01353,.09852],dofs:{flex:{axis:[.93207,0,-.36228]}}},{id:`toe3_distal_L`,parent:`toe3_middle_L`,bones:[`toe3_distal_L`],c:[.14833,.01149,.11277],dofs:{flex:{axis:[.93264,0,-.3608]}}},{id:`toe4_proximal_L`,parent:`foot_L`,bones:[`toe4_proximal_L`],c:[.13563,.01717,.06217],dofs:{flex:{axis:[.81035,0,-.58595]},spread:{axis:[0,1,0]}}},{id:`toe4_middle_L`,parent:`toe4_proximal_L`,bones:[`toe4_middle_L`],c:[.15207,.01258,.08462],dofs:{flex:{axis:[.89297,-0,-.45011]}}},{id:`toe4_distal_L`,parent:`toe4_middle_L`,bones:[`toe4_distal_L`],c:[.15797,.013,.09598],dofs:{flex:{axis:[.94235,0,-.33463]}}},{id:`toe5_proximal_L`,parent:`foot_L`,bones:[`toe5_proximal_L`],c:[.14466,.01547,.04692],dofs:{flex:{axis:[.85324,0,-.52152]},spread:{axis:[0,1,0]}}},{id:`toe5_middle_L`,parent:`toe5_proximal_L`,bones:[`toe5_middle_L`],c:[.16055,.01134,.07063],dofs:{flex:{axis:[-.03162,-0,-.9995]}}},{id:`toe5_distal_L`,parent:`toe5_middle_L`,bones:[`toe5_distal_L`],c:[.16602,.01017,.07383],dofs:{flex:{axis:[.97773,0,-.20985]}}}]},hs=[`l5`,`l4`,`l3`,`l2`,`l1`],gs=[`t12`,`t11`,`t10`,`t9`,`t8`,`t7`,`t6`,`t5`,`t4`,`t3`,`t2`,`t1`],_s=[`c7`,`c6`,`c5`,`c4`,`c3`,`c2`],vs=Array.from({length:12},(e,t)=>`rib${t+1}$`),ys=[`index`,`middle`,`ring`,`little`],bs=[`toe2`,`toe3`,`toe4`,`toe5`],xs=(e,t,n)=>Object.fromEntries(e.map(r=>[`${r}.${t}`,n/e.length])),Ss=(e,t,n)=>Object.fromEntries(e.map(e=>[`${e}.${t}`,n])),Cs=e=>Object.fromEntries(Object.entries(e).flatMap(([e,t])=>e.includes(`$`)?[[e.replace(`$`,`_R`),t],[e.replace(`$`,`_L`),t]]:[[e,t]])),ws=(e,t)=>e.map(e=>`${e}_${t}$`),Ts=(e,t,n,r)=>({...Ss(ws(e,`proximal`),`flex`,t),...Ss(ws(e,`middle`),`flex`,n),...Ss(ws(e,`distal`),`flex`,r)}),Es={"humerus$.flex":90,"humerus$.abd":90,"humerus$.rot":-90},Ds={"ulna$.flex":90},Os={"femur$.flex":60,"tibia$.flex":90},ks={"femur$.flex":90,"tibia$.flex":90},As={"jaw.elevation":{name:`Jaw closing (elevation)`,pose:{},opposite:`jaw.depression`},"jaw.depression":{name:`Jaw opening (depression)`,pose:{"mandible.open":28,"mandible.fwd":.008},opposite:`jaw.elevation`},"jaw.protrusion":{name:`Jaw protrusion`,pose:{"mandible.protrude":.007},opposite:`jaw.retraction`},"jaw.retraction":{name:`Jaw retraction`,pose:{},opposite:`jaw.protrusion`},"jaw.swing":{name:`Jaw swing to the {side}`,sided:!0,pose:{"mandible.swingL":9}},"hyoid.elevation":{name:`Hyoid elevation`,pose:{"hyoid.up":.012},opposite:`hyoid.depression`},"hyoid.elevation_forward":{name:`Hyoid elevation, forward`,pose:{"hyoid.up":.01,"hyoid.fwd":.007},opposite:`hyoid.depression`,groups:[`hyoid.elevation`]},"hyoid.elevation_back":{name:`Hyoid elevation, backward`,pose:{"hyoid.up":.01,"hyoid.fwd":-.006},opposite:`hyoid.depression`,groups:[`hyoid.elevation`]},"hyoid.depression":{name:`Hyoid depression`,pose:{"hyoid.up":-.008,"larynx.up":.005},opposite:`hyoid.elevation`},"larynx.elevation":{name:`Larynx elevation`,pose:{"larynx.up":.006},opposite:`larynx.depression`},"larynx.depression":{name:`Larynx depression`,pose:{"larynx.up":-.005},opposite:`larynx.elevation`},"neck.flexion":{name:`Neck flexion`,pose:{...xs(_s,`flex`,35),"c1.flex":5,"head.flex":12},opposite:`neck.extension`},"neck.extension":{name:`Neck extension`,pose:{...xs(_s,`flex`,-45),"c1.flex":-5,"head.flex":-15},opposite:`neck.flexion`},"neck.lateral":{name:`Neck side bend to the {side}`,sided:!0,pose:{...xs(_s,`lat`,35),"c1.lat":3,"head.lat":5}},"neck.rotation":{name:`Head and neck rotation to the {side}`,sided:!0,pose:{...xs(_s,`rot`,30),"c1.rot":40}},"head.flexion":{name:`Head flexion (nodding)`,pose:{"head.flex":15,"c1.flex":5},opposite:`head.extension`,groups:[`neck.flexion`]},"head.extension":{name:`Head extension`,pose:{"head.flex":-20,"c1.flex":-5},opposite:`head.flexion`,groups:[`neck.extension`]},"head.lateral":{name:`Head side bend to the {side}`,sided:!0,pose:{"head.lat":8,"c1.lat":3},groups:[`neck.lateral`]},"head.rotation":{name:`Head rotation to the {side}`,sided:!0,pose:{"c1.rot":40},groups:[`neck.rotation`]},"trunk.flexion":{name:`Trunk flexion`,pose:{...xs(hs,`flex`,45),...xs(gs,`flex`,22)},opposite:`trunk.extension`},"trunk.extension":{name:`Trunk extension`,pose:{...xs(hs,`flex`,-20),...xs(gs,`flex`,-12)},opposite:`trunk.flexion`},"trunk.lateral":{name:`Trunk side bend to the {side}`,sided:!0,pose:{...xs(hs,`lat`,20),...xs(gs,`lat`,18)}},"trunk.rotation":{name:`Trunk rotation to the {side}`,sided:!0,pose:{...xs(hs,`rot`,7),...xs(gs,`rot`,34)}},"pelvis.anterior_tilt":{name:`Pelvis: anterior tilt`,opposite:`pelvis.posterior_tilt`,with:[`hip.flexion`,`trunk.extension`],pose:{"pelvis.tilt":12,...Cs({"femur$.flex":12}),...xs(hs,`flex`,-12)}},"pelvis.posterior_tilt":{name:`Pelvis: posterior tilt`,opposite:`pelvis.anterior_tilt`,with:[`trunk.flexion`,`hip.extension`],pose:{"pelvis.tilt":-10,...Cs({"femur$.flex":-10}),...xs(hs,`flex`,10)}},"hip.trunk_flexion":{name:`Trunk flexion at the hips`,opposite:`hip.trunk_extension`,groups:[`hip.flexion`],pose:{"pelvis.tilt":65,...Cs({"femur$.flex":65})}},"hip.trunk_extension":{name:`Trunk extension at the hips`,opposite:`hip.trunk_flexion`,groups:[`hip.extension`],pose:{"pelvis.tilt":-15,...Cs({"femur$.flex":-15})}},"ribs.elevation":{name:`Breathing in (the ribs rise)`,pose:{...Cs(Ss(vs,`elev`,12)),"sternum.lift":.012},opposite:`ribs.depression`},"ribs.depression":{name:`Forced breathing out (the ribs fall)`,pose:{...Cs(Ss(vs,`elev`,-6)),"sternum.lift":-.006},opposite:`ribs.elevation`},"scapula.elevation":{name:`Scapular elevation`,pose:{"clavicle$.elev":25},opposite:`scapula.depression`},"scapula.depression":{name:`Scapular depression`,pose:{"clavicle$.elev":-10},opposite:`scapula.elevation`},"scapula.protraction":{name:`Scapular protraction`,pose:{"clavicle$.prot":20,"scapula$.wing":15},opposite:`scapula.retraction`},"scapula.retraction":{name:`Scapular retraction`,pose:{"clavicle$.prot":-20,"scapula$.wing":-10},opposite:`scapula.protraction`},"scapula.upward_rotation":{name:`Scapular upward rotation`,pose:{"scapula$.up":45,"clavicle$.elev":12},opposite:`scapula.downward_rotation`},"scapula.downward_rotation":{name:`Scapular downward rotation`,pose:{"scapula$.up":-12},opposite:`scapula.upward_rotation`},"clavicle.depression":{name:`Clavicle depression`,pose:{"clavicle$.elev":-10,"clavicle$.prot":6},opposite:`scapula.elevation`,groups:[`scapula.depression`]},"shoulder.flexion":{name:`Shoulder flexion`,pose:{"humerus$.flex":120,"scapula$.up":40,"clavicle$.elev":8},opposite:`shoulder.extension`,with:[`scapula.upward_rotation`]},"shoulder.extension":{name:`Shoulder extension`,pose:{"humerus$.flex":-50},opposite:`shoulder.flexion`},"shoulder.lowering":{name:`Shoulder extension from a raised arm`,pose:{},opposite:`shoulder.flexion`,groups:[`shoulder.extension`]},"shoulder.abduction":{name:`Shoulder abduction`,pose:{"humerus$.abd":120,"scapula$.up":45,"clavicle$.elev":10},opposite:`shoulder.adduction`,with:[`scapula.upward_rotation`]},"shoulder.adduction":{name:`Shoulder adduction`,pose:{"humerus$.abd":-22,"humerus$.flex":18},opposite:`shoulder.abduction`},"shoulder.medial_rotation":{name:`Shoulder medial rotation`,base:Ds,pose:{"humerus$.rot":-55},opposite:`shoulder.lateral_rotation`},"shoulder.lateral_rotation":{name:`Shoulder lateral rotation`,base:Ds,pose:{"humerus$.rot":70},opposite:`shoulder.medial_rotation`},"shoulder.horizontal_adduction":{name:`Shoulder horizontal adduction`,base:Es,opposite:`shoulder.horizontal_abduction`,with:[`shoulder.flexion`],pose:{"humerus$.abd":-30,"clavicle$.prot":15,"scapula$.wing":12}},"shoulder.horizontal_abduction":{name:`Shoulder horizontal abduction`,base:Es,opposite:`shoulder.horizontal_adduction`,with:[`shoulder.extension`],pose:{"humerus$.abd":120,"clavicle$.prot":-15,"scapula$.wing":-8}},"elbow.flexion":{name:`Elbow flexion`,pose:{"ulna$.flex":138},opposite:`elbow.extension`},"elbow.extension":{name:`Elbow extension`,pose:{},opposite:`elbow.flexion`},"forearm.pronation":{name:`Forearm pronation`,pose:{"radius$.pro":100},opposite:`forearm.supination`},"forearm.supination":{name:`Forearm supination`,pose:{},opposite:`forearm.pronation`},"forearm.midprone":{name:`Forearm to the mid position`,pose:{"radius$.pro":70},opposite:`forearm.supination`,groups:[`forearm.pronation`]},"wrist.flexion":{name:`Wrist flexion`,pose:{"hand$.flex":70},opposite:`wrist.extension`},"wrist.extension":{name:`Wrist extension`,pose:{"hand$.flex":-65},opposite:`wrist.flexion`},"wrist.radial_deviation":{name:`Wrist radial deviation (abduction)`,pose:{"hand$.dev":20},opposite:`wrist.ulnar_deviation`},"wrist.ulnar_deviation":{name:`Wrist ulnar deviation (adduction)`,pose:{"hand$.dev":-30},opposite:`wrist.radial_deviation`},"fingers.flexion":{name:`Finger flexion`,pose:Ts(ys,85,100,65),opposite:`fingers.extension`},"fingers.pip_flexion":{name:`Finger flexion at the middle joints`,pose:Ts(ys,35,100,0),opposite:`fingers.extension`,groups:[`fingers.flexion`]},"fingers.mcp_flexion":{name:`Finger flexion at the knuckles`,pose:Ss(ws(ys,`proximal`),`flex`,85),opposite:`fingers.extension`},"fingers.extension":{name:`Finger extension`,pose:Ss(ws(ys,`proximal`),`flex`,-25),opposite:`fingers.flexion`},"fingers.abduction":{name:`Finger abduction (spreading)`,pose:{"index_proximal$.spread":20,"ring_proximal$.spread":-15,"little_proximal$.spread":-28},opposite:`fingers.adduction`},"fingers.adduction":{name:`Finger adduction (closing)`,pose:{"index_proximal$.spread":-6,"ring_proximal$.spread":5,"little_proximal$.spread":9},opposite:`fingers.abduction`},"index.extension":{name:`Index finger extension`,pose:{"index_proximal$.flex":-25},stretch:Ts([`index`],85,100,65),opposite:`fingers.flexion`,groups:[`fingers.extension`]},"little.extension":{name:`Little finger extension`,pose:{"little_proximal$.flex":-25},stretch:Ts([`little`],85,100,65),opposite:`fingers.flexion`,groups:[`fingers.extension`]},"little.abduction":{name:`Little finger abduction`,pose:{"little_proximal$.spread":-28},stretch:{"little_proximal$.spread":9},opposite:`fingers.adduction`,groups:[`fingers.abduction`]},"little.mcp_flexion":{name:`Little finger flexion at the knuckle`,pose:{"little_proximal$.flex":85,"mc5$.flex":8},stretch:{"little_proximal$.flex":-25},opposite:`fingers.extension`},"little.opposition":{name:`Little finger opposition`,pose:{"mc5$.flex":22,"little_proximal$.flex":20},stretch:{},opposite:null},"thumb.flexion":{name:`Thumb flexion`,pose:{"mc1$.flex":22,"thumb_proximal$.flex":50,"thumb_distal$.flex":75},opposite:`thumb.extension`},"thumb.mcp_flexion":{name:`Thumb flexion at the knuckle`,pose:{"mc1$.flex":10,"thumb_proximal$.flex":55},opposite:`thumb.extension`,groups:[`thumb.flexion`]},"thumb.extension":{name:`Thumb extension`,pose:{"mc1$.flex":-25,"thumb_distal$.flex":-10},opposite:`thumb.flexion`},"thumb.abduction":{name:`Thumb abduction`,pose:{"mc1$.abd":45},opposite:`thumb.adduction`},"thumb.adduction":{name:`Thumb adduction`,pose:{"mc1$.abd":-12},opposite:`thumb.abduction`},"thumb.opposition":{name:`Thumb opposition`,pose:{"mc1$.flex":25,"mc1$.abd":35,"mc1$.roll":35,"thumb_proximal$.flex":20},opposite:`thumb.extension`},"hip.flexion":{name:`Hip flexion`,pose:{"femur$.flex":110},opposite:`hip.extension`},"hip.extension":{name:`Hip extension`,pose:{"femur$.flex":-20},opposite:`hip.flexion`},"hip.abduction":{name:`Hip abduction`,pose:{"femur$.abd":45},opposite:`hip.adduction`},"hip.adduction":{name:`Hip adduction`,pose:{"femur$.abd":-25,"femur$.flex":15},opposite:`hip.abduction`},"hip.medial_rotation":{name:`Hip medial rotation`,pose:{"femur$.rot":-35},opposite:`hip.lateral_rotation`},"hip.lateral_rotation":{name:`Hip lateral rotation`,pose:{"femur$.rot":40},opposite:`hip.medial_rotation`},"hip.horizontal_abduction":{name:`Hip abduction of the flexed thigh`,base:ks,opposite:`hip.adduction`,with:[`hip.abduction`],pose:{"femur$.abd":45},stretch:{"femur$.abd":-20}},"hip.tailor":{name:`Crossing the leg (the tailor's position)`,opposite:`hip.extension`,with:[`hip.flexion`,`hip.abduction`,`hip.lateral_rotation`,`knee.flexion`],pose:{"femur$.flex":70,"femur$.abd":35,"femur$.rot":40,"tibia$.flex":100},stretch:{"femur$.flex":-15,"femur$.rot":-20}},"knee.flexion":{name:`Knee flexion`,pose:{"tibia$.flex":135},opposite:`knee.extension`},"knee.extension":{name:`Knee extension`,pose:{},opposite:`knee.flexion`},"knee.medial_rotation":{name:`Knee medial rotation (knee bent)`,base:Os,pose:{"tibia$.rot":-30},opposite:`knee.lateral_rotation`},"knee.lateral_rotation":{name:`Knee lateral rotation (knee bent)`,base:Os,pose:{"tibia$.rot":40},opposite:`knee.medial_rotation`},"ankle.plantarflexion":{name:`Ankle plantarflexion`,pose:{"talus$.flex":45},opposite:`ankle.dorsiflexion`},"ankle.dorsiflexion":{name:`Ankle dorsiflexion`,pose:{"talus$.flex":-20},opposite:`ankle.plantarflexion`},"foot.inversion":{name:`Foot inversion`,pose:{"foot$.inv":30},opposite:`foot.eversion`},"foot.eversion":{name:`Foot eversion`,pose:{"foot$.inv":-15},opposite:`foot.inversion`},"toes.flexion":{name:`Toe flexion`,pose:Ts(bs,35,40,35),opposite:`toes.extension`},"toes.mtp_flexion":{name:`Toe flexion at the knuckles`,pose:Ss(ws(bs,`proximal`),`flex`,35),opposite:`toes.extension`},"toes.extension":{name:`Toe extension`,pose:Ss(ws(bs,`proximal`),`flex`,-50),opposite:`toes.flexion`},"toes.abduction":{name:`Toe abduction (spreading)`,pose:{"toe3_proximal$.spread":10,"toe4_proximal$.spread":14},opposite:`toes.adduction`},"toes.adduction":{name:`Toe adduction (closing)`,pose:{"toe3_proximal$.spread":-5,"toe4_proximal$.spread":-7,"toe5_proximal$.spread":-9},opposite:`toes.abduction`},"bigtoe.flexion":{name:`Big toe flexion`,pose:{"bigtoe_proximal$.flex":35,"bigtoe_distal$.flex":50},opposite:`bigtoe.extension`},"bigtoe.mtp_flexion":{name:`Big toe flexion at the knuckle`,pose:{"bigtoe_proximal$.flex":35},opposite:`bigtoe.extension`,groups:[`bigtoe.flexion`]},"bigtoe.extension":{name:`Big toe extension`,pose:{"bigtoe_proximal$.flex":-55},opposite:`bigtoe.flexion`},"bigtoe.abduction":{name:`Big toe abduction`,pose:{"bigtoe_proximal$.spread":-15},opposite:`bigtoe.adduction`},"bigtoe.adduction":{name:`Big toe adduction`,pose:{"bigtoe_proximal$.spread":10},opposite:`bigtoe.abduction`},"littletoe.abduction":{name:`Little toe abduction`,pose:{"toe5_proximal$.spread":15},stretch:{"toe5_proximal$.spread":-9},opposite:`toes.adduction`,groups:[`toes.abduction`]},"littletoe.flexion":{name:`Little toe flexion`,pose:{"toe5_proximal$.flex":35},stretch:{"toe5_proximal$.flex":-40},opposite:`toes.extension`,groups:[`toes.flexion`]}},js=2e3,Ms=new Set(ms.joints.flatMap(e=>Object.entries(e.dofs).filter(([,e])=>e.slide).map(([t])=>`${e.id}.${t}`))),Ns={R:`L`,L:`R`},Ps={R:`right`,L:`left`},Fs=new Map;for(let e of[0,1])for(let[t,n]of Object.entries(As)){if(Fs.has(t))continue;let r=[...Object.keys(n.pose),...Object.keys(n.base??{}),...Object.keys(n.stretch??{})];n.sided?Fs.set(t,`sided`):r.length?Fs.set(t,r.some(e=>e.includes(`$`))?`limb`:`midline`):e&&Fs.set(t,Fs.get(n.opposite)??`midline`)}function Is(e){let t=e.indexOf(`:`);return t<0?[e,null]:[e.slice(0,t),e.slice(t+1)]}function Ls(e,t,n){let r={};for(let[i,a]of Object.entries(e))if(t===`limb`)r[i.replace(`$`,`_${n}`)]=a;else if(t===`sided`&&n===`R`){let[e,t]=i.split(`.`);t===`swingL`?r[`${e}.swingR`]=a:t===`swingR`?r[`${e}.swingL`]=a:r[i]=t===`lat`||t===`rot`?-a:a}else r[i]=a;return r}function Rs(e,t){return Fs.get(e)===`midline`?e:`${e}.${t}`}function zs(e,t,n,r){let i=Fs.get(e);return i===`midline`?[e]:i===`sided`?[`${e}.${r}`]:t===`limb`?[`${e}.${n}`]:[`${e}.R`,`${e}.L`]}function Bs(e,t,n,r){let i=As[e];return Fs.get(e)===`sided`?[`${e}.${Ns[r]}`]:i.opposite?zs(i.opposite,t,n,r):[]}function Vs(e,t){let n=0;for(let r of new Set([...Object.keys(e),...Object.keys(t)])){let i=Math.abs((t[r]??0)-(e[r]??0));n=Math.max(n,Ms.has(r)?i*js:i)}return n}var Hs=new Map;function Us(e,t){let n=`${e}|${t}`;if(Hs.has(n))return Hs.get(n);let[r,i]=Is(e),a=As[r],o=null,s=a?Fs.get(r):null;if(a&&(s===`midline`||t!==`M`)){let e=s===`sided`&&i===`opposite`?Ns[t]:t,n=t=>Ls(t,s,e),c=n(a.base??{}),l={...c,...n(a.pose)},u;if(a.stretch)u={...c,...n(a.stretch)};else if(s===`sided`)u={...c,...Ls(a.pose,s,Ns[e])};else if(a.opposite){let t=As[a.opposite],n=t=>Ls(t,Fs.get(a.opposite),e);u={...c,...n(t.base??{}),...n(t.pose)}}else u={...c};let d=Vs(c,l),f=Vs(c,u),p=[r,...a.groups??[]];o={key:Rs(r,e),id:r,side:e,name:a.name.replace(`{side}`,Ps[e]??``),base:c,plus:l,minus:u,rest:d+f>0?f/(d+f):0,isa:p.flatMap(n=>zs(n,s,t,e)),with:(a.with??[]).flatMap(n=>zs(n,s,t,e)),undoes:p.flatMap(n=>Bs(n,s,t,e)),against:[...p,...a.with??[]].flatMap(n=>Bs(n,s,t,e))}}return Hs.set(n,o),o}function Ws(e,t,n={}){for(let e of Object.keys(n))delete n[e];let r=t>=e.rest?e.plus:e.minus,i=t>=e.rest?1-e.rest:e.rest,a=i>1e-9?Math.min(1,Math.abs(t-e.rest)/i):0;for(let t of new Set([...Object.keys(e.base),...Object.keys(r)])){let i=e.base[t]??0,o=i+((r[t]??0)-i)*a;o!==0&&(n[t]=o)}return n}function Gs(e,t){let n=!1;for(let r of t){if(r.isa.some(t=>e.isa.includes(t)||e.with.includes(t)))return`with`;(r.isa.some(t=>e.against.includes(t))||r.undoes.some(t=>e.isa.includes(t)))&&(n=!0)}return n?`against`:null}var Ks=1/240,qs=8,Js=6,Ys=9.81,Xs=.991,Zs=.986,Qs=.02,$s=1.5,ec=3.5,tc=8e-6,nc=90,rc=2,ic=.3,ac=.3,oc=.0015,sc=3,cc=6;function lc(e,t,n){let r=t.length,i=(t,n)=>Math.hypot(e[3*t]-e[3*n],e[3*t+1]-e[3*n+1],e[3*t+2]-e[3*n+2]),a=[];for(let e=0;e<r;e++)t[e]>=0&&a.push(i(e,t[e]));a.sort((e,t)=>e-t);let o=a.length?a[a.length>>1]:.01,s=Float32Array.from({length:r},(e,t)=>Math.max(1.8*o,Math.min(n?n[t]:0,.06))),c=Array.from({length:r},()=>[]);for(let e=0;e<r;e++)t[e]>=0&&(c[e].push(t[e]),c[t[e]].push(e));let l=new Int16Array(r*r).fill(999);for(let e=0;e<r;e++){l[e*r+e]=0;let t=[e];for(let n=0;n<t.length;n++){let i=t[n];for(let n of c[i])l[e*r+n]===999&&(l[e*r+n]=l[e*r+i]+1,t.push(n))}}let u=Array.from({length:r},()=>[]);for(let e=0;e<r;e++)for(let t=0;t<r;t++){if(e===t)continue;let n=i(e,t);(n<=s[e]||l[e*r+t]===1)&&u[e].push([t,n])}return{reach:s,hops:l,near:u}}var uc=class{constructor(e,t,{radius:n=null,core:r=null}={}){let i=t.length;this.n=i,this.parent=Int16Array.from(t),this.rest=Float32Array.from(e),this.x=Float32Array.from(e),this.px=Float32Array.from(e),this.pin=new Uint8Array(i),this.core=r?Float32Array.from(r):new Float32Array(i).fill(1),this.alignment=0,this.gravity=!1,this.damping=Xs,this.handled=!0,this.sleeping=!1,this._idle=0,this.collide=null,this.contact=new Float32Array(14*i),this.touching=new Uint8Array(i),this._still=0,this._carry=0,this._steps=0,this._weight=Float32Array.from(this.core,e=>e+.02);let a=0;this._restCentre=[0,0,0];for(let t=0;t<i;t++){a+=this._weight[t];for(let n=0;n<3;n++)this._restCentre[n]+=this._weight[t]*e[3*t+n]}for(let e=0;e<3;e++)this._restCentre[e]/=a;let{core:o}=this,s=[],c=(t,n)=>Math.hypot(e[3*t]-e[3*n],e[3*t+1]-e[3*n+1],e[3*t+2]-e[3*n+2]),l=e=>Qs+.83*o[e],u=Array.from({length:i},()=>[]);for(let e=0;e<i;e++)t[e]>=0&&(s.push([e,t[e],c(e,t[e]),0,1]),u[t[e]].push(e));for(let e=0;e<i;e++){let n=t[e];n>=0&&t[n]>=0&&s.push([e,t[n],c(e,t[n]),1,l(n)]);let r=u[e];for(let t=0;t<r.length;t++)for(let n=t+1;n<r.length;n++)s.push([r[t],r[n],c(r[t],r[n]),1,l(e)])}let{reach:d,hops:f,near:p}=lc(e,t,n);for(let e=0;e<i;e++)for(let[t,n]of p[e])t>e&&f[e*i+t]>=3&&n<=Math.min(d[e],d[t])&&s.push([e,t,n,1,ac*(.25+.75*Math.min(o[e],o[t]))]);this.pairs=s}reset(e){for(let t=0;t<this.n;t++)this.x[3*t]=this.rest[3*t]+e.x,this.x[3*t+1]=this.rest[3*t+1]+e.y,this.x[3*t+2]=this.rest[3*t+2]+e.z;this.px.set(this.x),this.wake()}_align(){let{x:e,pin:t,n,alignment:r,_weight:i,rest:a,_restCentre:o}=this,s=0,c=0,l=0,u=0;for(let r=0;r<n;r++)t[r]&&(s+=e[3*r]-a[3*r],c+=e[3*r+1]-a[3*r+1],l+=e[3*r+2]-a[3*r+2],u+=1);if(u)s/=u,c/=u,l/=u;else{for(let t=0;t<n;t++)s+=i[t]*e[3*t],c+=i[t]*e[3*t+1],l+=i[t]*e[3*t+2],u+=i[t];s=s/u-o[0],c=c/u-o[1],l=l/u-o[2]}for(let o=0;o<n;o++){if(t[o])continue;let n=Math.min(1,r*i[o]);e[3*o]+=n*(s+a[3*o]-e[3*o]),e[3*o+1]+=n*(c+a[3*o+1]-e[3*o+1]),e[3*o+2]+=n*(l+a[3*o+2]-e[3*o+2])}}get(e,t){return t.set(this.x[3*e],this.x[3*e+1],this.x[3*e+2])}setPinned(e,t){this.pin[e]=1,this.x[3*e]=t.x,this.x[3*e+1]=t.y,this.x[3*e+2]=t.z,this.wake()}movePinned(e,t){this.px[3*e]=this.x[3*e],this.px[3*e+1]=this.x[3*e+1],this.px[3*e+2]=this.x[3*e+2],this.x[3*e]=t.x,this.x[3*e+1]=t.y,this.x[3*e+2]=t.z,this.wake()}unpin(e){this.pin[e]=0,this.wake()}get pinnedCount(){let e=0;for(let t of this.pin)e+=t;return e}wake(){this.sleeping=!1,this._still=0,this._idle=0}set held(e){this.handled=e,this.damping=e?Xs:Zs,this.wake()}update(e){if(this.sleeping)return!1;if(!this.handled){if(this._idle+=Math.min(e,.1),this._idle>=ec)return this.px.set(this.x),this.sleeping=!0,!0;let t=Math.max(0,(this._idle-$s)/2);this.damping=Zs+-.08599999999999997*t*t}this._carry=Math.min(this._carry+Math.min(e,.1),qs*Ks);let t=!1;for(;this._carry>=Ks;)this._carry-=Ks,t=this._step()||t;return t||!this.sleeping}_step(){let{x:e,px:t,pin:n,n:r,damping:i}=this,a=this.gravity?Ys*Ks*Ks:0,o=0;for(let s=0;s<r;s++)if(!n[s])for(let n=0;n<3;n++){let r=3*s+n,c=(e[r]-t[r])*i;t[r]=e[r],e[r]+=c-(n===1?a:0),o=Math.max(o,Math.abs(c))}this.alignment>0&&this._align(),this.collide&&this._steps++%rc===0&&this.collide(this);let{contact:s,touching:c}=this,l=!1;for(let e=0;e<r;e++)if(c[e]&&!n[e]){l=!0;break}for(let t=0;t<Js;t++){for(let[t,r,i,a,o]of this.pairs){let s=+!n[t],c=+!n[r];if(!s&&!c)continue;let l=e[3*r]-e[3*t],u=e[3*r+1]-e[3*t+1],d=e[3*r+2]-e[3*t+2],f=Math.hypot(l,u,d)||1e-9,p=a===0?1:o,m=(f-i)/f*p/(s+c);e[3*t]+=s*m*l,e[3*t+1]+=s*m*u,e[3*t+2]+=s*m*d,e[3*r]-=c*m*l,e[3*r+1]-=c*m*u,e[3*r+2]-=c*m*d}if(l)for(let t=0;t<r;t++){if(!c[t]||n[t])continue;let r=3*t;for(let n=0;n<c[t];n++){let i=14*t+7*n,a=(e[r]-s[i])*s[i+3]+(e[r+1]-s[i+1])*s[i+4]+(e[r+2]-s[i+2])*s[i+5]-s[i+6];if(a<0){let t=Math.min(-a,oc);e[r]+=t*s[i+3],e[r+1]+=t*s[i+4],e[r+2]+=t*s[i+5]}}}}if(l)for(let i=0;i<r;i++){if(!c[i]||n[i])continue;let r=14*i,a=3*i;if((e[a]-s[r])*s[r+3]+(e[a+1]-s[r+1])*s[r+4]+(e[a+2]-s[r+2])*s[r+5]-s[r+6]>1e-4)continue;let o=e[a]-t[a],l=e[a+1]-t[a+1],u=e[a+2]-t[a+2],d=o*s[r+3]+l*s[r+4]+u*s[r+5];e[a]-=ic*(o-d*s[r+3]),e[a+1]-=ic*(l-d*s[r+4]),e[a+2]-=ic*(u-d*s[r+5])}return o<tc?++this._still>nc&&(this.sleeping=!0):this._still=0,o>=tc}},dc=class{constructor(e,t,n,r,i=null){let a=e.getAttribute(`position`),o=e.getAttribute(`normal`);this.count=a.count,this.restPos=Float32Array.from(a.array),this.restNrm=Float32Array.from(o.array),this.a=new Uint8Array(this.count),this.b=new Uint8Array(this.count),this.w=new Float32Array(this.count);for(let e=0;e<this.count;e++)this.a[e]=t[4*e],this.b[e]=t[4*e+1],this.w[e]=t[4*e+2]/255;this.parent=Int16Array.from(r),this.restNodes=Float32Array.from(n);let s=r.length;this.n=s,this.children=Array.from({length:s},()=>[]);for(let e=0;e<s;e++)r[e]>=0&&this.children[r[e]].push(e);this.order=[],this.roots=[];for(let e=0;e<s;e++){if(r[e]>=0)continue;this.roots.push(e);let t=[...this.children[e]];for(;t.length;){let e=t.shift();this.order.push(e),t.push(...this.children[e])}}this.restDir=Array.from({length:s},(e,t)=>r[t]>=0?Cc(this.restNodes,t,r[t],new J):null),this.segQ=Array.from({length:s},()=>new z),this.rootDir=Array.from({length:s},()=>new J),this.nodeQ=Array.from({length:s},()=>new z);let{reach:c,near:l}=lc(this.restNodes,r,i);this.cluster=l.map((e,t)=>{let n=[[t,1],...e.map(([e,n])=>[e,r[t]===e||r[e]===t?1:.1+(1-(n/c[t])**2)**2])],i=0,a=[0,0,0];for(let[e,t]of n){i+=t;for(let n=0;n<3;n++)a[n]+=t*this.restNodes[3*e+n]}for(let e=0;e<3;e++)a[e]/=i;return{index:Int16Array.from(n,([e])=>e),weight:Float32Array.from(n,([,e])=>e/i),offset:Float32Array.from(n.flatMap(([e])=>[0,1,2].map(t=>this.restNodes[3*e+t]-a[t])))}}),this.resetFrames()}resetFrames(){for(let e of this.segQ)e.identity();for(let e of this.roots){let t=this.children[e][0];t!==void 0&&this.rootDir[e].copy(this.restDir[t]).negate()}}apply(e,t,n){let{n:r,parent:i,segQ:a,nodeQ:o,children:s,restDir:c}=this,l=fc,u=pc,d=mc;for(let t of this.roots){let n=s[t][0];n!==void 0&&(Cc(e,n,t,l).negate(),u.setFromUnitVectors(this.rootDir[t],l),a[t].premultiply(u).normalize(),this.rootDir[t].copy(l))}for(let t of this.order){let n=i[t],r=a[n];d.copy(c[t]).applyQuaternion(r),Cc(e,t,n,l),u.setFromUnitVectors(d,l),a[t].copy(r).premultiply(u).normalize()}for(let t=0;t<r;t++){let n=o[t].set(0,0,0,0),r=null,c=e=>{let t=a[e];r||(r=t);let i=r.dot(t)<0?-1:1;n.x+=i*t.x,n.y+=i*t.y,n.z+=i*t.z,n.w+=i*t.w};i[t]>=0&&c(t);for(let e of s[t])c(e);r?n.normalize():n.copy(a[t]),vc(this.cluster[t],e,n)}this._write(e,t,n,null)}applyPosed(e,t,n,r,i){let{n:a,nodeQ:o}=this;for(let n=0;n<a;n++)vc(this.cluster[n],e,o[n].copy(t[n]),cc);this._write(e,r,i,n)}_write(e,t,n,r){let{nodeQ:i}=this,a=pc,o=t.getAttribute(`position`).array,s=t.getAttribute(`normal`).array,{restPos:c,restNrm:l,a:u,b:d,w:f,restNodes:p}=this,m=hc,h=gc,g=_c;for(let t=0;t<this.count;t++){let _=u[t],v=d[t],y=f[t],b=1-y;m.copy(i[_]),h.copy(i[v]),m.dot(h)<0&&h.set(-h.x,-h.y,-h.z,-h.w),a.set(m.x*y+h.x*b,m.y*y+h.y*b,m.z*y+h.z*b,m.w*y+h.w*b).normalize();let x=3*t,S=p[3*_]*y+p[3*v]*b,C=p[3*_+1]*y+p[3*v+1]*b,w=p[3*_+2]*y+p[3*v+2]*b,T=e[3*_]*y+e[3*v]*b,E=e[3*_+1]*y+e[3*v+1]*b,D=e[3*_+2]*y+e[3*v+2]*b;g.set(c[x]+n.x-S,c[x+1]+n.y-C,c[x+2]+n.z-w),r&&g.multiplyScalar(r[_]*y+r[v]*b),g.applyQuaternion(a),o[x]=T+g.x-n.x,o[x+1]=E+g.y-n.y,o[x+2]=D+g.z-n.z,g.set(l[x],l[x+1],l[x+2]).applyQuaternion(a),s[x]=g.x,s[x+1]=g.y,s[x+2]=g.z}t.getAttribute(`position`).needsUpdate=!0,t.getAttribute(`normal`).needsUpdate=!0,t.computeBoundingSphere()}},fc=new J,pc=new z,mc=new J,hc=new z,gc=new z,_c=new J;function vc(e,t,n,r=sc){let{index:i,weight:a,offset:o}=e,s=0,c=0,l=0;for(let e=0;e<i.length;e++){let n=3*i[e],r=a[e];s+=r*t[n],c+=r*t[n+1],l+=r*t[n+2]}let u=yc.fill(0);for(let e=0;e<i.length;e++){let n=3*i[e],r=a[e],d=r*(t[n]-s),f=r*(t[n+1]-c),p=r*(t[n+2]-l);for(let t=0;t<3;t++){let n=o[3*e+t];u[3*t]+=d*n,u[3*t+1]+=f*n,u[3*t+2]+=p*n}}for(let e=0;e<r;e++){bc.makeRotationFromQuaternion(n);let e=bc.elements,t=0,r=0,i=0,a=0;for(let n=0;n<3;n++){let o=e[4*n],s=e[4*n+1],c=e[4*n+2],l=u[3*n],d=u[3*n+1],f=u[3*n+2];t+=s*f-c*d,r+=c*l-o*f,i+=o*d-s*l,a+=o*l+s*d+c*f}let o=1/(Math.abs(a)+1e-9);t*=o,r*=o,i*=o;let s=Math.hypot(t,r,i);if(s<1e-6)break;xc.set(t/s,r/s,i/s),n.premultiply(Sc.setFromAxisAngle(xc,s)).normalize()}return{cx:s,cy:c,cz:l}}var yc=new Float64Array(9),bc=new Ue,xc=new J,Sc=new z;function Cc(e,t,n,r){return r.set(e[3*n]-e[3*t],e[3*n+1]-e[3*t+1],e[3*n+2]-e[3*t+2]).normalize()}var wc=Math.PI/180,Tc=new Ue,Ec=new Ue,Dc=new J,Oc=new J,kc=class{constructor(e=ms){this.list=e.joints.map((e,t)=>({id:e.id,index:t,parent:null,frame:null,follow:e.follow??null,c:new J().fromArray(e.c),bones:e.bones,dofs:Object.entries(e.dofs).map(([e,n])=>({name:e,joint:t,axis:new J().fromArray(n.axis),slide:!!n.slide,at:n.at?new J().fromArray(n.at):null,value:0})),matrix:new Ue,turn:new z,dq:new Float64Array(8),moved:!1})),this.byId=new Map(this.list.map(e=>[e.id,e])),this.owner=new Map;for(let t of this.list){let n=e.joints[t.index];t.parent=n.parent?this.byId.get(n.parent):null,t.frame=n.frame?this.byId.get(n.frame):null,t.follow&&(t.follow={dof:this.dof(t.follow[0],t.follow[1]),ratio:t.follow[2]});for(let e of t.bones)this.owner.set(e,t)}}dof(e,t){let n=this.byId.get(e)?.dofs.find(e=>e.name===t);if(!n)throw Error(`No such way to move: ${e}.${t}`);return n}rest(){for(let e of this.list)for(let t of e.dofs)t.value=0}pose(e){this.rest();for(let[t,n]of Object.entries(e)){let e=t.lastIndexOf(`.`);this.dof(t.slice(0,e),t.slice(e+1)).value=n}return this.solve()}solve(e=this.list){for(let t of e){let e=t.matrix.identity(),n=!1;t.dofs.forEach((r,i)=>{let a=i===0&&t.follow?t.follow.dof.value*t.follow.ratio:r.value;if(a){if(n=!0,r.slide)Tc.makeTranslation(r.axis.x*a,r.axis.y*a,r.axis.z*a);else{let e=r.at??t.c;Tc.makeRotationAxis(r.axis,a*wc),Tc.setPosition(Dc.copy(e).applyMatrix4(Tc).negate().add(e))}e.multiply(Tc)}});let{parent:r}=t;r?(t.frame?(Dc.copy(t.c).applyMatrix4(r.matrix),Ec.makeRotationFromQuaternion(t.frame.turn),Ec.setPosition(Oc.copy(t.c).applyMatrix4(Ec).negate().add(Dc)),e.premultiply(Ec),t.moved=n||r.moved||t.frame.moved):(e.premultiply(r.matrix),t.moved=n||r.moved),Ac(t)):(t.moved=n,Ac(t))}return e}path(e,t){let n=e=>{let t=[];for(let n=e;n;n=n.parent)t.push(n);return t},r=n(e),i=n(t),a=r.find(e=>i.includes(e));return[...r.slice(0,r.indexOf(a)+1),...i.slice(0,i.indexOf(a)).reverse()]}};function Ac(e){e.matrix.decompose(Dc,e.turn,Oc);let t=e.frame??e.parent;(t?e.turn.dot(t.turn)<0:e.turn.w<0)&&e.turn.set(-e.turn.x,-e.turn.y,-e.turn.z,-e.turn.w);let{x:n,y:r,z:i,w:a}=e.turn,o=e.matrix.elements,s=o[12],c=o[13],l=o[14],u=e.dq;u[0]=n,u[1]=r,u[2]=i,u[3]=a,u[4]=.5*(s*a+c*i-l*r),u[5]=.5*(-s*i+c*a+l*n),u[6]=.5*(s*r-c*n+l*a),u[7]=-.5*(s*n+c*r+l*i)}var jc=new Float64Array(8);function Mc(e,t,n=jc){n.fill(0);let r=e[0].dq;for(let i=0;i<t;i++){let{dq:t,w:a}=e[i];if(!a)continue;let o=t[0]*r[0]+t[1]*r[1]+t[2]*r[2]+t[3]*r[3]<0?-a:a;for(let e=0;e<8;e++)n[e]+=o*t[e]}let i=Math.hypot(n[0],n[1],n[2],n[3])||1;for(let e=0;e<8;e++)n[e]/=i;return n}function Nc(e,t,n,r,i,a=null){let o=e[0],s=e[1],c=e[2],l=e[3],u=(e,t,n,r)=>{let i=2*(s*n-c*t),a=2*(c*e-o*n),u=2*(o*t-s*e);r.x=e+l*i+(s*u-c*a),r.y=t+l*a+(c*i-o*u),r.z=n+l*u+(o*a-s*i)};return u(t,n,r,i),i.x+=2*(-e[7]*o+e[4]*l-e[5]*c+e[6]*s),i.y+=2*(-e[7]*s+e[4]*c+e[5]*l-e[6]*o),i.z+=2*(-e[7]*c-e[4]*s+e[5]*o+e[6]*l),a&&u(a.x,a.y,a.z,a),i}var Pc=e=>e*e*(3-2*e),Fc=q.clamp,Ic=3,Lc=.001,Rc=.5,zc=1.6,Bc=24,Vc=24,Hc=18,Uc=10,Wc=.006,Gc=.055,Kc=1.05,qc=4,Jc=3,Yc=4,Xc=.03,Zc=4,Qc=.5,$c=8,el=.03,tl=.85,nl=.75,rl=.35,il=1.5,al=.008,ol=.95,sl=1.6,cl=.01,ll=.01,ul=14,dl=.8,fl=1.45,pl=.78,ml=1e-6,Q=new J,hl=new J,gl=new J,_l=new z,vl={point:new J,distance:0,faceIndex:0},yl=class{constructor(e,t){this.motion=e,this.m=t;let{joints:n}=e;this.n=t.parent.length;let r=t=>n.owner.get(t)??e.cartilageJoint(t);this.ends=t.ends.map(e=>[...new Set(e.site.bones.map(r).filter(Boolean))]);let i=[...new Set(this.ends.flat())],a=new Set(i);for(let e of i)for(let t of i)for(let r of n.path(e,t))a.add(r);let{collider:o}=e;for(let r=0;r<this.n&&o;r++)if(!(t.core[r]>=rl)){Q.fromArray(t.restNodes,3*r);for(let t of n.list)if(!a.has(t))for(let{bone:n}of e.meshesOf(t)){if(!n||Q.distanceTo(n.centre)>n.radius+Wc)continue;let e=o._nearest(n,Q,Wc);if(e&&e.signed<Wc){a.add(t);break}}}this.joints=[...a].filter(t=>e.meshesOf(t).length>0||i.includes(t)),this.mode=null,this.bound=!1,this.ratio=1,this.following=!1,this.geometry=null,this.skinner=null}crossing(){let{joints:e}=this;if(e.length<2)return!1;let t=e[0].matrix.elements;for(let n=1;n<e.length;n++){let r=e[n].matrix.elements;for(let e=0;e<16;e++)if(Math.abs(t[e]-r[e])>ml)return!0}return!1}_nearest(e,t,n,r){let{lower:i,order:a}=this._search??(this._search={bones:this.joints.map(e=>this.motion.meshesOf(e).map(({bone:e})=>e)),lower:new Float64Array(this.joints.length),order:new Int32Array(this.joints.length)}),{bones:o}=this._search,s=o.length;for(let t=0;t<s;t++){let n=1/0;for(let r of o[t])n=Math.min(n,e.distanceTo(r.centre)-r.radius);i[t]=n;let r=t;for(;r>0&&i[a[r-1]]>n;)a[r]=a[r-1],r--;a[r]=t}n.fill(1/0),r.fill(-1);for(let c=0;c<s;c++){let s=a[c];if(i[s]>=n[t-1])break;let l=1/0;for(let r of o[s]){let i=Math.min(l,n[t-1],Qc);if(e.distanceTo(r.centre)-r.radius>=i)continue;let a=r.tree.closestPointToPoint(hl.copy(e).sub(r.origin),vl,0,i);a&&a.distance<l&&(l=a.distance)}if(l>=n[t-1])continue;let u=t-1;for(;u>0&&n[u-1]>l;)n[u]=n[u-1],r[u]=r[u-1],u--;n[u]=l,r[u]=s}}_decide(){let{m:e,motion:t}=this,n=e.geometry.getAttribute(`position`),r=e.kind.skin,i=e.restNodes,{home:a}=e,o=0,s=0;for(let e=0;e<n.count;e++){let t=r[4*e],c=r[4*e+1],l=r[4*e+2]/255,u=Math.hypot(n.getX(e)+a.x-(i[3*t]*l+i[3*c]*(1-l)),n.getY(e)+a.y-(i[3*t+1]*l+i[3*c+1]*(1-l)),n.getZ(e)+a.z-(i[3*t+2]*l+i[3*c+2]*(1-l)));o+=u,u>s&&(s=u)}let c=0;for(let t=0;t<this.n;t++)e.parent[t]>=0&&(c+=bl(i,t,e.parent[t]));let l=e.ends.map(e=>e.site.bones.length),u=e.ends.length===1?l[0]>=3:Math.min(...l)>=qc;return o/n.count>=Gc||s>=Kc*c||u?`bones`:`rig`}_bindBones(){let{m:e}=this,{geometry:t}=e,n=t.getAttribute(`position`),r=Jc,i=n.count,a=this.vj=new Uint8Array(r*i),o=this.vw=new Float32Array(r*i),s=new Float64Array(r),c=new Int32Array(r),l=t=>{this._nearest(Q.fromBufferAttribute(n,t).add(e.home),r,s,c);let i=0;for(let e=0;e<r;e++){let n=c[e]<0?0:1/Math.max(s[e],2*Lc)**Yc;o[r*t+e]=n,a[r*t+e]=Math.max(0,c[e]),i+=n}for(let e=0;e<r;e++)o[r*t+e]=i>0?o[r*t+e]/i:+(e===0)},u=new Uint8Array(i),{index:d}=t;for(let e=0;e<i;e++)d&&e%Zc!==0||(l(e),u[e]=1);if(d){let e=new Int16Array(6*i).fill(-1),t=new Float32Array(6*i),n=(n,i)=>{for(let s=0;s<r;s++){let c=o[r*i+s];if(!c)continue;let l=a[r*i+s],u=-1,d=0;for(let r=0;r<6;r++){let i=6*n+r;if(e[i]===l||e[i]<0){u=i;break}t[i]<t[6*n+d]&&(d=r)}if(u<0){if(u=6*n+d,t[u]>=c)continue;t[u]=0}e[u]=l,t[u]+=c}},s=d.array;for(let e=0;e<s.length;e+=3){let t=s[e],r=s[e+1],i=s[e+2];u[t]||(u[r]&&n(t,r),u[i]&&n(t,i)),u[r]||(u[t]&&n(r,t),u[i]&&n(r,i)),u[i]||(u[t]&&n(i,t),u[r]&&n(i,r))}for(let n=0;n<i;n++)if(!u[n]){if(e[6*n]<0)l(n);else for(let i=0;i<r;i++){let s=-1;for(let r=0;r<6;r++)e[6*n+r]>=0&&(s<0||t[6*n+r]>t[6*n+s])&&(s=r);a[r*n+i]=s<0?0:e[6*n+s],o[r*n+i]=s<0?0:t[6*n+s],s>=0&&(e[6*n+s]=-1)}}}for(let e=0;e<i;e++){let t=0;for(let n=0;n<r;n++)t+=o[r*e+n];let n=0;for(let i=0;i<r;i++){let a=t>0?o[r*e+i]/t:+(i===0);o[r*e+i]=a>=Xc?a:0,n+=o[r*e+i]}for(let t=0;t<r;t++)o[r*e+t]/=n||1}}_writeBones(){let{m:e,joints:t,vj:n,vw:r,geometry:i}=this,a=Jc,o=e.geometry.getAttribute(`position`).array,s=e.geometry.getAttribute(`normal`).array,c=i.getAttribute(`position`).array,l=i.getAttribute(`normal`).array,u=e.home.x,d=e.home.y,f=e.home.z,p=this._some??(this._some=Array.from({length:a},()=>({dq:null,w:0})));for(let e=0,i=0;i<o.length;e++,i+=3){let m=0;for(let i=0;i<a;i++){let o=r[a*e+i];o&&(p[m].dq=t[n[a*e+i]].dq,p[m].w=o,m++)}let h=Mc(p,m);gl.set(s[i],s[i+1],s[i+2]),Nc(h,o[i]+u,o[i+1]+d,o[i+2]+f,Q,gl),c[i]=Q.x-u,c[i+1]=Q.y-d,c[i+2]=Q.z-f,l[i]=gl.x,l[i+1]=gl.y,l[i+2]=gl.z}i.getAttribute(`position`).needsUpdate=!0,i.getAttribute(`normal`).needsUpdate=!0,i.computeBoundingSphere()}_bind(){let{m:e,n:t,motion:n,joints:r}=this;this.mode=this._decide();let i=new Float64Array(2),a=new Int32Array(2),o=(t,r)=>{let i=1/0;Q.fromArray(e.restNodes,3*r);for(let{bone:e}of n.meshesOf(t)){if(Q.distanceTo(e.centre)-e.radius>=i)continue;let t=e.tree.closestPointToPoint(hl.copy(Q).sub(e.origin),vl,0,Math.min(i,Qc));t&&t.distance<i&&(i=t.distance)}return i};this.ja=new Uint8Array(t),this.jb=new Uint8Array(t),this.w=new Float32Array(t).fill(1);for(let n=0;n<t;n++){this._nearest(gl.fromArray(e.restNodes,3*n),2,i,a);let t=Math.max(0,a[0]),r=a[1]<0?t:a[1];this.ja[n]=t,this.jb[n]=r;let o=Math.max(i[0],Lc)**Ic,s=Math.max(i[1],Lc)**Ic;this.w[n]=a[1]<0?1:s/(o+s)}e.ends.forEach((e,t)=>{let n=-1,i=1/0;for(let a of this.ends[t]){let t=o(a,e.node);t<i&&(i=t,n=r.indexOf(a))}let a=this.ends[t][0];a&&r.indexOf(a)!==n&&o(a,e.node)<=i+ll&&(n=r.indexOf(a)),n>=0&&(this.ja[e.node]=this.jb[e.node]=n,this.w[e.node]=1)}),this.pinned=new Uint8Array(t);for(let t of e.ends)this.pinned[t.node]=1;this.pivot=new Int16Array(t).fill(-1),this.round=new Float32Array(t);for(let i=0;i<t;i++){if(this.pinned[i]||this.ja[i]===this.jb[i]||this.w[i]>.98)continue;let t=n.joints.path(r[this.ja[i]],r[this.jb[i]]),a=t.reduce((e,n)=>t.includes(n.parent)?e:n,t[0]);if(t.length>3||a!==t[0]&&a!==t[t.length-1])continue;let o=null,s=1/0;Q.fromArray(e.restNodes,3*i);for(let e of t){if(e===a)continue;let t=Q.distanceTo(e.c);t<s&&(s=t,o=e)}o&&(this.pivot[i]=o.index,this.round[i]=ol*s)}this.plane=new Int16Array(t).fill(-1),this.normal=new Float32Array(3*t),this.held=new Uint8Array(t),this.hits=Array.from({length:t},()=>[]);let s=e.kind.meta.nodeR,{collider:c}=n;for(let i=0;i<t&&c&&this.mode===`rig`;i++){if(this.pinned[i])continue;let t=s?.[i]??.005;Q.fromArray(e.restNodes,3*i);let a=[];for(let e of r)for(let{bone:t}of n.meshesOf(e)){let n=c._nearest(t,Q,el,!0);n&&n.signed<el&&a.push({bone:t,joint:e,d:n.signed})}if(a.sort((e,t)=>e.d-t.d),!a.length)continue;let o=Math.max(il*t,al);if(a[0].d<=0||e.core[i]<rl&&a[0].d<=o)this.held[i]=1;else{if(this.w[i]>.98&&r[this.ja[i]]===a[0].joint&&a[0].d<=Math.max(sl*t,cl)){let e=c._nearest(a[0].bone,Q,el,!0);e&&(this.plane[i]=a[0].joint.index,e.normal.toArray(this.normal,3*i))}this.hits[i]=a.slice(0,2).map(({bone:e,joint:n,d:r})=>({bone:e,joint:n,clear:Math.min(tl*r,nl*t)})).filter(e=>e.clear>.001)}}this.neighbours=Array.from({length:t},()=>[]);for(let n=0;n<t;n++){let t=e.parent[n];t>=0&&(this.neighbours[n].push(t),this.neighbours[t].push(n))}this.offset=new Float32Array(3*t);for(let n=0;n<t;n++){let t=this.neighbours[n];if(t.length){gl.set(0,0,0);for(let n of t)gl.add(hl.fromArray(e.restNodes,3*n));Q.fromArray(e.restNodes,3*n).addScaledVector(gl,-1/t.length).toArray(this.offset,3*n)}}this.rest=new Float32Array(t),this.tendon=new Float32Array(t),this.children=Array.from({length:t},()=>[]);let l=0,u=0;for(let n=0;n<t;n++){let t=e.parent[n];t<0||(this.children[t].push(n),this.rest[n]=Q.fromArray(e.restNodes,3*n).distanceTo(hl.fromArray(e.restNodes,3*t)),this.tendon[n]=1-Math.min(e.core[n],e.core[t]),l+=this.tendon[n]*this.rest[n],u+=(1-this.tendon[n])*this.rest[n])}this.tendons=l,this.belly=u,this.path=new Float32Array(3*t),this.x=new Float32Array(3*t),this.want=new Float32Array(t),this.scale=new Float32Array(t).fill(1),this.turns=Array.from({length:t},()=>new z),this.mode===`bones`?this._bindBones():this.skinner=new dc(e.geometry,e.kind.skin,e.restNodes,e.parent,e.kind.meta.nodeR),this.geometry=e.geometry.clone(),this.geometry.boundsTree=void 0,this.bound=!0}release(){if(!this.following)return;let{mesh:e}=this.m;e.geometry=this.m.geometry,e.position.copy(this.m.home),e.quaternion.identity(),this.ratio=1,this.following=!1}dispose(){this.release(),this.geometry?.dispose()}follow(e=0,t=!1,n=!1){let{m:r,joints:i}=this;if(!i.some(e=>e.moved))return this.release(),!0;this.following=!0;let{mesh:a}=r,o=this.crossing();if(!o||!this.bound&&n){let e=o?this._middle():i[0];return a.geometry=r.geometry,a.quaternion.copy(e.turn),a.position.copy(r.home).applyMatrix4(e.matrix),this.ratio=1,!o}this.bound||this._bind();let{n:s,ja:c,jb:l,w:u,path:d,x:f}=this,p=this._two??(this._two=[{dq:null,w:0},{dq:null,w:0}]);for(let e=0;e<s;e++){p[0].dq=i[c[e]].dq,p[0].w=u[e],p[1].dq=i[l[e]].dq,p[1].w=1-u[e];let t=Mc(p,u[e]<1?2:1);Nc(t,r.restNodes[3*e],r.restNodes[3*e+1],r.restNodes[3*e+2],hl).toArray(d,3*e),this.turns[e].set(t[0],t[1],t[2],t[3])}return this.mode===`bones`?(this.ratio=this._spanRatio(),this._writeBones()):(this._shareTurns(),this._tighten(t),this._slide(),this._thicken(e),this._swing(),this.skinner.applyPosed(f,this.turns,this.scale,this.geometry,r.home)),a.geometry=this.geometry,a.position.copy(r.home),a.quaternion.identity(),!0}_shareTurns(){let{n:e,pinned:t,held:n,turns:r,neighbours:i}=this;for(let a=0;a<Bc;a++)for(let o=0;o<e;o++){let s=a%2?e-1-o:o,c=i[s];if(t[s]||n[s]||!c.length)continue;let l=r[c[0]],u=0,d=0,f=0,p=0;for(let e of c){let t=r[e],n=t.x*l.x+t.y*l.y+t.z*l.z+t.w*l.w<0?-1:1;u+=n*t.x,d+=n*t.y,f+=n*t.z,p+=n*t.w}r[s].set(u,d,f,p).normalize()}}_swing(){let{m:e,n:t,x:n,pinned:r,held:i,turns:a,children:o}=this,{parent:s,restNodes:c}=e;for(let e=0;e<t;e++){if(r[e]||i[e])continue;let t=(t,n)=>{n.set(0,0,0);for(let r of o[e])n.add(gl.fromArray(t,3*r));return o[e].length?n.multiplyScalar(1/o[e].length):n.fromArray(t,3*e),n.sub(gl.fromArray(t,3*(s[e]>=0?s[e]:e)))};t(c,Q).lengthSq()<1e-10||t(n,hl).lengthSq()<1e-10||(Q.normalize().applyQuaternion(a[e]),a[e].premultiply(_l.setFromUnitVectors(Q,hl.normalize())))}}_spanRatio(){let{m:e,joints:t,ja:n}=this,r=0,i=0;for(let a of e.ends)if(a.role!==`insertion`)for(let o of e.ends){if(o.role===`origin`||o===a||a.role!==`origin`&&o.role!==`insertion`)continue;let e=Q.fromArray(a.site.anchor),s=hl.fromArray(o.site.anchor);i+=e.distanceTo(s),e.applyMatrix4(t[n[a.node]].matrix),s.applyMatrix4(t[n[o.node]].matrix),r+=e.distanceTo(s)}return i>1e-9?r/i:1}_middle(){if(!this.middle){let e=new Float64Array(1),t=new Int32Array(1);this._nearest(gl.copy(this.m.home),1,e,t),this.middle=this.joints[Math.max(0,t[0])]}return this.middle}_lengthOf(e){let{m:t,n}=this,r=0;for(let i=0;i<n;i++)t.parent[i]>=0&&(r+=bl(e,i,t.parent[i]));return this.belly>1e-6?Fc((r-this.tendons)/this.belly,Rc,zc):1}_tighten(e=!1){let{m:t,n,path:r,pinned:i,held:a,turns:o,neighbours:s,offset:c,hits:l,motion:u,pivot:d,round:f,plane:p,normal:m}=this,{collider:h}=u,g=u.joints.list,_=e?Uc:Vc,v=this._surface??(this._surface=new Float32Array(6*n));for(let e=0;e<n;e++){if(p[e]<0)continue;let n=g[p[e]];hl.fromArray(t.restNodes,3*e).applyMatrix4(n.matrix).toArray(v,6*e),gl.fromArray(m,3*e).applyQuaternion(n.turn).toArray(v,6*e+3)}for(let t=0;t<_;t++){let m=!e&&t>=Hc&&t%2==0;for(let e=0;e<n;e++){let _=t%2?n-1-e:e,y=s[_];if(i[_]||a[_]||!y.length)continue;let b=0,x=0,S=0;for(let e of y)b+=r[3*e],x+=r[3*e+1],S+=r[3*e+2];if(Q.fromArray(c,3*_).applyQuaternion(o[_]),Q.set(b/y.length+Q.x,x/y.length+Q.y,S/y.length+Q.z),d[_]>=0){let e=g[d[_]];hl.copy(e.c).applyMatrix4(e.parent?e.parent.matrix:e.matrix);let t=Q.distanceTo(hl);t<f[_]&&t>1e-6&&Q.sub(hl).multiplyScalar(f[_]/t).add(hl)}if(p[_]>=0){let e=6*_,t=(Q.x-v[e])*v[e+3]+(Q.y-v[e+1])*v[e+4]+(Q.z-v[e+2])*v[e+5];t<0&&(Q.x-=t*v[e+3],Q.y-=t*v[e+4],Q.z-=t*v[e+5])}if(m)for(let{bone:e,joint:t,clear:n}of l[_]){hl.copy(Q).applyMatrix4(u.inverseOf(t));let r=h._nearest(e,hl,n);!r||r.signed>=n||(hl.addScaledVector(r.normal,n-r.signed),Q.copy(hl).applyMatrix4(t.matrix))}Q.toArray(r,3*_)}}}_slide(){let{m:e,n:t,path:n,x:r,rest:i,tendon:a,want:o,pinned:s,children:c}=this,{parent:l}=e;r.set(n);let u=0;for(let e=0;e<t;e++)l[e]>=0&&(u+=bl(n,e,l[e]));let d=this._lengthOf(n),f=0;for(let e=0;e<t;e++)o[e]=i[e]*(a[e]+(1-a[e])*d),f+=o[e];let p=f>1e-9?u/f:1;for(let e=0;e<t;e++)o[e]*=p;this.ratio=d*p;for(let e=0;e<ul;e++){for(let e=0;e<t;e++){let t=l[e];if(t<0)continue;let n=+!s[e]+ +!s[t];if(!n)continue;let i=r[3*e]-r[3*t],a=r[3*e+1]-r[3*t+1],c=r[3*e+2]-r[3*t+2],u=Math.hypot(i,a,c)||1e-9,d=(u-o[e])/u/n;s[e]||(r[3*e]-=d*i,r[3*e+1]-=d*a,r[3*e+2]-=d*c),s[t]||(r[3*t]+=d*i,r[3*t+1]+=d*a,r[3*t+2]+=d*c)}for(let e=0;e<t;e++){if(s[e])continue;Q.fromArray(r,3*e);let t=1/0,i=(e,r)=>{if(e<0||r<0)return;xl(Q,n,e,r,hl);let i=Q.distanceToSquared(hl);i<t&&(t=i,gl.copy(hl))},a=l[e];if(i(e,a),a>=0){i(a,l[a]);for(let t of c[a])t!==e&&i(t,a)}for(let t of c[e]){i(t,e);for(let e of c[t])i(e,t)}t<1/0&&Q.lerp(gl,dl).toArray(r,3*e)}}}_thicken(e){let{m:t,n,x:r,rest:i,scale:a,children:o}=this,{parent:s}=t;for(let c=0;c<n;c++){let n=0,l=0;s[c]>=0&&(n+=bl(r,c,s[c]),l+=i[c]);for(let e of o[c])n+=bl(r,e,c),l+=i[e];let u=l>1e-9?n/l:1,d=Fc(1/Math.sqrt(Math.max(u,.05)),pl,fl);e>0&&u<1&&(d=Math.min(fl,d*(1+e*(1-u)))),a[c]=1+(d-1)*t.core[c]}}};function bl(e,t,n){return Math.hypot(e[3*t]-e[3*n],e[3*t+1]-e[3*n+1],e[3*t+2]-e[3*n+2])}function xl(e,t,n,r,i){let a=t[3*n],o=t[3*n+1],s=t[3*n+2],c=t[3*r]-a,l=t[3*r+1]-o,u=t[3*r+2]-s,d=c*c+l*l+u*u,f=d>1e-12?Fc(((e.x-a)*c+(e.y-o)*l+(e.z-s)*u)/d,0,1):0;return i.set(a+f*c,o+f*l,s+f*u)}var Sl=380,Cl=1.6,wl=.3,Tl=.35,El=260,Dl=class{constructor(e){this.game=e,this.joints=new kc,this.posed=!1,this.playing=null,this._values={},this._followers=new Map,this._moves=new Map,this._eager=new Map,this._cancelGlide=null,this._stopTick=null,this._bodyWas=1,this._cancelFade=null,this._stamp=0,this.collider=e.collider??new ds(e._boneMeshes),this._meshes=new Map,this._bones=e._boneMeshes.map(t=>{let n=t.userData.boneId,r=t.position.clone(),i=this.joints.owner.get(n)??this.cartilageJoint(n);return i&&(this._meshes.has(i)||this._meshes.set(i,[]),this._meshes.get(i).push({geometry:t.geometry,rest:r,bone:this.collider.bones[e._boneMeshes.indexOf(t)]})),!this.joints.owner.has(n)&&i?{mesh:t,rest:r,joint:null,bend:{rib:i,sternum:this.joints.byId.get(`sternum`),weight:null,restGeometry:t.geometry,geometry:null}}:{mesh:t,rest:r,joint:i,bend:null}})}meshesOf(e){return this._meshes.get(e)??[]}inverseOf(e){return e.inverseStamp!==this._stamp&&((e.inverse??(e.inverse=new Ue)).copy(e.matrix).invert(),e.inverseStamp=this._stamp),e.inverse}cartilageJoint(e){let t=/^cart(\d+)_([RL])$/.exec(e);return t?this.joints.byId.get(`rib${t[1]}_${t[2]}`):null}setPose(e=null,t=null){let{joints:n,game:r}=this;this._values=e??{},n.pose(this._values),this._stamp+=1,this.posed=n.list.some(e=>e.moved);for(let e of this._bones){if(e.bend){this._bend(e);continue}let{mesh:t,rest:n,joint:r}=e;!r||!r.moved?(t.position.copy(n),t.quaternion.identity()):(t.quaternion.copy(r.turn),t.position.copy(n).applyMatrix4(r.matrix)),t.updateMatrixWorld(!0)}let i=0,a=0,o=(e,n)=>{let r=this._follower(e),o=!r.bound,s=o?performance.now():0,c=n===`actor`||!this.playing;r.follow(t?.get(e)??0,n===`rest`,!c&&i>=$c)||a++,o&&r.bound&&!c&&(i+=performance.now()-s),e.mesh.updateMatrixWorld(!0)},s=[];for(let e of r.items){if(e.state!==`placed`){this._followers.get(e)?.release();continue}if(!this.posed&&!this._followers.has(e))continue;let t=this.roleOf(e);t===`rest`?s.push(e):o(e,t)}for(let e of s)o(e,`rest`);this._eagerShown=t,this._wait(a);let{outline:c}=r.stage;c.parent?.userData.item?.mesh===c.parent&&(c.geometry=c.parent.geometry),r.stage.invalidate()}_wait(e){e?this._stopWaiting||(this._stopWaiting=this.game.stage.onTick(()=>this.playing?.running||this._cancelGlide?!1:(this.setPose(this._values,this._eagerShown),!0))):(this._stopWaiting?.(),this._stopWaiting=null)}_follower(e){let t=this._followers.get(e);return t||this._followers.set(e,t=new yl(this,e)),t}ratioOf(e){return this._followers.get(e)?.ratio??1}reset(){this._halt(),this._wait(0),this.playing&&(this.playing=null,this._leave(),this.game._emit(`move`,null)),this.setPose(null);for(let e of this._followers.values())e.dispose();this._followers.clear()}movesOf(e){let t=this._moves.get(e);return t||(t=[],Gi(e.meta.kind).forEach((n,r)=>{for(let i of n){let n=Us(i,e.side);if(!n)continue;let a=t.find(e=>e.key===n.key);a?a.lines.push(r):t.push({key:n.key,name:n.name,lines:[r],move:n})}}),this._moves.set(e,t),t)}roleOf(e){let t=this.playing;return t?e===t.m?`actor`:t.roles.get(e)??`rest`:null}begin(e,t){let n=this.movesOf(e).find(e=>e.key===t);if(!n||e.state!==`placed`)return!1;let r=!this.playing;this._halt();let{move:i}=n,a=this._partners(e,i),o=e=>[...a].filter(([,t])=>t===e).map(([e])=>e);return this.playing={m:e,key:t,name:i.name,move:i,lines:n.lines,amount:i.rest,running:!1,roles:a,with:o(`with`),against:o(`against`)},r&&this._enter(),this.game._repaint(),this._glide(Ws(i,i.rest)),this.game._emit(`move`,this.playing),!0}_partners(e,t){let n=this.game.items.filter(t=>t!==e&&t.state===`placed`),r=new Set;for(let e of[t.plus,t.minus]){this.joints.pose(e);for(let e of n)this._follower(e).crossing()&&r.add(e)}this.joints.pose(this._values);let i=new Map;for(let e of n){if(!r.has(e))continue;let n=Gs(t,this.movesOf(e).map(e=>e.move));n&&i.set(e,n)}return i}setAmount(e){let t=this.playing;t&&(this._cancelGlide?.(),this._cancelGlide=null,t.amount=Fc(e,0,1),this._show(),this.game._emit(`moveamount`,t.amount))}_show(){let e=this.playing,{move:t,amount:n}=e,r=this._eager;if(r.clear(),n>t.rest){let i=Tl*(n-t.rest)/(1-t.rest);r.set(e.m,i);for(let t of e.with)r.set(t,i)}else if(n<t.rest){let i=Tl*(t.rest-n)/t.rest;for(let t of e.against)r.set(t,i)}this.setPose(Ws(t,n,{}),r)}play(e=1/0){let t=this.playing;if(!t)return;if(this._cancelGlide){this._then=()=>this.play(e),t.running=!0,this.game._emit(`move`,t);return}this._halt();let{stage:n}=this.game,{move:r}=t,i=[1,0,r.rest].filter((e,n,r)=>e!==(n?r[n-1]:t.amount));if(!i.length)return;let a=null,o=0,s=e;t.running=!0,this._stopTick=n.onTick(e=>{if(!a){if(o>=i.length){if(--s,s<=0)return this.pause(),!0;o=0}let e=t.amount,n=i[o++];a={from:e,to:n,t:0,seconds:Math.max(wl,Math.abs(n-e)*Cl)}}return a.t=Math.min(1,a.t+e/a.seconds),t.amount=a.from+(a.to-a.from)*Pc(a.t),a.t>=1&&(t.amount=a.to,a=null),this._show(),this.game._emit(`moveamount`,t.amount),!0}),this.game._emit(`move`,t)}pause(){let e=this.playing;e?.running&&(this._stopTick?.(),this._stopTick=null,this._then=null,e.running=!1,this.game._emit(`move`,e))}end({glide:e=!0}={}){this.playing&&(this._halt(),this.playing=null,this._leave(),this.game._repaint(),e?this._glide({}):this.setPose(null),this.game._emit(`move`,null))}_halt(){this._cancelGlide?.(),this._cancelGlide=null,this._then=null,this._stopTick?.(),this._stopTick=null,this.playing&&(this.playing.running=!1)}_glide(e){let t={...this._values},n=[...new Set([...Object.keys(t),...Object.keys(e)])];if(!n.some(n=>Math.abs((t[n]??0)-(e[n]??0))>1e-9))return;let{stage:r}=this.game,i=r=>{let i=Pc(r),a={};for(let r of n){let n=(t[r]??0)+((e[r]??0)-(t[r]??0))*i;n!==0&&(a[r]=n)}this.setPose(a,this.playing?this._eager:null)};this._cancelGlide=r.tween(Sl,i,()=>{this._cancelGlide=null;let e=this._then;this._then=null,e?.()})}_enter(){let{game:e}=this,{stage:t}=e;this._bodyWas=t.materials.body.uniforms.uFade.value,this._fadeBody(0),e.posing=!0;for(let t of e.items)t.state===`loose`&&(t.mesh.visible=!1);e._refreshKnobs(),e._emit(`pose`)}_leave(){let{game:e}=this;this._fadeBody(this._bodyWas),e.posing=!1;for(let t of e.items)t.mesh.visible=!0;e._refreshKnobs(),e._emit(`pose`)}_fadeBody(e){let{stage:t}=this.game;this._cancelFade?.();let n=t.materials.body.uniforms.uFade.value;n!==e&&(this._cancelFade=t.tween(El,r=>t.setBodyOpacity(n+(e-n)*r),()=>{this._cancelFade=null},{hold:!0}))}_bend(e){let{mesh:t,rest:n,bend:r}=e,{rib:i,sternum:a}=r;if(!i.moved&&!a.moved){t.geometry!==r.restGeometry&&(t.geometry=r.restGeometry);return}let o=r.restGeometry.getAttribute(`position`);if(!r.weight){let e=0,t=1/0;for(let r=0;r<o.count;r++){let i=Math.abs(o.getX(r)+n.x);e=Math.max(e,i),t=Math.min(t,i)}r.weight=Float32Array.from({length:o.count},(r,i)=>Pc((e-Math.abs(o.getX(i)+n.x))/Math.max(e-t,1e-6))),r.geometry=r.restGeometry.clone(),r.geometry.boundsTree=void 0}let s=r.geometry.getAttribute(`position`);for(let e=0;e<o.count;e++)Dc.fromBufferAttribute(o,e).add(n),Oc.copy(Dc).applyMatrix4(a.matrix),Dc.applyMatrix4(i.matrix).lerp(Oc,r.weight[e]).sub(n),s.setXYZ(e,Dc.x,Dc.y,Dc.z);s.needsUpdate=!0,r.geometry.computeVertexNormals(),r.geometry.computeBoundingSphere(),t.geometry=r.geometry}};function Ol(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function kl(e,t){let n=e.slice();for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}var Al=()=>Math.random()*4294967295>>>0,jl=new J(1,0,0),Ml=new J(0,1,0),Nl=new J(0,0,1),Pl=new J,Fl=new J,Il=new z,Ll=q.degToRad(85),Rl=320,zl=8e-5,Bl={front:{yaw:0},back:{yaw:Math.PI},left:{yaw:Math.PI/2},right:{yaw:-Math.PI/2}},Vl=e=>e-2*Math.PI*Math.round(e/(2*Math.PI)),Hl=class{constructor(e,t){this.camera=e,this.onChange=t,this.target=new J,this.yaw=0,this.tilt=0,this.roll=0,this.quat=new z,this.dist=4,this.width=1,this.height=1,this.minDist=.09,this.maxDist=9,this.subject={center:new J(0,.86,0),height:1.72,width:.68},this._flight=null,this._glide=null}get tanHalfFov(){return Math.tan(q.degToRad(this.camera.fov/2))}get worldPerPixel(){return 2*this.dist*this.tanHalfFov/this.height}get turnPerPixel(){return Math.PI*1.15/Math.min(this.width,this.height)}get flying(){return this._flight!==null}get gliding(){return this._glide!==null}setSize(e,t){this.width=e,this.height=t,this.camera.aspect=e/t}fitDistance(e=1.12){let t=this.subject.height/2*e/this.tanHalfFov,n=this.subject.width/2*e/(this.tanHalfFov*this.camera.aspect);return q.clamp(Math.max(t,n),this.minDist,this.maxDist)}isFitted(){return Math.abs(this.dist/this.fitDistance()-1)<.02&&this.target.distanceTo(this.subject.center)<.02}stop(){this._flight=null,this._glide=null}refit(){this.stop(),this.target.copy(this.subject.center),this.dist=this.fitDistance(),this._changed()}jumpToView(e){this.stop(),this.yaw=Bl[e].yaw,this.tilt=0,this.roll=0,this.target.copy(this.subject.center),this.dist=this.fitDistance(),this._changed()}getView(){return{yaw:this.yaw,tilt:this.tilt,roll:this.roll,target:this.target.toArray(),dist:this.dist}}setView(e){let t=e=>typeof e==`number`&&Number.isFinite(e);return!e||![e.yaw,e.tilt,e.roll,e.dist].every(t)||!Array.isArray(e.target)||e.target.length!==3||!e.target.every(t)?!1:(this.stop(),this.yaw=Vl(e.yaw),this.tilt=q.clamp(e.tilt,-Ll,Ll),this.roll=Vl(e.roll),this.dist=q.clamp(e.dist,this.minDist,this.maxDist),this.target.fromArray(e.target),this._keepInReach(),this._changed(),!0)}flyToView(e,t=520){this.flyTo({yaw:Bl[e].yaw,tilt:0,roll:0,target:this.subject.center,dist:this.fitDistance()},t)}flyTo({target:e=this.target,dist:t=this.dist,yaw:n=this.yaw,tilt:r=this.tilt,roll:i=this.roll},a=420){this._glide=null,this._flight={t0:performance.now(),ms:Math.max(1,a),from:{target:this.target.clone(),dist:this.dist,yaw:this.yaw,tilt:this.tilt,roll:this.roll},to:{target:e.clone(),dist:q.clamp(t,this.minDist,this.maxDist),yaw:this.yaw+Vl(n-this.yaw),tilt:q.clamp(r,-Ll,Ll),roll:this.roll+Vl(i-this.roll)}},this.onChange()}update(e){let t=this._flight;if(t){let n=Math.min(1,Math.max(0,(e-t.t0)/t.ms)),r=1-(1-n)**3;return this.target.lerpVectors(t.from.target,t.to.target,r),this.dist=Math.exp(q.lerp(Math.log(t.from.dist),Math.log(t.to.dist),r)),this.yaw=q.lerp(t.from.yaw,t.to.yaw,r),this.tilt=q.lerp(t.from.tilt,t.to.tilt,r),this.roll=q.lerp(t.from.roll,t.to.roll,r),n>=1&&(this._flight=null,this.yaw=Vl(this.yaw),this.roll=Vl(this.roll)),this._sync(),!0}let n=this._glide;if(n){let t=Math.min(64,Math.max(0,e-n.last));n.last=e,this.yaw=Vl(this.yaw+n.yaw*t);let r=this.tilt+n.tilt*t;this.tilt=q.clamp(r,-Ll,Ll),this.tilt!==r&&(n.tilt=0);let i=Math.exp(-t/Rl);return n.yaw*=i,n.tilt*=i,Math.abs(n.yaw)<zl&&Math.abs(n.tilt)<zl&&(this._glide=null),this._sync(),!0}return!1}orbit(e,t){this.stop();let[n,r]=this._turnFromDrag(e,t);this.yaw=Vl(this.yaw+n),this.tilt=q.clamp(this.tilt+r,-Ll,Ll),this._changed()}glide(e,t){let[n,r]=this._turnFromDrag(e,t);this._flight=null,this._glide={yaw:n,tilt:r,last:performance.now()},this.onChange()}_turnFromDrag(e,t){let n=Math.cos(this.roll),r=Math.sin(this.roll),i=this.turnPerPixel;return[-(e*n+t*r)*i,(t*n-e*r)*i]}spin(e){this.yaw=Vl(this.yaw+e),this._changed()}rollBy(e){this.stop(),this.roll=Vl(this.roll+e),this._changed()}settleRoll(){this.roll!==0&&Math.abs(this.roll)<.16&&this.flyTo({roll:0},180)}pan(e,t){this.stop();let n=this.worldPerPixel;Pl.set(1,0,0).applyQuaternion(this.quat),Fl.set(0,1,0).applyQuaternion(this.quat),this.target.addScaledVector(Pl,-e*n).addScaledVector(Fl,t*n),this._keepInReach(),this._changed()}zoom(e,t=0,n=0){this.stop();let r=q.clamp(this.dist*e,this.minDist,this.maxDist),i=(1-r/this.dist)*this.worldPerPixel;Pl.set(1,0,0).applyQuaternion(this.quat),Fl.set(0,1,0).applyQuaternion(this.quat),this.target.addScaledVector(Pl,t*i).addScaledVector(Fl,n*i),this.dist=r,this._keepInReach(),this._changed()}_keepInReach(){let e=this.subject.center;this.target.x=q.clamp(this.target.x,e.x-.7,e.x+.7),this.target.y=q.clamp(this.target.y,e.y-1.1,e.y+1.1),this.target.z=q.clamp(this.target.z,e.z-.7,e.z+.7)}_sync(){this.quat.setFromAxisAngle(Ml,this.yaw),this.quat.multiply(Il.setFromAxisAngle(jl,-this.tilt)),this.quat.multiply(Il.setFromAxisAngle(Nl,this.roll))}_changed(){this._sync(),this.onChange()}apply(){let e=this.camera;e.position.set(0,0,this.dist).applyQuaternion(this.quat).add(this.target),e.quaternion.copy(this.quat),e.near=Math.max(.004,this.dist*.03),e.far=this.dist+12,e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}},Ul=new k,Wl=new J,Gl=new J,Kl=new we,ql=new Re,Jl=class{constructor(e,t){this.canvas=e,this.host=t,this.renderer=new Di({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.scene=new rt,this.scene.background=Ql(),this.camera=new Ee(30,1,.02,40),this.scene.add(this.camera),this.raycaster=new K,this.scene.add(new r(16777215,4153945,1.25));let n=new E(16775920,2);n.position.set(-.6,.85,1),n.target.position.set(0,0,-1),this.camera.add(n,n.target);let i=new E(13496035,.8);i.position.set(.6,.9,-1),this.scene.add(i),this.layers={};for(let e of[`bones`,`muscles`,`organs`,`fascia`,`vessels`,`nerves`,`lymph`,`sen`])this.layers[e]=new re,this.layers[e].visible=e===`bones`,this.scene.add(this.layers[e]);this.materials={bone:new Pe({color:Y.bone,roughness:.78,metalness:0}),muscle:new Pe({vertexColors:!0,roughness:.52,metalness:0}),muscleLoose:new Pe({vertexColors:!0,roughness:.48,metalness:0,emissive:Y.brass,emissiveIntensity:.12,side:2}),loose:new Pe({color:Y.boneLoose,roughness:.6,metalness:0,emissive:Y.brass,emissiveIntensity:.1}),body:$l(),outline:eu()},this.materials.boneClear=Xl(this.materials.bone,`bone`),this.materials.muscleClear=Xl(this.materials.muscle,`muscle`),this.materials.muscleWith=Zl(this.materials.muscle,`with`,Y.withIt),this.materials.muscleAgainst=Zl(this.materials.muscle,`against`,Y.againstIt),this.outline=new ke(new Se,this.materials.outline),this.outline.visible=!1,this.body=null,this._bodyBVH=null,this._dirty=!0,this._viewChanged=!0,this._tweens=new Set,this._viewListeners=[],this._renderListeners=[],this._tickers=[],this._lastFrame=0,this.rig=new Hl(this.camera,()=>{this._viewChanged=!0,this._dirty=!0}),this._frame=this._frame.bind(this),this.resize(),new ResizeObserver(()=>this.resize()).observe(t),e.addEventListener(`webglcontextrestored`,()=>this.invalidate()),document.addEventListener(`visibilitychange`,()=>{document.hidden||this.invalidate()}),requestAnimationFrame(this._frame)}invalidate(){this._dirty=!0}get reducedMotion(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}onView(e){return Yl(this._viewListeners,e)}onRender(e){return Yl(this._renderListeners,e)}onTick(e){return Yl(this._tickers,e)}tween(e,t,n,{hold:r=!1}={}){let i=!r&&this.reducedMotion,a={t0:performance.now(),ms:i?1:e,step:t,done:n};return this._tweens.add(a),this._dirty=!0,()=>this._tweens.delete(a)}resize(){let e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight),n=this.rig.width===1&&this.rig.height===1,r=this.rig.isFitted();this.renderer.setSize(e,t,!1),this.rig.setSize(e,t),this.materials.outline.uniforms.uResolution.value.set(e,t),n?this.rig.jumpToView(`front`):r&&this.rig.refit(),this._viewChanged=!0,this._dirty=!0}_frame(e){requestAnimationFrame(this._frame);let t=this._lastFrame?Math.min((e-this._lastFrame)/1e3,.1):0;this._lastFrame=e;for(let e of this._tickers)e(t)&&(this._dirty=!0);if(this.rig.update(e)&&(this._viewChanged=!0,this._dirty=!0),this._tweens.size){for(let t of[...this._tweens]){let n=Math.min(1,Math.max(0,(e-t.t0)/t.ms));t.step(n),n>=1&&this._tweens.delete(t)&&t.done?.()}this._dirty=!0}if(this._dirty){if(this._dirty=!1,this.rig.apply(),this._viewChanged){this._viewChanged=!1;for(let e of this._viewListeners)e()}this.renderer.render(this.scene,this.camera);for(let e of this._renderListeners)e()}}setBody(e,t,{keepView:n=!1}={}){let r=this.body?.visible??!0;this.body?.removeFromParent(),this.body=new ke(e,this.materials.body),this.body.position.fromArray(t.c),this.body.renderOrder=5,this.body.visible=r,this.body.updateMatrixWorld(!0),this.scene.add(this.body),this._bodyBVH=new ht(e),this.rig.subject.height=t.height,this.rig.subject.center.set(0,t.height/2,0),n||this.rig.jumpToView(`front`),this.invalidate()}setBodyOpacity(e){this.materials.body.uniforms.uFade.value=e,this.body&&(this.body.visible=e>.002),this.invalidate()}_syncCamera(){this._viewChanged&&this.rig.apply()}rayFromClient(e,t){this._syncCamera();let n=this.canvas.getBoundingClientRect();return Ul.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(Ul,this.camera),this.raycaster.ray}bodyHits(e){if(!this._bodyBVH)return[];ql.copy(e),ql.origin.sub(this.body.position);let t=this._bodyBVH.raycast(ql,2);return t.sort((e,t)=>e.distance-t.distance),t.map(t=>({point:t.point.add(this.body.position),distance:t.distance,leaving:t.face.normal.dot(e.direction)>0,face:t.face}))}dropPoint(e,t,n=new J){let r=this.rayFromClient(e,t),i=this.bodyHits(r);if(i.length){let e=i[0];if(e.leaving)return n.copy(r.origin).lerp(e.point,.5);let t=i.find((e,t)=>t>0&&e.leaving);return t?n.copy(e.point).lerp(t.point,.5):n.copy(e.point).addScaledVector(r.direction,.03)}return this.pointOnViewPlane(r,this.rig.target,n)}pointOnViewPlane(e,t,n=new J){return Kl.setFromNormalAndCoplanarPoint(this.viewDirection(Gl),t),e.intersectPlane(Kl,n)??n.copy(t)}viewDirection(e=new J){return e.set(0,0,-1).applyQuaternion(this.rig.quat)}project(e){return this._syncCamera(),Wl.copy(e).project(this.camera),{x:(Wl.x*.5+.5)*this.rig.width,y:(-Wl.y*.5+.5)*this.rig.height,visible:Wl.z<1&&Math.abs(Wl.x)<=1&&Math.abs(Wl.y)<=1}}pixelsPerMetre(e){this._syncCamera();let t=Wl.copy(e).sub(this.camera.position).dot(this.viewDirection(Gl));return this.rig.height/(2*Math.max(t,.001)*this.rig.tanHalfFov)}flash(e,t,n){this._endFlash?.();let r=this._flash??(this._flash=new ke(new Se,new me({transparent:!0,opacity:0,depthTest:!1,depthWrite:!1})));r.renderOrder=19,r.material.color.set(t),r.geometry=e.geometry,e.add(r);let i=()=>{a(),r.removeFromParent(),this._endFlash=null,this.invalidate()},a=this.tween(n,e=>{let t=.5-.5*Math.cos(e*Math.PI*6);r.material.opacity=(.1+.3*t)*Math.min(1,(1-e)/.2)},i,{hold:!0});return this._endFlash=i,i}setOutline(e,t){let n=this.outline;e?(n.geometry=e.geometry,n.visible=!0,n.parent!==e&&e.add(n),this.materials.outline.uniforms.uColor.value.set(t)):(n.removeFromParent(),n.visible=!1),this.invalidate()}};function Yl(e,t){return e.push(t),()=>{let n=e.indexOf(t);n>=0&&e.splice(n,1)}}function Xl(e,t,{face:n=.14,edge:r=.62,shader:i=null}={}){let a=e.clone();return a.transparent=!0,a.depthWrite=!1,a.onBeforeCompile=(e,t)=>{i?.(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
float glassFacing = abs(dot(normalize(normal), normalize(vViewPosition)));
diffuseColor.a *= ${n.toFixed(3)} + ${r.toFixed(3)} * pow(1.0 - glassFacing, 2.0);
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>`glass-${t}`,a}function Zl(e,t,n,r=.78){let i=e.clone(),a={value:new V(n)};return i.onBeforeCompile=e=>{e.uniforms.uTint=a,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;`).replace(`#include <color_fragment>`,`#include <color_fragment>
float tintLight = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (0.62 + 0.75 * tintLight), ${r.toFixed(3)});`)},i.customProgramCacheKey=()=>`tint-${t}`,i}function Ql(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=t.createRadialGradient(256,215.04,20.48,256,256,378.88);n.addColorStop(0,Y.baize),n.addColorStop(1,Y.baizeDeep),t.fillStyle=n,t.fillRect(0,0,512,512);let r=t.getImageData(0,0,512,512);for(let e=0;e<r.data.length;e+=4){let t=(Math.random()-.5)*10;r.data[e]+=t,r.data[e+1]+=t,r.data[e+2]+=t}t.putImageData(r,0,0);let i=new Fe(e);return i.colorSpace=L,i}function $l(){return new ge({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new V(Y.ghost)},uFade:{value:1}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vToEye;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalMatrix * normal;
        vToEye = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uFade;
      varying vec3 vNormal;
      varying vec3 vToEye;
      void main() {
        float facing = abs(dot(normalize(vNormal), normalize(vToEye)));
        float rim = pow(1.0 - facing, 2.4);
        gl_FragColor = vec4(uColor, (0.055 + 0.62 * rim) * uFade);
        #include <colorspace_fragment>
      }`})}function eu(){return new ge({side:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:8,uniforms:{uColor:{value:new V(Y.brass)},uThickness:{value:2.6},uResolution:{value:new k(1,1)}},vertexShader:`
      uniform vec2 uResolution;
      uniform float uThickness;
      void main() {
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec2 dir = normalize((normalMatrix * normal).xy + vec2(1e-5));
        clip.xy += dir * uThickness * 2.0 * clip.w / uResolution;
        gl_Position = clip;
      }`,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }`})}var tu=e=>1-(1-e)**3,nu=420,ru=32,iu=128,au=5,ou=.02,su=.75,cu=.025,lu=.002,uu=.02,du=.0015,fu=new V(16174970),pu=.45,mu=new J,hu=new J,gu=new J,_u=new Ue,vu=new V(Y.origin),yu=new V(Y.insertion),bu={relaxed:{k:.35,min:.014,max:.045,sites:!0},standard:{k:.22,min:.009,max:.03,sites:!1},expert:{k:.12,min:.006,max:.016,sites:!1}},xu=class{constructor(e,t,n){let{meta:r}=e;this.kind=e,this.side=t,this.id=t===`M`?r.id:`${r.id}_${t}`;let i=t===`L`?-1:1;this.geometry=t===`L`?Jo(e.geometry):e.geometry,t===`L`&&this.geometry.setAttribute(`color`,e.geometry.getAttribute(`color`)),this.home=new J(r.c[0]*i,r.c[1],r.c[2]),this.radius=r.r,this.parent=r.parent,this.restNodes=new Float32Array(r.nodes.length*3),r.nodes.forEach((e,t)=>this.restNodes.set([e[0]*i,e[1],e[2]],3*t)),this.thickness=Float32Array.from(r.nodeR,e=>Math.min(su*e,cu)),this.neighbours=r.parent.map(()=>[]),r.parent.forEach((e,t)=>{e>=0&&(this.neighbours[t].push(e),this.neighbours[e].push(t))}),this.clear=new Float32Array(r.parent.length),this.core=this._coreOf(e);let a=this._headsOf(e);this.heads=a.names,this.heldHead=-1,this._painted=-1,this.ends=r.ends.map((e,n)=>({...e,index:n,head:e.head??null,headIndex:e.head?a.names.indexOf(e.head):-1,site:e.sites[t]??e.sites.M??e.sites.R}));let o=t===`R`?`Right `:t===`L`?`Left `:``;this.meta={id:this.id,kind:r.id,region:r.region,side:t===`M`?null:t,name:o?o+(r.proper?r.name:lt(r.name)):r.name,len:Eu(this.geometry)*1e3,detail:r.detail},Object.assign(this,Du(this,this._outward())),this.state=`tray`,this.attached=new Set,this.held=-1,this.body=null,this.skinner=null,this.dynamic=null,this.mesh=new ke(this.geometry,n.muscle),this.mesh.position.copy(this.home),this.mesh.userData.item=this,this._cancelPlace=null}_coreOf(e){return wu(e)}_headsOf(e){return Tu(e)}_outward(){let e=this.ends.map(e=>new J().fromArray(e.site.anchor)),t=e.reduce((e,t)=>e.add(t),new J).multiplyScalar(1/e.length),n=this.home.clone().sub(t);return n.y=0,(n.lengthSq()<1e-6||Math.abs(this.home.x)<.03&&n.z<0&&Math.abs(n.z)<.01)&&n.set(0,0,1),n}target(e,t=new J){let n=this.ends[e].node;return t.set(this.restNodes[3*n],this.restNodes[3*n+1],this.restNodes[3*n+2])}node(e,t=new J){return this.body?this.body.get(e,t):t.set(this.restNodes[3*e],this.restNodes[3*e+1],this.restNodes[3*e+2])}get freeEnds(){return this.ends.filter(e=>!this.attached.has(e.index))}get heldEnd(){return this.ends.find(e=>e.node===this.held&&!this.attached.has(e.index))??null}clearances(){let{clear:e,neighbours:t,roomy:n}=this,r=this.body.pin,i=new Int16Array(e.length).fill(99),a=[];for(let t=0;t<e.length;t++)r[t]&&(i[t]=0,a.push(t));for(let e=0;e<a.length;e++){let n=a[e];for(let e of t[n])i[e]>i[n]+1&&(i[e]=i[n]+1,a.push(e))}for(let t=0;t<e.length;t++){let r=Math.min(this.thickness[t],n[t])*Math.min(1,Math.max(0,(i[t]-1)/2));e[t]=r<lu?0:r}return e}},Su=class{constructor(e,t,n,r){this.stage=e,this.settings=r,this.layer=this._layerOf(e),this.regions=t.header.regions,this.credit=t.header.credit,this._colorise(t.kinds),this.items=[];for(let e of t.kinds)for(let t of e.meta.midline?[`M`]:[`R`,`L`])this.items.push(this._makeItem(e,t));this.byId=new Map(this.items.map(e=>[e.id,e])),this.kindNames=new Map(t.kinds.map(e=>[e.meta.id,e.meta.name])),this.order=this.items.slice(),this.selected=null,this.dragging=null,this.hinted=null,this.hints=0,this.seed=0,this._listeners=new Map,this._cancelHint=null,this._hintPulse=0,this.clear=new Set,this.posing=!1,this.bonesClear=this._bonesClearByDefault,[this.sites,this.sitesClear]=this._boneMaterials(),this.skeletonGroup=new re,this._boneMeshes=[],this._skeletonBoneIds=n.bones.map(({meta:e})=>e.id),this.ghosted=!1;for(let{meta:e,geometry:r}of[...n.bones,...t.cartilages]){r.boundsTree||(r.boundsTree=new ht(r));let t=new ke(r,this.bonesClear?this.sitesClear:this.sites);t.raycast=Qo,t.position.fromArray(e.c),t.userData.boneId=e.id,t.updateMatrixWorld(!0),this.skeletonGroup.add(t),this._boneMeshes.push(t)}this.layer.add(this.skeletonGroup),this.collider=this._collides?new ds(this._boneMeshes):null,this._ghost=new ke(new Se,new me({color:Y.fit,transparent:!0,opacity:.35,depthTest:!1,depthWrite:!1})),this._ghost.renderOrder=20;let i=new oe(1,2),a=(e,t)=>new me({color:t,side:e,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1});this._rings=new h(i,a(1,Y.tendon),iu),this._knobs=new h(i,a(0,16777215),iu),this._knobs.setColorAt(0,vu),this._rings.renderOrder=17,this._knobs.renderOrder=18;for(let e of[this._rings,this._knobs])e.count=0,e.frustumCulled=!1,this.layer.add(e);this._knobEnds=[],this._unlisten=[e.onTick(e=>this._tick(e)),e.onView(()=>{this._refreshKnobs(),this.mode.depth&&this.selected?.state===`loose`&&this._announceFit(this.selected)})]}dispose(){this._motion?.end({glide:!1}),this._endHint();for(let e of this._unlisten)e();this._listeners.clear(),this.stage.outline.parent&&this.items.some(e=>e.mesh===this.stage.outline.parent)&&this.stage.setOutline(null);for(let e of this.items)e._cancelPlace?.(),e.dynamic?.dispose(),e.side===`L`&&e.geometry.dispose();this.layer.clear();for(let e of[this._rings,this._knobs])e.geometry.dispose(),e.material.dispose(),e.dispose();this._ghost.material.dispose(),this.sites.dispose(),this.sitesClear.dispose(),this.collider=null,this.stage.invalidate()}get motion(){return this._motion??(this._motion=new Dl(this))}get bones(){return this.items}get mode(){return st[this.settings.mode]}get reachMode(){return bu[this.settings.mode]}get placedCount(){return this.items.reduce((e,t)=>e+(t.state===`placed`),0)}get complete(){return this.placedCount===this.items.length}get noun(){return`muscle`}get soft(){return!0}_layerOf(e){return e.layers.muscles}_colorise(e){Cu(e)}_makeItem(e,t){return new xu(e,t,this.stage.materials)}_boneMaterials(){return ku()}get _collides(){return!0}get _alignFree(){return uu}get _alignHung(){return du}_endColor(e,t){return t.role===`insertion`?yu:vu}_pulseSites(e){this.sites.uniforms.uPulse.value=e}get _bonesClearByDefault(){return!1}_placedMaterial(e){let{materials:t}=this.stage;if(this.ghosted)return t.muscleClear;let n=this._motion?.roleOf(e);return n?n===`actor`?t.muscle:n===`with`?t.muscleWith:n===`against`?t.muscleAgainst:t.muscleClear:this.clear.has(e.id)?t.muscleClear:t.muscle}_repaint(){for(let e of this.items)e.state===`placed`&&(e.mesh.material=this._placedMaterial(e));this.stage.invalidate()}setClear(e,t){for(let n of e){let e=this.byId.get(n);e&&(t?this.clear.add(n):this.clear.delete(n),e.state===`placed`&&(e.mesh.material=this._placedMaterial(e)))}this.stage.invalidate(),this._emit(`clear`)}showScaffold(e){for(let t of this._boneMeshes){let n=t.userData.boneId;t.visible=!!e&&(e.has(n)||!this._isBone(n)&&e.has(`sternum`))}this.stage.invalidate()}_isBone(e){return this._boneIds??(this._boneIds=new Set(this._skeletonBoneIds)),this._boneIds.has(e)}setGhosted(e){this.ghosted!==!!e&&(this.ghosted=!!e,this._repaint())}setBonesClear(e){this.bonesClear=!!e;for(let e of this._boneMeshes)e.material=this.bonesClear?this.sitesClear:this.sites;this.stage.invalidate(),this._emit(`clear`)}on(e,t){this._listeners.has(e)||this._listeners.set(e,[]),this._listeners.get(e).push(t)}_emit(e,...t){for(let n of this._listeners.get(e)??[])n(...t)}remaining(e){return this.items.reduce((t,n)=>t+(n.state!==`placed`&&(!e||n.meta.region===e)),0)}solids(e){let t=this.items.filter(t=>t!==e&&t.state===`placed`&&!this.clear.has(t.id)).map(e=>e.mesh);return this.bonesClear?t:[...this._boneMeshes,...t]}deal(e,{placed:t=[],attached:n={},hints:r=0}={}){this.seed=e,this._motion?.reset(),this._endHint(),this.order=kl(this.items,Ol(e));for(let e of this.items)this._reset(e);this.selected=null,this.dragging=null,this.hints=r;for(let e of t){let t=this.byId.get(e);t&&this._seat(t)}for(let[e,t]of Object.entries(n)){let n=this.byId.get(e);if(!n||n.state!==`tray`||!Array.isArray(t))continue;let r=t.filter(e=>Number.isInteger(e)&&n.ends[e]);if(r.length){this.toWorld(n,n.target(r[0]),{end:r[0]});for(let e of r)this._attach(n,e,{quiet:!0});this._release(n)}}this.stage.setOutline(null),this._refreshSites(),this._refreshKnobs(),this._emit(`deal`),this._emit(`select`,null),this._emit(`progress`),this.complete&&this._emit(`complete`)}modeChanged(){this._emit(`mode`),this._refreshSites(),this.selected?.state===`loose`&&this._announceFit(this.selected)}_reset(e){e._cancelPlace?.(),e._cancelPlace=null,e.mesh.removeFromParent(),e.mesh.geometry=e.geometry,e.mesh.material=this.stage.materials.muscle,e.dynamic?.dispose(),e.dynamic=null,e.body=null,e.skinner=null,e.attached.clear(),e.held=-1,e.heldHead=-1,e._painted=-1,e.state=`tray`}_seat(e){e.state=`placed`,e.attached=new Set(e.ends.map(e=>e.index)),e.mesh.geometry=e.geometry,e.mesh.material=this._placedMaterial(e),e.mesh.position.copy(e.home),this.layer.add(e.mesh)}select(e){this.selected!==e&&(this._motion?.end(),this.selected=e,this._refreshOutline(),this._refreshSites(),this._emit(`select`,e),e?.state===`loose`&&this._announceFit(e))}toWorld(e,t,{end:n}={}){if(e.state!==`tray`)return;let{stage:r}=this;e.state=`loose`,e.dynamic=e.geometry.clone(),e.body=new uc(e.restNodes,e.parent,{radius:e.kind.meta.nodeR,core:e.core}),e.body.alignment=this._alignFree,this.collider&&(e.roomy??(e.roomy=Float32Array.from({length:e.parent.length},(t,n)=>{let r=this.collider.signedDistance(mu.fromArray(e.restNodes,3*n),cu);return r===1/0?cu:Math.max(0,.85*r)})),e.body.collide=t=>this.collider.contacts(t,e.clearances())),e.skinner=new dc(e.geometry,e.kind.skin,e.restNodes,e.parent,e.kind.meta.nodeR);let i=n??e.freeEnds[0]?.index??0,a=e.ends[i].node;e.body.reset(mu.copy(t).sub(e.target(i,hu))),e.held=a,e.body.setPinned(a,t),e.body.gravity=!0,e.body.held=!0,e.mesh.geometry=e.dynamic,e.mesh.material=r.materials.muscleLoose,e.mesh.position.copy(e.home),e.skinner.apply(e.body.x,e.dynamic,e.home),this.layer.add(e.mesh),this._hold(e,e.ends[i].headIndex),this._refreshKnobs(),this._emit(`state`,e),this._refreshOutline(),this._announceFit(e)}toTray(e){e.state===`loose`&&(this.dragging===e&&(this.dragging=null),this._reset(e),this._refreshKnobs(),this._emit(`state`,e),this._refreshOutline(),this._refreshSites())}takeOut(e){return e?.state===`placed`&&(this._motion?.end({glide:!1}),this.selected===e&&this.select(null),this._reset(e),this._refreshOutline(),this._refreshSites(),this._refreshKnobs(),this.stage.invalidate(),this._emit(`state`,e),this._emit(`out`,e),this._emit(`progress`),!0)}grab(e,t,{vertex:n}={}){if(e.state!==`loose`)return-1;let r=-1,i=1/0;for(let n=0;n<e.body.n;n++){if(e.body.pin[n]&&n!==e.held)continue;let a=e.node(n,mu).distanceTo(t);a<i&&(i=a,r=n)}if(r<0)return-1;let a=null,o=1/0;for(let n of e.freeEnds){let r=e.node(n.node,mu).distanceTo(t);r<o&&(o=r,a=n)}a&&o<=Math.max(ou,2*i)&&(r=a.node),e.held>=0&&e.held!==r&&!this._isAttachedNode(e,e.held)&&e.body.unpin(e.held),e.held=r,e.body.setPinned(r,e.node(r,mu)),e.body.gravity=!0,e.body.held=!0;let s=e.ends.find(e=>e.node===r),c=e.kind.heads;return this._hold(e,s?s.headIndex:n!=null&&c.vertexHead[n]>=0?c.vertexHead[n]:c.nodeHead[r]),r}_isAttachedNode(e,t){return e.ends.some(n=>n.node===t&&e.attached.has(n.index))}grabNode(e,t){if(e.state!==`loose`||this._isAttachedNode(e,t))return;e.held>=0&&e.held!==t&&!this._isAttachedNode(e,e.held)&&e.body.unpin(e.held),e.held=t,e.body.setPinned(t,e.node(t,mu)),e.body.gravity=!0,e.body.held=!0;let n=e.ends.find(e=>e.node===t);this._hold(e,n?n.headIndex:e.kind.heads.nodeHead[t])}_hold(e,t){e.heldHead=t,this._paintHead(e),this._emit(`hold`,e)}_paintHead(e){if(!e.dynamic||e._painted===e.heldHead)return;let t=e.dynamic.getAttribute(`color`),n=t.array;if(n.set(e.geometry.getAttribute(`color`).array),e.heldHead>=0){let{vertexHead:t}=e.kind.heads;for(let r=0;r<t.length;r++)t[r]===e.heldHead&&(n[3*r]+=(fu.r-n[3*r])*pu,n[3*r+1]+=(fu.g-n[3*r+1])*pu,n[3*r+2]+=(fu.b-n[3*r+2])*pu)}t.needsUpdate=!0,e._painted=e.heldHead,this.stage.invalidate()}tapPlace(e,t){if(e.state!==`placed`){if(e.state===`tray`)this.toWorld(e,t);else{let n=e.heldEnd??e.freeEnds[0];if(!n)return;this.grabNode(e,n.node),e.body.movePinned(n.node,t)}this.drop(e)}}dropPoint(e,t){let n=this.stage.rayFromClient(e,t);return this.surfacePoint(n)??this.stage.dropPoint(e,t)}positionOf(e,t=new J){let n=e.mesh.geometry;return n.boundingSphere||n.computeBoundingSphere(),t.copy(n.boundingSphere.center).add(e.mesh.position)}beginDrag(e){this.dragging=e,this._announceFit(e)}endDrag(e){this.dragging===e&&(this.dragging=null,e.state===`loose`&&this._announceFit(e))}moveTo(e,t){e.state!==`loose`||e.held<0||(e.body.movePinned(e.held,t),this.stage.invalidate(),this._announceFit(e))}drop(e){if(e.state!==`loose`)return!1;let t=e.heldEnd,n=!!t&&this.endFit(e,t).near,r=t?e.node(t.node,new J):null;return n&&this._attach(e,t.index),e.state===`loose`&&this._release(e),t&&!n&&this._emit(`miss`,e,r),n}letGo(e){e.state===`loose`&&this._release(e),this._announceFit(e)}_release(e){e.held>=0&&!this._isAttachedNode(e,e.held)&&e.body.unpin(e.held),e.held=-1,e.body.gravity=e.attached.size>0,e.body.alignment=e.attached.size>0?this._alignHung:this._alignFree,e.body.held=!1,e.body.wake(),e.heldHead>=0&&this._hold(e,-1)}_attach(e,t,{quiet:n=!1}={}){if(e.attached.has(t))return;e.attached.add(t);let r=e.ends[t].node;e.body.setPinned(r,e.target(t,mu)),e.body.alignment=this._alignHung,e.held===r&&(e.held=-1),this._refreshSites(),this._refreshKnobs(),n||(this._emit(`attach`,e,e.ends[t]),this._emit(`state`,e)),e.attached.size===e.ends.length&&this.place(e,{animate:!n})}reach(e){let t=this.reachMode;return q.clamp(t.k*e.radius,t.min,t.max)}endFit(e,t){let n=this.reach(e),r=e.node(t.node,mu).sub(e.target(t.index,hu)),i=this.mode.depth;if(!i)return{near:r.length()<=n};let a=r.dot(this.stage.viewDirection(gu));return{near:Math.sqrt(Math.max(0,r.lengthSq()-a*a))<=n&&Math.abs(a)<=Math.max(i.min*.5,i.k*n)}}fit(e){if(e.state!==`loose`)return{near:!1,wrongSide:!1,end:null};let t=e.heldEnd;return{near:!!t&&this.endFit(e,t).near,wrongSide:!1,end:t??e.freeEnds[0]??null}}_announceFit(e){let t=this.fit(e);if(this.selected===e){let e=t.near&&this.mode.feedback?Y.fit:Y.brass;this.stage.materials.outline.uniforms.uColor.value.set(e),this.stage.invalidate()}this._emit(`fit`,e,t)}_refreshOutline(){let e=this.selected;e&&e.state!==`tray`?this.stage.setOutline(e.mesh,Y.brass):this.stage.setOutline(null)}place(e,{animate:t=!0}={}){if(e.state===`placed`)return;let{stage:n}=this;this.dragging===e&&(this.dragging=null),this.hinted===e&&this._endHint();let r=()=>{e._cancelPlace=null,e.state===`placed`&&(e.mesh.geometry=e.geometry,e.dynamic?.dispose(),e.dynamic=null,e.body=null,e.skinner=null,n.invalidate())};if(e.heldHead>=0&&this._hold(e,-1),e.state=`placed`,e.held=-1,e.mesh.material=this._placedMaterial(e),t&&e.body&&!n.reducedMotion){let t=Float32Array.from(e.body.x),{body:i,skinner:a}=e;for(let e=0;e<i.n;e++)i.pin[e]=1;e._cancelPlace=n.tween(nu,n=>{let r=tu(n);for(let n=0;n<t.length;n++)i.x[n]=t[n]+(e.restNodes[n]-t[n])*r;a.apply(i.x,e.dynamic,e.home)},r)}else r();this.layer.add(e.mesh),this.selected===e&&this.select(null),this._refreshOutline(),this._refreshSites(),this._refreshKnobs(),n.invalidate(),this._emit(`state`,e),this._emit(`set`,e),this._emit(`progress`),this.complete&&this._emit(`complete`)}_tick(e){if(this.posing)return!1;let t=!1;for(let n of this.items)n.state===`loose`&&n.body&&n.body.update(e)&&(n.skinner.apply(n.body.x,n.dynamic,n.home),t=!0,n===this.selected&&!this.dragging&&this._announceFit(n));return t&&this._refreshKnobs(),t}_refreshKnobs(){let e=this._knobEnds;e.length=0;for(let t of this.items)if(t.state===`loose`&&t.body&&!this.posing)for(let n of t.freeEnds)e.length<iu&&e.push({m:t,e:n});for(let t=0;t<e.length;t++){let{m:n,e:r}=e[t];n.node(r.node,mu);let i=au/this.stage.pixelsPerMetre(mu);this._knobs.setMatrixAt(t,_u.makeScale(i,i,i).setPosition(mu)),this._rings.setMatrixAt(t,_u.makeScale(1.5*i,1.5*i,1.5*i).setPosition(mu)),this._knobs.setColorAt(t,this._endColor(n,r))}this._knobs.count=this._rings.count=e.length,this._knobs.instanceMatrix.needsUpdate=this._rings.instanceMatrix.needsUpdate=!0,this._knobs.instanceColor.needsUpdate=!0,this.stage.invalidate()}knobAt(e,t,n=22){let r=null,i=n;for(let{m:n,e:a}of this._knobEnds){let o=n.node(a.node,new J),s=this.stage.project(o);if(!s.visible)continue;let c=Math.hypot(s.x-e,s.y-t)-(n===this.selected?3:0);c<i&&(i=c,r={item:n,node:a.node,point:o})}return r}surfacePoint(e,t=new J){this.stage.raycaster.ray.copy(e),this.stage.raycaster.firstHitOnly=!0;let n=this.stage.raycaster.intersectObjects(this._boneMeshes,!1)[0];return this.stage.raycaster.firstHitOnly=!1,n?t.copy(n.point).addScaledVector(e.direction,-.003):null}muscleAt(e){let t=this.items.filter(e=>e.state===`placed`).map(e=>e.mesh);this.stage.raycaster.ray.copy(e);let n=this.stage.raycaster.intersectObjects(t,!1)[0];return n?n.object.userData.item:null}_refreshSites(){let e=this.sites.uniforms,t=this.selected,n=0;if(t&&t.state!==`placed`&&(this.reachMode.sites||this.hinted===t)){let r=this.hinted===t&&t.heldEnd?[t.heldEnd]:t.freeEnds;for(let t of r)for(let r of t.site.spheres){if(n>=ru)break;e.uSites.value[n].set(r[0],r[1],r[2],r[3]),e.uKinds.value[n]=t.role===`insertion`?2:1,n++}}e.uCount.value=n,this.stage.invalidate()}hintSpot(e){let t=e.heldEnd??e.freeEnds[0];return t?{position:new J().fromArray(t.site.anchor),radius:Math.max(.012,Ou(t.site.spheres))}:null}showHint(e){if(e.state===`placed`)return;let{stage:t}=this;this._endHint(),this.hints+=1,this.hinted=e;let n=this._ghost;n.geometry=e.geometry,n.position.copy(e.home),this.layer.add(n),this._refreshSites(),this._cancelHint=t.tween(gt,e=>{n.material.opacity=.12+.28*(.5-.5*Math.cos(e*Math.PI*8)),this._pulseSites(.5-.5*Math.cos(e*Math.PI*8))},()=>{this._cancelHint=null,this._endHint()},{hold:!0});let r=this.hintSpot(e);if(r){let{rig:e}=t,n=t.project(r.position),i=Math.min(e.height*Math.max(r.radius,.03)/(80*e.tanHalfFov),e.fitDistance());(!n.visible||r.radius*t.pixelsPerMetre(r.position)<18)&&e.flyTo({target:r.position,dist:i})}this._emit(`hint`,e)}_endHint(){this._cancelHint?.(),this._cancelHint=null,this._ghost.removeFromParent(),this._pulseSites(0),this.hinted&&(this.hinted=null,this._refreshSites(),this._emit(`hintend`)),this.stage.invalidate()}};function Cu(e){let t=new V(Y.muscle),n=new V(Y.tendon);for(let r of e){let e=r.geometry.getAttribute(`tendon`),i=new Float32Array(e.count*3),a=new V;for(let r=0;r<e.count;r++)a.copy(t).lerp(n,e.getX(r)),i.set([a.r,a.g,a.b],3*r);r.geometry.setAttribute(`color`,new ve(i,3))}}function wu(e){if(e.core)return e.core;let{nodes:t,parent:n,nodeR:r,ends:i}=e.meta,a=n.length,o=Float32Array.from(r).sort()[Math.min(a-1,Math.floor(.8*a))],s=Math.min(.22*o,.0022),c=Math.min(.42*o,.0042),l=(e,n)=>Math.hypot(t[e][0]-t[n][0],t[e][1]-t[n][1],t[e][2]-t[n][2]),u=Array.from({length:a},()=>[]);n.forEach((e,t)=>{e>=0&&(u[t].push(e),u[e].push(t))});let d=new Float64Array(a).fill(1/0);for(let e of i)d[e.node]=0;for(let e=0,t=!0;t&&e<a;e++){t=!1;for(let e=0;e<a;e++)for(let n of u[e]){let r=d[e]+l(e,n);r<d[n]-1e-12&&(d[n]=r,t=!0)}}let f=0;for(let e of d)e<1/0&&(f=Math.max(f,e));let p=q.clamp(.35*f,.008,.05);return e.core=Float32Array.from({length:a},(e,t)=>(1-q.clamp((c-r[t])/Math.max(c-s,1e-6),0,1))*q.smoothstep(Math.min(d[t],p),0,p)),e.core}function Tu(e){if(e.heads)return e.heads;let{meta:t}=e,n=Wi(t.id)?.heads??[],r=n.map(e=>e.name);for(let e of t.ends)e.head&&!r.includes(e.head)&&r.push(e.head);let i=t.parent.length,a=Array.from({length:i},()=>[]);t.parent.forEach((e,t)=>{e>=0&&a[e].push(t)});let o=new Int8Array(t.nv).fill(-1);r.forEach((r,i)=>{let s=n.find(e=>e.name===r),c=t.ends.filter(e=>e.head===r),l=s?.part?[t.parts.indexOf(s.part)].filter(e=>e>=0):[...new Set(c.map(e=>e.part).filter(e=>e!=null))];if(l.length){for(let n=0;n<t.nv;n++)l.includes(e.part[n])&&(o[n]=i);return}let u=new Set;for(let e of c)for(let n=e.node;n>=0&&a[n].length<=1;n=t.parent[n])u.add(n);for(let n=0;n<t.nv;n++)u.has(e.skin[4*n])&&(o[n]=i)});let s=Array.from({length:i},()=>new Map);for(let n=0;n<t.nv;n++){if(o[n]<0)continue;let t=e.skin[4*n];s[t].set(o[n],(s[t].get(o[n])??0)+1)}return e.heads={names:r,vertexHead:o,nodeHead:Int8Array.from(s,e=>{let t=-1,n=0;for(let[r,i]of e)i>n&&(n=i,t=r);return t})},e.heads}function Eu(e){let t=e.getAttribute(`position`),n=Math.max(1,Math.floor(t.count/240)),r=[];for(let e=0;e<t.count;e+=n)r.push(new J().fromBufferAttribute(t,e));let i=0;for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++)i=Math.max(i,r[e].distanceToSquared(r[t]));return Math.sqrt(i)}function Du(e,t){let n=new z().setFromAxisAngle(new J(0,1,0),-Math.atan2(t.x,t.z)),r=e.geometry.getAttribute(`position`),i=[];for(let e=0;e<r.count;e++)i.push(new J().fromBufferAttribute(r,e).applyQuaternion(n));let a=0,o=0;for(let e of i)a+=e.x,o+=e.y;a/=i.length,o/=i.length;let s=0,c=0,l=0;for(let e of i){let t=e.x-a,n=e.y-o;s+=t*t,c+=n*n,l+=t*n}let u=Math.hypot(s-c,2*l),d=(s+c+u)/2,f=Math.max((s+c-u)/2,1e-12),p=0;if(d/f>2.5){let e=.5*Math.atan2(2*l,s-c),t=[Math.PI/4,-Math.PI/4].map(t=>{let n=t-e;for(;n>Math.PI/2;)n-=Math.PI;for(;n<=-Math.PI/2;)n+=Math.PI;return n});p=Math.abs(t[0])<=Math.abs(t[1])?t[0]:t[1]}let m=new z().setFromAxisAngle(new J(0,0,1),p).multiply(n),h=Math.cos(p),g=Math.sin(p),_=1/0,v=-1/0,y=1/0,b=-1/0;for(let e of i){let t=h*e.x-g*e.y,n=g*e.x+h*e.y;_=Math.min(_,t),v=Math.max(v,t),y=Math.min(y,n),b=Math.max(b,n)}return{pose:m,portrait:{half:Math.max(v-_,b-y)/2,cx:(_+v)/2,cy:(y+b)/2}}}function Ou(e){if(!e.length)return .01;let t=e.reduce((e,t)=>e.add(new J(t[0],t[1],t[2])),new J).multiplyScalar(1/e.length);return Math.max(...e.map(e=>t.distanceTo(new J(e[0],e[1],e[2]))+e[3]))}function ku(){let e={uSites:{value:Array.from({length:ru},()=>new i)},uKinds:{value:new Float32Array(ru)},uCount:{value:0},uPulse:{value:0},uOrigin:{value:new V(Y.origin)},uInsertion:{value:new V(Y.insertion)}},t=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSiteWorld;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vSiteWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSiteWorld;
uniform vec4 uSites[${ru}];
uniform float uKinds[${ru}];
uniform int uCount;
uniform float uPulse;
uniform vec3 uOrigin;
uniform vec3 uInsertion;`).replace(`#include <color_fragment>`,`#include <color_fragment>
for (int i = 0; i < ${ru}; i++) {
  if (i >= uCount) break;
  float d = distance(vSiteWorld, uSites[i].xyz);
  float inside = 1.0 - smoothstep(uSites[i].w * 0.72, uSites[i].w, d);
  vec3 tint = uKinds[i] > 1.5 ? uInsertion : uOrigin;
  diffuseColor.rgb = mix(diffuseColor.rgb, tint, inside * (0.72 + 0.28 * uPulse));
}`)},n=new Pe({color:Y.bone,roughness:.78,metalness:0}),r=Xl(n,`muscle-sites`,{shader:t});return n.onBeforeCompile=t,n.customProgramCacheKey=()=>`muscle-sites`,n.uniforms=r.uniforms=e,[n,r]}var Au=`(min-width: 900px) and (min-height: 620px)`,ju=class{constructor(e,t){this.app=e,this.els=t,this.card=null,t.about.open=window.matchMedia(Au).matches,t.close.addEventListener(`click`,()=>e.game.closeNote?.()),t.prev.addEventListener(`click`,()=>this.card?.prev?.go()),t.next.addEventListener(`click`,()=>this.card?.next?.go()),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&this.card&&!t.defaultPrevented&&e.game.closeNote?.()}),e.onGame(`note`,e=>this.render(e)),e.onGame(`select`,t=>{t&&e.game.closeNote?.()})}render(e){let{els:t}=this;if(this.card=e,t.root.hidden=!e,this.app.inspector?.render(),e){t.kind.textContent=e.kind,t.summary.textContent=e.kind.startsWith(`Dermatome`)?`About this dermatome`:`About this site`,t.title.textContent=e.title,t.sub.textContent=e.sub,t.text.textContent=e.about,t.facts.replaceChildren(...e.facts.map(([e,t])=>{let n=document.createElement(`section`);n.dataset.fact=e.toLowerCase();let r=document.createElement(`h3`);r.className=`about-heads-title`,r.textContent=e;let i=document.createElement(`ul`);for(let{text:e}of t){let t=document.createElement(`li`);t.textContent=e,i.append(t)}return n.append(r,i),n})),t.foot.hidden=!e.foot,t.foot.textContent=e.foot??``,t.link.href=e.url,t.link.title=`${e.linkTitle} (Wikipedia)`,t.link.setAttribute(`aria-label`,`Read more on Wikipedia: ${e.linkTitle} (opens in a new tab)`);for(let[n,r,i]of[[t.prev,e.prev,`before`],[t.next,e.next,`after`]])n.hidden=!r,r&&(n.textContent=i===`before`?`‹ ${r.text}`:`${r.text} ›`,n.setAttribute(`aria-label`,r.label),n.title=r.label);t.root.setAttribute(`aria-label`,`${e.kind}: ${e.title}`),t.plate.scrollTop=0}}};async function Mu(e,t){let{header:n,payload:r}=await Le(e,`ORGN`,t);return{header:n,kinds:n.organs.map(e=>{let t=Ge(r,e,n.qbits),i=e.off+e.nbytes;return{meta:e,geometry:t,skin:r.slice(i,i+e.nv*4),part:r.slice(i+e.nv*4,i+e.nv*5)}}),cartilages:n.cartilages.map(e=>({meta:e,geometry:Ge(r,e,n.qbits)}))}}var Nu=6e3,Pu=.016,Fu={sa:.085,pa:.07,sv:.04,pv:.05,po:.035,lymph:.016,csf:.012,motor:.11,sensory:.09,autonomic:.05,sen:.1},Iu={sa:16739159,pa:6989567,sv:6984959,pv:16739159,po:12293119,lymph:16053404,csf:13825023,motor:16757575,sensory:9430783,autonomic:14067967,sen:16773577},Lu={motor:[`motor`],sensory:[`sensory`],mixed:[`motor`,`sensory`],autonomic:[`autonomic`],sen:[`sen`]},Ru=8,zu=new Ue,Bu=new J,Vu=new V;function Hu(e,t,n){let r=t=>{let n=[];for(let r=t,i=0;r>=0&&i<4096;r=e[r],i++)n.push(r);return n},i=r(t),a=r(n),o=new Map(a.map((e,t)=>[e,t])),s=i.findIndex(e=>o.has(e));return s<0?i:[...i.slice(0,s+1),...a.slice(0,o.get(i[s])).reverse()]}function Uu(e,t,n){let r=e.parent.length,i=Array.from({length:r},()=>[]);e.parent.forEach((e,t)=>{e>=0&&(i[t].push(e),i[e].push(t))});let a=t=>Bu.set(e.restNodes[3*t],e.restNodes[3*t+1],e.restNodes[3*t+2]);if(n){let n=t;for(let t=0;t<r;t++)e.restNodes[3*t+1]>e.restNodes[3*n+1]&&(n=t);return n}let o=new Float64Array(r).fill(1/0);o[t]=0;let s=[t];for(let e=0;e<s.length;e++){let t=s[e],n=a(t).clone();for(let e of i[t])o[e]===1/0&&(o[e]=o[t]+n.distanceTo(a(e)),s.push(e))}let c=t;for(let e=0;e<r;e++)o[e]!==1/0&&o[e]>o[c]&&(c=e);return c}function Wu(e){let t=e;for(let e=0;e<2&&t.length>2;e++){let e=[t[0]];for(let n=0;n<t.length-1;n++)e.push(t[n].clone().lerp(t[n+1],.25),t[n].clone().lerp(t[n+1],.75));e.push(t[t.length-1]),t=e}return t}var Gu=class{constructor(e){this.game=e,this.running=!1,this._t=0,this._paths=[];let t=new oe(1,1);this.mesh=new h(t,new me({transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),Nu),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.mesh.setColorAt(0,Vu.set(16777215)),e.layer.add(this.mesh),this._stopTick=e.stage.onTick(e=>this._tick(e))}get available(){return this.game.items.some(e=>this._kindOf(e))}_kindOf(e){let t=e.kind.meta;return t.signal?t.signal:t.fluid?t.fluid:t.circ&&t.circ!==`heart`&&t.flow?t.circ:null}toggle(){this.running?this.stop():this.start()}start(){this.running=!0,this.rebuild(),this.game._repaint()}stop(){this.running=!1,this.mesh.count=0,this.game._repaint(),this.game.stage.invalidate()}dispose(){this._stopTick(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}rebuild(){let e=[];for(let t of this.game.items){if(t.state!==`placed`)continue;let n=this._kindOf(t);if(!n)continue;let r=t.kind.meta,i=e=>new J(t.restNodes[3*e],t.restNodes[3*e+1],t.restNodes[3*e+2]);if(r.signal){this._signalPaths(t,i,e);continue}let a;if(r.drains!=null){let e=this._drainTarget(t);if(!e)continue;let n=t.home.clone();a=[n,n.clone().lerp(e,.5).add(new J(0,.004,0)),e]}else{let e=t.ends[0]?.node??0,n=t.ends.length>1&&!r.flowTo?t.ends[1].node:Uu(t,e,r.flowTo===`top`);if(e===n)continue;a=Hu(t.parent,e,n).map(i),(r.flow??1)<0&&a.reverse()}a=Wu(a);let o=[0];for(let e=1;e<a.length;e++)o.push(o[e-1]+a[e].distanceTo(a[e-1]));let s=o[o.length-1];if(s<.004)continue;let c=r.nodeR?.length?r.nodeR.reduce((e,t)=>e+t,0)/r.nodeR.length:.004;e.push({kind:n,id:t.id,pts:a,cum:o,length:s,speed:Fu[n]??.04,color:Iu[n]??16777215,size:q.clamp(c*.42,9e-4,n===`csf`?.0026:.0034),count:Math.max(1,Math.round(s/(n===`csf`||n===`lymph`?Pu*.75:Pu)))})}let t=e.reduce((e,t)=>e+t.count,0);if(t>Nu){let n=Nu/t;for(let t of e)t.count=Math.max(1,Math.floor(t.count*n));t=e.reduce((e,t)=>e+t.count,0)}let n=0;for(let t of e){t.first=n;for(let e=0;e<t.count&&n<Nu;e++,n++)this.mesh.setColorAt(n,Vu.set(t.color))}this.mesh.count=n,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this._paths=e,this._place()}_signalPaths(e,t,n){let r=e.parent.length,i=Array.from({length:r},()=>[]);e.parent.forEach((e,t)=>{e>=0&&(i[t].push(e),i[e].push(t))});let a=e.ends[0]?.node??0,o=new Float64Array(r).fill(1/0);o[a]=0;let s=[a];for(let e=0;e<s.length;e++){let n=s[e];for(let e of i[n])o[e]===1/0&&(o[e]=o[n]+t(n).distanceTo(t(e)),s.push(e))}let c=[];for(let e=0;e<r;e++)e!==a&&i[e].length===1&&o[e]!==1/0&&c.push(e);c.length||(c=[Uu(e,a,!1)]),c=c.sort((e,t)=>o[t]-o[e]).slice(0,Ru);let l=Lu[e.kind.meta.signal]??[`motor`],u=q.clamp((e.kind.meta.nodeR?.[0]??.001)*.9,.0012,.0024);for(let r of c){if(r===a)continue;let i=Wu(Hu(e.parent,a,r).map(t));for(let t of l){let r=t===`sensory`?[...i].reverse():i,a=[0];for(let e=1;e<r.length;e++)a.push(a[e-1]+r[e].distanceTo(r[e-1]));let o=a[a.length-1];o<.004||n.push({kind:t,id:e.id,pts:r,cum:a,length:o,speed:Fu[t],color:Iu[t],size:u,count:Math.max(1,Math.round(o/(Pu*(l.length>1?1.6:1.1))))})}}}_drainTarget(e){let t=e.ends[0],n=e.kind.meta.drains;if(n){let t=this.game.byId.get(e.side===`M`?n:`${n}_${e.side}`)??this.game.byId.get(n)??this.game.byId.get(`${n}_R`);if(t?.state===`placed`)return t.home.clone()}return t?new J().fromArray(t.site.anchor):null}_place(){let e=this._t;for(let t of this._paths)for(let n=0;n<t.count;n++){let r=t.first+n;if(r>=Nu)break;let i=(n/t.count*t.length+e*t.speed)%t.length,a=1;for(;a<t.cum.length-1&&t.cum[a]<i;)a++;let o=t.cum[a]-t.cum[a-1]||1;Bu.copy(t.pts[a-1]).lerp(t.pts[a],(i-t.cum[a-1])/o);let s=Math.min(i,t.length-i)/Math.min(.01,t.length/4),c=t.size*Math.min(1,Math.max(.15,s));zu.makeScale(c,c,c).setPosition(Bu),this.mesh.setMatrixAt(r,zu)}this.mesh.instanceMatrix.needsUpdate=!0}_tick(e){return!this.running||!this.game.layer.visible?!1:(this._t+=Math.min(e,.1),this._place(),!0)}},Ku=.06,qu=.035,Ju=8,Yu=.32,Xu=3.5,Zu=.95,Qu=2.5,$u=.07,ed=.6,td=new J,nd=new J,rd=new Ue,id=[3124891,14916141,10321635].map(e=>new V(e)),ad=class extends xu{_coreOf(e){if(e.core)return e.core;let{nodes:t,parent:n,ends:r,firm:i}=e.meta,a=n.length,o=(e,n)=>Math.hypot(t[e][0]-t[n][0],t[e][1]-t[n][1],t[e][2]-t[n][2]),s=Array.from({length:a},()=>[]);n.forEach((e,t)=>{e>=0&&(s[t].push(e),s[e].push(t))});let c=new Float64Array(a).fill(1/0);for(let e of r)c[e.node]=0;for(let e=0,t=!0;t&&e<a;e++){t=!1;for(let e=0;e<a;e++)for(let n of s[e]){let r=c[e]+o(e,n);r<c[n]-1e-12&&(c[n]=r,t=!0)}}let l=.55+.45*i;return e.core=Float32Array.from({length:a},(e,t)=>l*(.7+.3*q.smoothstep(Math.min(c[t],.015),0,.015))),e.core}_headsOf(e){return e.heads??(e.heads={names:[],vertexHead:new Int8Array(e.meta.nv).fill(-1),nodeHead:new Int8Array(e.meta.parent.length).fill(-1)}),e.heads}_outward(){let e=this.home.x>.004?1:-1;switch(this.kind.meta.view){case`side`:return new J(e,0,0);case`medial`:return new J(-e,0,0);case`back`:return new J(0,0,-1);default:return new J(0,0,1)}}},od=class extends Su{constructor(e,t,n,r){super(e,t,n,r);let i=new oe(1,3),a=e=>new me({transparent:!0,opacity:e,depthTest:!1,depthWrite:!1,toneMapped:!1});this._halos=new h(i,a(Yu),Ju),this._dots=new h(i,a(Zu),Ju),this._halos.renderOrder=15,this._dots.renderOrder=16;for(let e of[this._halos,this._dots])e.setColorAt(0,id[0]),e.count=0,e.frustumCulled=!1,this.layer.add(e);this._spots=[],this.lining=!1,this._own={},this._flow=null,this.on(`progress`,()=>{this._flow?.running&&this._flow.rebuild()}),this.on(`deal`,()=>{this._flow?.running&&this._flow.rebuild()})}get noun(){return`organ`}get nouns(){return`organs`}get connects(){return!0}dispose(){this._flow?.dispose(),super.dispose();for(let e of[this._halos,this._dots])e.material.dispose(),e.dispose();this._halos.geometry.dispose();for(let e of Object.values(this._own))e.dispose()}info(e){let t=Xi(e.meta.kind),n=e.kind?.meta.lining??this.kindMeta(e.meta.kind)?.lining;return t&&n&&(t.facts=[[`Lining`,[{label:`Mucous membrane:`,text:n}]]]),t}kindMeta(e){return this._kinds??(this._kinds=new Map(this.items.map(e=>[e.kind.meta.id,e.kind.meta]))),this._kinds.get(e)??null}_material(e,t){var n;return(n=this._own)[e]??(n[e]=t())}get flow(){return this._flow===null&&(this._flow=new Gu(this)),this._flow.available?this._flow:null}_placedMaterial(e){let{materials:t}=this.stage,n=e.kind.meta;return this.ghosted?t.muscleClear:this.lining?n.lining?this._material(`mucosa`,()=>Zl(t.muscle,`mucosa`,Y.mucosa,.62)):t.muscleClear:this.clear.has(e.id)?t.muscleClear:this._flow?.running&&this._flow._kindOf(e)?this._material(`flowing`,()=>Xl(t.muscle,`flowing`,{face:.3,edge:.75})):n.glass?this._material(`fluid`,()=>Xl(t.muscle,`fluid`,{face:.34,edge:.7})):t.muscle}setLining(e){this.lining=!!e,this._repaint(),this._emit(`clear`)}get extraToggles(){let e=[];return this.items.some(e=>e.kind.meta.lining)&&e.push({kind:`lining`,text:`Linings`}),this.flow&&e.push({kind:`flow`,text:this.flowText??`Flow`}),e}toggleExtra(e){e===`lining`&&this.setLining(!this.lining),e===`flow`&&(this.flow?.toggle(),this._emit(`clear`))}extraToggled(e){return e===`lining`?this.lining:e===`flow`&&!!this._flow?.running}extraLabel(e){return e===`lining`?this.lining?`Show every organ as it is`:`Show the mucous membranes: the organs lined by one`:e===`flow`?this.flowLabel??(this._flow?.running?`Stop the flow`:`Show the flow of ${this.fluidName} through what is in place`):e}get fluidName(){return`cerebrospinal fluid`}_layerOf(e){return e.layers.organs}_makeItem(e,t){return new ad(e,t,this.stage.materials)}_boneMaterials(){return[new Pe({color:Y.bone,roughness:.78,metalness:0}),sd()]}get _bonesClearByDefault(){return!0}get _collides(){return!1}get _alignFree(){return Ku}get _alignHung(){return qu}_endColor(e,t){return id[t.index%id.length]}_pulseSites(e){this._halos&&(this._halos.material.opacity=Yu+.4*e)}deal(e,{placed:t=[],attached:n={},hints:r=0}={}){super.deal(e,{placed:[...t,...Object.keys(n)],hints:r})}drop(e){let t=super.drop(e);return this._joinResting(e),t}_tick(e){let t=super._tick(e);if(t)for(let e of this.items)e.state===`loose`&&e.attached.size&&this.dragging!==e&&this._joinResting(e);return t}_joinResting(e){if(e.state!==`loose`||!e.body||!e.attached.size||this.dragging===e||e.held>=0)return;let t=this.reach(e);for(let n of[...e.freeEnds]){if(e.state!==`loose`)break;e.node(n.node,td).distanceTo(e.target(n.index,nd))<=t&&this._attach(e,n.index)}}_colorise(e){let t=new V;for(let n of e){t.set(n.meta.color);let e=n.geometry.getAttribute(`position`).count,r=new Float32Array(e*3);for(let n=0;n<e;n++)r.set([t.r,t.g,t.b],3*n);n.geometry.setAttribute(`color`,new ve(r,3))}}surfacePoint(e,t=new J){let n=this.dragging??this.selected,r=n?.state===`loose`?n.heldEnd:null;if(r){let i=n.target(r.index,td),a=nd.copy(i).sub(e.origin).dot(e.direction);if(t.copy(e.origin).addScaledVector(e.direction,a),a>0&&t.distanceTo(i)<=Qu*this.reach(n))return t}return this._offSpot(e,t)}_offSpot(e,t){let n=this.stage.bodyHits(e);if(!n.length)return null;let r=n[0];if(r.leaving)return t.copy(e.origin).lerp(r.point,.5);let i=n.find((e,t)=>t>0&&e.leaving);return i?t.copy(r.point).lerp(i.point,.5):null}_refreshSites(){if(!this._halos)return;let e=this.selected,t=this._spots;if(t.length=0,e&&e.state!==`placed`&&(this.reachMode.sites||this.hinted===e)){let n=this.hinted===e&&e.heldEnd?[e.heldEnd]:e.freeEnds;for(let r of n)t.length<Ju&&t.push({s:r.site.spheres[0],color:this._endColor(e,r)})}this._placeSpots()}_placeSpots(){let{_halos:e,_dots:t,_spots:n}=this;n.forEach(({s:n,color:r},i)=>{let a=q.clamp(n[3]*.6,.005,.012);e.setMatrixAt(i,rd.makeScale(a,a,a).setPosition(n[0],n[1],n[2]));let o=Xu/this.stage.pixelsPerMetre(td.set(n[0],n[1],n[2]));t.setMatrixAt(i,rd.makeScale(o,o,o).setPosition(n[0],n[1],n[2])),e.setColorAt(i,r),t.setColorAt(i,r)});for(let r of[e,t])r.count=n.length,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0);this.stage.invalidate()}_refreshKnobs(){super._refreshKnobs(),this._spots?.length&&this._placeSpots()}};function sd(){let e=new Pe({color:Y.bone,roughness:.7,metalness:0,transparent:!0,depthWrite:!1});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
float xrayFacing = abs(dot(normalize(normal), normalize(vViewPosition)));
diffuseColor.a = ${$u.toFixed(3)} + ${ed.toFixed(3)} * pow(1.0 - xrayFacing, 2.0);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`organ-xray`,e}var cd=[`muscles`,`organs`,`fascia`,`vessels`,`nerves`,`lymph`],ld=class{constructor(e){this.stage=e,this.group=new re,this.group.visible=!1,e.scene.add(this.group),this.material=ud(),this.behind=ud({behind:!0}),this.sex=null,this.failed=!1}get shown(){return this.group.visible}build(e,t){this.clear();for(let n of cd){let r=new ke(dd(W(e[n].kinds,t),n===`muscles`),this.material);r.name=n,r.userData.out=new Set,this.group.add(r)}this.sex=t}show(e,{except:t=null,behind:n=!1}={}){for(let e of this.group.children)e.visible=e.name!==t,e.material=n?this.behind:this.material,e.renderOrder=n?-10:0;this.group.visible=!!e,this.stage.invalidate()}setOut(e,t){var n;let r=this.group.children.find(t=>t.name===e);if(!r)return;let{runs:i}=r.geometry.userData,a=r.userData.out,o=new Set([...t].filter(e=>i.has(e)));if(o.size===a.size&&[...o].every(e=>a.has(e)))return;let s=r.geometry.getIndex(),c=(n=r.userData).whole??(n.whole=s.array.slice());for(let e of a){if(o.has(e))continue;let[t,n]=i.get(e);s.array.set(c.subarray(t,t+n),t),s.addUpdateRange(t,n)}for(let e of o){if(a.has(e))continue;let[t,n]=i.get(e);s.array.fill(0,t,t+n),s.addUpdateRange(t,n)}s.needsUpdate=!0,r.userData.out=o,this.stage.invalidate()}clear(){for(let e of this.group.children)e.geometry.dispose();this.group.clear(),this.sex=null,this.failed=!1}};function ud({behind:e=!1}={}){return new ge({...e?{transparent:!1,blending:5,blendSrc:204,blendDst:205}:{transparent:!0},depthWrite:!1,vertexColors:!0,vertexShader:`
      varying vec4 vGlass;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        float facing = abs(dot(n, normalize(-mv.xyz)));
        float lit = 0.38 + 0.62 * max(dot(n, vec3(0.34, 0.58, 0.74)), 0.0);
        vGlass = vec4(color * lit, 0.14 + 0.62 * pow(1.0 - facing, 2.0));
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec4 vGlass;
      void main() {
        gl_FragColor = vGlass;
        #include <colorspace_fragment>
      }`})}function dd(e,t){let n=0,r=0;for(let{meta:t,geometry:i}of e){let e=t.midline?1:2;n+=e*i.getAttribute(`position`).count,r+=e*i.getIndex().count}let i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint8Array(n*3),s=new Uint32Array(r),c=new V(Y.muscle),l=new V(Y.tendon),u=new V,d=new Map,f=0,p=0;for(let{meta:n,geometry:r}of e){let e=r.getAttribute(`position`).array,m=r.getAttribute(`normal`).array,h=t?r.getAttribute(`tendon`).array:null,g=r.getIndex().array,_=e.length/3;t||u.set(n.color);for(let r of n.midline?[1]:[1,-1]){d.set(n.midline?n.id:`${n.id}_${r===1?`R`:`L`}`,[p,g.length]);for(let s=0;s<_;s++){let d=3*(f+s);i[d]=r*(e[3*s]+n.c[0]),i[d+1]=e[3*s+1]+n.c[1],i[d+2]=e[3*s+2]+n.c[2],a[d]=r*m[3*s],a[d+1]=m[3*s+1],a[d+2]=m[3*s+2],t&&u.copy(c).lerp(l,h[s]),o[d]=Math.round(u.r*255),o[d+1]=Math.round(u.g*255),o[d+2]=Math.round(u.b*255)}for(let e=0;e<g.length;e+=3)s[p++]=f+g[e],s[p++]=f+g[r===1?e+1:e+2],s[p++]=f+g[r===1?e+2:e+1];f+=_}}let m=new Se;return m.setAttribute(`position`,new ve(i,3)),m.setAttribute(`normal`,new ve(a,3)),m.setAttribute(`color`,new ve(o,3,!0)),m.setIndex(new ve(s,1)),m.computeBoundingSphere(),m.userData.runs=d,m}var fd=`https://en.wikipedia.org/wiki/`,pd={V1:`#f4a9c8`,V2:`#d9659b`,V3:`#f7cde0`,C2:`#a7bdf2`,C3:`#4a73c9`,C4:`#b9dcf7`,C5:`#2b5fa8`,C6:`#4cc3c9`,C7:`#1d6f86`,C8:`#b3b9f5`,T1:`#a4dca8`,T2:`#5bb36e`,T3:`#c8e9a9`,T4:`#3f9c5f`,T5:`#addf91`,T6:`#63bd85`,T7:`#d3eca0`,T8:`#4aa874`,T9:`#b9e49a`,T10:`#3a915c`,T11:`#cdeab4`,T12:`#6fbf8a`,L1:`#f8cf8a`,L2:`#e8913f`,L3:`#fbe0a6`,L4:`#d06f2c`,L5:`#f4b35f`,S1:`#bba0ea`,S2:`#8a66cf`,S3:`#d9c9f5`,"S4-S5":`#6a4bb3`},md=new V(7305846);function hd(e,t){if(!e)return null;let[n,r]=e.wiki.split(`#`),i=e=>e.replace(/_/g,` `);return{kind:t,title:e.name,sub:e.nerve,about:e.about,facts:(e.facts??[]).map(([e,t])=>[e,[{text:t}]]),url:fd+e.wiki,linkTitle:r?`${i(n)}: ${i(r)}`:i(n)}}var gd=class{constructor(e,t,n,r,i={},a=``){this.stage=e,this.names=n,this.words=i,this.why=a,this.picked=null;let o=e.body.geometry,s=o.attributes.position.count;if(this.ok=r.length===s,!this.ok){console.warn(`Dermatomes: ${r.length} labels for an outline of ${s} points; not shown`);return}this.codes=new Uint8Array(s);for(let e=0;e<s;e++)this.codes[e]=r.charCodeAt(e)-48;this.order=n.filter((e,t)=>e&&this.codes.includes(t)),this._base=new Float32Array(s*3);let c=new V;for(let e=0;e<s;e++)c.set(pd[n[this.codes[e]]]??`#888888`),c.toArray(this._base,e*3);let l=new Se;l.setAttribute(`position`,o.attributes.position),l.setAttribute(`normal`,o.attributes.normal),l.setIndex(o.index),l.setAttribute(`color`,new ve(this._base.slice(),3)),this.mesh=new ke(l,new _e({vertexColors:!0,transparent:!0,opacity:.92})),this.mesh.position.copy(e.body.position),this.mesh.renderOrder=6,this.mesh.visible=!1,this.mesh.name=`dermatomes`,t.add(this.mesh)}get shown(){return!!this.mesh?.visible}show(e){this.ok&&(this.mesh.visible=!!e,e||this.pick(null),this.stage.invalidate())}pick(e){if(!this.ok)return;this.picked=e;let t=e?this.names.indexOf(e):-1,n=this.mesh.geometry.attributes.color,r=n.array,i=new V;for(let e=0;e<this.codes.length;e++)i.fromArray(this._base,e*3),t>=0&&this.codes[e]!==t&&i.lerp(md,.8),i.toArray(r,e*3);n.needsUpdate=!0,this.stage.invalidate()}labelAt(e,t){if(!this.shown)return null;let n=this.stage.bodyHits(this.stage.rayFromClient(e,t))[0];if(!n?.face)return null;let r=this.mesh.worldToLocal(n.point.clone()),i=this.mesh.geometry.attributes.position,a=null,o=1/0;for(let e of[n.face.a,n.face.b,n.face.c]){let t=r.distanceToSquared(new J().fromBufferAttribute(i,e));t<o&&(o=t,a=e)}return this.names[this.codes[a]]||null}facing(e){if(!this._facing){this._facing=new Map;let e=this.mesh.geometry.attributes.normal,t=this.names.map(()=>new J),n=this.names.map(()=>0),r=new J;for(let i=0;i<this.codes.length;i++)t[this.codes[i]].add(r.fromBufferAttribute(e,i)),n[this.codes[i]]+=1;this.names.forEach((e,r)=>{let i=t[r].divideScalar(Math.max(1,n[r]));e&&i.length()>.25&&this._facing.set(e,i.normalize())})}return this._facing.get(e)??null}note(e){let t=hd(this.words[e],`Dermatome`);return t&&/^[CTLS]/.test(e)&&(t.foot=this.why),t}step(e,t){let n=this.order.indexOf(e);return this.order[(n+t+this.order.length)%this.order.length]}dispose(){if(!this.ok)return;this.mesh.removeFromParent();let{geometry:e}=this.mesh;e.deleteAttribute(`position`),e.deleteAttribute(`normal`),e.setIndex(null),e.dispose(),this.mesh.material.dispose()}};function _d(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.lineWidth=9,t.strokeStyle=`rgba(15, 42, 37, 0.85)`,t.beginPath(),t.arc(32,32,22,0,2*Math.PI),t.stroke(),t.lineWidth=5,t.strokeStyle=`#ffffff`,t.beginPath(),t.arc(32,32,22,0,2*Math.PI),t.stroke(),t.fillStyle=`rgba(15, 42, 37, 0.85)`,t.beginPath(),t.arc(32,32,8.5,0,2*Math.PI),t.fill(),t.fillStyle=`#ffffff`,t.beginPath(),t.arc(32,32,6,0,2*Math.PI),t.fill();let n=new Fe(e);return n.colorSpace=L,n}var vd=new V(`#ffb347`),yd=new V(`#fff6dc`),bd=20,xd=30,Sd=.045,Cd=.3,wd=class{constructor(e,t,n,r={}){this.stage=e,this.words=r,this.picked=null,this.marks=[];for(let e of[`R`,`L`])for(let{id:t,at:i}of n){if(!r[t])continue;let n=new J().fromArray(i);e===`L`&&(n.x=-n.x),this.marks.push({id:t,side:e,position:n})}this.order=n.map(e=>e.id).filter(e=>r[e]);let i=new Float32Array(this.marks.length*3),a=new Float32Array(this.marks.length*4);this.marks.forEach((e,t)=>{e.position.toArray(i,t*3),vd.toArray(a,t*4),a[t*4+3]=1,e.near=!0});let o=new Se;o.setAttribute(`position`,new ve(i,3)),o.setAttribute(`color`,new ve(a,4)),this._texture=_d();let s=e=>new it({size:e,sizeAttenuation:!1,map:this._texture,vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,alphaTest:.05});this.points=new Qe(o,s(bd)),this.points.renderOrder=30,this.points.visible=!1,this.points.name=`entrapments`;let c=new Se;c.setAttribute(`position`,new ve(new Float32Array(3),3)),c.setAttribute(`color`,new ve(new Float32Array(yd.toArray()),3)),this.pickedPoint=new Qe(c,s(xd)),this.pickedPoint.renderOrder=31,this.pickedPoint.visible=!1,t.add(this.points,this.pickedPoint),this._unview=e.onView(()=>this._shade())}get shown(){return this.points.visible}show(e){this.points.visible=!!e,e?this._shade():this.pick(null),this.stage.invalidate()}_shade(){if(!this.points.visible)return;let e=this.stage.camera.position,t=this.points.geometry.attributes.color,n=new Re;this.marks.forEach((r,i)=>{n.origin.copy(e),n.direction.copy(r.position).sub(e);let a=n.direction.length();n.direction.divideScalar(a);let o=this.stage.bodyHits(n)[0];r.near=!o||a-o.distance<Sd,t.setW(i,r.near?1:Cd)}),t.needsUpdate=!0}pick(e){this.picked=e,this.pickedPoint.visible=!!e&&this.points.visible,e&&(this.pickedPoint.geometry.attributes.position.array.set(e.position.toArray()),this.pickedPoint.geometry.attributes.position.needsUpdate=!0,this.pickedPoint.geometry.computeBoundingSphere()),this.stage.invalidate()}markAt(e,t){if(!this.shown)return null;let n=this.stage.canvas.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=null,o=1/0,s=this.stage.camera.position;for(let e of this.marks){let t=this.stage.project(e.position);if(!t.visible)continue;let n=Math.hypot(t.x-r,t.y-i);if(n>22)continue;let c=n+40*e.position.distanceTo(s)+(e.near?0:25);c<o&&(o=c,a=e)}return a}mark(e,t){return this.marks.find(n=>n.id===e&&n.side===t)??null}step(e,t){let n=this.order.indexOf(e.id);return this.mark(this.order[(n+t+this.order.length)%this.order.length],e.side)}note(e){return hd(this.words[e],`Entrapment site`)}dispose(){this._unview?.(),this.points.removeFromParent(),this.pickedPoint.removeFromParent();for(let e of[this.points,this.pickedPoint])e.geometry.dispose(),e.material.dispose();this._texture.dispose()}},Td=`https://en.wikipedia.org/wiki/`;function Ed(e,t){let n=e?.[t];if(!n)return null;let[r,i]=n.wiki.split(`#`),a=e=>e.replace(/_/g,` `);return{about:n.about,url:Td+n.wiki,title:i?`${a(r)}: ${a(i)}`:a(r),facts:(n.facts??[]).map(([e,t])=>[e,(Array.isArray(t)?t:[t]).map(e=>({text:e}))])}}var Dd=class extends od{constructor(e,t,n,r){super(e,t,n,r),this._table=t.info??{}}info(e){return Ed(this._table,e.meta.kind)}infoFor(e){return Ed(this._table,e.kind)}get tally(){return{count:this.placedCount,total:this.items.length,noun:this.tallyNoun}}},Od=class extends Dd{get noun(){return`structure`}get nouns(){return`structures`}get one(){return`a fascia or bursa`}get tallyNoun(){return`structures in place`}get coach(){return`Pull a fascia, retinaculum, tendon sheath or bursa out of the drawer and put it on the bones it attaches to.`}get bodyOpacity(){return .5}_layerOf(e){return e.layers.fascia}get _bonesClearByDefault(){return!1}},kd=class extends Dd{get noun(){return`vessel`}get nouns(){return`vessels`}get one(){return`a vessel`}get tallyNoun(){return`vessels in place`}get coach(){return`Pull a vessel out of the drawer and join its ends: an artery to the vessel it branches from, a vein to the one it drains into.`}get bodyOpacity(){return .42}get fluidName(){return`blood`}_layerOf(e){return e.layers.vessels}},Ad={greater_occipital:`back`,interscalene:`front`,scalenus_medius:`side`,costoclavicular:`front`,pectoralis_minor:`front`,suprascapular_notch:`back`,quadrangular_space:`back`,spiral_groove:`back`,cubital_tunnel:`back`,pronator_teres:`front`,radial_tunnel:`front`,carpal_tunnel:`front`,guyon_canal:`front`,piriformis:`back`,pudendal_canal:`back`,meralgia:`front`,adductor_canal:`front`,fibular_head:`side`,tarsal_tunnel:`front`,morton:`front`},jd=class extends Dd{constructor(e,t,n,r){super(e,t,n,r);let i=r.sex===`female`?`female`:`male`,a=t.notes??{},o=t.header?.dermatomes,s=o?.[i]&&e.body?new gd(e,this.layer,o.labels,o[i],a.dermatomes,a.why):null;this.dermatomes=s?.ok?s:null;let c=t.header?.entrapments?.[i];this.entrapments=c?.length&&a.entrapments?new wd(e,this.layer,c,a.entrapments):null,this.note=null}get noun(){return`nerve`}get nouns(){return`nerves`}get one(){return`a nerve`}get tallyNoun(){return`nerves in place`}get coach(){let e=this.dermatomes?.shown,t=this.entrapments?.shown;return e&&t?`Tap the skin to name its dermatome, or a ring to read about the nerve pinched there.`:e?`Tap the skin to see which spinal nerve feels it: its dermatome.`:t?`Tap a ring to read about the nerve that can be pinched there.`:`Pull a nerve out of the drawer and join it where it branches off: the cord, a plexus or the nerve it comes from.`}get bodyOpacity(){return this.dermatomes?.shown?0:.42}get flowText(){return`Signals`}get flowLabel(){return this._flow?.running?`Stop the signals`:`Show the signals: out from the cord to the muscles, and back in from the skin`}_layerOf(e){return e.layers.nerves}get extraToggles(){let e=super.extraToggles;return this.dermatomes&&e.push({kind:`dermatomes`,text:`Dermatomes`}),this.entrapments&&e.push({kind:`entrapments`,text:`Entrapments`}),e}toggleExtra(e){e===`dermatomes`?this.showDermatomes(!this.dermatomes.shown):e===`entrapments`?this.showEntrapments(!this.entrapments.shown):super.toggleExtra(e)}extraToggled(e){return e===`dermatomes`?!!this.dermatomes?.shown:e===`entrapments`?!!this.entrapments?.shown:super.extraToggled(e)}extraLabel(e){return e===`dermatomes`?this.dermatomes.shown?`Hide the dermatomes`:`Show the dermatomes: the skin each spinal nerve feels. Tap the skin to name one`:e===`entrapments`?this.entrapments.shown?`Hide the entrapment sites`:`Show where nerves are often pinched. Tap a ring to read about one`:super.extraLabel(e)}showDermatomes(e){this.dermatomes&&(this.dermatomes.show(e),!e&&this.note?.kind===`dermatome`&&this.closeNote(),this.stage.setBodyOpacity(this.bodyOpacity),this._emit(`clear`),this._emit(`mode`))}showEntrapments(e){this.entrapments&&(this.entrapments.show(e),!e&&this.note?.kind===`entrapment`&&this.closeNote(),this._emit(`clear`),this._emit(`mode`))}tapNote(e,t){let n=this.entrapments?.markAt(e,t);if(n)return this.openEntrapment(n),!0;let r=this.dermatomes?.labelAt(e,t);return r?(this.openDermatome(r),!0):(this.note&&this.closeNote(),!1)}openDermatome(e,{turn:t=!1}={}){this.select(null),this.entrapments?.pick(null),this.dermatomes.pick(e),this.note={kind:`dermatome`,label:e},t&&this._turnToward(e),this._emit(`note`,this._card())}openEntrapment(e,{fly:t=!1}={}){this.select(null),this.dermatomes?.pick(null),this.entrapments.pick(e),this.note={kind:`entrapment`,mark:e},t&&this._flyToSite(e),this._emit(`note`,this._card())}closeNote(){this.note&&(this.note=null,this.dermatomes?.pick(null),this.entrapments?.pick(null),this._emit(`note`,null))}_card(){let{note:e}=this;if(e.kind===`dermatome`){let t=this.dermatomes.note(e.label),[n,r]=[-1,1].map(t=>this.dermatomes.step(e.label,t));return{...t,prev:{text:n,label:`The dermatome above: ${n}`,go:()=>this.openDermatome(n,{turn:!0})},next:{text:r,label:`The dermatome below: ${r}`,go:()=>this.openDermatome(r,{turn:!0})}}}let{mark:t}=e,n=this.entrapments.note(t.id),[r,i]=[-1,1].map(e=>this.entrapments.step(t,e)),a=e=>this.entrapments.note(e.id)?.title??``;return{...n,kind:`${n.kind}, ${t.side===`L`?`left`:`right`} side`,prev:{text:`Previous`,label:`Previous site: ${a(r)}`,go:()=>this.openEntrapment(r,{fly:!0})},next:{text:`Next`,label:`Next site: ${a(i)}`,go:()=>this.openEntrapment(i,{fly:!0})}}}_flyToSite(e){let t=Ad[e.id]??`front`,n=t===`back`?Math.PI:t===`side`?e.position.x>0?Math.PI/2:-Math.PI/2:0;this.stage.rig.flyTo({target:e.position.clone(),dist:.62,yaw:n,tilt:0,roll:0},700)}_turnToward(e){let{rig:t}=this.stage,n=this.dermatomes.facing(e);if(!n)return;let r=new J(Math.sin(t.yaw),0,Math.cos(t.yaw));n.dot(r)>=-.2||t.flyTo({yaw:n.z>=0?0:Math.PI,tilt:0,roll:0,target:t.subject.center.clone(),dist:t.fitDistance()},700)}deactivate(){this.closeNote(),this.dermatomes?.shown&&this.showDermatomes(!1),this.entrapments?.shown&&this.showEntrapments(!1)}dispose(){this.closeNote(),this.dermatomes?.dispose(),this.entrapments?.dispose(),super.dispose()}},Md=class extends Dd{get _hasVessels(){return this.items.some(e=>e.meta.kind===`vessel`)}get noun(){return`part`}get nouns(){return`parts`}get one(){return this._hasVessels?`a node, vessel or organ`:`a node group or organ`}get tallyNoun(){return`lymph parts in place`}get coach(){return this._hasVessels?`Pull a group of lymph nodes, a lymph vessel or a lymphoid organ out of the drawer and set it where its lymph drains.`:`Pull a group of lymph nodes or a lymphoid organ out of the drawer and set it where it lies. Each group drains to the next.`}get bodyOpacity(){return .42}get fluidName(){return`lymph`}_layerOf(e){return e.layers.lymph}},Nd=new V(16775402),Pd=new V(16763210);function Fd(){return new ge({transparent:!0,depthWrite:!1,vertexColors:!0,blending:5,blendSrc:201,blendDst:205,uniforms:{uGrow:{value:.0022}},vertexShader:`
      uniform float uGrow;
      varying vec3 vColor;
      varying vec3 vNormal;
      varying vec3 vToEye;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position + normal * uGrow, 1.0);
        vNormal = normalMatrix * normal;
        vToEye = -mv.xyz;
        vColor = color;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vColor;
      varying vec3 vNormal;
      varying vec3 vToEye;
      void main() {
        float facing = abs(dot(normalize(vNormal), normalize(vToEye)));
        float across = sqrt(max(1.0 - facing * facing, 0.0));       // 0 along the line's middle .. 1 at its edge
        float core = smoothstep(0.58, 0.16, across);                // the thread
        float glow = pow(1.0 - across, 1.4);                        // its light, fading to the edge
        vec3 lit = vColor * (0.55 * glow + 1.05 * core) + vec3(1.0, 0.96, 0.88) * 0.16 * core * core * core;
        gl_FragColor = vec4(lit, 0.85 * core);
        #include <colorspace_fragment>
      }`})}function Id(e){let t=e.clone();return t.roughness=.42,t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += 0.42 * vColor.rgb;`)},t.customProgramCacheKey=()=>`sen-lotus`,t}var Ld=new J(0,Math.sin(.9),Math.cos(.9));function Rd(e){let t=e.restNodes,n=new J(t[3]-t[0],t[4]-t[1],t[5]-t[2]).normalize(),r=new z().setFromUnitVectors(n,Ld),i=e.geometry.getAttribute(`position`),a=new J,o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e=0;e<i.count;e++)a.fromBufferAttribute(i,e).applyQuaternion(r),o=Math.min(o,a.x),s=Math.max(s,a.x),c=Math.min(c,a.y),l=Math.max(l,a.y);return{pose:r,portrait:{half:Math.max(s-o,l-c)/2,cx:(o+s)/2,cy:(c+l)/2}}}var zd=class extends Dd{constructor(...e){super(...e),Ea(this,`backdrop`,!0)}get noun(){return`line`}get nouns(){return`lines`}get one(){return`a Sen, a working line or a marma`}get tallyNoun(){return`pieces in place`}get coach(){return`Pull a Sen out of the drawer and join it at the navel and where it ends; a working line joins at both ends, a marma on its spot.`}get bodyOpacity(){return this.assembled?.shown?.42:.9}get extraToggles(){return this.settings.whole||this.settings.full?super.extraToggles:[{kind:`body`,text:`Body`},...super.extraToggles]}get bodyOn(){return this.backdrop&&!this.assembled?.failed}toggleExtra(e){e===`body`?(this.backdrop=!this.bodyOn,this.assembled&&(this.assembled.failed=!1),this._emit(`backdrop`),this._emit(`clear`)):super.toggleExtra(e)}extraToggled(e){return e===`body`?this.bodyOn:super.extraToggled(e)}extraLabel(e){return e===`body`?this.bodyOn?`Show the outline alone, without the rest of the body`:`Show the body under the lines: its muscles, organs, fasciae, vessels, nerves and lymph in place`:super.extraLabel(e)}get flowLabel(){return this._flow?.running?`Stop tracing the Sen`:`Trace each Sen in place from the navel to where it ends`}_layerOf(e){return e.layers.sen}doneTitle(){return`All ${this.items.length} Sen, lines and marmas are in place`}restartText(){let e=this.placedCount;return{label:`Start the Sen lines again`,note:e?`This puts all ${e} ${e===1?`piece`:`pieces`} in place (lines and marmas) back in the drawer.`:`This reshuffles the drawer.`}}_makeItem(e,t){let n=super._makeItem(e,t);return e.meta.kind===`marma`&&Object.assign(n,Rd(n)),n}_colorise(e){super._colorise(e);let t=new V,n=new V;for(let r of e){if(r.meta.kind!==`marma`)continue;t.set(r.meta.color);let e=r.geometry.getAttribute(`color`);for(let i=0;i<e.count;i++){let a=r.part[i];a===255?n.copy(Pd):a>=100?n.copy(t).lerp(Nd,.9*(a-100)/100):n.copy(t).multiplyScalar(.4+.6*a/100),e.setXYZ(i,n.r,n.g,n.b)}}}_placedMaterial(e){return this.ghosted||this.clear.has(e.id)?super._placedMaterial(e):e.kind.meta.kind===`marma`?this._material(`lotus`,()=>Id(this.stage.materials.muscle)):this._material(`light`,Fd)}muscleAt(e){let t=this.items.filter(e=>e.state===`placed`).map(e=>e.mesh);this.stage.raycaster.ray.copy(e);let n=this.stage.raycaster.intersectObjects(t,!1);if(!n.length)return null;let r=n[0].object.userData.item;if(r.kind.meta.kind===`marma`)return r;let i=n.find(e=>e.distance-n[0].distance<.012&&e.object.userData.item.kind.meta.size<=1);return i?i.object.userData.item:r}nounOf(e){return e.kind.meta.kind===`marma`?`marma`:`line`}caption(e){let t=e.kind.meta.size;return t==null?pt(e.meta.len):`${t===.5?`½`:t} finger${t>1?`s`:``}`}cellLabel(e){return e.kind.meta.size==null?null:`${this.settings.names?e.meta.name:`Unnamed marma`}, a marma ${e.kind.meta.detail}`}info(e){let t=super.info(e),n=e.kind.meta.on?.[e.side];if(!t||!n)return t;let r=n.length?n:[`None of the Sen or working lines drawn here`];return{...t,facts:[...t.facts,[`On the lines`,r.map(e=>({text:e}))]]}}_offSpot(e,t){let n=this.stage.bodyHits(e)[0];return n&&!n.leaving?t.copy(n.point):super._offSpot(e,t)}emptyText(e){return e?e.id===`sen`?`All ten Sen are in place.`:`Every ${lt(e.name).replace(/s$/,``)} is in place.`:`The drawer is empty. Every line and marma is in place.`}regionWhat(e){return`the ${lt(e.name)}`}},Bd=512,Vd=class{constructor(){this.canvas=document.createElement(`canvas`),this.renderer=new Di({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(1),this.renderer.setSize(Bd,Bd,!1),this.renderer.setClearColor(0,0),this.renderer.setScissorTest(!0),this.scene=new rt,this.camera=new Ie(-1,1,1,-1,.1,10),this.camera.position.set(0,0,5),this.scene.add(new r(16777215,4153945,1.25));let e=new E(16775920,2);e.position.set(-.6,.85,1),this.scene.add(e);let t=new E(13496035,.8);t.position.set(.7,.3,-1),this.scene.add(t),this.boneMaterial=new Pe({color:Y.bone,roughness:.78,metalness:0}),this.muscleMaterial=new Pe({vertexColors:!0,roughness:.52,metalness:0}),this.mesh=new ke(new Se,this.boneMaterial),this.scene.add(this.mesh)}draw(e,t,n,r=.94,i=null){let a=Math.min(Bd,Math.max(n.width,n.height));this.mesh.geometry=e.geometry,this.mesh.material=e.ends?this.muscleMaterial:this.boneMaterial,this.mesh.quaternion.copy(t);let o=i?r/i.half:r/e.radius;this.mesh.scale.setScalar(o),this.mesh.position.set(i?-i.cx*o:0,i?-i.cy*o:0,0),this.renderer.setViewport(0,0,a,a),this.renderer.setScissor(0,0,a,a),this.renderer.clear(),this.renderer.render(this.scene,this.camera);let s=n.getContext(`2d`);s.clearRect(0,0,n.width,n.height),s.drawImage(this.canvas,0,Bd-a,a,a,0,0,n.width,n.height)}},Hd=new z,Ud=new J,Wd=new J,Gd=e=>1-(1-e)**3,Kd=class{constructor(e,t,n){this.meta=e,this.id=e.id,this.geometry=t,this.home=new J().fromArray(e.c),this.radius=e.r,this.pose=new z().fromArray(e.pose??[0,0,0,1]).normalize(),this.state=`tray`,this.mesh=new ke(t,n),this.mesh.userData.bone=this,this._cancelSettle=null}stopSettling(){this._cancelSettle?.(),this._cancelSettle=null}},qd=class{constructor(e,t,n){this.stage=e,this.settings=n,this.regions=t.header.regions,this.bones=t.bones.map(({meta:t,geometry:n})=>new Kd(t,n,e.materials.bone)),this.byId=new Map(this.bones.map(e=>[e.id,e])),this.order=this.bones.slice(),this.selected=null,this.dragging=null,this.hinted=null,this.hints=0,this.seed=0,this.clear=new Set,this._listeners=new Map,this._cancelHint=null,this._ghost=new ke(new Se,new me({color:Y.fit,transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1})),this._ghost.renderOrder=20,e.onView(()=>{this.mode.depth&&this.selected?.state===`loose`&&this._announceFit(this.selected)})}get mode(){return st[this.settings.mode]}get placedCount(){return this.bones.reduce((e,t)=>e+(t.state===`placed`),0)}get complete(){return this.placedCount===this.bones.length}get items(){return this.bones}get noun(){return`bone`}hintSpot(e){return{position:e.home,radius:e.radius}}on(e,t){this._listeners.has(e)||this._listeners.set(e,[]),this._listeners.get(e).push(t)}_emit(e,...t){for(let n of this._listeners.get(e)??[])n(...t)}remaining(e){return this.bones.reduce((t,n)=>t+(n.state!==`placed`&&(!e||n.meta.region===e)),0)}solids(e){return this.bones.filter(t=>t!==e&&t.state===`placed`&&!this.clear.has(t.id)).map(e=>e.mesh)}useBones(e){let t=!1;for(let{meta:n,geometry:r}of e){let e=this.byId.get(n.id);e&&e.meta!==n&&(e.meta=n,e.geometry=r,e.home.fromArray(n.c),e.radius=n.r,e.pose.fromArray(n.pose??[0,0,0,1]).normalize(),e.mesh.geometry=r,e.state===`placed`&&e.mesh.position.copy(e.home),t=!0)}t&&(this._endHint(),this._refreshOutline(),this.stage.invalidate())}_placedMaterial(e){return this.clear.has(e.id)?this.stage.materials.boneClear:this.stage.materials.bone}setClear(e,t){for(let n of e){if(!this.byId.has(n))continue;t?this.clear.add(n):this.clear.delete(n);let e=this.byId.get(n);e.state===`placed`&&!e._flashing&&(e.mesh.material=this._placedMaterial(e))}this.stage.invalidate(),this._emit(`clear`)}deal(e,{placed:t=[],hints:n=0}={}){this.seed=e,this._endHint(),this.order=kl(this.bones,Ol(e));for(let e of this.bones)e.stopSettling(),e.mesh.removeFromParent(),e.mesh.quaternion.identity(),e.mesh.material=this.stage.materials.bone,e.state=`tray`;this.selected=null,this.dragging=null,this.hints=n;for(let e of t){let t=this.byId.get(e);t&&this._seat(t)}this.stage.setOutline(null),this._emit(`deal`),this._emit(`select`,null),this._emit(`progress`),this.complete&&this._emit(`complete`)}modeChanged(){this._emit(`mode`),this.selected?.state===`loose`&&this._announceFit(this.selected)}_seat(e){e.state=`placed`,e.mesh.position.copy(e.home),e.mesh.quaternion.identity(),e.mesh.material=this._placedMaterial(e),this.stage.layers.bones.add(e.mesh)}select(e){this.selected!==e&&(this.selected=e,this._refreshOutline(),this._emit(`select`,e),e?.state===`loose`&&this._announceFit(e))}toWorld(e,t,{settle:n=!0}={}){if(e.state!==`tray`)return;let{stage:r}=this,i=e.mesh;if(e.state=`loose`,i.material=r.materials.loose,i.position.copy(t),i.quaternion.identity(),n&&!r.reducedMotion){let t=new z().multiplyQuaternions(r.rig.quat,e.pose);i.quaternion.copy(t),e._cancelSettle=r.tween(240,e=>{i.quaternion.slerpQuaternions(t,Hd,Gd(e))},()=>{i.quaternion.identity(),e._cancelSettle=null})}r.layers.bones.add(i),this._emit(`state`,e),this._refreshOutline(),this._announceFit(e)}toTray(e){e.state===`loose`&&(e.state=`tray`,this.dragging===e&&(this.dragging=null),e.stopSettling(),e.mesh.quaternion.identity(),e.mesh.removeFromParent(),this._emit(`state`,e),this._refreshOutline())}takeOut(e){return e?.state===`placed`&&(this.selected===e&&this.select(null),e.stopSettling(),e._flashing=!1,e.state=`tray`,e.mesh.quaternion.identity(),e.mesh.material=this.stage.materials.bone,e.mesh.removeFromParent(),this._refreshOutline(),this.stage.invalidate(),this._emit(`state`,e),this._emit(`out`,e),this._emit(`progress`),!0)}beginDrag(e){this.dragging=e,this._announceFit(e)}endDrag(e){this.dragging===e&&(this.dragging=null,e.state===`loose`&&this._announceFit(e))}moveTo(e,t){e.state===`loose`&&(e.mesh.position.copy(t),this.stage.invalidate(),this._announceFit(e))}drop(e){return e.state===`loose`?this.fit(e).near?(this.place(e),!0):(this._emit(`miss`,e),!1):!1}reach(e){let t=this.mode;return q.clamp(t.posK*e.radius,t.posMin,t.posMax)}fit(e){let t=this.mode,n=this.reach(e);Ud.copy(e.mesh.position).sub(e.home);let r;if(t.depth){let e=Ud.dot(this.stage.viewDirection(Wd));r=Math.sqrt(Math.max(0,Ud.lengthSq()-e*e))<=n&&Math.abs(e)<=Math.max(t.depth.min,t.depth.k*n)}else r=Ud.length()<=n;let i=!1;return!r&&e.meta.side&&(Ud.copy(e.mesh.position),Ud.x+=e.home.x,Ud.y-=e.home.y,Ud.z-=e.home.z,i=Ud.length()<=n),{near:r,wrongSide:i}}_announceFit(e){let t=this.fit(e);if(this.selected===e){let e=t.near&&this.mode.feedback?Y.fit:Y.brass;this.stage.materials.outline.uniforms.uColor.value.set(e),this.stage.invalidate()}this._emit(`fit`,e,t)}_refreshOutline(){let e=this.selected;e&&e.state!==`tray`?this.stage.setOutline(e.mesh,Y.brass):this.stage.setOutline(null)}place(e,{animate:t=!0}={}){if(e.state===`placed`)return;let{stage:n}=this,r=e.mesh,i=e.state===`loose`;if(this.dragging===e&&(this.dragging=null),this.hinted===e&&this._endHint(),e.stopSettling(),e.state=`placed`,r.parent||n.layers.bones.add(r),t&&i){let t=r.position.clone(),i=r.quaternion.clone(),a=n.materials.bone.clone();a.emissive.set(Y.fit),a.emissiveIntensity=.5,r.material=a,e._flashing=!0;let o=()=>{e._flashing=!1,e.state===`placed`&&(r.material=this._placedMaterial(e)),a.dispose()};n.tween(280,n=>{e.state===`placed`&&(r.position.lerpVectors(t,e.home,Gd(n)),r.quaternion.slerpQuaternions(i,Hd,Gd(n)))},()=>{if(e.state!==`placed`)return o();r.position.copy(e.home),r.quaternion.identity(),n.tween(650,e=>{a.emissiveIntensity=.5*(1-e)},o,{hold:!0})})}else this._seat(e);this.selected===e&&this.select(null),this._refreshOutline(),n.invalidate(),this._emit(`state`,e),this._emit(`set`,e),this._emit(`progress`),this.complete&&this._emit(`complete`)}showHint(e){if(e.state===`placed`)return;let{stage:t}=this;this._endHint(),this.hints+=1,this.hinted=e;let n=this._ghost;n.geometry=e.geometry,n.position.copy(e.home),t.layers.bones.add(n),this._cancelHint=t.tween(gt,e=>{n.material.opacity=.2+.5*(.5-.5*Math.cos(e*Math.PI*8))},()=>{this._cancelHint=null,this._endHint()},{hold:!0});let{rig:r}=t,i=t.project(e.home),a=e.radius*t.pixelsPerMetre(e.home),o=Math.min(r.height*e.radius/(52*r.tanHalfFov),r.fitDistance());i.visible?a<16&&r.flyTo({target:e.home,dist:o}):r.flyTo({target:e.home,dist:Math.max(r.dist,o)}),this._emit(`hint`,e)}_endHint(){this._cancelHint?.(),this._cancelHint=null,this._ghost.removeFromParent(),this.stage.invalidate(),this.hinted&&(this.hinted=null,this._emit(`hintend`))}},Jd=8,Yd=240,Xd=.45,Zd=10,Qd=.26,$d=1.3,ef=.5,tf=.34,nf=.94,rf=`<svg class="lister-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.6 4h.8M6.2 4h7.2M2.6 8h.8M6.2 8h7.2M2.6 12h.8M6.2 12h7.2"/></svg>`,af=`<svg class="cell-zoom" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5" cy="5" r="3.6"/><path d="M7.7 7.7 11 11"/></svg>`,of=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><rect class="see-back" x="1.5" y="1.5" width="8.5" height="8.5" rx="1.5"/><rect class="see-front" x="6" y="6" width="8.5" height="8.5" rx="1.5"/></svg>`,sf=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><circle class="see-front" cx="4" cy="12" r="1.8"/><path d="M5.4 10.6 8 8"/><rect class="see-back" x="7.5" y="2.5" width="7" height="5" rx="1.2"/></svg>`,cf=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><rect class="see-back" x="1.5" y="3.5" width="13" height="9" rx="4.5"/><path class="see-front" d="M3.5 8c1.2-1.6 2.3 1.6 3.5 0s2.3-1.6 3.5 0 2.3 1.6 3.5 0"/></svg>`,lf=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><path class="see-front" d="M2 12c2.6-6.4 9.4-6.4 12 0"/><path d="M14 12l-2.7-.3M14 12l-.2-2.7"/><circle class="see-back" cx="4.6" cy="7.9" r="1.3"/><circle class="see-back" cx="8" cy="6.2" r="1.3"/><circle class="see-back" cx="11.4" cy="7.9" r="1.3"/></svg>`,uf=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><rect class="see-back" x="4" y="1.5" width="8" height="13" rx="4"/><path class="see-front" d="M4.2 6h7.6M4 9.5h8"/></svg>`,df=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.5c3-1 4-4 6.5-4.5s3.5-3.5 6.5-4.5"/><circle class="see-front" cx="8" cy="8" r="3.6" style="stroke-dasharray:none"/><circle class="see-back" cx="8" cy="8" r="1.4"/></svg>`,ff=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><circle class="see-front" cx="8" cy="2.9" r="1.9"/><path class="see-front" d="M4.3 6h7.4a1.1 1.1 0 0 1 1.1 1.3l-.6 3.5h-1.4l.3-2.6h-.5V15H9v-3.9H7V15H5.4V8.2h-.5l.3 2.6H3.8l-.6-3.5A1.1 1.1 0 0 1 4.3 6z"/></svg>`,pf=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><path class="see-front" d="M4.4 2.6a1.9 1.9 0 1 0-1.8 1.8 1.9 1.9 0 1 0 1.9 1.9l5.2 5.2a1.9 1.9 0 1 0 1.9 1.9 1.9 1.9 0 1 0 1.8-1.8 1.9 1.9 0 1 0-1.9-1.9L6.3 4.5a1.9 1.9 0 1 0-1.9-1.9z"/></svg>`,mf=class{constructor(e,t){this.app=e,this.els=t,this.cells=new Map,this.filter=null,this._filters=new Map,this._game=null,this._queue=new Set,this._pumping=!1,this._pick=null,this._scale=new Map,this._observer=new IntersectionObserver(e=>{for(let t of e){let e=this.cells.get(t.target.dataset.id);e&&(e.visible=t.isIntersecting,e.visible&&!e.drawn&&this._enqueue(e))}},{root:t.cells,rootMargin:`120px`}),this.listing=!1,this._listings=new Map,this._listed=new Map,this._listDue=!1,e.onGame(`deal`,()=>this.rebuild()),e.onGame(`state`,e=>{this._syncCell(e),this._listSoon()}),e.onGame(`out`,e=>{this.listing||this.reveal(e)}),e.onGame(`select`,()=>{this._syncSelection(),this._markListed({scroll:!0})}),e.onGame(`progress`,()=>this._syncCounts()),e.onGame(`clear`,()=>this._syncSee()),t.chips.addEventListener(`click`,e=>{if(e.target.closest(`[data-list]`)){this.setListing(!this.listing);return}let t=e.target.closest(`.chip`);t?.dataset.action?this.app.game.action?.(t.dataset.action):t&&this.setFilter(t.dataset.region||null)}),t.placed.addEventListener(`click`,e=>{let t=e.target.closest(`.placed-row`),n=t&&this._listed.get(t.dataset.id);n&&this.pickPlaced(n)}),t.placed.addEventListener(`keydown`,e=>{let n={ArrowDown:1,ArrowUp:-1,Home:-1/0,End:1/0}[e.key];if(!n||!e.target.closest?.(`.placed-row`))return;let r=[...t.placed.querySelectorAll(`.placed-row`)],i=r.indexOf(e.target.closest(`.placed-row`)),a=r[Math.max(0,Math.min(r.length-1,i+n))];e.preventDefault(),a?.focus()}),t.see.addEventListener(`click`,e=>{let t=e.target.closest(`[data-see]`);t&&this._toggleSee(t.dataset.see)}),t.cells.addEventListener(`pointerdown`,e=>this._onDown(e)),t.cells.addEventListener(`pointermove`,e=>this._onMove(e)),t.cells.addEventListener(`pointerup`,e=>this._onUp(e,!1)),t.cells.addEventListener(`pointercancel`,e=>this._onUp(e,!0)),t.cells.addEventListener(`touchmove`,e=>{this._pick&&(this._pick.carrying||this._pick.armed)&&e.cancelable&&e.preventDefault()},{passive:!1}),t.cells.addEventListener(`contextmenu`,e=>e.preventDefault()),t.cells.addEventListener(`wheel`,e=>{this._sideways()||Math.abs(e.deltaX)>Math.abs(e.deltaY)||(t.cells.scrollLeft+=e.deltaY,e.preventDefault())},{passive:!1}),window.addEventListener(`resize`,()=>this.redrawAll())}_regionScales(e){let t=e=>e.portrait?.half??e.radius,n=new Map;for(let r of e)n.set(r.meta.region,Math.max(n.get(r.meta.region)??0,t(r)));return new Map(e.map(e=>{let r=t(e)/n.get(e.meta.region);return e.portrait?[e.id,{share:Math.max(r**ef,tf),enlarged:0}]:[e.id,{share:Math.max(r,Qd),enlarged:Qd/r}]}))}_sideways(){return this.els.drawer.getBoundingClientRect().left>=this.app.stage.host.getBoundingClientRect().right-1}_buildChips(){let{game:e}=this.app,t=e.chips??[{id:``,name:`All`},...e.regions],n=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`see-btn`,n.dataset.see=e,n.setAttribute(`aria-pressed`,`false`),n.innerHTML=`${{bones:pf,names:sf,lining:cf,flow:lf,dermatomes:uf,entrapments:df,body:ff}[e]??of}<span class="see-text"></span>`,n.querySelector(`.see-text`).textContent=t,n},r=e.toggles?.map(({kind:e,text:t})=>n(e,t))??[n(`tab`,`See-through`),...e.soft?[n(`bones`,`Bones`)]:[],...this.app.settings.full?[n(`body`,`Body`)]:[],...(e.extraToggles??[]).map(({kind:e,text:t})=>n(e,t))];this.els.see.replaceChildren(...r);let i=document.createElement(`button`);i.type=`button`,i.className=`lister`,i.dataset.list=``,i.setAttribute(`aria-pressed`,String(this.listing)),i.innerHTML=`${rf}<span class="lister-text">In place</span>`,i.title=`List what is in place, to pick it by name`,i.hidden=e.placedList===!1;let a=document.createElement(`div`);a.className=`chips-strip`,a.append(...t.map(({id:e,name:t,action:n,back:r})=>{let i=document.createElement(`button`);i.type=`button`,i.className=r?`chip chip-back`:`chip`,n?i.dataset.action=n:(i.dataset.region=e,i.setAttribute(`aria-pressed`,`false`));let a=document.createElement(`span`);return a.textContent=t,i.append(a),n||i.append(document.createElement(`b`)),i})),this.els.chips.replaceChildren(i,a)}_tabItems(){let{game:e}=this.app;return e.items.filter(e=>!this.filter||e.meta.region===this.filter)}_toggleSee(e){let{game:t}=this.app;if(t.toggle){t.toggle(e);return}if(e===`body`&&this.app.settings.full){this.app.setBackdrop(!this.app.backdropOn);return}if(t.extraToggles?.some(t=>t.kind===e)){t.toggleExtra(e);return}if(e===`bones`){t.setBonesClear(!t.bonesClear);return}let n=this._tabItems();t.setClear(n.map(e=>e.id),!n.every(e=>t.clear.has(e.id)))}syncSee(){this._syncSee()}_syncSee(){let{game:e}=this.app,t=e.regions.find(e=>e.id===this.filter),n=this._tabItems();for(let r of this.els.see.querySelectorAll(`[data-see]`)){if(e.toggled){let t=e.toggleLabel(r.dataset.see);r.setAttribute(`aria-pressed`,String(e.toggled(r.dataset.see))),r.setAttribute(`aria-label`,t),r.title=t;continue}if(r.dataset.see===`body`&&this.app.settings.full){let t=this.app.backdropOn,n=e.nouns??`${e.noun}s`,i=t?`Show the ${n} alone, without the rest of the body`:`Show the rest of the body round the ${n}: every other system in place, see-through`;r.setAttribute(`aria-pressed`,String(t)),r.setAttribute(`aria-label`,i),r.title=i;continue}if(e.extraToggles?.some(e=>e.kind===r.dataset.see)){let t=e.extraLabel(r.dataset.see);r.setAttribute(`aria-pressed`,String(e.extraToggled(r.dataset.see))),r.setAttribute(`aria-label`,t),r.title=t;continue}let i=r.dataset.see===`bones`,a=i?!!e.bonesClear:n.length>0&&n.every(t=>e.clear.has(t.id));r.setAttribute(`aria-pressed`,String(a));let o=e.nouns??`${e.noun}s`,s=i?`the skeleton`:t?e.regionWhat?.(t)??`the ${lt(t.name)} ${o}`:`all the ${o}`,c=`${a?`Make solid again`:`Make see-through`}: ${s}${i?``:` in place`}`;r.setAttribute(`aria-label`,c),r.title=c}}rebuild(){let{game:e}=this.app,t=e.drawerKey??e;this._key!==t&&(this._key&&(this._filters.set(this._key,this.filter),this._listings.set(this._key,this.listing)),this._key=t,this._game=e,this.listing=!!this._listings.get(t)&&e.placedList!==!1,this._buildChips(),this.filter=this._filters.get(t)??null,this.els.drawer.setAttribute(`aria-label`,`Drawer of ${e.nouns??`${e.noun}s`}`),this.els.chips.setAttribute(`aria-label`,`Show ${e.nouns??`${e.noun}s`} from`)),this._scale=this._regionScales(e.items),this._observer.disconnect(),this.cells.clear(),this._queue.clear();let n=this._cellPixels(),r=document.createDocumentFragment();for(let t of e.order){if(t.state===`placed`)continue;let e=this._makeCell(t,n);r.append(e.el),this.cells.set(t.id,e)}this.els.cells.classList.toggle(`is-cards`,[...this.cells.values()].some(e=>!e.canvas)),this.els.cells.replaceChildren(r);for(let e of this.cells.values())this._label(e),this._observer.observe(e.el);this._applyListing(),this.setFilter(this.filter),this._syncSelection(),this._syncCounts()}_makeCell(e,t=this._cellPixels()){let{game:n}=this.app,r=document.createElement(`button`);r.type=`button`,r.className=`cell`,r.classList.toggle(`is-out`,e.state===`loose`),r.dataset.id=e.id;let i=n.card?.(e);if(i!=null)return r.classList.add(`cell-card`),r.textContent=i,{el:r,canvas:null,bone:e,drawn:!0,visible:!1};let a=document.createElement(`canvas`);a.width=a.height=t;let o=document.createElement(`span`);o.className=`cell-len`,o.textContent=n.caption?n.caption(e):pt(e.meta.len),this._scale.get(e.id).enlarged>=$d&&(o.insertAdjacentHTML(`afterbegin`,af),r.title=`Drawn larger than the others so you can see it`);let s=n.cellState?.(e);return s&&(r.dataset.progress=s),r.append(a,o),{el:r,canvas:a,bone:e,drawn:!1,visible:!1}}_cellPixels(){let e=parseFloat(getComputedStyle(this.els.cells).getPropertyValue(`--cell`))||68;return Math.round(e*Math.min(window.devicePixelRatio||1,2))}_label(e){let t=this.app.game.cellLabel?.(e.bone);if(t!=null){e.el.setAttribute(`aria-label`,t);return}let{meta:n}=e.bone,r=this.app.settings.names?n.name:`Unnamed ${this.app.game.noun}`,i=this._scale.get(e.bone.id).enlarged>=$d?`, drawn enlarged`:``;e.el.setAttribute(`aria-label`,`${r}, ${pt(n.len)} long${i}`)}relabel(){for(let e of this.cells.values())this._label(e);this._listSoon()}filterFor(e){return e===this._key?this.filter:this._filters.get(e)??null}setFilterFor(e,t){e===this._key?this.setFilter(t):this._filters.set(e,t)}setFilter(e){e&&!this.app.game.regions.some(t=>t.id===e)&&(e=null),this.filter=e;for(let t of this.cells.values())t.el.hidden=!!e&&t.bone.meta.region!==e;for(let t of this.els.chips.querySelectorAll(`.chip`))t.dataset.action||t.setAttribute(`aria-pressed`,String((t.dataset.region||null)===e));this.els.cells.scrollTo({left:0,top:0}),this._syncEmpty(),this._syncSee(),this._renderList({top:!0}),this.app.persistSoon?.()}_syncCounts(){let{game:e}=this.app,t=this.listing?this._placed():[];for(let n of this.els.chips.querySelectorAll(`.chip`)){let r=n.querySelector(`b`);if(!r)continue;let i=n.dataset.region||null;if(this.listing){r.textContent=t.filter(e=>!i||e.meta.region===i).length;continue}let a=e.remaining(i);r.textContent=this.app.settings.full&&!a?``:a}this._syncEmpty()}_syncEmpty(){let{game:e}=this.app,t=e.remaining(this.filter),n=e.regions.find(e=>e.id===this.filter);this.els.empty.hidden=t>0||this.listing,this.els.empty.textContent=this.app.settings.full?`Tap ${e.one??pa[e.noun]} to read about it or take it out.`:e.emptyText?.(n)??(n?`Every ${lt(n.name)} ${e.noun} is in place.`:`The drawer is empty. Every ${e.noun} is in place.`)}_syncCell(e){let t=this.cells.get(e.id);t?e.state===`placed`?(this._observer.unobserve(t.el),t.el.remove(),this.cells.delete(e.id),this._queue.delete(t)):t.el.classList.toggle(`is-out`,e.state===`loose`):e.state!==`placed`&&this._returnCell(e)}_returnCell(e){let{game:t}=this.app;if(!t.order.includes(e))return;let n=this._makeCell(e),r=t.order,i=null;for(let t=r.indexOf(e)+1;t<r.length&&!i;t++)i=this.cells.get(r[t].id)??null;this.els.cells.insertBefore(n.el,i?.el??null),this.cells.set(e.id,n),this.els.cells.classList.toggle(`is-cards`,[...this.cells.values()].some(e=>!e.canvas)),n.el.hidden=!!this.filter&&e.meta.region!==this.filter,this._label(n),this._observer.observe(n.el)}_syncSelection(){let e=this.app.game.selected;for(let t of this.cells.values())t.el.classList.toggle(`is-selected`,t.bone===e)}_placed(){return this.app.game.items.filter(e=>e.state===`placed`)}setListing(e){this.listing=!!e&&this.app.game.placedList!==!1,this._applyListing(),this._syncCounts(),this._renderList({top:!0}),this.app.inspector?.render()}_applyListing(){let{els:e}=this;e.drawer.classList.toggle(`is-listing`,this.listing),e.cells.hidden=this.listing,e.placed.hidden=!this.listing,e.chips.querySelector(`[data-list]`)?.setAttribute(`aria-pressed`,String(this.listing))}_listSoon(){this.listing&&!this._listDue&&(this._listDue=!0,requestAnimationFrame(()=>{this._listDue=!1,this._renderList()}))}_renderList({top:e=!1}={}){let{game:t}=this.app,{placed:n}=this.els;if(!this.listing){(this._listed.size||n.firstChild)&&(this._listed=new Map,n.replaceChildren());return}let r=e?0:n.scrollTop,i=n.contains(document.activeElement)?document.activeElement.dataset.id:null,a=e=>e.meta.name.replace(/^(Left|Right) /,``),o=(e,t)=>a(e).localeCompare(a(t),`en`,{numeric:!0})||e.meta.name.localeCompare(t.meta.name,`en`),s=this._placed().filter(e=>!this.filter||e.meta.region===this.filter),c=t.nouns??`${t.noun}s`,l=[],u=e=>{let t=document.createElement(`li`);return t.className=`placed-note`,t.textContent=e,t},d=e=>{let t=document.createElement(`li`),n=document.createElement(`button`);n.type=`button`,n.className=`placed-row`,n.dataset.id=e.id;let r=/^(Left|Right) /.exec(e.meta.name)?.[1],i=document.createElement(`span`);if(i.className=`placed-name`,i.textContent=r?ft(a(e)):e.meta.name,n.append(i),r){let t=document.createElement(`span`);t.className=`placed-side`,t.textContent=r.toLowerCase(),n.append(t),n.setAttribute(`aria-label`,e.meta.name)}return t.append(n),t};this._listed=new Map(s.map(e=>[e.id,e]));let f=t.regions.find(e=>e.id===this.filter);if(!s.length)l.push(u(f?`Nothing under ${f.name} is in place yet.`:`Nothing is in place yet. What you place is listed here, to pick by name.`));else if(this.filter||!t.regions.length)l.push(...s.sort(o).map(d));else{let e=new Set(t.regions.map(e=>e.id)),n=[...t.regions.map(e=>[e.name,s.filter(t=>t.meta.region===e.id)]),[`Others`,s.filter(t=>!e.has(t.meta.region))]];for(let[e,t]of n){if(!t.length)continue;let n=document.createElement(`li`);n.className=`placed-head`,n.textContent=e;let r=document.createElement(`b`);r.textContent=t.length,n.append(` `,r),l.push(n,...t.sort(o).map(d))}}n.setAttribute(`aria-label`,`${ft(c)} in place${f?`: ${f.name}`:``}`),n.replaceChildren(...l),n.scrollTop=r,i!=null&&[...n.querySelectorAll(`.placed-row`)].find(e=>e.dataset.id===i)?.focus({preventScroll:!0}),this._markListed()}_markListed({scroll:e=!1}={}){if(!this.listing)return;let t=this.app.game.selected?.id,n=this.els.placed;for(let r of n.querySelectorAll(`.placed-row`)){let i=r.dataset.id===t;if(i?r.setAttribute(`aria-current`,`true`):r.removeAttribute(`aria-current`),!i||!e)continue;let a=n.getBoundingClientRect(),o=r.getBoundingClientRect();o.top<a.top+34?n.scrollTop-=a.top+34-o.top:o.bottom>a.bottom-4&&(n.scrollTop+=o.bottom-a.bottom+4)}}pickPlaced(e){let{app:t}=this;e.state===`placed`&&(t.game.select(e),t.game.face?t.game.face(e):ca(t,e),t.hud.ring(e))}reveal(e,{focus:t=!1}={}){let n=this.cells.get(e.id);return n?(this.listing&&this.setListing(!1),this.filter&&e.meta.region!==this.filter&&this.setFilter(null),n.el.scrollIntoView({block:`center`,inline:`center`}),n.el.classList.remove(`is-found`),n.el.offsetWidth,n.el.classList.add(`is-found`),clearTimeout(this._foundTimer),this._foundTimer=setTimeout(()=>n.el.classList.remove(`is-found`),2e3),t&&n.el.focus({preventScroll:!0}),!0):!1}redrawAll(){let e=this._cellPixels();for(let t of this.cells.values())t.canvas&&(t.canvas.width!==e&&(t.canvas.width=t.canvas.height=e),t.drawn=!1,t.visible&&this._enqueue(t))}_enqueue(e){this._queue.add(e),this._pumping||(this._pumping=!0,requestAnimationFrame(()=>this._pump()))}_pump(){let{portraits:e}=this.app,t=Zd;for(let n of this._queue)if(this._queue.delete(n),n.canvas&&(e.draw(n.bone,n.bone.pose,n.canvas,nf*this._scale.get(n.bone.id).share,n.bone.portrait),n.drawn=!0,--t===0))break;this._pumping=this._queue.size>0,this._pumping&&requestAnimationFrame(()=>this._pump())}_onDown(e){if(e.pointerType===`mouse`&&e.button!==0)return;let t=e.target.closest(`.cell`),n=t&&this.cells.get(t.dataset.id);if(!n||this._pick)return;let r={cell:n,id:e.pointerId,x0:e.clientX,y0:e.clientY,touch:e.pointerType!==`mouse`,carrying:!1,armed:!1,timer:0};this._pick=r,r.touch&&n.bone.state===`tray`&&(r.timer=setTimeout(()=>{this._pick!==r||r.carrying||(r.armed=!0,n.el.classList.add(`is-lifted`),xa.play(`lift`))},Yd))}_endPick(){let e=this._pick;e&&(clearTimeout(e.timer),e.cell.el.classList.remove(`is-lifted`),this._pick=null)}_onMove(e){let t=this._pick;if(t&&e.pointerId===t.id){if(!t.carrying){let n=e.clientX-t.x0,r=e.clientY-t.y0;if(Math.hypot(n,r)<Jd)return;let i=this._sideways()?-n>Xd*Math.abs(r):-r>Xd*Math.abs(n);if(t.cell.bone.state!==`tray`||t.touch&&!t.armed&&!i){this._endPick();return}t.carrying=!0,clearTimeout(t.timer),t.touch&&!t.armed&&xa.play(`carry`),this.els.cells.setPointerCapture(t.id),this.app.game.select(t.cell.bone),this._showGhost(t.cell)}this._carry(t,e.clientX,e.clientY)}}_onUp(e,t){let n=this._pick;if(!n||e.pointerId!==n.id)return;this._endPick();let{game:r}=this.app,i=n.cell.bone;n.carrying?(this.els.cells.hasPointerCapture(n.id)&&this.els.cells.releasePointerCapture(n.id),this.els.ghost.hidden=!0,i.state===`loose`&&(r.endDrag(i),t?r.toTray(i):r.drop(i))):t||r.select(r.selected===i?null:i)}_carry(e,t,n){let{game:r,stage:i}=this.app,a=e.cell.bone,o=e.touch?46:0,s=i.host.getBoundingClientRect(),c=n-o,l=t>=s.left&&t<=s.right&&c>=s.top&&c<=s.bottom?r.dropPoint?r.dropPoint(t,c):i.dropPoint(t,c):null,u=!!l;u?a.state===`tray`?(r.toWorld(a,l),r.beginDrag(a)):r.moveTo(a,l):a.state===`loose`&&r.toTray(a);let d=this.els.ghost;d.hidden=u,u||(d.style.transform=`translate(${t-d.offsetWidth/2}px, ${c-d.offsetHeight/2}px)`)}_showGhost(e){let t=this.els.ghost;e.canvas?(t.classList.remove(`is-card`),t.style.width=t.style.height=``,t.width=e.canvas.width,t.height=e.canvas.height,t.getContext(`2d`).drawImage(e.canvas,0,0),t.hidden=!1):this._cardGhost(e)}_cardGhost(e){let t=this.els.ghost,n=e.el.getBoundingClientRect(),r=getComputedStyle(e.el),i=Math.min(window.devicePixelRatio||1,2),a=Math.max(n.width,40),o=Math.max(n.height,28);t.classList.add(`is-card`),t.style.width=`${a}px`,t.style.height=`${o}px`,t.width=Math.round(a*i),t.height=Math.round(o*i);let s=t.getContext(`2d`);s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,a,o),s.fillStyle=`#ece4cf`,s.beginPath(),s.roundRect(.5,.5,a-1,o-1,Math.min(o/2,10)),s.fill(),s.fillStyle=`#13241f`,s.font=`600 ${r.fontSize} ${r.fontFamily}`,s.textAlign=`center`,s.textBaseline=`middle`;let c=e.el.textContent,l=hf(s,c,a-16),u=parseFloat(r.fontSize)*1.15;l.forEach((e,t)=>s.fillText(e,a/2,o/2+(t-(l.length-1)/2)*u)),t.hidden=!1}};function hf(e,t,n){let r=t.split(` `),i=[],a=``;for(let t of r){let r=a?`${a} ${t}`:t;e.measureText(r).width<=n||!a?a=r:(i.push(a),a=t)}return a&&i.push(a),i.length>2?[i[0],`${i.slice(1).join(` `).slice(0,24)}…`]:i}var gf=new J,_f=.25,vf=2,yf=160;function bf(e){let{stage:t}=e,n=t.canvas,r=()=>!!(e.game.soft||e.game.onSurface),i=new Map,a={offset:new J,through:new J},o=null,s=null,c=!1,l=null,u=(e,t)=>{let r=n.getBoundingClientRect();return{x:e-r.left,y:t-r.top,rect:r}},d=(e,t)=>{let{x:n,y:r,rect:i}=u(e,t);return[n-i.width/2,i.height/2-r]};function f(n,i,a=22){let o=e.game;if(o.pickLoose)return o.pickLoose(n,i,a);let s=o.items.filter(e=>e.state===`loose`);if(!s.length)return null;if(r()){let e=u(n,i),t=o.knobAt(e.x,e.y,a);if(t)return t}for(let e of s)e.mesh.updateMatrixWorld();t.rayFromClient(n,i);let c=t.raycaster.intersectObjects(s.map(e=>e.mesh),!1)[0];if(c)return{item:c.object.userData.bone??c.object.userData.item,point:c.point.clone(),vertex:c.face?.a};if(r())return null;let l=u(n,i),d=null,f=1/0;for(let e of s){let n=t.project(e.mesh.position),r=q.clamp(e.radius*t.pixelsPerMetre(e.mesh.position),22,34),i=Math.hypot(n.x-l.x,n.y-l.y);i<r&&i<f&&(d=e,f=i)}return d&&{item:d,point:d.mesh.position.clone()}}function p(n,r){let{game:i}=e;if(i.pickPlaced)return i.pickPlaced(n,r);let a=i.items.filter(e=>e.state===`placed`);t.rayFromClient(n,r);let o=t.raycaster.intersectObjects(a.map(e=>e.mesh),!1),s=e=>e.object.userData.bone??e.object.userData.item,c=o.find(e=>!i.clear?.has(s(e).id))??o[0];return c?s(c):null}function m(n,r,i){let a=t.rayFromClient(n,r);return e.game.surfacePoint(a,new J)??t.pointOnViewPlane(a,i,new J)}function h(n,i){let a=performance.now();if(s&&a-s.t<320&&Math.hypot(n-s.x,i-s.y)<28){s=null;let r=e.game.focusAt?.(n,i)??p(n,i)?.home??t.dropPoint(n,i);t.rig.flyTo({target:r,dist:Math.max(t.rig.dist*.42,e.game.zoomFloor??.14)});return}s={t:a,x:n,y:i};let o=e.game,c=o.selected;if(c&&c.state!==`placed`){if(r()){o.tapPlace(c,o.dropPoint(n,i));return}let e=t.dropPoint(n,i);c.state===`tray`?o.toWorld(c,e):o.moveTo(c,e),o.drop(c)}else e.game.tapNote?.(n,i)||o.select(p(n,i))}function g(){let[e,t]=[...i.values()];return{kind:`pinch`,cx:(e.x+t.x)/2,cy:(e.y+t.y)/2,span:Math.max(1,Math.hypot(e.x-t.x,e.y-t.y)),angle:Math.atan2(t.y-e.y,t.x-e.x),twist:0,rolling:!1}}function _(e){let[n,r]=[...i.values()],a=(n.x+r.x)/2,o=(n.y+r.y)/2,s=Math.max(1,Math.hypot(n.x-r.x,n.y-r.y)),c=Math.atan2(r.y-n.y,r.x-n.x);t.rig.pan(a-e.cx,o-e.cy),t.rig.zoom(e.span/s,...d(a,o));let l=Lo(c,e.angle);e.twist+=l,e.rolling?t.rig.rollBy(l):Math.abs(e.twist)>.3&&(e.rolling=!0),Object.assign(e,{cx:a,cy:o,span:s,angle:c})}function v(e,t,n){let r=performance.now();for(e.samples.push({t:r,dt:r-e.lastT,dx:t,dy:n}),e.lastT=r;e.samples.length>1&&r-e.samples[0].t>100;)e.samples.shift()}function y(e){if(t.reducedMotion)return;let n=performance.now(),r=e.samples[e.samples.length-1];if(!r||n-r.t>80)return;let i=e.samples.filter(e=>n-e.t<100),a=Math.max(16,i.reduce((e,t)=>e+t.dt,0)),o=i.reduce((e,t)=>e+t.dx,0)/a,s=i.reduce((e,t)=>e+t.dy,0)/a,c=Math.hypot(o,s);c<_f||(c>vf&&(o*=vf/c,s*=vf/c),t.rig.glide(o,s))}let b=e=>({...e,kind:`orbit`,samples:[],lastT:performance.now()});n.addEventListener(`pointerdown`,s=>{if(s.pointerType===`mouse`&&s.button>2)return;if(n.setPointerCapture(s.pointerId),document.activeElement instanceof HTMLElement&&document.activeElement!==document.body&&document.activeElement.blur(),i.set(s.pointerId,{x:s.clientX,y:s.clientY}),t.rig.stop(),i.size===2&&o&&(o.kind===`orbit`||o.kind===`pan`)){o=g();return}if(i.size>1)return;let l={id:s.pointerId,x0:s.clientX,y0:s.clientY,t0:performance.now(),moved:!1,touch:s.pointerType===`touch`},u=s.button!==0||s.shiftKey||c,p=u?null:f(s.clientX,s.clientY,s.pointerType===`touch`?30:20),m=p?.item;m&&r()?(e.game.select(m),p.node==null?e.game.grab(m,p.point,{vertex:p.vertex}):e.game.grabNode(m,p.node),o={...l,kind:`carry`,bone:m},a.through.copy(p.point)):m?(e.game.select(m),o={...l,kind:`carry`,bone:m},a.through.copy(m.mesh.position),t.pointOnViewPlane(t.rayFromClient(s.clientX,s.clientY),a.through,gf),a.offset.copy(m.mesh.position).sub(gf)):o=s.altKey&&s.button===0?{...l,kind:`roll`,angle:Math.atan2(...d(s.clientX,s.clientY).reverse())}:u?{...l,kind:`pan`}:b(l),n.classList.toggle(`is-sliding`,o.kind===`pan`),n.classList.toggle(`is-turning`,o.kind===`orbit`)}),n.addEventListener(`pointermove`,n=>{let s=i.get(n.pointerId);if(!s||!o)return;if(o.kind===`pinch`){s.x=n.clientX,s.y=n.clientY,i.size>=2&&_(o);return}if(n.pointerId!==o.id)return;if(!o.moved){if(Math.hypot(n.clientX-o.x0,n.clientY-o.y0)<6)return;o.moved=!0,o.kind===`carry`&&e.game.beginDrag(o.bone)}let c=n.clientX-s.x,l=n.clientY-s.y;switch(s.x=n.clientX,s.y=n.clientY,o.kind){case`orbit`:t.rig.orbit(c,l),v(o,c,l);break;case`pan`:t.rig.pan(c,l);break;case`roll`:{let e=Math.atan2(...d(n.clientX,n.clientY).reverse());t.rig.rollBy(Lo(o.angle,e)),o.angle=e;break}case`carry`:if(r()){let t=o.touch?Math.min(46,Math.hypot(n.clientX-o.x0,n.clientY-o.y0)):0,r=m(n.clientX,n.clientY-t,a.through);a.through.copy(r),e.game.moveTo(o.bone,r);break}t.pointOnViewPlane(t.rayFromClient(n.clientX,n.clientY),a.through,gf),e.game.moveTo(o.bone,gf.add(a.offset))}});let x=(a,s)=>{if(!i.delete(a.pointerId))return;n.hasPointerCapture(a.pointerId)&&n.releasePointerCapture(a.pointerId),n.classList.remove(`is-sliding`,`is-turning`);let c=o;if(c){if(c.kind===`pinch`){if(i.size===1){let[[e,n]]=[...i.entries()];c.rolling&&t.rig.settleRoll(),o={...b({id:e,x0:n.x,y0:n.y,t0:0}),moved:!0}}else i.size===0&&(c.rolling&&t.rig.settleRoll(),o=null)}else if(a.pointerId===c.id){if(o=null,c.kind===`carry`){let t=e.game;if(c.moved){t.endDrag(c.bone);let{x:e,y:n,rect:i}=u(a.clientX,a.clientY);e<0||n<0||e>i.width||n>i.height?t.toTray(c.bone):s?r()&&t.letGo(c.bone):t.drop(c.bone)}else r()?t.letGo(c.bone):!s&&performance.now()-c.t0<350&&t.drop(c.bone)}else c.kind===`roll`?t.rig.settleRoll():c.kind===`orbit`&&(c.moved&&!s?y(c):!c.moved&&!s&&performance.now()-c.t0<350&&h(a.clientX,a.clientY))}}};n.addEventListener(`pointerup`,e=>x(e,!1)),n.addEventListener(`pointercancel`,e=>x(e,!0)),n.addEventListener(`contextmenu`,e=>e.preventDefault()),n.addEventListener(`mousedown`,e=>e.preventDefault()),n.addEventListener(`wheel`,e=>{e.preventDefault(),t.rig.stop();let r=e.deltaMode===1?16:e.deltaMode===2?n.clientHeight:1,i=e.deltaX*r,a=e.deltaY*r,o=d(e.clientX,e.clientY);if(e.ctrlKey){t.rig.zoom(Math.exp(a*.01),...o);return}let s=performance.now();(!l||s-l.t>yf)&&(l={axis:null,x:0,y:0}),l.t=s;let c=i,u=a;if(!l.axis){if(l.x+=i,l.y+=a,Math.abs(l.x)+Math.abs(l.y)<6)return;l.axis=Math.abs(l.x)>Math.abs(l.y)?`x`:`y`,c=l.x,u=l.y}l.axis===`x`?t.rig.orbit(-c*.6,0):t.rig.zoom(Math.exp(u*.0016),...o)},{passive:!1});let S=e=>e instanceof HTMLElement&&!!e.closest(`input, textarea, select, button, summary, a[href], dialog, [contenteditable]`);window.addEventListener(`keydown`,e=>{e.code!==`Space`||S(e.target)||(e.preventDefault(),c||(c=!0,n.classList.add(`is-slide-ready`)))});let C=()=>{c=!1,n.classList.remove(`is-slide-ready`)};window.addEventListener(`keyup`,e=>{e.code===`Space`&&C()}),window.addEventListener(`blur`,C),window.addEventListener(`keydown`,t=>{if(t.target instanceof HTMLElement&&t.target.closest(`input, textarea, select, dialog`))return;let n=Math.PI/12,r={ArrowLeft:()=>Fo(-1,0,1.4/n),ArrowRight:()=>Fo(1,0,1.4/n),ArrowUp:()=>Fo(0,-1,1.4/n),ArrowDown:()=>Fo(0,1,1.4/n),"[":()=>Io(-n),"]":()=>Io(n)};t.key===`Escape`?e.game.select(null):e.game.selected&&r[t.key]&&(t.preventDefault(),e.inspector.turnView(r[t.key]()))})}var xf=`modulepreload`,Sf=function(e,t){return new URL(e,t).href},Cf={},wf=function(e){return e.pathname.endsWith(`.css`)},Tf=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Ef=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Sf(t,n);let r=s(t),i=wf(r);return Tf(Cf,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:xf,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$=e=>document.getElementById(e),Df=45e3,Of=400,kf=e=>Math.round(e*1e4)/1e4;function Af(){return Promise.resolve(null)}async function jf(){let e=Af(),t=$(`loading`),n=e=>{t.hidden=!1,t.classList.add(`is-error`),$(`loading-text`).textContent=e},r,i;try{r=new Jl($(`view`),$(`stage`)),i=new Vd}catch(e){console.error(e),n(`This browser could not start 3D graphics (WebGL). Try a current Chrome, Safari, Firefox or Edge.`);return}let a;try{a=await De(new URL(Ni,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${e})`})}catch(e){console.error(e),n(`The bone models did not load (${e.message}). Check the connection and reload the page.`);return}let o=await e,s=Wa(),c=s===`whole`,l=s===`full`,u=e=>c?Ra(e):l?Ba(e):e,d=new Ua(u(Da)),f=new Ua(u(Oa)),p=new Ua(u(ka)),m=new Ua(Aa),h=new Ua(u(ja)),g=new Ua(u(Ma)),_=new Ua(u(Na)),v=new Ua(u(Pa)),y=new Ua(u(Fa)),b={...ut,whole:c,full:l,backdrop:!0},x=d.read(),S=(c||l)&&!x?new Ua(Da).read():null;b.sex=ct.includes((x??S)?.sex)?(x??S).sex:ut.sex,document.documentElement.classList.toggle(`is-whole`,c||l),document.documentElement.classList.toggle(`is-full`,l);let C=a.forSex(b.sex),w=new qd(r,C,b);r.setBody(C.skin.geometry,C.skin.meta);let T=[],E=[],D=(e,t,n)=>e.on(t,(...t)=>{P.game===e&&n(...t)}),ee=e=>{T.push(e);for(let[t,n]of E)D(e,t,n)},te=new Map,ne=e=>(te.has(e)||te.set(e,{ms:0,last:0}),te.get(e)),O=()=>{let e=ne(P.game),t=performance.now();e.last&&!P.game.complete&&(e.ms+=Math.min(t-e.last,Df)),e.last=t},re=!1,k=!1,A=new Map,ie=0,ae=e=>JSON.stringify([e.seed,e.mode,e.names,e.hints,[...e.placed??[]].sort(),e.loose??[],e.attached??{}]),j=e=>P.tray?.filterFor(e)??null,M=e=>e===w?`bones`:e&&e===P.features?`features`:e&&e===P.postures?`postures`:Object.keys(L).find(t=>e&&P[t]===e)??`organs`,oe=e=>{let t=e.carried??{placed:[],attached:{},loose:[],clear:[],out:[]},n=[...t.placed],r={...t.attached},i=[...t.loose];for(let t of e.items)t.state===`placed`?n.push(t.id):t.state===`loose`&&t.attached.size?r[t.id]=[...t.attached].sort():t.state===`loose`&&i.push([t.id,...t.node(t.ends[0].node,new J).toArray().map(kf)]);return{v:1,seed:e.seed,placed:n,attached:r,loose:i,clear:[...e.clear,...t.clear],bonesClear:e.bonesClear,region:j(e),hints:e.hints,ms:Math.round(ne(e).ms),...e.backdrop===void 0?{}:{body:e.backdrop},...l?{out:[...t.out??[],...e.items.filter(e=>e.state!==`placed`).map(e=>e.id)]}:{}}},N=new ld(r),P={stage:r,portraits:i,skeleton:w,settings:b,slot:d,muscleSlot:f,organSlot:p,featureSlot:m,haptics:xa,assembled:N,muscles:null,organs:null,features:null,fascia:null,vessels:null,nerves:null,lymph:null,sen:null,postures:null,native:null,game:w,onGame(e,t){E.push([e,t]);for(let n of T)D(n,e,t)},snapshot:()=>({v:2,seed:w.seed,mode:b.mode,names:b.names,haptics:b.haptics,sex:b.sex,clear:[...w.clear],placed:w.bones.filter(e=>e.state===`placed`).map(e=>e.id),loose:w.bones.filter(e=>e.state===`loose`).map(e=>[e.id,...e.mesh.position.toArray().map(kf)]),region:j(w),about:P.inspector?.aboutOpen??null,game:M(P.game),view:Object.fromEntries(Object.entries(P.game===P.postures&&P.postures.bodyView||r.rig.getView()).map(([e,t])=>[e,Array.isArray(t)?t.map(kf):kf(t)])),hints:w.hints,ms:Math.round(ne(w).ms),...l?{body:b.backdrop,out:w.bones.filter(e=>e.state!==`placed`).map(e=>e.id)}:{}}),muscleSnapshot:()=>oe(P.muscles),organSnapshot:()=>oe(P.organs),featureSnapshot:()=>({...P.features.snapshot(),region:j(P.features),ms:Math.round(ne(P.features).ms)}),persist(){if(clearTimeout(ie),ie=0,!(re||k)){F(d,P.snapshot());for(let[e,t]of Object.entries(L))P[e]&&F(t.slot,oe(P[e]));P.features&&F(m,P.featureSnapshot())}},persistSoon(){re||k||ie||(ie=setTimeout(P.persist,Of))},exportProgress(){O(),P.persist();let e=xo(),t=Date.now();e[d.key]={...P.snapshot(),savedAt:t};for(let[n,r]of Object.entries(L))P[n]&&(e[r.slot.key]={...oe(P[n]),savedAt:t});return P.features&&(e[m.key]={...P.featureSnapshot(),savedAt:t}),So(e,{version:`0.26.1`})},async importProgress(e){clearTimeout(ie),ie=0,k=!0;let t=To(e);return t?(await Promise.race([t,new Promise(e=>setTimeout(e,1500))]),location.reload(),!0):(k=!1,!1)},elapsed:()=>ne(P.game).ms,setMode(e){b.mode=e;for(let e of T)e.modeChanged();P.persist()},setNames(e){b.names=e,P.tray.relabel(),P.finder.sync(),P.inspector.render(),P.persist()},setHaptics(e){b.haptics=e,xa.enabled=e,e&&xa.play(`set`),P.persist()},isApplying:()=>re,setBackdrop(e){l&&(N.failed=!1,b.backdrop=!!e,_e(),P.persist())},get backdropOn(){return l&&b.backdrop&&!N.failed},restart(){if(l){let{game:e}=P;e.carried&&(e.carried.out=[]),e.deal(e.seed,{placed:e.items.map(e=>e.id),hints:e.hints}),P.persist();return}let e=ne(P.game);e.ms=0,e.last=0,P.game.restart?P.game.restart(Al()):P.game.deal(Al()),r.rig.flyToView(`front`),P.persist()},async setGame(e){if(!L[e]&&e!==`bones`&&e!==`features`&&e!==`postures`||(c||l)&&e===`features`||L[e]&&!P[e]&&!await me(e)||e===`features`&&!P.features&&!await xe()||e===`postures`&&!P.postures&&!await be())return!1;let t=L[e]?P[e]:e===`features`?P.features:e===`postures`?P.postures:w;if(P.game===t)return!0;O(),P.game.select(null),P.game.deactivate?.(),P.game=t,r.layers.bones.visible=t===w;for(let e of Object.keys(L))r.layers[e].visible=!!P[e]&&t===P[e];return r.layers.features&&(r.layers.features.visible=t===P.features),r.setOutline(null),he(),_e(),t.activate?.(),P.tray.rebuild(),P.finder.sync(),P.inspector.render(),P.hud.switchGame(),de(),r.invalidate(),P.persist(),!0},softFile:e=>pe[e],bodyData:()=>C,async loadSoftFile(e,r=L[e].label){if(pe[e])return pe[e];t.hidden=!1,t.classList.remove(`is-error`),$(`loading-text`).textContent=`Laying out the ${r}`,$(`loading-bar`).style.transform=`scaleX(0)`;try{return pe[e]=await L[e].load(new URL(L[e].url,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${e})`}),t.hidden=!0,pe[e]}catch(e){return console.error(e),n(`The models of the ${r} did not load (${e.message}). Check the connection and try again.`),setTimeout(()=>{t.hidden=!0,t.classList.remove(`is-error`)},4e3),null}},async setSex(e){if(ct.includes(e)&&e!==b.sex&&!se){se=!0;try{O(),P.game.select(null),P.persist(),b.sex=e,C=a.forSex(e),w.useBones(C.bones),r.setBody(C.skin.geometry,C.skin.meta,{keepView:!0}),P.features?.bodyChanged(),await P.postures?.bodyChanged();let t=P.game.soft?M(P.game):null;N.clear();for(let e of Object.keys(L)){let t=P[e];t&&(t.dispose(),T.splice(T.indexOf(t),1),P[e]=null,R[e]=null)}c&&await ve(),t?(P.game=w,await P.setGame(t)||await P.setGame(`bones`)):(P.tray.rebuild(),P.finder.sync(),P.inspector.render()),he(),l&&_e(),P.hud.switchGame(),r.invalidate(),P.persist()}finally{se=!1}}},setProfile(e){(e??null)!==s&&(O(),P.persist(),Ga(e)&&location.reload())}},se=!1;function F(e,t){let n=JSON.stringify(t);n!==A.get(e)&&e.write({...t,savedAt:Date.now()})&&A.set(e,n)}ee(w),P.tray=new mf(P,{drawer:$(`drawer`),chips:$(`chips`),see:$(`see`),cells:$(`cells`),placed:$(`placed`),empty:$(`drawer-empty`),ghost:$(`ghost`)}),P.inspector=new Uo(P,{root:$(`inspector`),coach:$(`coach`),name:$(`bone-name`),latin:$(`bone-latin`),length:$(`bone-len`),note:$(`bone-note`),tip:$(`bone-tip`),lens:$(`lens`),lensCanvas:$(`lens-canvas`),rim:$(`rim`),hint:$(`hint`),back:$(`back`),out:$(`out`),clear:$(`clear-item`),ends:$(`ends`),about:$(`about`),aboutSummary:$(`about-summary`),aboutText:$(`about-text`),aboutLink:$(`about-link`),aboutHeads:$(`about-heads`),aboutFacts:$(`about-facts`),mover:$(`mover`),moverBody:$(`mover-body`),moverMoves:$(`mover-moves`),moverPlay:$(`mover-play`),moverTrack:$(`mover-track`),moverAmount:$(`mover-amount`),moverKey:$(`mover-key`),moverWith:$(`mover-with`),moverAgainst:$(`mover-against`),moverStop:$(`mover-stop`),moverNone:$(`mover-none`)}),P.noteCard=new ju(P,{root:$(`note-card`),plate:$(`note-plate`),kind:$(`note-kind`),title:$(`note-title`),sub:$(`note-sub`),text:$(`note-text`),facts:$(`note-facts`),foot:$(`note-foot`),link:$(`note-link`),prev:$(`note-prev`),next:$(`note-next`),close:$(`note-close`),about:$(`note-about`),summary:$(`note-summary`)}),P.finder=new va(P,{drawer:$(`drawer`),root:$(`find`),open:$(`find-open`),input:$(`find-input`),close:$(`find-close`),list:$(`find-list`),count:$(`find-count`)}),P.hud=new jo(P,{tallyCount:$(`tally-count`),tallyTotal:$(`tally-total`),tallyNoun:$(`tally-noun`),progress:$(`progress`),progressFill:$(`progress-fill`),views:$(`views`),beacon:$(`beacon`),locator:$(`locator`),found:$(`found`),setLabel:$(`set-label`),siteLabel:$(`site-label`),done:$(`done`),doneTitle:$(`done-title`),doneSummary:$(`done-summary`),again:$(`again`),open:$(`open-options`),close:$(`close-options`),sheet:$(`options`),modes:$(`modes`),sexes:$(`sexes`),names:$(`names`),whole:$(`whole`),full:$(`full`),haptics:$(`haptics`),hapticsSection:$(`haptics-section`),restart:$(`restart`),restartNote:$(`restart-note`),saveNote:$(`save-note`),exportProgress:$(`export-progress`),importProgress:$(`import-progress`),importFile:$(`import-file`),transferNote:$(`transfer-note`),importConfirm:$(`import-confirm`),importYes:$(`import-yes`),importNo:$(`import-no`),transferText:$(`transfer-text`),progressText:$(`progress-text`),copyProgress:$(`copy-progress`),importText:$(`import-text`),restartConfirm:$(`restart-confirm`),restartYes:$(`restart-yes`),restartNo:$(`restart-no`)}),bf(P),Sa(P),o?.attach(P);let ce=(e,t)=>{let{rig:n}=r;if(e*r.pixelsPerMetre(t)>=9)return;let i=n.height*e/(40*n.tanHalfFov);n.flyTo({target:t,dist:Math.min(n.dist,i)})};w.on(`miss`,e=>ce(w.reach(e),e.mesh.position)),P.onGame(`select`,O),P.onGame(`state`,O);for(let e of[`state`,`progress`,`hint`,`fit`,`attach`,`clear`])P.onGame(e,P.persistSoon);P.onGame(`backdrop`,_e),P.onGame(`pose`,()=>{l&&_e()}),r.onView(P.persistSoon);let le=[`bones`,`muscles`,`organs`,`features`,`fascia`,`vessels`,`nerves`,`lymph`,`sen`,`postures`],I=$(`game-switch`),ue=e=>{let t=I.querySelector(`[aria-checked="true"]`);if(!t||I.scrollWidth<=I.clientWidth)return;let n=t.getBoundingClientRect().left-I.getBoundingClientRect().left+I.scrollLeft;I.scrollTo({left:n-(I.clientWidth-t.offsetWidth)/2,behavior:e})},de=()=>{for(let e of I.querySelectorAll(`[data-game]`)){let t=e.dataset.game===M(P.game);e.setAttribute(`aria-checked`,String(t)),e.tabIndex=t?0:-1}ue(r.reducedMotion?`auto`:`smooth`)};window.ResizeObserver&&new ResizeObserver(()=>ue(`auto`)).observe(I),I.addEventListener(`click`,e=>{let t=e.target.closest(`[data-game]`);t&&P.setGame(t.dataset.game)}),I.addEventListener(`keydown`,e=>{if(![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(e.key))return;e.preventDefault();let t=e.key===`ArrowLeft`||e.key===`ArrowUp`?-1:1,n=le[(le.indexOf(M(P.game))+t+le.length)%le.length];P.setGame(n).then(()=>I.querySelector(`[data-game="${n}"]`)?.focus())});let fe=e=>async(t,n)=>{let[r,i]=await Promise.all([Mu(t,n),e()]);return{...r,info:i.default.items,notes:i.default}},L={muscles:{url:ji,load:qo,Game:Su,slot:f,label:`muscles`},organs:{url:Mi,load:Mu,Game:od,slot:p,label:`organs`},fascia:{url:Oi,load:fe(()=>Ef(()=>import(`./fascia-info-B7vlC0XI.js`),[],import.meta.url)),Game:Od,slot:h,label:`fasciae and bursae`},vessels:{url:Pi,load:fe(()=>Ef(()=>import(`./vessel-info-BvYj6zOo.js`),[],import.meta.url)),Game:kd,slot:g,label:`blood vessels`},nerves:{url:Fi,load:fe(()=>Ef(()=>import(`./nerve-info-xfeReCUi.js`),[],import.meta.url)),Game:jd,slot:_,label:`nerves`},lymph:{url:Ai,load:fe(()=>Ef(()=>import(`./lymph-info-g0L_OTna.js`),[],import.meta.url)),Game:Md,slot:v,label:`lymph system`},sen:{url:Ii,load:fe(()=>Ef(()=>import(`./sen-info-n355CMph.js`),[],import.meta.url)),Game:zd,slot:y,label:`Sen lines`}},R={},pe={};function me(e){let i=L[e];return R[e]??(R[e]=(async()=>{t.hidden=!1,t.classList.remove(`is-error`),$(`loading-text`).textContent=`Laying out the ${i.label}`,$(`loading-bar`).style.transform=`scaleX(0)`;try{pe[e]??(pe[e]=await i.load(new URL(i.url,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${e})`})),await new Promise(requestAnimationFrame);let n=pe[e],a=new i.Game(r,{...n,kinds:W(n.kinds,b.sex)},C,b);P[e]=a,a.assembled=N,ee(a),a.on(`miss`,(e,t)=>{t&&ce(a.reach(e),t)});let o=i.slot.read()??(l?{}:null);return o?we(a,i.slot,o):a.deal(Al()),he(),t.hidden=!0,!0}catch(r){return console.error(r),n(`The models of the ${i.label} did not load (${r.message}). Check the connection and try again.`),setTimeout(()=>{t.hidden=!0,t.classList.remove(`is-error`)},4e3),R[e]=null,!1}})()),R[e]}function he(){if(!c)return;let{game:e}=P;if(e===P.postures){for(let e of[`bones`,...Object.keys(L)])r.layers[e].visible=!1;r.invalidate();return}let t=new Set(w.bones.filter(e=>e.state===`placed`).map(e=>e.id));r.layers.bones.visible=e===w;for(let n of Object.keys(L)){let i=P[n];i&&(r.layers[n].visible=!0,i.showScaffold(i===e?t:null),i.setGhosted(i!==e))}r.invalidate()}function ge(){if(!l)return;if(N.sex===b.sex)for(let e of cd){let t=P[e],n=t?null:L[e].slot.read();N.setOut(e,t?t.items.filter(e=>e.state!==`placed`).map(e=>e.id):Array.isArray(n?.out)?n.out:[])}let{game:e}=P;e!==w&&e.showScaffold&&e.showScaffold(new Set(w.bones.filter(e=>e.state===`placed`).map(e=>e.id)))}let z=null;async function _e(){let e=()=>!N.failed&&!P.game.posing&&P.game!==P.postures&&(l?b.backdrop:!c&&!!P.sen&&P.game===P.sen&&P.sen.backdrop);e()&&N.sex!==b.sex&&(z??(z=(async()=>{let e=b.sex;t.hidden=!1,t.classList.remove(`is-error`),$(`loading-text`).textContent=`Putting the body together`,$(`loading-bar`).style.transform=`scaleX(0)`;try{let n=0;for(let e of cd){let t=L[e];pe[e]??(pe[e]=await t.load(new URL(t.url,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${(n+e)/cd.length})`})),n+=1}await new Promise(requestAnimationFrame),e===b.sex&&N.build(pe,e),t.hidden=!0}catch(e){console.error(e),N.failed=!0,n(`The rest of the body did not load (${e.message}). ${l?`This system is shown alone.`:`The Sen lines are on the outline alone.`}`),setTimeout(()=>{t.hidden=!0,t.classList.remove(`is-error`)},4e3)}z=null})()),await z),l&&ge(),N.show(e()&&N.sex===b.sex,{except:l?M(P.game):null,behind:l&&P.game!==P.sen}),P.game===P.sen&&P.sen&&r.setBodyOpacity(P.sen.bodyOpacity),(l||P.game===P.sen)&&P.tray?.syncSee()}async function ve(){for(let[e,t]of Object.entries(L))!P[e]&&t.slot.read()&&await me(e)}let ye=null;function be(){return ye??(ye=(async()=>{t.hidden=!1,t.classList.remove(`is-error`),$(`loading-text`).textContent=`Rolling out the mat`,$(`loading-bar`).style.transform=`scaleX(0)`;try{let[{loadRig:e},{Postures:n}]=await Promise.all([Ef(()=>import(`./rig-Pw-KD6k-.js`),__vite__mapDeps([0,1]),import.meta.url),Ef(()=>import(`./postures-B-uRMTjQ.js`),__vite__mapDeps([2,3,1]),import.meta.url)]),r=await e(new URL(Li,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${e})`});await new Promise(requestAnimationFrame);let i=new n(P,r);return P.postures=i,ee(i),t.hidden=!0,!0}catch(e){return console.error(e),n(`The postures did not load (${e.message}). Check the connection and try again.`),setTimeout(()=>{t.hidden=!0,t.classList.remove(`is-error`)},4e3),ye=null,!1}})()),ye}let B=null;function xe(){return B??(B=(async()=>{t.hidden=!1,t.classList.remove(`is-error`),$(`loading-text`).textContent=`Laying out the bone features`,$(`loading-bar`).style.transform=`scaleX(0)`;try{let[{loadFeatures:e},{Features:n}]=await Promise.all([Ef(()=>import(`./feature-data-BlS-PJpM.js`),__vite__mapDeps([4,1]),import.meta.url),Ef(()=>import(`./features-D5ifXNuN.js`),__vite__mapDeps([5,1,3,4]),import.meta.url)]),i=await e(new URL(ki,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${e})`});await new Promise(requestAnimationFrame);let o=new n(r,i,a.forSex(`male`),b);P.features=o,ee(o),o.on(`miss`,(e,t)=>{t&&ce(o.reach(e),t)});let s=m.read();return s?Se(o,s):o.deal(Al()),t.hidden=!0,!0}catch(e){return console.error(e),n(`The bone features did not load (${e.message}). Check the connection and try again.`),setTimeout(()=>{t.hidden=!0,t.classList.remove(`is-error`)},4e3),B=null,!1}})()),B}function Se(e,t,{keepView:n=!1}={}){clearTimeout(ie),ie=0,re=!0;try{Object.assign(ne(e),{ms:Number(t.ms)||0,last:0}),e.deal(Number.isInteger(t.seed)?t.seed:Al(),n?{...t,open:e.open?.id??null}:t),n||P.tray.setFilterFor(e,e.bodyRegions.some(e=>e.id===t.region)?t.region:null)}finally{re=!1}A.set(m,JSON.stringify(P.featureSnapshot()))}function Ce(e,{keepView:t=!1}={}){clearTimeout(ie),ie=0,re=!0;try{b.mode=st[e.mode]?e.mode:ut.mode,b.names=typeof e.names==`boolean`?e.names:ut.names,l&&typeof e.body==`boolean`&&(b.backdrop=e.body),b.haptics=typeof e.haptics==`boolean`?e.haptics:ut.haptics,xa.enabled=b.haptics,Object.assign(ne(w),{ms:Number(e.ms)||0,last:0}),w.clear=new Set(Array.isArray(e.clear)?e.clear.filter(e=>w.byId.has(e)):[]),w.deal(e.seed,{placed:l?V(e.out):Array.isArray(e.placed)?e.placed:[],hints:Number(e.hints)||0});for(let t of Array.isArray(e.loose)?e.loose:[]){let[e,n,r,i]=Array.isArray(t)?t:[],a=w.byId.get(e);a?.state===`tray`&&[n,r,i].every(Number.isFinite)&&w.toWorld(a,new J(n,r,i),{settle:!1})}for(let e of T)e.modeChanged();P.tray.relabel(),P.finder.sync(),P.inspector.render(),t||(P.tray.setFilterFor(w,w.regions.some(t=>t.id===e.region)?e.region:null),r.rig.setView(e.view),typeof e.about==`boolean`&&(P.inspector.aboutOpen=e.about))}finally{re=!1}A.set(d,JSON.stringify(P.snapshot()))}let V=e=>{let t=new Set(Array.isArray(e)?e:[]);return w.bones.filter(e=>!t.has(e.id)).map(e=>e.id)};function we(e,t,n,{keepView:r=!1}={}){clearTimeout(ie),ie=0,re=!0;try{Object.assign(ne(e),{ms:Number(n.ms)||0,last:0});let t=Array.isArray(n.out)?n.out:[],i=new Set(t),a=l?e.items.filter(e=>!i.has(e.id)).map(e=>e.id):Array.isArray(n.placed)?n.placed:[],o=n.attached&&typeof n.attached==`object`?n.attached:{},s=Array.isArray(n.clear)?n.clear:[],c=t=>e.byId.has(t);e.carried={placed:a.filter(e=>!c(e)),attached:Object.fromEntries(Object.entries(o).filter(([e])=>!c(e))),loose:(Array.isArray(n.loose)?n.loose:[]).filter(e=>Array.isArray(e)&&!c(e[0])),clear:s.filter(e=>!c(e)),out:t.filter(e=>!c(e))},e.clear=new Set(s.filter(c)),typeof n.bonesClear==`boolean`&&n.bonesClear!==e.bonesClear&&e.setBonesClear(n.bonesClear),typeof n.body==`boolean`&&e.backdrop!==void 0&&(e.backdrop=n.body),e.deal(Number.isInteger(n.seed)?n.seed:Al(),{placed:a,attached:o,hints:Number(n.hints)||0});for(let t of Array.isArray(n.loose)?n.loose:[]){let[n,r,i,a]=Array.isArray(t)?t:[],o=e.byId.get(n);o?.state===`tray`&&[r,i,a].every(Number.isFinite)&&(e.toWorld(o,new J(r,i,a),{end:0}),e.drop(o))}r||P.tray.setFilterFor(e,e.regions.some(e=>e.id===n.region)?n.region:null)}finally{re=!1}A.set(t,JSON.stringify(oe(e)))}if(x)Ce(x);else{if(S){b.mode=st[S.mode]?S.mode:b.mode,typeof S.names==`boolean`&&(b.names=S.names),typeof S.haptics==`boolean`&&(xa.enabled=b.haptics=S.haptics);for(let e of T)e.modeChanged();P.tray.relabel()}w.deal(Al(),l?{placed:V()}:void 0),P.persist()}t.hidden=!0,de(),c&&await ve(),(L[x?.game]||x?.game===`postures`||x?.game===`features`&&!c&&!l)&&await P.setGame(x.game),he(),l&&_e();let Te=()=>{O(),P.persist()};window.addEventListener(`pagehide`,Te),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Te()}),d.watch(async e=>{ct.includes(e.sex)&&e.sex!==b.sex&&await P.setSex(e.sex),ae(e)!==ae(P.snapshot())&&Ce(e,{keepView:!0})});for(let[e,{slot:t}]of Object.entries(L))t.watch(n=>{let r=P[e];r&&ae(n)!==ae(oe(r))&&we(r,t,n,{keepView:!0})});let Ee=e=>JSON.stringify([e.seed,e.bones]);m.watch(e=>{let t=P.features;t&&Ee(e)!==Ee(t.snapshot())&&Se(t,e,{keepView:!0})}),window.bones206=P}jf();export{kc as a,kl as i,Ll as n,ms as o,Ol as r,Qo as s,Xl as t};