const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./feature-data-R7Y4fVV9.js","./data-DPni9fYP.js","./features-TlzUvdgn.js"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,A as n,An as r,Bn as i,C as a,Cn as o,Ct as s,Dn as c,E as l,F as u,Fn as d,G as f,Gn as p,H as m,Hn as h,I as g,In as _,J as v,Jn as y,K as b,Kn as x,L as S,Ln as C,M as w,Mn as T,N as E,Nn as D,O as ee,On as te,Pn as ne,Q as O,R as k,Rn as re,S as A,Sn as ie,St as j,T as M,Tn as ae,U as N,Un as P,V as F,Vn as I,W as oe,Wn as se,X as L,Y as ce,Z as R,_ as le,_n as ue,an as de,at as z,b as B,bn as fe,c as pe,ct as me,d as he,dt as ge,en as _e,et as V,fn as ve,ft as ye,g as be,gt as H,h as U,hn as xe,ht as Se,i as Ce,it as we,j as Te,jn as W,k as Ee,kn as De,l as Oe,lt as ke,m as Ae,mn as je,mt as Me,n as Ne,nn as Pe,nt as Fe,o as Ie,on as Le,ot as G,p as Re,pn as ze,pt as Be,q as Ve,qn as He,r as K,rn as Ue,rt as q,s as J,sn as We,st as Ge,t as Ke,tn as qe,tt as Je,u as Ye,ut as Xe,v as Ze,vn as Qe,vt as $e,w as et,x as tt,xn as nt,y as rt,yn as it,z as at,zn as ot}from"./data-DPni9fYP.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function st(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ct(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new O},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new O}},envmap:{envMap:{value:null},envMapRotation:{value:new O},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new O}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new O}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new O},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new O},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new O},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new O}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new O}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new O}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0},uvTransform:{value:new O}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new O},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0}}},lt={basic:{uniforms:p([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:p([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:p([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:p([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:p([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new U(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:p([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:p([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:p([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:p([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:p([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:p([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new O},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new O}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:p([X.common,X.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:p([X.lights,X.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};lt.physical={uniforms:p([lt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new O},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new O},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new O},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new O},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new O},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new O},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new O},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new O},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new O},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new O},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new O},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new O},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new O}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var ut={r:0,b:0,g:0},dt=new e,ft=new O;ft.set(-1,0,0,0,1,0,0,0,1);function pt(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new Oe(1,1,1),new xe({name:`BackgroundCubeMaterial`,uniforms:C(lt.backgroundCube.uniforms),vertexShader:lt.backgroundCube.vertexShader,fragmentShader:lt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ft),l.material.toneMapped=be.getTransfer(i.colorSpace)!==ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new Be(2,2),new xe({name:`BackgroundMaterial`,uniforms:C(lt.background.uniforms),vertexShader:lt.background.vertexShader,fragmentShader:lt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=be.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ut,P(e)),n.buffers.color.setClear(ut.r,ut.g,ut.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function mt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ht(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function gt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(He(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&He(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&He(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function _t(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ye,s=new O,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var vt=class extends d{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oe(5,5,5),i=new xe({name:`CubemapFromEquirect`,uniforms:C(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=b),new le(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yt=256,bt=3,xt=20,St=256,Ct=16,wt=3,Tt=new T,Et=new U,Dt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new le(1,10,null),this._boxMesh=new V(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Et));let h=new le(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yt,I(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?yt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ot(e,!1,!1),n=Math.log2(e)-bt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ot(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=At(),this._integrationMaterial=jt());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ct);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wt)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(St*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ot(e,t,n){return new vt(e,{minFilter:Ve,generateMipmaps:t,type:g,colorSpace:ce,depthBuffer:n})}function kt(e,t,n){return new xe({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function At(){return kt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${St}u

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
	`)}function jt(){return kt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ct}},`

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
	`)}function Mt(){return kt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xt}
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
	`)}function Nt(){return kt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Pt(){return kt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ft(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new vt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Dt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Dt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function It(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&y(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Lt(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?nt:fe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Rt(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function zt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,a){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*a;break;case e.LINES:n.lines+=t/2*a;break;case e.LINE_STRIP:n.lines+=a*(t-1);break;case e.LINE_LOOP:n.lines+=a*t;break;case e.POINTS:n.points+=a*t;break;default:i(`WebGLInfo: Unknown draw mode:`,r)}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:r}}function Bt(e,t,n){let r=new WeakMap,i=new D;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new tt(h,p,m,u);g.type=Te,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Vt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ht={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ut(e,t,r,i,a,o){let s=new d(t,r,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,f=new he;f.setAttribute(`position`,new n([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new n([0,2,0,0,2,0],2));let p=new qe({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new V(f,p),h=new Xe(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=s.width,n=s.height;S.length>0&&c===null&&(c=new d(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),l=new d(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new M(t,n),o===!0&&(u.format=et,u.type=ae)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(s),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,y=!0;let n=s,r=c;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,p.defines={},be.getTransfer(_)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=Ht[v];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(m,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var Wt=new Qe,Gt=new M(1,1),Kt=new Ze(1),qt=new tt,Jt=new B,Yt=new rt,Xt=[],Zt=[],Qt=new Float32Array(16),$t=new Float32Array(9),en=new Float32Array(4);function tn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Xt[i];if(a===void 0&&(a=new Float32Array(i),Xt[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function an(e,t){let n=Zt[t];n===void 0&&(n=new Int32Array(t),Zt[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function on(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2fv(this.addr,t),rn(n,t)}}function cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nn(n,t))return;e.uniform3fv(this.addr,t),rn(n,t)}}function ln(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4fv(this.addr,t),rn(n,t)}}function un(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rn(n,t)}else{if(nn(n,r))return;en.set(r),e.uniformMatrix2fv(this.addr,!1,en),rn(n,r)}}function dn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rn(n,t)}else{if(nn(n,r))return;$t.set(r),e.uniformMatrix3fv(this.addr,!1,$t),rn(n,r)}}function fn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rn(n,t)}else{if(nn(n,r))return;Qt.set(r),e.uniformMatrix4fv(this.addr,!1,Qt),rn(n,r)}}function pn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2iv(this.addr,t),rn(n,t)}}function hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3iv(this.addr,t),rn(n,t)}}function gn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4iv(this.addr,t),rn(n,t)}}function _n(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),rn(n,t)}}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),rn(n,t)}}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),rn(n,t)}}function xn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?xn(Gt):Wt,n.setTexture2D(t||a,i)}function Cn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Jt,i)}function wn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?xn(Kt):Yt,n.setTextureCube(t||a,i)}function Tn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||qt,i)}function En(e){switch(e){case 5126:return on;case 35664:return sn;case 35665:return cn;case 35666:return ln;case 35674:return un;case 35675:return dn;case 35676:return fn;case 5124:case 35670:return pn;case 35667:case 35671:return mn;case 35668:case 35672:return hn;case 35669:case 35673:return gn;case 5125:return _n;case 36294:return vn;case 36295:return yn;case 36296:return bn;case 35678:case 36198:case 36298:case 36306:case 35682:return Sn;case 35679:case 36299:case 36307:return Cn;case 35680:case 36300:case 36308:case 36293:return wn;case 36289:case 36303:case 36311:case 36292:return Tn}}function Dn(e,t){e.uniform1fv(this.addr,t)}function On(e,t){let n=tn(t,this.size,2);e.uniform2fv(this.addr,n)}function kn(e,t){let n=tn(t,this.size,3);e.uniform3fv(this.addr,n)}function An(e,t){let n=tn(t,this.size,4);e.uniform4fv(this.addr,n)}function jn(e,t){let n=tn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Mn(e,t){let n=tn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Nn(e,t){let n=tn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Pn(e,t){e.uniform1iv(this.addr,t)}function Fn(e,t){e.uniform2iv(this.addr,t)}function In(e,t){e.uniform3iv(this.addr,t)}function Ln(e,t){e.uniform4iv(this.addr,t)}function Rn(e,t){e.uniform1uiv(this.addr,t)}function zn(e,t){e.uniform2uiv(this.addr,t)}function Bn(e,t){e.uniform3uiv(this.addr,t)}function Vn(e,t){e.uniform4uiv(this.addr,t)}function Hn(e,t,n){let r=this.cache,i=t.length,a=an(n,i);nn(r,a)||(e.uniform1iv(this.addr,a),rn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?xn(Gt):Wt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Un(e,t,n){let r=this.cache,i=t.length,a=an(n,i);nn(r,a)||(e.uniform1iv(this.addr,a),rn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Jt,a[e])}function Wn(e,t,n){let r=this.cache,i=t.length,a=an(n,i);nn(r,a)||(e.uniform1iv(this.addr,a),rn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?xn(Kt):Yt;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Gn(e,t,n){let r=this.cache,i=t.length,a=an(n,i);nn(r,a)||(e.uniform1iv(this.addr,a),rn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||qt,a[e])}function Kn(e){switch(e){case 5126:return Dn;case 35664:return On;case 35665:return kn;case 35666:return An;case 35674:return jn;case 35675:return Mn;case 35676:return Nn;case 5124:case 35670:return Pn;case 35667:case 35671:return Fn;case 35668:case 35672:return In;case 35669:case 35673:return Ln;case 5125:return Rn;case 36294:return zn;case 36295:return Bn;case 36296:return Vn;case 35678:case 36198:case 36298:case 36306:case 35682:return Hn;case 35679:case 36299:case 36307:return Un;case 35680:case 36300:case 36308:case 36293:return Wn;case 36289:case 36303:case 36311:case 36292:return Gn}}var qn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=En(t.type)}},Jn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kn(t.type)}},Yn=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Xn=/(\w+)(\])?(\[|\.)?/g;function Zn(e,t){e.seq.push(t),e.map[t.id]=t}function Qn(e,t,n){let r=e.name,i=r.length;for(Xn.lastIndex=0;;){let a=Xn.exec(r),o=Xn.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Zn(n,l===void 0?new qn(s,e,t):new Jn(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Yn(s),Zn(n,e)),n=e}}}var $n=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Qn(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function er(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var tr=37297,nr=0;function rr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ir=new O;function ar(e){be._getMatrix(ir,be.workingColorSpace,e);let t=`mat3( ${ir.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(e)){case L:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return He(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function or(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+rr(e.getShaderSource(t),r)}return i}function sr(e,t){let n=ar(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var cr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function lr(e,t){let n=cr[t];return n===void 0?(He(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ur=new T;function dr(){return be.getLuminanceCoefficients(ur),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ur.x.toFixed(4)}, ${ur.y.toFixed(4)}, ${ur.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function fr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hr).join(`
`)}function pr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function mr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function hr(e){return e!==``}function gr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _r(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vr=/^[ \t]*#include +<([\w\d./]+)>/gm;function yr(e){return e.replace(vr,br)}function br(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return yr(n)}var xr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sr(e){return e.replace(xr,Cr)}function Cr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wr(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Tr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Er(e){return Tr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Dr={302:`ENVMAP_MODE_REFRACTION`};function Or(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Dr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var kr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ar(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:kr[e.combine]||`ENVMAP_BLENDING_NONE`}function jr(e,t,n,r){let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=Er(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=Or(n),f=Ar(n),p=fr(n),m=pr(o),h=a.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(hr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(hr).join(`
`),_.length>0&&(_+=`
`)):(g=[wr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hr).join(`
`),_=[wr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:lr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,sr(`linearToOutputTexel`,n.outputColorSpace),dr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hr).join(`
`)),s=yr(s),s=gr(s,n),s=_r(s,n),c=yr(c),c=gr(c,n),c=_r(c,n),s=Sr(s),c=Sr(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+s,b=v+_+c,x=er(a,a.VERTEX_SHADER,y),S=er(a,a.FRAGMENT_SHADER,b);a.attachShader(h,x),a.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,`position`):a.bindAttribLocation(h,0,n.index0AttributeName),a.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(h)||``,r=a.getShaderInfoLog(x)||``,o=a.getShaderInfoLog(S)||``,s=n.trim(),c=r.trim(),l=o.trim(),u=!0,d=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,h,x,S);else{let e=or(a,x,`vertex`),n=or(a,S,`fragment`);i(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||l===``)&&(d=!1):He(`WebGLProgram: Program Info Log:`,s);d&&(t.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}a.deleteShader(x),a.deleteShader(S),w=new $n(a,h),T=mr(a,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(h,tr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nr++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Mr=0,Nr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pr(e),t.set(e,n)),n}},Pr=class{constructor(e){this.id=Mr++,this.code=e,this.usedTimes=0}};function Fr(e){return e===1030||e===37490||e===36285}function Ir(e,t,n,r,i,a){let o=new F,s=new Nr,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&He(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,te;if(x){let e=lt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,te=t.id}let ne=e.getRenderTarget(),O=e.state.buffers.depth.getReversed(),k=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,A=!!i.map,ie=!!i.matcap,j=!!b,M=j&&b.isPMREMTexture===!0,ae=!!i.aoMap,N=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,L=!!i.roughnessMap,ce=i.anisotropy>0,R=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,z=i.iridescence>0,B=i.sheen>0,fe=i.transmission>0,pe=ce&&!!i.anisotropyMap,me=R&&!!i.clearcoatMap,he=R&&!!i.clearcoatNormalMap,ge=R&&!!i.clearcoatRoughnessMap,_e=le&&!!i.diffuseRoughnessMap,V=z&&!!i.iridescenceMap,ve=z&&!!i.iridescenceThicknessMap,ye=B&&!!i.sheenColorMap,H=B&&!!i.sheenRoughnessMap,U=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=fe&&!!i.transmissionMap,we=fe&&!!i.thicknessMap,Te=!!i.gradientMap,W=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,Oe=!!i.extensions,ke=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae=M?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,je={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:k,instancingColor:k&&m.instanceColor!==null,instancingMorph:k&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:A,matcap:ie,envMap:j,envMapMode:j&&b.mapping,envMapPMREM:M,envMapMaxLod:M?Ae.length-1:null,envMapSize:M?Ae[0].width:null,aoMap:ae,lightMap:N,bumpMap:P,normalMap:F,displacementMap:I,emissiveMap:oe,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&Fr(i.normalMap.format),metalnessMap:se,roughnessMap:L,anisotropy:ce,anisotropyMap:pe,clearcoat:R,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:le,diffuseRoughnessMap:_e,dispersion:ue,retroreflection:de,iridescence:z,iridescenceMap:V,iridescenceThicknessMap:ve,sheen:B,sheenColorMap:ye,sheenRoughnessMap:H,specularMap:U,specularColorMap:xe,specularIntensityMap:Se,transmission:fe,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:W,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:A&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:N&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:L&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:V&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:U&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:W&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(F||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(A||W),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:A&&i.map.isVideoTexture===!0&&be.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&be.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Oe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=lt[t];n=ie.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new jr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Lr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Rr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Br(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Rr),r.length>1&&r.sort(t||zr),i.length>1&&i.sort(t||zr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Vr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Br,e.set(t,[i])):n>=r.length?(i=new Br,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new T,color:new U};break;case`SpotLight`:n={position:new T,direction:new T,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new T,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new T,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new T,halfWidth:new T,halfHeight:new T}}return e[t.id]=n,n}}}function Ur(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Wr=0;function Gr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Kr(t){let n=new Hr,r=Ur(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new T);let a=new T,o=new e,s=new e;function c(e){let a=0,o=0,s=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;e.sort(Gr);for(let t=0,S=e.length;t<S;t++){let S=e[t],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),i.sunShadow[l]=t,i.sunShadowMap[l]=E;let n=e.getViewportCount();for(let t=0;t<n;t++)i.sunShadowMatrix[u+t]=e.getMatrix(t),i.sunShadowCascade[u+t]=e._cascadeData[t];u+=n,l++}i.sun[c]=e,c++}else if(S.isDirectionalLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,i.directionalShadow[d]=t,i.directionalShadowMap[d]=E,i.directionalShadowMatrix[d]=S.shadow.matrix,g++}i.directional[d]=e,d++}else if(S.isSpotLight){let e=n.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,i.spot[p]=e;let t=S.shadow;if(S.map&&(i.spotLightMap[y]=S.map,y++,t.updateMatrices(S),S.castShadow&&b++),i.spotLightMatrix[p]=t.matrix,S.castShadow){let e=r.get(S);e.shadowIntensity=t.intensity,e.shadowBias=t.bias,e.shadowNormalBias=t.normalBias,e.shadowRadius=t.radius,e.shadowMapSize=t.mapSize,i.spotShadow[p]=e,i.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=n.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=e,m++}else if(S.isPointLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,i.pointShadow[f]=t,i.pointShadowMap[f]=E,i.pointShadowMatrix[f]=S.shadow.matrix,_++}i.point[f]=e,f++}else if(S.isHemisphereLight){let e=n.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),i.hemi[h]=e,h++}}m>0&&(t.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=X.LTC_FLOAT_1,i.rectAreaLTC2=X.LTC_FLOAT_2):(i.rectAreaLTC1=X.LTC_HALF_1,i.rectAreaLTC2=X.LTC_HALF_2)),i.ambient[0]=a,i.ambient[1]=o,i.ambient[2]=s;let S=i.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(i.sun.length=c,i.directional.length=d,i.spot.length=p,i.rectArea.length=m,i.point.length=f,i.hemi.length=h,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=u,i.sunShadowCascade.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.directionalShadowMatrix.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,i.version=Wr++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=i.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=i.directional[r];e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),r++}else if(p.isSpotLight){let e=i.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=i.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),s.identity(),o.copy(p.matrixWorld),o.premultiply(f),s.extractRotation(o),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),u++}else if(p.isPointLight){let e=i.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=i.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:c,setupView:l,state:i}}function qr(e){let t=new Kr(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Jr(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new qr(e),t.set(n,[a])):r>=i.length?(a=new qr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yr=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xr=`uniform sampler2D shadow_pass;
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
}`,Zr=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],Qr=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],$r=new e,ei=new T,ti=new T;function ni(e,n,r){let i=new w,o=new W,s=new W,l=new D,u=new Fe,f=new q,p={},m=r.maxTextureSize,h={0:1,1:0,2:2},_=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Yr,fragmentShader:Xr}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new he;y.setAttribute(`position`,new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new V(y,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(n,r,u){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||n.length===0)return;this.type===2&&(He(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=C!==this.type;v&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let f=0,p=n.length;f<p;f++){let p=n[f],h=p.shadow;if(h===void 0){He(`WebGLShadowMap:`,p,`has no shadow.`);continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;o.copy(h.mapSize);let y=h.getFrameExtents();o.multiply(y),s.copy(h.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(s.x=Math.floor(m/y.x),o.x=s.x*y.x,h.mapSize.x=s.x),o.y>m&&(s.y=Math.floor(m/y.y),o.y=s.y*y.y,h.mapSize.y=s.y));let x=e.state.buffers.depth.getReversed();if(h.camera._reversedDepth=x,h.map===null||v===!0){if(h.map!==null&&(h.map.depthTexture!==null&&(h.map.depthTexture.dispose(),h.map.depthTexture=null),h.map.dispose()),this.type===3){if(p.isPointLight){He(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}h.map=new d(o.x,o.y,{format:t,type:g,minFilter:b,magFilter:b,generateMipmaps:!1}),h.map.texture.name=p.name+`.shadowMap`,h.map.depthTexture=new M(o.x,o.y,Te),h.map.depthTexture.name=p.name+`.shadowMapDepth`,h.map.depthTexture.format=a,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=Ge,h.map.depthTexture.magFilter=Ge}else p.isPointLight?(h.map=new vt(o.x),h.map.depthTexture=new Ze(o.x,c)):(h.map=new d(o.x,o.y),h.map.depthTexture=new M(o.x,o.y,c)),h.map.depthTexture.name=p.name+`.shadowMap`,h.map.depthTexture.format=a,this.type===1?(h.map.depthTexture.compareFunction=x?518:515,h.map.depthTexture.minFilter=b,h.map.depthTexture.magFilter=b):(h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=Ge,h.map.depthTexture.magFilter=Ge);h.camera.updateProjectionMatrix()}h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==o.x||h.map.height!==o.y)&&h.map.setSize(o.x,o.y);let S=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();p.isPointLight!==!0&&h.updateMatrices(p,u);let C=h.camera.layers.mask&4294967294?h.camera.layers:u.layers;for(let t=0;t<S;t++){let n=h.getCamera(t);if(p.isPointLight){let e=h.camera,n=h.matrix,r=p.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ei.setFromMatrixPosition(p.matrixWorld),e.position.copy(ei),ti.copy(e.position),ti.add(Zr[t]),e.up.copy(Qr[t]),e.lookAt(ti),e.updateMatrixWorld(),n.makeTranslation(-ei.x,-ei.y,-ei.z),$r.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),h._frustum.setFromProjectionMatrix($r,e.coordinateSystem,e.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)e.setRenderTarget(h.map,t),e.clear();else{t===0&&(e.setRenderTarget(h.map),e.clear());let n=h.getViewport(t);l.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(l)}i=h.getFrustum(t),ee(r,u,n,p,C,this.type)}h.isPointLightShadow!==!0&&this.type===3&&T(h,u),h.needsUpdate=!1}C=this.type,S.needsUpdate=!1,e.setRenderTarget(f,p,h)};function T(r,i){let a=n.update(x);_.defines.VSM_SAMPLES!==r.blurSamples&&(_.defines.VSM_SAMPLES=r.blurSamples,v.defines.VSM_SAMPLES=r.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),r.mapPass===null?r.mapPass=new d(o.x,o.y,{format:t,type:g}):(r.mapPass.width!==r.map.width||r.mapPass.height!==r.map.height)&&r.mapPass.setSize(r.map.width,r.map.height),_.uniforms.shadow_pass.value=r.map.depthTexture,_.uniforms.resolution.value.set(r.map.width,r.map.height),_.uniforms.radius.value=r.radius,e.setRenderTarget(r.mapPass),e.clear(),e.renderBufferDirect(i,null,a,_,x,null),v.uniforms.shadow_pass.value=r.mapPass.texture,v.uniforms.resolution.value.set(r.map.width,r.map.height),v.uniforms.radius.value=r.radius,e.setRenderTarget(r.map),e.clear(),e.renderBufferDirect(i,null,a,v,x,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,te)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function ee(t,r,a,o,s,c){if(t.visible===!1)return;if(t.layers.test(s)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&c===3)&&(!t.frustumCulled||t.intersectsFrustum(i))){t.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld);let i=n.update(t),s=t.material;if(Array.isArray(s)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=E(t,d,o,c);t.onBeforeShadow(e,t,r,a,i,n,u),e.renderBufferDirect(a,null,i,n,t,u),t.onAfterShadow(e,t,r,a,i,n,u)}}}else if(s.visible){let n=E(t,s,o,c);t.onBeforeShadow(e,t,r,a,i,n,null),e.renderBufferDirect(a,null,i,n,t,null),t.onAfterShadow(e,t,r,a,i,n,null)}}let l=t.children;for(let e=0,t=l.length;e<t;e++)ee(l[e],r,a,o,s,c)}function te(e){e.target.removeEventListener(`dispose`,te);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ri(e,t){function n(){let t=!1,n=new D,r=null,i=new D(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=We[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new n,s=new r,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new U(0,0,0),E=0,ee=!1,te=null,ne=null,O=null,k=null,re=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),ie=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),ie=j>=1);let ae=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new D().fromArray(P),oe=new D().fromArray(F);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),ce(e.DEPTH_TEST),s.setFunc(3),me(!1),he(1),ce(e.CULL_FACE),fe(0);function ce(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function R(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function le(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return g!==t&&(e.useProgram(t),g=t,!0)}let z={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};z[103]=e.MIN,z[104]=e.MAX;let B={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,a,o,s,c,l,u,d){if(t===0)_===!0&&(R(e.BLEND),_=!1);else if(_===!1&&(ce(e.BLEND),_=!0),t!==5){if(t!==v||d!==ee){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:i(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:i(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:i(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:i(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,ee=d}}else o=o||n,s=s||r,c=c||a,(n!==y||o!==S)&&(e.blendEquationSeparate(z[n],z[o]),y=n,S=o),(r!==b||a!==x||s!==C||c!==w)&&(e.blendFuncSeparate(B[r],B[a],B[s],B[c]),b=r,x=a,C=s,w=c),(l.equals(T)===!1||u!==E)&&(e.blendColor(l.r,l.g,l.b,u),T.copy(l),E=u),v=t,ee=!1}function pe(t,n){t.side===2?R(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){te!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),te=t)}function he(t){t===0?R(e.CULL_FACE):(ce(e.CULL_FACE),t!==ne&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ne=t}function ge(t){t!==O&&(ie&&e.lineWidth(t),O=t)}function _e(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(k!==n||re!==r)&&(k=n,re=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function V(t){t?ce(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+A-1),ae!==t&&(e.activeTexture(t),ae=t)}function ye(t,n,r){r===void 0&&(r=ae===null?e.TEXTURE0+A-1:ae);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(ae!==r&&(e.activeTexture(r),ae=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)}function be(){let t=N[ae];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function H(){try{e.compressedTexImage2D(...arguments)}catch(e){i(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){i(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){i(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){i(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){i(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){i(`WebGLState:`,e)}}function W(){try{e.texStorage2D(...arguments)}catch(e){i(`WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){i(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){i(`WebGLState:`,e)}}function Oe(){try{e.texImage3D(...arguments)}catch(e){i(`WebGLState:`,e)}}function ke(t){return f[t]===void 0?e.getParameter(t):f[t]}function Ae(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function je(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))}function Me(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ne(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},ae=null,N={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new U(0,0,0),E=0,ee=!1,te=null,ne=null,O=null,k=null,re=null,I.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:ce,disable:R,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:V,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:H,compressedTexImage3D:xe,texImage2D:De,texImage3D:Oe,pixelStorei:Ae,getParameter:ke,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:W,texStorage3D:Ee,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:je,viewport:Me,reset:Fe}}function ii(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new W,d=new WeakMap,f=new Set,p,m=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return y?new OffscreenCanvas(e,t):ot(`canvas`)}function S(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=x(n,a));let o=t?x(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),He(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&He(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];He(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||He(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?L:be.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,He(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function O(e){re(e.target)}function k(e){A(e.target)}function re(e){e.removeEventListener(`dispose`,O),ne(e),j(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function A(e){e.removeEventListener(`dispose`,k),ne(e),ae(e)}function ie(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):re(t))}g.clear(),f.clear()}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],s.memory.textures--}function ae(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function P(){N=0}function F(){return N}function I(e){N=e}function oe(){let e=N;return e>=a.maxTextures&&He(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),N+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)He(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)He(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function R(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function le(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?V(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[Le]:e.REPEAT,[Ae]:e.CLAMP_TO_EDGE,[G]:e.MIRRORED_REPEAT},z={[Ge]:e.NEAREST,[ke]:e.NEAREST_MIPMAP_NEAREST,[me]:e.NEAREST_MIPMAP_LINEAR,[b]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[Ve]:e.LINEAR_MIPMAP_LINEAR},B={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&He(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,z[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,z[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,B[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),te(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,i,s){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=be.getPrimaries(be.workingColorSpace),r=i.colorSpace===``?null:be.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=S(i.image,!1,a.maxTextureSize);t=je(i,t);let r=o.convert(i.format,i.colorSpace),p=o.convert(i.type),m=E(i.internalFormat,r,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(c,i);let g,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,x=ee(i,t);if(i.isDepthTexture)m=D(i.format===et,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,r,p,g.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height),b&&ge(i,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,t.depth);for(let a=0,o=_.length;a<o;a++)if(g=_[a],i.format!==1023){if(r!==null){if(v){if(b){if(i.layerUpdates.size>0){let t=h(g.width,g.height,i.format,i.type);for(let o of i.layerUpdates){let i=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,g.width,g.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,m,g.width,g.height,t.depth,0,g.data,0,0)}else He(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,m,g.width,g.height,t.depth,0,r,p,g.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,a=_.length;t<a;t++)g=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,r,p,g.data):r===null?He(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,g.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,t.width,t.height,t.depth),b){if(i.layerUpdates.size>0){let a=h(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Me(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,m,r,p,g);i.generateMipmaps=!1}else if(v){if(y){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);C(i)&&i.mipmapsAutoUpdate===!0&&w(c),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function V(t,i,s){if(i.image.length!==6)return;let c=pe(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=be.getPrimaries(be.workingColorSpace),r=i.colorSpace===``?null:be.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=S(i.image[e],!0,a.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=je(i,m[e]);let h=m[0],g=o.convert(i.format,i.colorSpace),_=o.convert(i.type),v=E(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,T=ee(i,h);fe(e.TEXTURE_CUBE_MAP,i);let te;if(i.isDepthTexture){if(v=D(i.format===et,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,h.width,h.height);for(let t=0;t<6;t++){te=m[t].mipmaps;for(let r=0;r<te.length;r++){let a=te[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?He(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(te=i.mipmaps,y&&b){te.length>0&&T++;let t=Me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<te.length;r++){let i=te[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<te.length;r++){let i=te[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}C(i)&&i.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ve(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),De(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=E(a.internalFormat,s,l,a.normalized,a.colorSpace);De(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function H(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):ce(i.depthTexture,0);let u=s.__webglTexture,d=Ee(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)De(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)De(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function U(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)H(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?H(i.__webglFramebuffer[0],t,0):H(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&U(t)}function Se(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,k),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&De(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),fe(c,o),ve(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),C(o)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&U(t)}function Ce(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}}let we=[];function Te(t){if(t.samples>0){if(De(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ee(e){return Math.min(a.maxSamples,e.samples)}function De(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(be.getTransfer(n)===`srgb`?(r!==1023||a!==1009)&&He(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):i(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=oe,this.resetTextureUnits=P,this.getTextureUnits=F,this.setTextureUnits=I,this.setTexture2D=ce,this.setTexture2DArray=R,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=xe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=De,this.dispose=ie}function ai(e,t){function n(n,r=``){let i,a=be.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var oi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,si=`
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

}`,ci=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ee(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xe({vertexShader:oi,fragmentShader:si,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},li=class extends ee{constructor(e,t){super();let n=this,r=null,i=1,s=null,l=`local-floor`,u=1,f=null,p=null,m=null,h=null,g=null,v=null,y=typeof XRWebGLBinding<`u`,b=new ci,x={},S=t.getContextAttributes(),C=null,w=null,T=[],E=[],ee=new W,te=null,ne=null,O=new ge;O.viewport=new D;let k=new ge;k.viewport=new D;let re=[O,k],A=new Ie,ie=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new _,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new _,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new _,T[e]=t),t.getHandSpace()};function P(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,f||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,I);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}ie=null,N=null,b.reset();for(let e in x)delete x[e];if(e.setRenderTarget(C),g=null,h=null,m=null,r=null,w=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(ee.width,ee.height,!1),ne!==null){let e=ne.camera;e.fov=ne.fov,e.zoom=ne.zoom,e.updateProjectionMatrix(),ne=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&He(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,n.isPresenting===!0&&He(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return f||s},this.setReferenceSpace=function(e){f=e},this.getBaseLayer=function(){return h===null?g:h},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(p){if(r=p,r!==null){if(C=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,I),S.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(ee),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,s=null,l=null;S.depth&&(l=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?et:a,s=S.stencil?ae:c);let u={colorFormat:t.RGBA8,depthFormat:l,scaleFactor:i};m=this.getBinding(),h=m.createProjectionLayer(u),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new d(h.textureWidth,h.textureHeight,{format:j,type:o,depthTexture:new M(h.textureWidth,h.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};g=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new d(g.framebufferWidth,g.framebufferHeight,{format:j,type:o,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(u),f=null,s=await r.requestReferenceSpace(l),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function I(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),A.near=k.near=O.near=t,A.far=k.far=O.far=n,(ie!==A.near||N!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,N=A.far),A.layers.mask=e.layers.mask|6,O.layers.mask=A.layers.mask&-5,k.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);A.projectionMatrix.copy(O.projectionMatrix),A.projectionMatrixInverse.copy(O.projectionMatrixInverse),ne===null&&e.isPerspectiveCamera&&(ne={camera:e,fov:e.fov,zoom:e.zoom}),se(e,A,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=$e*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(h!==null||g!==null)return u},this.setFoveation=function(e){u=e,h!==null&&(h.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(A)},this.getCameraTexture=function(e){return x[e]};let L=null;function ce(t,i){if(p=i.getViewerPose(f||s),v=i,p!==null){let t=p.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(g!==null)a=g.getViewport(r);else{let t=m.getViewSubImage(h,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=re[n];o===void 0&&(o=new ge,o.layers.enable(n),o.viewport=new D,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){m=n.getBinding();let e=m.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),m=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new Ee,x[n]=e);let t=m.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],n=T[e];t!==null&&n!==void 0&&n.update(t,i,f||s)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}let R=new st;R.setAnimationLoop(ce),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},ui=new e,di=new O;di.set(-1,0,0,0,1,0,0,0,1);function fi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,P(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ui.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(di),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function pi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?He(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):He(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var mi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function gi(){return hi===null&&(hi=new A(mi,16,16,t,g),hi.name=`DFG_LUT`,hi.minFilter=b,hi.magFilter=b,hi.wrapS=Ae,hi.wrapT=Ae,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var _i=class{constructor(t={}){let{canvas:n=re(),context:a=null,depth:l=!0,stencil:u=!1,alpha:f=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:b=o}=t;this.isWebGLRenderer=!0;let S;if(a!==null){if(typeof WebGLRenderingContext<`u`&&a instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=a.getContextAttributes().alpha}else S=f;let C=b,ee=new Set([s,_e,de]),O=new Set([o,c,r,ae,te,De]),k=new Uint32Array(4),A=new Int32Array(4),ie={textures:[],min:[],max:[],resolution:[]},j=null,M=null,N=[],P=[],F=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,oe=!1,L=null,ce=null,R=null,le=null;this._outputColorSpace=ve;let ue=0,z=0,B=null,fe=-1,pe=null,me=new D,he=new D,ge=null,V=new U(0),ye=0,H=n.width,xe=n.height,Se=1,Ce=null,we=null,Te=new D(0,0,H,xe),W=new D(0,0,H,xe),Ee=!1,Oe=new w,ke=new E,Ae=!1,je=!1,Me=new e,Ne=new T,Pe=new D,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Le(){return B===null?Se:1}let G=a;function Re(e,t){return n.getContext(e,t)}let ze,Be,K,Ue,q,J,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot;try{let e={alpha:!0,depth:l,stencil:u,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,lt,!1),n.addEventListener(`webglcontextrestored`,ut,!1),n.addEventListener(`webglcontextcreationerror`,dt,!1),G===null){let t=`webgl2`;if(G=Re(t,e),G===null)throw Re(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Y()}catch(e){throw n.removeEventListener(`webglcontextlost`,lt,!1),n.removeEventListener(`webglcontextrestored`,ut,!1),n.removeEventListener(`webglcontextcreationerror`,dt,!1),i(`WebGLRenderer: `+e.message),e}function Y(){ze=new It(G),ze.init(),it=new ai(G,ze),Be=new gt(G,ze,t,it),K=new ri(G,ze),Be.reversedDepthBuffer&&y&&K.buffers.depth.setReversed(!0),ce=G.createFramebuffer(),R=G.createFramebuffer(),le=G.createFramebuffer(),Ue=new zt(G),q=new Lr,J=new ii(G,ze,K,q,Be,it,Ue),We=new Ft(I),Ge=new ct(G),at=new mt(G,Ge),Ke=new Lt(G,Ge,Ue,at),qe=new Vt(G,Ke,Ge,at,Ue),tt=new Bt(G,Be,J),Qe=new _t(q),Je=new Ir(I,We,ze,Be,at,Qe),Ye=new fi(I,q),Xe=new Vr,Ze=new Jr(ze),et=new pt(I,We,K,qe,S,m),$e=new ni(I,qe,Be),ot=new pi(G,Ue,Be,K),nt=new ht(G,ze,Ue),rt=new Rt(G,ze,Ue),Ue.programs=Je.programs,I.capabilities=Be,I.extensions=ze,I.properties=q,I.renderLists=Xe,I.shadowMap=$e,I.state=K,I.info=Ue}C!==1009&&(F=new Ut(C,n.width,n.height,p,l,u));let X=new li(I,G);this.xr=X,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&(Se=e,this.setSize(H,xe,!1))},this.getSize=function(e){return e.set(H,xe)},this.setSize=function(e,t,r=!0){X.isPresenting?He(`WebGLRenderer: Can't change size while VR device is presenting.`):(H=e,xe=t,n.width=Math.floor(e*Se),n.height=Math.floor(t*Se),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),F!==null&&F.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(H*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,t,r){H=e,xe=t,Se=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(C===1009)i(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){He(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),K.viewport(me.copy(Te).multiplyScalar(Le()).round())},this.getScissor=function(e){return e.copy(W)},this.setScissor=function(e,t,n,r){e.isVector4?W.set(e.x,e.y,e.z,e.w):W.set(e,t,n,r),K.scissor(he.copy(W).multiplyScalar(Le()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){K.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(B!==null){let t=B.texture.format;e=ee.has(t)}if(e){let e=B.texture.type,t=O.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(k[0]=i,k[1]=a,k[2]=o,k[3]=r,G.clearBufferuiv(G.COLOR,0,k)):(A[0]=i,A[1]=a,A[2]=o,A[3]=r,G.clearBufferiv(G.COLOR,0,A))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,lt,!1),n.removeEventListener(`webglcontextrestored`,ut,!1),n.removeEventListener(`webglcontextcreationerror`,dt,!1),et.dispose(),Xe.dispose(),Ze.dispose(),J.dispose(),q.dispose(),We.dispose(),qe.dispose(),Ke.dispose(),at.dispose(),ot.dispose(),Je.dispose(),X.dispose(),X.removeEventListener(`sessionstart`,Ct),X.removeEventListener(`sessionend`,wt),Tt.stop()};function lt(e){e.preventDefault(),se(`WebGLRenderer: Context Lost.`),oe=!0}function ut(){se(`WebGLRenderer: Context Restored.`),oe=!1;let e=Ue.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;Y(),Ue.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function dt(e){i(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),vt(t)}function vt(e){yt(e),q.remove(e)}function yt(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){Je.releaseProgram(e)}),e.isShaderMaterial&&Je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Fe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Wt(e,t,n,r,i);K.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ge.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(K.setLineWidth(r.wireframeLinewidth*Le()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),K.setLineWidth(e*Le()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(ze.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ge.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Ae===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,r),e.side=0,e.needsUpdate=!0,Mt(e,t,r),e.side=2):Mt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),M=Ze.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),je=this.localClippingEnabled,Ae=Qe.init(this.clippingPlanes,je),Ae===!0&&Qe.setGlobalState(this.clippingPlanes,t),L!==null&&$e.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),M=P.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ze.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new st;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,X.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},X.addEventListener(`sessionstart`,Ct),X.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){i(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;L!==null&&L.renderStart(e,t);let n=X.enabled===!0&&X.isPresenting===!0,r=F!==null&&(B===null||n)&&F.begin(I,B);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(t),t=X.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,B),M=Ze.get(e,P.length),M.init(t),M.state.textureUnits=J.getTextureUnits(),P.push(M),Me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ke.setFromArrayCamera(t):Oe.setFromProjectionMatrix(Me,ne,t.reversedDepth),je=this.localClippingEnabled,Ae=Qe.init(this.clippingPlanes,je),j=Xe.get(e,N.length),j.init(),N.push(j),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,I.sortObjects)}Et(e,t,0,I.sortObjects),j.finish(),L!==null&&L.updateLights(M.state.lightsArray),I.sortObjects===!0&&j.sort(Ce,we),Ie=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ie&&et.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Qe.beginShadows();let a=M.state.shadowsArray;if($e.render(a,e,t),Ae===!0&&Qe.endShadows(),(r&&F.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ot(n,r,e,a)}Ie&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(j,e,n,n.viewport)}}else r.length>0&&Ot(n,r,e,t),Ie&&et.render(e),Dt(j,e,t)}B!==null&&z===0&&(J.updateMultisampleRenderTarget(B),J.updateRenderTargetMipmap(B)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),at.resetDefaultState(),fe=-1,pe=null,P.pop(),P.length>0?(M=P[P.length-1],J.setTextureUnits(M.state.textureUnits),Ae===!0&&Qe.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,N.pop(),j=N.length>0?N[N.length-1]:null,L!==null&&L.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ke:Oe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Me);let i=qe.update(e),a=e.material;a.visible&&j.push(e,i,a,n,Pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ke:Oe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Pe.copy(e.boundingSphere.center)),Pe.applyMatrix4(e.matrixWorld).applyMatrix4(Me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,Pe.z,s,t)}}else a.visible&&j.push(e,i,a,n,Pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Ae===!0&&Qe.setGlobalState(I.clippingPlanes,n),r&&K.viewport(me.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ze.has(`EXT_color_buffer_half_float`)||ze.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new d(1,1,{generateMipmaps:!0,type:e?g:o,minFilter:Ve,samples:Math.max(4,Be.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let i=M.state.transmissionRenderTarget[r.id],a=r.viewport||me;i.setSize(a.z*I.transmissionResolutionScale,a.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),l=I.getActiveMipmapLevel();I.setRenderTarget(i),I.getClearColor(V),ye=I.getClearAlpha(),ye<1&&I.setClearColor(16777215,.5),I.clear(),Ie&&et.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Ae===!0&&Qe.setGlobalState(I.clippingPlanes,r),kt(e,n,r),J.updateMultisampleRenderTarget(i),J.updateRenderTargetMipmap(i),ze.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(J.updateMultisampleRenderTarget(i),J.updateRenderTargetMipmap(i))}I.setRenderTarget(s,c,l),I.setClearColor(V,ye),p!==void 0&&(r.viewport=p),I.toneMapping=f}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function jt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Mt(e,t,n){t.isScene!==!0&&(t=Fe);let r=q.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Je.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=We.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ht(e,s),d}else s.uniforms=Je.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=Je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),Ht(e,s),r.needsLights=Kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=jt(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Nt(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Mt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Pt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=$n.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ht(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Wt(e,t,n,r,i){t.isScene!==!0&&(t=Fe),J.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=B===null?I.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:be.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=We.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=q.get(r),y=M.state.lights;if(Ae===!0&&(je===!0||e!==pe)){let t=e===pe&&r.id===fe;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===jt(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Nt(r,t,i,s,h):Mt(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(K.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){K.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(G,`projectionMatrix`,e.projectionMatrix),E.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(G,Ne.setFromMatrixPosition(e.matrixWorld)),Be.logarithmicDepthBuffer&&E.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(G,`sunShadowMap`,y.state.sunShadowMap,J),y.state.directionalShadowMap.length>0&&E.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,J),y.state.spotShadowMap.length>0&&E.setValue(G,`spotShadowMap`,y.state.spotShadowMap,J),y.state.pointShadowMap.length>0&&E.setValue(G,`pointShadowMap`,y.state.pointShadowMap,J)),i.isSkinnedMesh){E.setOptional(G,i,`bindMatrix`),E.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(G,`boneTexture`,e.boneTexture,J))}i.isBatchedMesh&&(E.setOptional(G,i,`batchingTexture`),E.setValue(G,`batchingTexture`,i._matricesTexture,J),E.setOptional(G,i,`batchingIdTexture`),E.setValue(G,`batchingIdTexture`,i._indirectTexture,J),E.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(G,`batchingColorTexture`,i._colorsTexture,J));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=gi()),w){if(E.setValue(G,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Gt(D,T),a&&r.fog===!0&&Ye.refreshFogUniforms(D,a),Ye.refreshMaterialUniforms(D,r,Se,xe,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ie,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}$n.upload(G,Pt(v),D,J)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&($n.upload(G,Pt(v),D,J),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(G,`center`,i.center),E.setValue(G,`modelViewMatrix`,i.modelViewMatrix),E.setValue(G,`normalMatrix`,i.normalMatrix),E.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function Gt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){B=e,ue=t,z=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,K.viewport(me),K.scissor(he),K.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)J.setupRenderTarget(e);else if(o.__hasExternalTextures)J.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);J.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&J.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(Te).multiplyScalar(Se).floor(),he.copy(W).multiplyScalar(Se).floor(),ge=Ee;if(n!==0&&(r=ce),K.bindFramebuffer(G.FRAMEBUFFER,r)&&K.drawBuffers(e,r),K.viewport(me),K.scissor(he),K.setScissorTest(ge),i){let r=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=q.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function qt(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Be.textureFormatReadable(e.format),t.__typeReadable=Be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,a,o,s,c=0){if(!(e&&e.isWebGLRenderTarget)){i(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let l=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s],Array.isArray(l)&&(l=l[0])),l){K.bindFramebuffer(G.FRAMEBUFFER,l);try{let s=e.textures[c],l=s.format,u=s.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+c);let d=qt(s);if(d.__formatReadable===!1){i(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){i(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-a&&G.readPixels(t,n,r,a,it.convert(l),it.convert(u),o)}finally{let e=B===null?null:q.get(B).__webglFramebuffer;K.bindFramebuffer(G.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){K.bindFramebuffer(G.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=qt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let p=B===null?null:q.get(B).__webglFramebuffer;K.bindFramebuffer(G.FRAMEBUFFER,p);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await x(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(f),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;J.setTexture2D(e,0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),K.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(J.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(J.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(J.setTexture2D(t,0),v=G.TEXTURE_2D),K.activeTexture(G.TEXTURE0),K.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),K.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),K.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=K.getParameter(G.UNPACK_ROW_LENGTH),b=K.getParameter(G.UNPACK_IMAGE_HEIGHT),x=K.getParameter(G.UNPACK_SKIP_PIXELS),S=K.getParameter(G.UNPACK_SKIP_ROWS),C=K.getParameter(G.UNPACK_SKIP_IMAGES);K.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),K.pixelStorei(G.UNPACK_SKIP_PIXELS,l),K.pixelStorei(G.UNPACK_SKIP_ROWS,u),K.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);K.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);K.bindFramebuffer(G.READ_FRAMEBUFFER,R),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);K.pixelStorei(G.UNPACK_ROW_LENGTH,y),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),K.pixelStorei(G.UNPACK_SKIP_PIXELS,x),K.pixelStorei(G.UNPACK_SKIP_ROWS,S),K.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),K.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&J.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?J.setTextureCube(e,0):e.isData3DTexture?J.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?J.setTexture2DArray(e,0):J.setTexture2D(e,0),K.unbindTexture()},this.resetState=function(){ue=0,z=0,B=null,K.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ne}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=be._getDrawingBufferColorSpace(e),t.unpackColorSpace=be._getUnpackColorSpace()}},vi=new URL(`fascia-bvn17C12.bin`,import.meta.url).href,yi=new URL(`features-U6rLF67g.bin`,import.meta.url).href,bi=new URL(`lymph-t5L3UJtv.bin`,import.meta.url).href,xi=new URL(`muscles-BMiijIOp.bin`,import.meta.url).href,Si=new URL(`organs-BB7pUh0d.bin`,import.meta.url).href,Ci=new URL(`skeleton-DtM5b-8G.bin`,import.meta.url).href,wi=new URL(`vessels-Cqds3_EK.bin`,import.meta.url).href,Ti=new URL(`nerves-CzId0I4i.bin`,import.meta.url).href,Ei=new URL(`sen-BEq3FtkJ.bin`,import.meta.url).href,Z={baize:`#2a6258`,baizeDeep:`#133029`,bone:15722710,boneLoose:16182742,brass:14263361,fit:10217396,ghost:13626077,muscle:11619139,tendon:15459279,origin:14705743,insertion:5214161,withIt:15901242,againstIt:8228850,mucosa:15233151},Di={relaxed:{label:`Relaxed`,blurb:`Drop a bone anywhere near its place and it sets.`,posK:1,posMin:.015,posMax:.09,depth:{k:3,min:.12},feedback:!0},standard:{label:`Standard`,blurb:`A bone has to be dropped close to its place.`,posK:.6,posMin:.01,posMax:.05,depth:{k:2,min:.08},feedback:!0},expert:{label:`Expert`,blurb:`A tight fit, judged in all three dimensions, and no clues while you work.`,posK:.35,posMin:.006,posMax:.025,depth:null,feedback:!1}},Oi={mode:`standard`,names:!0,haptics:!0,sex:`male`},ki=[`male`,`female`],Ai={male:{label:`Male`,blurb:`The skeleton, muscles and organs of a man.`},female:{label:`Female`,blurb:`The same skeleton with a woman's hip bones, sacrum and coccyx, the muscles on them, her outline, and her bladder and reproductive organs.`}},ji=2600,Mi={note:`One entry per kind of bone (left and right share one). 'about' is written for this app from the linked English Wikipedia article; it is not quoted from it. 'wiki' is the article path, with a #section where one fits better: https://en.wikipedia.org/wiki/<wiki>. Check the links with: npm run links`,bones:JSON.parse(`{"frontal":{"about":"The forehead bone. It also forms the roofs of both eye sockets, and it holds the frontal sinuses, the air spaces just above the eyebrows.","wiki":"Frontal_bone"},"parietal":{"about":"One of the two curved, roughly square plates that make the roof and upper sides of the skull. The pair meet along the top of the head at the sagittal suture.","wiki":"Parietal_bone"},"occipital":{"about":"The back and base of the skull. The spinal cord passes through its large opening, the foramen magnum, and the two knobs beside that opening rest on the atlas.","wiki":"Occipital_bone"},"temporal":{"about":"Forms the side and part of the base of the skull, under the temple. It houses the middle and inner ear, carries the mastoid process behind the ear, and holds the socket of the jaw joint.","wiki":"Temporal_bone"},"sphenoid":{"about":"A winged bone set across the middle of the skull base, behind the eyes, that helps build both eye sockets. A saddle-shaped dip on top, the sella turcica, cradles the pituitary gland.","wiki":"Sphenoid_bone"},"ethmoid":{"about":"A light, spongy bone between the eye sockets, at the roof of the nose. Its name means sieve: the nerves for smell pass up through the holes in its cribriform plate.","wiki":"Ethmoid_bone"},"vomer":{"about":"A thin, flat bone named after a ploughshare. It stands in the midline and forms the lower part of the nasal septum, the wall between the two sides of the nose.","wiki":"Vomer"},"mandible":{"about":"The lower jaw, and the only bone of the skull that moves. It holds the lower teeth, its two halves are fused at the chin, and it hinges on the temporal bones just in front of the ears.","wiki":"Mandible"},"maxilla":{"about":"One half of the upper jaw; the two meet in the middle. It holds the upper teeth, forms the front of the hard palate and the floor of the eye socket, and contains the maxillary sinus.","wiki":"Maxilla"},"zygomatic":{"about":"The cheekbone. It gives the cheek its shape, forms part of the outer wall and floor of the eye socket, and joins the temporal bone to make the zygomatic arch.","wiki":"Zygomatic_bone"},"nasal":{"about":"One of two small oblong bones that meet side by side to form the bony bridge at the top of the nose. Below them, the nose is shaped by cartilage.","wiki":"Nasal_bone"},"lacrimal":{"about":"A thin, fragile bone no bigger than a fingernail, at the inner corner of the eye socket. A hollow in it holds the tear sac, which drains tears down into the nose.","wiki":"Lacrimal_bone"},"palatine":{"about":"An L-shaped bone at the back of the nose and mouth. Its flat lower plate forms the back of the hard palate, behind the maxilla, and its upright plate is part of the side wall of the nose.","wiki":"Palatine_bone"},"concha":{"about":"A thin, scroll-shaped bone along the side wall of the nose. Its moist lining warms, humidifies and cleans the air you breathe in. Unlike the two conchae above it, it is a bone of its own.","wiki":"Inferior_nasal_concha"},"malleus":{"about":"The hammer, first of the three tiny bones of the middle ear. Its handle is fixed to the eardrum, so it picks up sound vibrations and hands them on to the incus.","wiki":"Malleus"},"incus":{"about":"The anvil, the middle link of the three middle-ear bones. It passes vibrations from the malleus on to the stapes.","wiki":"Incus"},"stapes":{"about":"The stirrup. No bone in the body is smaller or lighter. Its footplate sits in the oval window and pushes sound vibrations into the fluid of the inner ear.","wiki":"Stapes"},"hyoid":{"about":"A horseshoe-shaped bone in the front of the neck, just above the voice box. It is the only bone that touches no other bone: muscles and ligaments hold it, and it anchors the tongue and helps you swallow.","wiki":"Hyoid_bone"},"c1":{"about":"The atlas, the top vertebra, named after the Titan who held up the heavens. It is a ring with no body; the skull rests on it, and it takes part in nodding and turning the head.","wiki":"Atlas_(anatomy)"},"c2":{"about":"The axis, the second vertebra. A peg called the dens rises from its body into the ring of the atlas, making the pivot the head turns on when you shake it.","wiki":"Axis_(anatomy)"},"c3":{"about":"A typical neck vertebra: small, with a hole in each side process for the vertebral artery and a short, forked spine. It sits about level with the hyoid bone.","wiki":"Cervical_vertebrae"},"c4":{"about":"A typical neck vertebra, with openings in its side processes for the vertebral artery. The common carotid artery usually divides in two at about this level.","wiki":"Cervical_vertebrae"},"c5":{"about":"A typical neck vertebra, small and broad, with a short forked spine. It lies about level with the thyroid cartilage, the Adam's apple.","wiki":"Cervical_vertebrae"},"c6":{"about":"The lowest typical neck vertebra. At its level the larynx becomes the trachea and the throat becomes the esophagus, and the carotid pulse can be pressed against its side process.","wiki":"Cervical_vertebrae"},"c7":{"about":"The vertebra prominens: its long spine is the bump you can feel at the base of the back of your neck. Occasionally it carries an extra rib, called a cervical rib.","wiki":"Cervical_vertebrae#Vertebra_prominens"},"t1":{"about":"The first thoracic vertebra. Its body still looks like a neck vertebra's, and each side has a full joint surface for the first rib and half of one for the second.","wiki":"Thoracic_vertebrae#First_thoracic_vertebra_(T1)"},"t2":{"about":"The second thoracic vertebra, a little larger than the first. Like most thoracic vertebrae, it meets ribs at joint surfaces on its body and on its side processes.","wiki":"Thoracic_vertebrae#Second_thoracic_vertebra_(T2)"},"t3":{"about":"A thoracic vertebra with a long spine that slants steeply down. It sits about level with the inner end of the ridge (the spine) of the shoulder blade.","wiki":"Thoracic_vertebrae#Third_thoracic_vertebra_(T3)"},"t4":{"about":"A typical thoracic vertebra. Together with T5 it lies level with the sternal angle, the ridge where the top section of the breastbone meets its body.","wiki":"Thoracic_vertebrae#Fourth_thoracic_vertebra_(T4)"},"t5":{"about":"A typical thoracic vertebra. The trachea usually splits into the two main bronchi, one for each lung, at about this level.","wiki":"Thoracic_vertebrae#Fifth_thoracic_vertebra_(T5)"},"t6":{"about":"A typical mid-back vertebra, with a heart-shaped body, a long spine pointing steeply down, and joint surfaces on both its body and its side processes for the ribs.","wiki":"Thoracic_vertebrae#Sixth_thoracic_vertebra_(T6)"},"t7":{"about":"A typical mid-back vertebra. It lies about level with the bottom tip of the shoulder blade, and its broad laminae overlap the ones below.","wiki":"Thoracic_vertebrae#Seventh_thoracic_vertebra_(T7)"},"t8":{"about":"A typical thoracic vertebra. Together with T9 it lies level with the xiphoid process, the small tip at the bottom of the breastbone.","wiki":"Thoracic_vertebrae#Eighth_thoracic_vertebra_(T8)"},"t9":{"about":"A lower thoracic vertebra. It may have no half joint surfaces on its lower edge, because each rib below it attaches to just one vertebra.","wiki":"Thoracic_vertebrae#Ninth_thoracic_vertebra_(T9)"},"t10":{"about":"A lower thoracic vertebra with one whole joint surface on each side for the tenth rib and none below it, since the ribs from here down each meet a single vertebra.","wiki":"Thoracic_vertebrae#Tenth_thoracic_vertebra_(T10)"},"t11":{"about":"A transitional vertebra whose body is shaped and sized almost like a lumbar one. Its rib joints sit on thick pedicles, and its side processes have none.","wiki":"Thoracic_vertebrae#Eleventh_thoracic_vertebra_(T11)"},"t12":{"about":"The last thoracic vertebra, built much like a lumbar one: its lower joint surfaces face outward, as in the lower back. It carries the twelfth rib, a floating rib.","wiki":"Thoracic_vertebrae#Twelfth_thoracic_vertebra_(T12)"},"l1":{"about":"The first lumbar vertebra. It lies at the level of the transpyloric plane, where the stomach empties into the intestine, and the spinal cord usually ends about here.","wiki":"Lumbar_vertebrae#First_and_fifth_lumbar_vertebrae"},"l2":{"about":"A lumbar vertebra. Lumbar vertebrae are the largest in the spine, with broad, heavy bodies and short, square spines, and they bear the weight of everything above them.","wiki":"Lumbar_vertebrae"},"l3":{"about":"The middle lumbar vertebra. Unlike a neck vertebra it has no holes in its side processes, and unlike a thoracic one it has no joint surfaces for ribs.","wiki":"Lumbar_vertebrae"},"l4":{"about":"A lower lumbar vertebra. The highest points of the hip bones' iliac crests line up with it, a landmark for counting vertebrae from the back.","wiki":"Lumbar_vertebrae"},"l5":{"about":"The lowest lumbar vertebra, deeper in front than behind where it rests on the sacrum. It is the commonest site of spondylolysis, a stress crack in the back of a vertebra.","wiki":"Lumbar_vertebrae#First_and_fifth_lumbar_vertebrae"},"sacrum":{"about":"Five vertebrae that fuse into one triangle between about ages 18 and 30, at the bottom of the spine. It wedges between the hip bones at the sacroiliac joints.","wiki":"Sacrum"},"coccyx":{"about":"The tailbone: three to five small vertebrae, separate or fused, at the very bottom of the spine. It is what remains of a tail, and pelvic muscles and ligaments attach to it.","wiki":"Coccyx"},"sternum":{"about":"The breastbone, a long, flat bone down the middle of the chest, in three parts: the manubrium, the body and the small xiphoid process. The top seven ribs join it through cartilage.","wiki":"Sternum"},"rib1":{"about":"The first rib: the shortest and most sharply curved rib, broad and flat. The subclavian artery and vein cross its upper surface on their way to the arm.","wiki":"Rib_cage#Ribs_and_vertebrae"},"rib2":{"about":"The second rib, much longer than the first but curved in a similar way. A rough patch on its outer surface anchors part of the serratus anterior muscle.","wiki":"Rib_cage#Ribs_and_vertebrae"},"rib3":{"about":"A true rib: its own strip of cartilage joins it directly to the sternum. It has the typical parts of a rib: a head, neck and tubercle at the spine, then a long, curved shaft.","wiki":"Rib_cage#Parts_of_rib"},"rib4":{"about":"A true rib, joined to the sternum by its own cartilage. At the back it meets the spine twice: its head between two vertebral bodies, its tubercle on a side process.","wiki":"Rib_cage#Parts_of_rib"},"rib5":{"about":"A true rib. Its head fits against two vertebrae at once, T4 and T5, and the groove under its shaft shelters a nerve, an artery and a vein.","wiki":"Rib_cage#Parts_of_rib"},"rib6":{"about":"A true rib in the middle of the cage, curving down and forward from the spine. Its own cartilage joins the lower part of the sternum's body.","wiki":"Rib_cage#Attachment"},"rib7":{"about":"The last true rib: the lowest whose own cartilage reaches the sternum, near where the body of the sternum meets the xiphoid process.","wiki":"Rib_cage#Attachment"},"rib8":{"about":"The first false rib. Its cartilage doesn't reach the sternum but joins the cartilage of the rib above, helping form the lower edge of the rib cage.","wiki":"Rib_cage#Attachment"},"rib9":{"about":"A false rib, linked to the sternum only through the cartilage above it. That springy connection lets the lower ribs swing out and up when you breathe in.","wiki":"Rib_cage#Attachment"},"rib10":{"about":"The last false rib. It attaches to the body of T10 alone, rather than between two vertebrae like the ribs above, and its cartilage joins the one above it.","wiki":"Rib_cage#Ribs_and_vertebrae"},"rib11":{"about":"A floating rib: attached only to the spine, with its tip ending free in the muscles of the side of the body. Its head has a single, fairly large joint surface.","wiki":"Rib_cage#Ribs_and_vertebrae"},"rib12":{"about":"The lowest rib and the shorter of the two floating ribs. It is attached only to T12 and ends free in the muscles at the back of the abdomen.","wiki":"Rib_cage#Ribs_and_vertebrae"},"clavicle":{"about":"The collarbone. Shaped like a shallow S, it braces the shoulder out from the breastbone, and it is the only long bone that lies horizontally. It breaks more often than any other bone.","wiki":"Clavicle"},"scapula":{"about":"The shoulder blade, a flat triangle on the upper back. Its shallow glenoid socket takes the head of the humerus, and its acromion forms the tip of the shoulder.","wiki":"Scapula"},"humerus":{"about":"The upper arm bone, from shoulder to elbow. Its rounded head fits the shoulder socket, and the tingle of hitting your funny bone comes from a nerve that runs behind its inner elbow knob.","wiki":"Humerus"},"radius":{"about":"The forearm bone on the thumb side. It rolls over the ulna when you turn your palm down and back up, and a break just above its wrist end is called a Colles' fracture.","wiki":"Radius_(bone)"},"ulna":{"about":"The forearm bone on the little-finger side, longer but slimmer than the radius. Its hooked upper end, the olecranon, is the point of the elbow.","wiki":"Ulna"},"scaphoid":{"about":"The biggest bone in the first row of the wrist, on the thumb side; you can feel it in the hollow at the base of the thumb. It is the wrist bone most often broken, and it can be slow to heal.","wiki":"Scaphoid_bone"},"lunate":{"about":"A crescent-shaped wrist bone in the middle of the first row, between the scaphoid and the triquetrum. It is the wrist bone that most often dislocates.","wiki":"Lunate_bone"},"triquetrum":{"about":"A pyramid-shaped wrist bone on the little-finger side of the first row. The pisiform sits on its front, and it is the second most often broken wrist bone.","wiki":"Triquetral_bone"},"pisiform":{"about":"A pea-shaped wrist bone that sits on the front of the triquetrum, inside the tendon of the flexor carpi ulnaris. It is the bump at the heel of the hand on the little-finger side.","wiki":"Pisiform_bone"},"trapezium":{"about":"The wrist bone at the base of the thumb. Its saddle-shaped joint with the thumb's metacarpal lets the thumb swing across the palm to meet the fingertips.","wiki":"Trapezium_(bone)"},"trapezoid":{"about":"The smallest bone in the second row of the wrist, a little wedge between the trapezium and the capitate. The index finger's metacarpal stands on it.","wiki":"Trapezoid_bone"},"capitate":{"about":"The largest wrist bone, in the centre of the wrist. Its rounded head nests in the scaphoid and lunate, and the middle finger's metacarpal stands on it.","wiki":"Capitate_bone"},"hamate":{"about":"A wedge-shaped wrist bone on the little-finger side, known by the hook that juts from its palm side. The ring and little finger metacarpals sit on it.","wiki":"Hamate_bone"},"mc1":{"about":"The thumb's metacarpal, short and thick. It meets the trapezium at a saddle-shaped joint, which gives the thumb its wide range of movement.","wiki":"First_metacarpal_bone"},"mc2":{"about":"The index finger's metacarpal, the longest of the five, with the biggest base. Its base fits against the trapezoid, with the trapezium and capitate on either side.","wiki":"Second_metacarpal_bone"},"mc3":{"about":"The middle finger's metacarpal, a little shorter than the index finger's. A small styloid process on its base reaches up behind the capitate.","wiki":"Third_metacarpal_bone"},"mc4":{"about":"The ring finger's metacarpal, shorter and slimmer than the middle finger's. Its small base meets both the hamate and the capitate.","wiki":"Fourth_metacarpal_bone"},"mc5":{"about":"The little finger's metacarpal, along the outer edge of the palm. A break through its neck, often from a punch, is called a boxer's fracture.","wiki":"Fifth_metacarpal_bone"},"thumb_proximal":{"about":"The thumb's first phalanx. The thumb has two phalanges instead of three, so this bone runs from the knuckle to the thumb's only other joint.","wiki":"Phalanx_bone#Bone_anatomy"},"thumb_distal":{"about":"The tip bone of the thumb. Its flared tip supports the nail and pad, and the tendon of the long thumb flexor pulls on its base when you pinch or grip.","wiki":"Phalanx_bone#Distal_phalanx"},"index_proximal":{"about":"The first and longest phalanx of the index finger. Its hollowed base takes the rounded head of the second metacarpal to form the knuckle.","wiki":"Phalanx_bone#Bone_anatomy"},"index_middle":{"about":"The middle phalanx of the index finger, between its two finger joints. Its base has a central ridge that fits the grooved head of the phalanx before it, making a hinge.","wiki":"Phalanx_bone#Bone_anatomy"},"index_distal":{"about":"The fingertip bone of the index finger. Its flat tip spreads into a tuft that supports the fingertip pad and the nail.","wiki":"Phalanx_bone#Distal_phalanx"},"middle_proximal":{"about":"The first phalanx of the middle finger, the longest finger. Like every proximal phalanx, its base forms the knuckle joint with the head of a metacarpal.","wiki":"Phalanx_bone#Bone_anatomy"},"middle_middle":{"about":"The middle phalanx of the middle finger. Rough ridges along its sides anchor the sheath that keeps the flexor tendons close to the bone.","wiki":"Phalanx_bone#Bone_anatomy"},"middle_distal":{"about":"The fingertip bone of the middle finger, smaller than the bones before it, with a broad tuft under the nail and pad.","wiki":"Phalanx_bone#Distal_phalanx"},"ring_proximal":{"about":"The first phalanx of the ring finger. Its base meets the head of the fourth metacarpal at the knuckle, and its head forms the finger's middle joint.","wiki":"Phalanx_bone#Bone_anatomy"},"ring_middle":{"about":"The middle phalanx of the ring finger, flat on the palm side and rounded on the back, linking the finger's two hinge joints.","wiki":"Phalanx_bone#Bone_anatomy"},"ring_distal":{"about":"The fingertip bone of the ring finger. A rough, horseshoe-shaped area on its palm side supports the fleshy pad of the fingertip.","wiki":"Phalanx_bone#Distal_phalanx"},"little_proximal":{"about":"The first phalanx of the little finger, joined to the fifth metacarpal at the knuckle. It is the longest of the little finger's three bones.","wiki":"Phalanx_bone#Bone_anatomy"},"little_middle":{"about":"The middle phalanx of the little finger. Its base has two shallow hollows with a ridge between them that fit the head of the bone before it.","wiki":"Phalanx_bone#Bone_anatomy"},"little_distal":{"about":"The fingertip bone of the little finger: a tiny bone whose flattened tip supports the nail and the fingertip pad.","wiki":"Phalanx_bone#Distal_phalanx"},"hip":{"about":"Three bones, the ilium, ischium and pubis, fused into one by the end of puberty. Its deep cup, the acetabulum, holds the head of the femur, and with the sacrum the two hip bones form the pelvis.","wiki":"Hip_bone"},"femur":{"about":"The thigh bone, the longest and thickest bone in the body. Its ball-shaped head fits the hip socket, and its lower end forms the knee with the tibia and the kneecap.","wiki":"Femur"},"patella":{"about":"The kneecap, the largest sesamoid bone in the body, set in the tendon of the quadriceps. It shields the front of the knee and gives the thigh muscles more leverage to straighten the leg.","wiki":"Patella"},"tibia":{"about":"The shinbone: the larger, weight-bearing bone of the lower leg and the second-largest bone in the body. The knob on the inside of the ankle, the medial malleolus, is its lower end.","wiki":"Tibia"},"fibula":{"about":"The slender bone on the outer side of the lower leg. It carries almost none of the body's weight, but it anchors muscles and forms the knob on the outside of the ankle.","wiki":"Fibula"},"talus":{"about":"The ankle bone. It carries the whole weight of the body from the leg to the foot, sitting between the tibia and fibula above and the heel bone below. No muscles attach to it.","wiki":"Talus_bone"},"calcaneus":{"about":"The heel bone, the largest bone of the foot. The Achilles tendon attaches to its back, and it takes the first impact of each step when you walk.","wiki":"Calcaneus"},"navicular":{"about":"A boat-shaped bone on the inner side of the foot, between the talus and the three cuneiforms. The tibialis posterior tendon attaches to it and helps hold up the arch.","wiki":"Navicular_bone"},"cuboid":{"about":"A cube-like bone on the outer side of the foot, in front of the heel bone. The fourth and fifth metatarsals sit on it, and a groove underneath carries the fibularis longus tendon.","wiki":"Cuboid_bone"},"cuneiform_med":{"about":"The largest of the three wedge-shaped cuneiforms, on the inner side of the foot behind the big toe's metatarsal. The tibialis anterior and fibularis longus tendons attach to it.","wiki":"Cuneiform_bones#Structure"},"cuneiform_int":{"about":"The smallest cuneiform, a wedge with its thin edge pointing down, set between the other two. The base of the second metatarsal sits in front of it, locked in among all three.","wiki":"Cuneiform_bones#Structure"},"cuneiform_lat":{"about":"The middle-sized cuneiform, a wedge with its broad side up, between the intermediate cuneiform and the cuboid. The third metatarsal sits in front of it.","wiki":"Cuneiform_bones#Structure"},"mt1":{"about":"The big toe's metatarsal: the shortest of the five, yet much the thickest and strongest. Two small sesamoid bones, not counted among the 206, glide in grooves under its head.","wiki":"First_metatarsal_bone"},"mt2":{"about":"The longest metatarsal. Its base reaches back into a slot formed by the three cuneiforms, which holds it firmly in place.","wiki":"Second_metatarsal_bone"},"mt3":{"about":"The third metatarsal, second in length only to the second. Its base meets the lateral cuneiform, and its head carries the third toe.","wiki":"Third_metatarsal_bone"},"mt4":{"about":"The fourth metatarsal, a little smaller than the third. Its base meets the cuboid, and its head carries the fourth toe.","wiki":"Fourth_metatarsal_bone"},"mt5":{"about":"The little toe's metatarsal, along the outer edge of the foot. The bump on its base, the tuberosity, anchors the fibularis brevis tendon; a break a little further along is called a Jones fracture.","wiki":"Fifth_metatarsal_bone"},"bigtoe_proximal":{"about":"The big toe's first phalanx, short and stout. Like the thumb, the big toe has only two phalanges, so this bone runs from the ball of the foot to the toe's one joint.","wiki":"Phalanx_bone#Bone_anatomy"},"bigtoe_distal":{"about":"The tip bone of the big toe: broad, flat and much bigger than the tips of the other toes. It carries the toenail.","wiki":"Phalanx_bone#Bone_anatomy"},"toe2_proximal":{"about":"The first phalanx of the second toe. Toe phalanges are far shorter than finger ones, and the proximal ones are squeezed narrow from side to side.","wiki":"Phalanx_bone#Bone_anatomy"},"toe2_middle":{"about":"The middle phalanx of the second toe: very small and short, but a little broader than the bone before it.","wiki":"Phalanx_bone#Bone_anatomy"},"toe2_distal":{"about":"The tip bone of the second toe, flattened at the end where it carries the toenail.","wiki":"Phalanx_bone#Bone_anatomy"},"toe3_proximal":{"about":"The first phalanx of the third toe. Its base cups the head of the third metatarsal at the ball of the foot.","wiki":"Phalanx_bone#Bone_anatomy"},"toe3_middle":{"about":"The middle phalanx of the third toe, a short, stubby bone between the toe's two small joints.","wiki":"Phalanx_bone#Bone_anatomy"},"toe3_distal":{"about":"The tip bone of the third toe, a tiny bone that carries the toenail.","wiki":"Phalanx_bone#Bone_anatomy"},"toe4_proximal":{"about":"The first phalanx of the fourth toe, joined to the fourth metatarsal at the ball of the foot.","wiki":"Phalanx_bone#Bone_anatomy"},"toe4_middle":{"about":"The middle phalanx of the fourth toe: small and short, but broader than the phalanx behind it.","wiki":"Phalanx_bone#Bone_anatomy"},"toe4_distal":{"about":"The tip bone of the fourth toe, flattened where it supports the toenail.","wiki":"Phalanx_bone#Bone_anatomy"},"toe5_proximal":{"about":"The first phalanx of the little toe, joined to the fifth metatarsal at the outer edge of the ball of the foot.","wiki":"Phalanx_bone#Bone_anatomy"},"toe5_middle":{"about":"The middle phalanx of the little toe, a tiny bone. In many people it is fused with the tip bone into one.","wiki":"Phalanx_bone#Bone_anatomy"},"toe5_distal":{"about":"The tip bone of the little toe, one of the smallest bones in the foot. It is often fused with the middle phalanx.","wiki":"Phalanx_bone#Bone_anatomy"}}`)},Ni=`https://en.wikipedia.org/wiki/`;function Pi(e){let t=Mi.bones[e.replace(/_[LR]$/,``)];if(!t)return null;let[n,r]=t.wiki.split(`#`),i=e=>e.replace(/_/g,` `);return{about:t.about,url:Ni+t.wiki,title:r?`${i(n)}: ${i(r)}`:i(n)}}function Fi(e){return`${Math.max(1,Math.round(e))} mm`}function Ii(e){let t=Math.max(1,Math.round(e/6e4));return t<60?`${t} min`:`${Math.floor(t/60)} h ${t%60} min`}var Li=e=>e.charAt(0).toLowerCase()+e.slice(1),Ri=e=>e.charAt(0).toUpperCase()+e.slice(1),zi=e=>Ri(e.replace(/^the /,``)),Bi={note:`One entry per kind of muscle (left and right share one). 'about' is written for this app; it says what the muscle does (its attachments are listed in the panel above it) and is not quoted from the linked article. 'actions' lists its movements in anatomical terms. 'moves' has one entry per action: the movement the skeleton is shown making for it (an id from src/movements.js, with ':same' or ':opposite' after one of the midline that goes to a side: toward the muscle's own side or away from it), a list where the action names several, or null where it moves no bone. 'synergists' are the muscles that help it and 'antagonists' those that oppose it: a list, or lists by what they help or oppose it in, or a sentence where a list would mislead. An item is a kind of muscle by its id ("brachialis"), an id with a note after a colon and a space ("deltoid: back fibres"), or other words shown as they are, for a muscle the game does not have ("Tensor fasciae latae") or the same muscle on the other side. 'wiki' is the English Wikipedia article path, with a #section where one fits better: https://en.wikipedia.org/wiki/<wiki>. Check the entries and the links with: npm run links. 'heads' lists a muscle's heads, parts or bellies, each with a short note; a head's name matches the head of the muscle's ends, and 'part' names the source mesh a head was modelled as.`,muscles:JSON.parse(`{"masseter":{"about":"The main chewing muscle: thick and square, it bulges at the angle of the jaw when you clench your teeth, and closes the jaw with great force.","actions":["Elevates the mandible, closing the jaw","Its superficial part helps protrude the mandible"],"moves":["jaw.elevation",null],"synergists":{"closing the jaw":["temporalis","medial_pterygoid"],"protrusion":["lateral_pterygoid","medial_pterygoid"]},"antagonists":{"closing the jaw":["lateral_pterygoid","digastric","mylohyoid","geniohyoid"],"protrusion":["temporalis: back fibres"]},"wiki":"Masseter_muscle","heads":[{"name":"superficial part","note":"The larger, outer layer, running down and back from the front of the zygomatic arch to the angle of the jaw.","part":"Superficial part of masseter"},{"name":"deep part","note":"A smaller inner layer from the back of the arch, running almost straight down to the upper ramus.","part":"Deep part of masseter"}],"nerve":["Masseteric nerve, of the mandibular nerve (V3), trigeminal motor nucleus"]},"temporalis":{"about":"A fan-shaped muscle filling the temple. It closes the jaw, and its back fibres pull the jaw backward; you can feel it tighten above the ear when you bite.","actions":["Elevates the mandible, closing the jaw","Its back fibres retract the mandible, pulling the jaw back"],"moves":["jaw.elevation","jaw.retraction"],"synergists":{"closing the jaw":["masseter","medial_pterygoid"],"retraction":["masseter: deep part","digastric","geniohyoid"]},"antagonists":{"closing the jaw":["lateral_pterygoid","digastric","mylohyoid","geniohyoid"],"retraction":["lateral_pterygoid","medial_pterygoid","masseter: superficial part"]},"wiki":"Temporalis_muscle","nerve":["Deep temporal nerves, of the mandibular nerve (V3), trigeminal motor nucleus"]},"medial_pterygoid":{"about":"A thick muscle on the inner side of the jaw, mirroring the masseter outside it. It helps close the jaw and moves it from side to side when you grind food.","actions":["Elevates the mandible, closing the jaw","Helps protrude the mandible","One side alone swings the jaw toward the opposite side, for grinding"],"moves":["jaw.elevation","jaw.protrusion","jaw.swing:opposite"],"synergists":{"closing the jaw":["masseter","temporalis"],"protrusion and grinding":["lateral_pterygoid","masseter: superficial part"]},"antagonists":{"closing the jaw":["lateral_pterygoid","digastric","mylohyoid","geniohyoid"],"protrusion":["temporalis: back fibres"]},"wiki":"Medial_pterygoid_muscle","heads":[{"name":"deep head","note":"The larger head, from the medial surface of the lateral pterygoid plate."},{"name":"superficial head","note":"A small slip from the maxillary tuberosity."}],"nerve":["Nerve to medial pterygoid, of the mandibular nerve (V3), trigeminal motor nucleus"]},"lateral_pterygoid":{"about":"A short, two-headed muscle running forward from the jaw joint. It pulls the jaw forward and opens the mouth; one side at a time, it swings the jaw sideways.","actions":["Protrudes the mandible, pulling its head and the joint's disc forward","So helps open the jaw","One side alone swings the jaw toward the opposite side, for grinding"],"moves":["jaw.protrusion","jaw.depression","jaw.swing:opposite"],"synergists":{"protrusion and grinding":["medial_pterygoid","masseter: superficial part"],"opening the jaw":["digastric","mylohyoid","geniohyoid"]},"antagonists":{"protrusion":["temporalis: back fibres"],"opening the jaw":["masseter","temporalis","medial_pterygoid"]},"wiki":"Lateral_pterygoid_muscle","heads":[{"name":"upper head","note":"Also called the superior head. It arises from the greater wing of the sphenoid and pulls on the disc of the jaw joint."},{"name":"lower head","note":"Also called the inferior head. It arises from the lateral pterygoid plate and draws the jaw forward."}],"nerve":["Nerve to lateral pterygoid, of the mandibular nerve (V3), trigeminal motor nucleus"]},"digastric":{"about":"Two bellies joined by a tendon that slides through a sling on the hyoid bone. It opens the jaw, and lifts the hyoid when you swallow.","actions":["Depresses the mandible, opening the jaw, when the hyoid is held steady","Elevates the hyoid in swallowing when the jaw is held"],"moves":["jaw.depression","hyoid.elevation"],"synergists":{"opening the jaw":["lateral_pterygoid","mylohyoid","geniohyoid"],"raising the hyoid":["stylohyoid","mylohyoid","geniohyoid"]},"antagonists":{"opening the jaw":["masseter","temporalis","medial_pterygoid"],"raising the hyoid":["sternohyoid","omohyoid","thyrohyoid"]},"wiki":"Digastric_muscle","heads":[{"name":"anterior belly","note":"From the digastric fossa, behind the chin."},{"name":"posterior belly","note":"From the mastoid notch, longer than the anterior belly. The two meet at the intermediate tendon, held to the hyoid by a sling."}],"nerve":["Front belly: nerve to mylohyoid (V3), trigeminal motor nucleus","Back belly: facial nerve (VII), facial motor nucleus"]},"mylohyoid":{"about":"The thin sheet that forms the floor of the mouth, slung between the two sides of the jaw. It lifts the floor of the mouth and the tongue as you swallow.","actions":["Elevates the floor of the mouth and the hyoid in swallowing and speech","Helps depress the mandible when the hyoid is held steady"],"moves":["hyoid.elevation","jaw.depression"],"synergists":{"raising the hyoid":["digastric","stylohyoid","geniohyoid"],"opening the jaw":["lateral_pterygoid","digastric","geniohyoid"]},"antagonists":{"raising the hyoid":["sternohyoid","omohyoid","thyrohyoid"],"opening the jaw":["masseter","temporalis","medial_pterygoid"]},"wiki":"Mylohyoid_muscle","nerve":["Nerve to mylohyoid (V3), trigeminal motor nucleus"]},"geniohyoid":{"about":"A narrow strap just above the mylohyoid, from the inside of the chin to the hyoid bone. It draws the hyoid forward and up, widening the throat for swallowing.","actions":["Draws the hyoid up and forward in swallowing","Helps depress the mandible when the hyoid is held steady"],"moves":["hyoid.elevation_forward","jaw.depression"],"synergists":{"raising the hyoid":["digastric","stylohyoid","mylohyoid"],"opening the jaw":["lateral_pterygoid","digastric","mylohyoid"]},"antagonists":{"raising the hyoid":["sternohyoid","omohyoid","thyrohyoid"],"opening the jaw":["masseter","temporalis","medial_pterygoid"]},"wiki":"Geniohyoid_muscle","nerve":["C1, carried by the hypoglossal nerve, C1"]},"stylohyoid":{"about":"A slender muscle from the styloid process below the ear to the hyoid bone. It draws the hyoid up and back as swallowing begins.","actions":["Draws the hyoid up and back in swallowing"],"moves":["hyoid.elevation_back"],"synergists":["digastric","mylohyoid","geniohyoid"],"antagonists":["sternohyoid","omohyoid","thyrohyoid"],"wiki":"Stylohyoid_muscle","nerve":["Facial nerve (VII), facial motor nucleus"]},"sternohyoid":{"about":"A thin strap down the front of the neck, one of the infrahyoid or strap muscles. It pulls the hyoid bone back down after swallowing.","actions":["Depresses the hyoid after swallowing","Steadies the hyoid so the muscles above it can open the jaw"],"moves":["hyoid.depression",null],"synergists":["omohyoid","thyrohyoid","sternothyroid"],"antagonists":["digastric","stylohyoid","mylohyoid","geniohyoid"],"wiki":"Sternohyoid_muscle","nerve":["Ansa cervicalis, C1–C3"]},"sternothyroid":{"about":"A strap muscle lying beneath the sternohyoid. It pulls the larynx down, after it rises in swallowing or when you sing a low note.","actions":["Depresses the larynx (the thyroid cartilage) after swallowing"],"moves":["larynx.depression"],"synergists":["sternohyoid","omohyoid"],"antagonists":["thyrohyoid","digastric","stylohyoid","mylohyoid","geniohyoid"],"wiki":"Sternothyroid_muscle","nerve":["Ansa cervicalis, C1–C3"]},"thyrohyoid":{"about":"A short strap continuing the sternothyroid upward. It lowers the hyoid bone, or lifts the larynx toward it when the hyoid is held still.","actions":["Depresses the hyoid","Elevates the larynx toward the hyoid when the hyoid is held steady"],"moves":["hyoid.depression","larynx.elevation"],"synergists":{"lowering the hyoid":["sternohyoid","omohyoid"],"raising the larynx":["digastric","stylohyoid","mylohyoid","geniohyoid"]},"antagonists":{"lowering the hyoid":["digastric","stylohyoid","mylohyoid","geniohyoid"],"raising the larynx":["sternothyroid"]},"wiki":"Thyrohyoid_muscle","nerve":["C1, carried by the hypoglossal nerve, C1"]},"omohyoid":{"about":"A long strap with two bellies that crosses the neck from the shoulder blade to the hyoid, its middle tendon held down by a sling of fascia. It lowers the hyoid.","actions":["Depresses the hyoid and steadies it","Tightens the deep fascia of the neck"],"moves":["hyoid.depression",null],"synergists":["sternohyoid","thyrohyoid","sternothyroid"],"antagonists":["digastric","stylohyoid","mylohyoid","geniohyoid"],"wiki":"Omohyoid_muscle","heads":[{"name":"inferior belly","note":"From the superior border of the scapula, crossing the lower neck beneath the sternocleidomastoid."},{"name":"superior belly","note":"Runs up from the intermediate tendon to the body of the hyoid."}],"nerve":["Ansa cervicalis, C1–C3"]},"sternocleidomastoid":{"about":"The cord down the side of the neck. One alone turns the face to the other side and tilts the head to its own; the two together bend the neck forward.","actions":["One side: rotates the head, turning the face to the opposite side, and bends the neck to its own side","Both sides: flex the neck, drawing the head forward","Raises the sternum and clavicle in deep breathing in"],"moves":[["neck.rotation:opposite","neck.lateral:same"],"neck.flexion","ribs.elevation"],"synergists":{"flexing the neck":["longus_colli","longus_capitis","scalenus_anterior"],"bending the neck sideways":["scalenus_medius","splenius_capitis","levator_scapulae"],"turning the head":["Splenius capitis of the other side","Obliquus capitis inferior of the other side"],"deep breathing in":["scalenus_anterior","scalenus_medius","scalenus_posterior"]},"antagonists":{"flexing the neck":["semispinalis_capitis","splenius_capitis","trapezius: upper fibres"],"turning the head":["Sternocleidomastoid of the other side","splenius_capitis"]},"wiki":"Sternocleidomastoid_muscle","heads":[{"name":"sternal head","note":"A rounded tendon from the front of the manubrium."},{"name":"clavicular head","note":"A flat band from the medial third of the clavicle. The heads part low in the neck, leaving a small gap between them."}],"nerve":["Accessory nerve (XI), spinal accessory nucleus, C1–C5; feeling from C2–C3"]},"scalenus_anterior":{"about":"One of the scalene muscles at the side of the neck. It lifts the first rib in deep breathing and bends the neck to its side.","actions":["Elevates the first rib in breathing in","With the ribs fixed: flexes the neck and bends it to its own side"],"moves":["ribs.elevation",["neck.flexion","neck.lateral:same"]],"synergists":{"raising the ribs":["scalenus_medius","scalenus_posterior","external_intercostals","sternocleidomastoid"],"flexing the neck":["longus_colli","sternocleidomastoid"]},"antagonists":{"raising the ribs":["internal_intercostals","innermost_intercostals","transversus_thoracis"],"flexing the neck":["splenius_cervicis","semispinalis_cervicis","longissimus_cervicis"]},"wiki":"Scalene_muscles#Anterior_scalene","nerve":["Anterior rami of the cervical nerves, C4–C6"]},"scalenus_medius":{"about":"The largest and longest of the scalenes, behind the anterior scalene. It lifts the first rib in deep breathing and bends the neck to its side.","actions":["Elevates the first rib in breathing in","With the ribs fixed: bends the neck to its own side"],"moves":["ribs.elevation","neck.lateral:same"],"synergists":{"raising the ribs":["scalenus_anterior","scalenus_posterior","external_intercostals"],"bending the neck sideways":["scalenus_anterior","scalenus_posterior","sternocleidomastoid","levator_scapulae"]},"antagonists":{"raising the ribs":["internal_intercostals","innermost_intercostals","transversus_thoracis"],"bending the neck sideways":["The scalenes of the other side"]},"wiki":"Scalene_muscles#Middle_scalene","nerve":["Anterior rami of the cervical nerves, C3–C8"]},"scalenus_posterior":{"about":"The smallest and deepest scalene, and the only one that reaches the second rib. It lifts that rib in deep breathing and bends the neck to its side.","actions":["Elevates the second rib in breathing in","With the ribs fixed: bends the neck to its own side"],"moves":["ribs.elevation","neck.lateral:same"],"synergists":{"raising the ribs":["scalenus_anterior","scalenus_medius","external_intercostals"],"bending the neck sideways":["scalenus_anterior","scalenus_medius","levator_scapulae"]},"antagonists":{"raising the ribs":["internal_intercostals","innermost_intercostals","transversus_thoracis"],"bending the neck sideways":["The scalenes of the other side"]},"wiki":"Scalene_muscles#Posterior_scalene","nerve":["Anterior rami of the cervical nerves, C6–C8"]},"longus_colli":{"about":"A muscle lying on the front of the spine in the neck and upper chest. It bends the neck forward and holds it steady.","actions":["Flexes the neck","One side: helps bend the neck to its own side and rotate it"],"moves":["neck.flexion","neck.lateral:same"],"synergists":["longus_capitis","sternocleidomastoid","scalenus_anterior"],"antagonists":["splenius_cervicis","semispinalis_cervicis","longissimus_cervicis"],"wiki":"Longus_colli_muscle","heads":[{"name":"superior oblique part","note":"Runs up and in from the transverse processes of C3 to C5 to the anterior arch of the atlas.","part":"Superior oblique part of left longus colli"},{"name":"vertical part","note":"Runs from the bodies of the upper thoracic and lower cervical vertebrae to the bodies of C2 to C4.","part":"Vertical intermediate part of left longus colli"},{"name":"inferior oblique part","note":"Runs up and out from the bodies of T1 to T3 to the transverse processes of C5 and C6.","part":"Inferior oblique part of left longus colli"}],"nerve":["Anterior rami of the cervical nerves, C2–C6"]},"longus_capitis":{"about":"A muscle on the front of the upper neck vertebrae that reaches the base of the skull. It bends the head and neck forward.","actions":["Flexes the head and upper neck, as in nodding"],"moves":["head.flexion"],"synergists":["rectus_capitis_anterior","longus_colli","sternocleidomastoid"],"antagonists":["rectus_capitis_posterior_major","rectus_capitis_posterior_minor","obliquus_capitis_superior","semispinalis_capitis","splenius_capitis"],"wiki":"Longus_capitis_muscle","nerve":["Anterior rami of the cervical nerves, C1–C3"]},"rectus_capitis_anterior":{"about":"A short muscle between the front of the atlas and the base of the skull. It nods the head forward at the joint between skull and spine.","actions":["Flexes the head at the atlanto-occipital joint, as in nodding","Steadies that joint"],"moves":["head.flexion",null],"synergists":["longus_capitis","rectus_capitis_lateralis"],"antagonists":["rectus_capitis_posterior_major","rectus_capitis_posterior_minor","obliquus_capitis_superior"],"wiki":"Rectus_capitis_anterior_muscle","nerve":["Anterior rami of C1 and C2, C1–C2"]},"rectus_capitis_lateralis":{"about":"A small muscle from the side of the atlas to the base of the skull. It tilts the head toward its own shoulder.","actions":["Bends the head to its own side at the atlanto-occipital joint","Steadies that joint"],"moves":["head.lateral:same",null],"synergists":["obliquus_capitis_superior","rectus_capitis_anterior"],"antagonists":["Rectus capitis lateralis of the other side"],"wiki":"Rectus_capitis_lateralis_muscle","nerve":["Anterior rami of C1 and C2, C1–C2"]},"rectus_capitis_posterior_major":{"about":"One of the small suboccipital muscles under the back of the skull. It tips the head back and turns the face to its own side.","actions":["Extends the head","Rotates it, turning the face to its own side"],"moves":["head.extension","head.rotation:same"],"synergists":{"extending the head":["rectus_capitis_posterior_minor","obliquus_capitis_superior","semispinalis_capitis"],"turning the head":["obliquus_capitis_inferior","splenius_capitis"]},"antagonists":{"extending the head":["rectus_capitis_anterior","longus_capitis"],"turning the head":["sternocleidomastoid"]},"wiki":"Rectus_capitis_posterior_major_muscle","nerve":["Suboccipital nerve (posterior ramus of C1), C1"]},"rectus_capitis_posterior_minor":{"about":"The smallest suboccipital muscle, from the back of the atlas to the skull. It helps tip the head back and keeps the joint below the skull steady.","actions":["Extends the head at the atlanto-occipital joint","Senses the position of the head"],"moves":["head.extension",null],"synergists":["rectus_capitis_posterior_major","obliquus_capitis_superior","semispinalis_capitis"],"antagonists":["rectus_capitis_anterior","longus_capitis"],"wiki":"Rectus_capitis_posterior_minor_muscle","nerve":["Suboccipital nerve (posterior ramus of C1), C1"]},"obliquus_capitis_superior":{"about":"A suboccipital muscle running up and back from the atlas to the skull. It tips the head back and to its own side.","actions":["Extends the head","Bends it to its own side"],"moves":["head.extension","head.lateral:same"],"synergists":{"extending the head":["rectus_capitis_posterior_major","rectus_capitis_posterior_minor"],"bending the head sideways":["rectus_capitis_lateralis"]},"antagonists":{"extending the head":["rectus_capitis_anterior","longus_capitis"],"bending the head sideways":["Obliquus capitis superior of the other side"]},"wiki":"Obliquus_capitis_superior_muscle","nerve":["Suboccipital nerve (posterior ramus of C1), C1"]},"obliquus_capitis_inferior":{"about":"The largest suboccipital muscle, and the only one that never reaches the skull: it joins the axis to the atlas, and turns the atlas, and with it the head, to its own side.","actions":["Rotates the atlas on the axis, turning the face to its own side"],"moves":["head.rotation:same"],"synergists":["rectus_capitis_posterior_major","splenius_capitis","Sternocleidomastoid of the other side"],"antagonists":["Obliquus capitis inferior of the other side","sternocleidomastoid"],"wiki":"Obliquus_capitis_inferior_muscle","nerve":["Suboccipital nerve (posterior ramus of C1), C1"]},"splenius_capitis":{"about":"A broad strap at the back of the neck, under the trapezius. The pair together tip the head back; one alone turns the face to its own side.","actions":["Both sides: extend the head and neck","One side: rotates the head, turning the face to its own side, and bends it to that side"],"moves":["neck.extension",["neck.rotation:same","neck.lateral:same"]],"synergists":{"extending the head":["semispinalis_capitis","longissimus_capitis","splenius_cervicis","trapezius: upper fibres"],"turning the head":["obliquus_capitis_inferior","rectus_capitis_posterior_major","Sternocleidomastoid of the other side"]},"antagonists":{"extending the head":["longus_capitis","rectus_capitis_anterior","sternocleidomastoid"],"turning the head":["sternocleidomastoid","Splenius capitis of the other side"]},"wiki":"Splenius_capitis_muscle","nerve":["Posterior rami of the middle cervical nerves, C3–C4"]},"splenius_cervicis":{"about":"A narrow strap below and beside the splenius capitis that pulls on the upper neck vertebrae. It straightens the neck and turns it to its own side.","actions":["Both sides: extend the neck","One side: bends the neck to its own side and rotates it to that side"],"moves":["neck.extension",["neck.lateral:same","neck.rotation:same"]],"synergists":{"extending the neck":["splenius_capitis","semispinalis_cervicis","longissimus_cervicis"],"turning the neck":["splenius_capitis","levator_scapulae"]},"antagonists":{"extending the neck":["longus_colli","sternocleidomastoid","scalenus_anterior"],"turning the neck":["Splenius cervicis of the other side","sternocleidomastoid"]},"wiki":"Splenius_cervicis_muscle","nerve":["Posterior rami of the lower cervical nerves, C5–C7"]},"trapezius":{"about":"The large, flat muscle of the upper back and neck. Its upper fibres shrug the shoulders, its middle fibres draw the shoulder blades together, and its lower fibres pull them down.","actions":["Upper fibres: elevate the scapula; with the scapula held, extend the head and neck and bend them to their own side","Middle fibres: retract the scapula, drawing it toward the spine","Lower fibres: depress the scapula","Upper and lower fibres together: rotate the scapula upward, so the arm can rise overhead"],"moves":[["scapula.elevation","neck.extension","neck.lateral:same"],"scapula.retraction","scapula.depression","scapula.upward_rotation"],"synergists":{"elevation":["levator_scapulae","rhomboid_major","rhomboid_minor"],"retraction":["rhomboid_major","rhomboid_minor"],"depression":["pectoralis_minor","latissimus_dorsi","serratus_anterior: lower fibres"],"upward rotation":["serratus_anterior"]},"antagonists":{"elevation":["pectoralis_minor","latissimus_dorsi","serratus_anterior: lower fibres"],"retraction":["serratus_anterior","pectoralis_minor","pectoralis_major"],"depression":["levator_scapulae","rhomboid_major","rhomboid_minor"],"upward rotation":["levator_scapulae","rhomboid_major","rhomboid_minor","pectoralis_minor"]},"wiki":"Trapezius","heads":[{"name":"upper part","note":"The descending part, from the skull and the nuchal ligament down to the clavicle. It lifts the shoulder blade, as in a shrug."},{"name":"middle part","note":"The transverse part, from C7 to T3 across to the acromion and the spine of the scapula. It draws the shoulder blades together."},{"name":"lower part","note":"The ascending part, from T4 to T12 up to the root of the spine of the scapula. It draws the shoulder blade down."}],"nerve":["Accessory nerve (XI), spinal accessory nucleus; feeling from C3–C4"]},"latissimus_dorsi":{"about":"The broadest muscle of the back, sweeping from the lower spine and pelvis to the upper arm. It pulls the arm down and back, as in a pull-up or a swimming stroke.","actions":["Extends the arm at the shoulder","Adducts it","Rotates it medially","With the arms fixed overhead: pulls the trunk up toward them, as in climbing"],"moves":["shoulder.extension","shoulder.adduction","shoulder.medial_rotation",null],"synergists":{"extension":["teres_major","deltoid: back fibres","triceps_brachii: long head"],"adduction":["pectoralis_major","teres_major","coracobrachialis"],"medial rotation":["subscapularis","pectoralis_major","teres_major"]},"antagonists":{"extension":["deltoid: front fibres","pectoralis_major: clavicular head","coracobrachialis","biceps_brachii"],"adduction":["deltoid: middle fibres","supraspinatus"],"medial rotation":["infraspinatus","teres_minor","deltoid: back fibres"]},"wiki":"Latissimus_dorsi_muscle","nerve":["Thoracodorsal nerve, C6–C8"]},"rhomboid_major":{"about":"A flat muscle between the spine and the shoulder blade, under the trapezius. It draws the shoulder blade toward the spine and holds it flat against the ribs.","actions":["Retracts the scapula, drawing it toward the spine","Elevates it","Rotates it downward, so the socket tips down","Holds its inner border against the chest wall"],"moves":["scapula.retraction","scapula.elevation","scapula.downward_rotation",null],"synergists":{"retraction":["rhomboid_minor","trapezius: middle fibres"],"elevation":["levator_scapulae","rhomboid_minor","trapezius: upper fibres"],"downward rotation":["levator_scapulae","rhomboid_minor","pectoralis_minor"]},"antagonists":{"retraction":["serratus_anterior","pectoralis_minor"],"elevation":["trapezius: lower fibres","pectoralis_minor","latissimus_dorsi"],"downward rotation":["serratus_anterior","trapezius: upper and lower fibres"]},"wiki":"Rhomboid_major_muscle","nerve":["Dorsal scapular nerve, C4–C5"]},"rhomboid_minor":{"about":"The smaller rhomboid, just above the rhomboid major. The two work together to draw the shoulder blade toward the spine.","actions":["Retracts the scapula, drawing it toward the spine","Elevates it","Rotates it downward, so the socket tips down","Holds its inner border against the chest wall"],"moves":["scapula.retraction","scapula.elevation","scapula.downward_rotation",null],"synergists":{"retraction":["rhomboid_major","trapezius: middle fibres"],"elevation":["levator_scapulae","rhomboid_major","trapezius: upper fibres"],"downward rotation":["levator_scapulae","rhomboid_major","pectoralis_minor"]},"antagonists":{"retraction":["serratus_anterior","pectoralis_minor"],"elevation":["trapezius: lower fibres","pectoralis_minor","latissimus_dorsi"],"downward rotation":["serratus_anterior","trapezius: upper and lower fibres"]},"wiki":"Rhomboid_minor_muscle","nerve":["Dorsal scapular nerve, C4–C5"]},"levator_scapulae":{"about":"A strap at the back and side of the neck. As its name says, it lifts the shoulder blade; with the shoulder held still it bends the neck to its side.","actions":["Elevates the scapula","Rotates it downward, so the socket tips down","With the scapula held: bends the neck to its own side and rotates it to that side"],"moves":["scapula.elevation","scapula.downward_rotation",["neck.lateral:same","neck.rotation:same"]],"synergists":{"elevation":["trapezius: upper fibres","rhomboid_major","rhomboid_minor"],"downward rotation":["rhomboid_major","rhomboid_minor","pectoralis_minor"],"bending the neck sideways":["scalenus_medius","splenius_cervicis","sternocleidomastoid"]},"antagonists":{"elevation":["trapezius: lower fibres","pectoralis_minor","latissimus_dorsi"],"downward rotation":["serratus_anterior","trapezius: upper and lower fibres"],"bending the neck sideways":["Levator scapulae and the scalenes of the other side"]},"wiki":"Levator_scapulae_muscle","nerve":["Dorsal scapular nerve, and C3-C4, C3–C5"]},"serratus_posterior_superior":{"about":"A thin, saw-toothed muscle of the upper back, under the rhomboids. It is thought to lift the upper ribs slightly in breathing.","actions":["Elevates ribs 2 to 5; thought to help breathing in"],"moves":["ribs.elevation"],"synergists":["external_intercostals","levatores_costarum","scalenus_anterior","scalenus_medius","scalenus_posterior"],"antagonists":["serratus_posterior_inferior","internal_intercostals","innermost_intercostals","transversus_thoracis"],"wiki":"Serratus_posterior_superior_muscle","nerve":["Intercostal nerves 2 to 5, T2–T5"]},"serratus_posterior_inferior":{"about":"A thin sheet over the lower back that pulls the lowest four ribs down and back, holding them against the pull of the diaphragm.","actions":["Draws ribs 9 to 12 down and back; thought to help forced breathing out"],"moves":["ribs.depression"],"synergists":["internal_intercostals","quadratus_lumborum: holds the 12th rib down"],"antagonists":["serratus_posterior_superior","external_intercostals","levatores_costarum"],"wiki":"Serratus_posterior_inferior_muscle","nerve":["Intercostal nerves 9 to 11 and the subcostal nerve, T9–T12"]},"iliocostalis_lumborum":{"about":"The lowest part of the iliocostalis, the outermost of the three columns of the erector spinae. It straightens the lower back and bends it to its side.","actions":["Both sides: extend the lower back","One side: bends the trunk to its own side","Depresses the lower ribs"],"moves":["trunk.extension","trunk.lateral:same","ribs.depression"],"synergists":{"extension":["longissimus_thoracis","spinalis_thoracis","multifidus","quadratus_lumborum"],"bending sideways":["quadratus_lumborum","external_oblique","internal_oblique","longissimus_thoracis"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"bending sideways":["The erector spinae and the obliques of the other side"]},"wiki":"Iliocostalis","nerve":["Posterior rami of the spinal nerves, lumbar"]},"iliocostalis_thoracis":{"about":"The middle part of the iliocostalis, linking rib to rib up the back. It helps hold the spine upright and bend it to the side.","actions":["Both sides: extend the upper back","One side: bends it to its own side"],"moves":["trunk.extension","trunk.lateral:same"],"synergists":{"extension":["longissimus_thoracis","spinalis_thoracis","semispinalis_thoracis","multifidus"],"bending sideways":["iliocostalis_lumborum","longissimus_thoracis","quadratus_lumborum"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"bending sideways":["The erector spinae and the obliques of the other side"]},"wiki":"Iliocostalis","nerve":["Posterior rami of the spinal nerves, thoracic"]},"iliocostalis_cervicis":{"about":"The top part of the iliocostalis, from the upper ribs to the neck vertebrae. It straightens the neck and bends it to its side.","actions":["Both sides: extend the neck","One side: bends it to its own side"],"moves":["neck.extension","neck.lateral:same"],"synergists":{"extension":["splenius_cervicis","semispinalis_cervicis","longissimus_cervicis"],"bending sideways":["scalenus_medius","levator_scapulae","splenius_cervicis"]},"antagonists":{"extension":["longus_colli","sternocleidomastoid","scalenus_anterior"],"bending sideways":["The same muscles on the other side"]},"wiki":"Iliocostalis","nerve":["Posterior rami of the spinal nerves, cervical and upper thoracic"]},"longissimus_thoracis":{"about":"The longest and largest part of the erector spinae, beside the spine from the pelvis to the upper back. It straightens the back and holds it upright.","actions":["Both sides: extend the spine","One side: bends the trunk to its own side"],"moves":["trunk.extension","trunk.lateral:same"],"synergists":{"extension":["iliocostalis_lumborum","iliocostalis_thoracis","spinalis_thoracis","multifidus"],"bending sideways":["iliocostalis_lumborum","quadratus_lumborum","external_oblique","internal_oblique"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"bending sideways":["The erector spinae and the obliques of the other side"]},"wiki":"Longissimus","nerve":["Posterior rami of the spinal nerves, thoracic and lumbar"]},"longissimus_cervicis":{"about":"The neck part of the longissimus, from the upper chest vertebrae to the neck. It straightens the neck and bends it to its side.","actions":["Both sides: extend the neck","One side: bends it to its own side"],"moves":["neck.extension","neck.lateral:same"],"synergists":{"extension":["splenius_cervicis","semispinalis_cervicis","iliocostalis_cervicis"],"bending sideways":["iliocostalis_cervicis","scalenus_medius","levator_scapulae"]},"antagonists":{"extension":["longus_colli","sternocleidomastoid","scalenus_anterior"],"bending sideways":["The same muscles on the other side"]},"wiki":"Longissimus","nerve":["Posterior rami of the spinal nerves, cervical and upper thoracic"]},"longissimus_capitis":{"about":"The part of the longissimus that reaches the skull, just behind the ear. It tips the head back and turns the face to its own side.","actions":["Both sides: extend the head","One side: bends the head to its own side and rotates it, turning the face to that side"],"moves":["neck.extension",["neck.lateral:same","neck.rotation:same"]],"synergists":{"extending the head":["semispinalis_capitis","splenius_capitis","trapezius: upper fibres"],"turning the head":["splenius_capitis","obliquus_capitis_inferior"]},"antagonists":{"extending the head":["longus_capitis","rectus_capitis_anterior","sternocleidomastoid"],"turning the head":["sternocleidomastoid","Longissimus capitis of the other side"]},"wiki":"Longissimus","nerve":["Posterior rami of the spinal nerves, cervical"]},"spinalis_thoracis":{"about":"The innermost column of the erector spinae, linking the spinous processes of the lower and upper back. It straightens the spine.","actions":["Extends the upper back"],"moves":["trunk.extension"],"synergists":["longissimus_thoracis","iliocostalis_thoracis","semispinalis_thoracis","multifidus"],"antagonists":["rectus_abdominis","external_oblique","internal_oblique"],"wiki":"Spinalis","nerve":["Posterior rami of the spinal nerves, thoracic"]},"spinalis_cervicis":{"about":"The neck part of the spinalis: small, and in some people missing. It helps straighten the neck.","actions":["Extends the neck"],"moves":["neck.extension"],"synergists":["splenius_cervicis","semispinalis_cervicis","longissimus_cervicis","interspinales_cervicis"],"antagonists":["longus_colli","sternocleidomastoid","scalenus_anterior"],"wiki":"Spinalis","nerve":["Posterior rami of the spinal nerves, cervical"]},"semispinalis_capitis":{"about":"A thick muscle beneath the splenius at the back of the neck, reaching the skull. It is the main muscle that pulls the head back.","actions":["Both sides: extend the head and neck","One side: bends the head to its own side and rotates it toward the opposite side"],"moves":["neck.extension",["neck.lateral:same","neck.rotation:opposite"]],"synergists":["splenius_capitis","longissimus_capitis","trapezius: upper fibres","rectus_capitis_posterior_major"],"antagonists":["longus_capitis","rectus_capitis_anterior","sternocleidomastoid"],"wiki":"Semispinalis_muscles","nerve":["Posterior rami of the spinal nerves, with the greater occipital nerve (C2), cervical"]},"semispinalis_cervicis":{"about":"The neck part of the semispinalis, deep at the back of the neck. It straightens the neck and turns it toward the other side.","actions":["Both sides: extend the neck","One side: rotates the neck toward the opposite side"],"moves":["neck.extension","neck.rotation:opposite"],"synergists":{"extension":["semispinalis_capitis","splenius_cervicis","longissimus_cervicis","multifidus"],"rotation":["multifidus","rotatores_cervicis","sternocleidomastoid"]},"antagonists":{"extension":["longus_colli","sternocleidomastoid","scalenus_anterior"],"rotation":["splenius_cervicis","Semispinalis cervicis of the other side"]},"wiki":"Semispinalis_muscles","nerve":["Posterior rami of the spinal nerves, cervical"]},"semispinalis_thoracis":{"about":"The chest part of the semispinalis, each bundle spanning four to six vertebrae. It straightens the upper back and turns it toward the other side.","actions":["Both sides: extend the upper back","One side: rotates the trunk toward the opposite side"],"moves":["trunk.extension","trunk.rotation:opposite"],"synergists":{"extension":["spinalis_thoracis","longissimus_thoracis","iliocostalis_thoracis","multifidus"],"rotation":["multifidus","rotatores_thoracis","external_oblique"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"rotation":["internal_oblique","Semispinalis thoracis of the other side"]},"wiki":"Semispinalis_muscles","nerve":["Posterior rami of the spinal nerves, thoracic"]},"multifidus":{"about":"Many short bundles packed along the spine, thickest in the lower back. Each spans two to four vertebrae and steadies them as the spine moves.","actions":["Steadies each vertebra on the next as the spine moves","Both sides: extend the spine","One side: rotates the spine toward the opposite side"],"moves":[null,"trunk.extension","trunk.rotation:opposite"],"synergists":{"steadying the spine":["transversus_abdominis","rotatores_lumborum","interspinales_lumborum"],"extension":["longissimus_thoracis","iliocostalis_lumborum","semispinalis_thoracis"],"rotation":["rotatores_thoracis","semispinalis_thoracis","external_oblique"]},"antagonists":{"extension":["rectus_abdominis","external_oblique","internal_oblique"],"rotation":["internal_oblique","Multifidus of the other side"]},"wiki":"Multifidus_muscle","heads":[{"name":"cervical part","note":"In the neck, from the articular processes of C4 to C7.","part":"Multifidus colli muscle"},{"name":"thoracic part","note":"In the upper back, from the transverse processes of the thoracic vertebrae.","part":"Multifidus thoracis muscle"},{"name":"lumbar part","note":"The thickest part, in the lower back, from the sacrum and the mammillary processes of the lumbar vertebrae.","part":"Multifidus lumborum muscle"}],"nerve":["Posterior rami of the spinal nerves, each level it spans"]},"rotatores_cervicis":{"about":"Tiny muscles in the deepest layer of the back of the neck, each joining a vertebra to the one or two above. They steady the spine and sense how it is placed.","actions":["Steady neighbouring vertebrae of the neck on one another and sense their position","Help rotate the neck toward the opposite side"],"moves":[null,"neck.rotation:opposite"],"synergists":["multifidus","semispinalis_cervicis"],"antagonists":["Rotatores cervicis of the other side","splenius_cervicis"],"wiki":"Rotatores_muscles","nerve":["Posterior rami of the spinal nerves, cervical"]},"rotatores_thoracis":{"about":"The best developed rotatores: small muscles joining each chest vertebra to the one or two above. They steady the spine and help turn it.","actions":["Steady neighbouring thoracic vertebrae on one another and sense their position","Help rotate the trunk toward the opposite side"],"moves":[null,"trunk.rotation:opposite"],"synergists":["multifidus","semispinalis_thoracis","external_oblique"],"antagonists":["Rotatores thoracis of the other side","internal_oblique"],"wiki":"Rotatores_muscles","nerve":["Posterior rami of the spinal nerves, thoracic"]},"rotatores_lumborum":{"about":"Small, irregular rotatores of the lower back, joining vertebra to vertebra. They help steady the lumbar spine.","actions":["Steady neighbouring lumbar vertebrae on one another and sense their position","Help rotate the lower back toward the opposite side"],"moves":[null,"trunk.rotation:opposite"],"synergists":["multifidus"],"antagonists":["Rotatores lumborum of the other side"],"wiki":"Rotatores_muscles","nerve":["Posterior rami of the spinal nerves, lumbar"]},"interspinales_cervicis":{"about":"Short pairs of muscles between the spinous processes of neighbouring neck vertebrae. They help straighten the neck.","actions":["Help extend the neck, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["neck.extension",null],"synergists":["semispinalis_cervicis","spinalis_cervicis","multifidus"],"antagonists":["longus_colli"],"wiki":"Interspinales_muscles","nerve":["Posterior rami of the spinal nerves, cervical"]},"interspinales_thoracis":{"about":"Small muscles between the spinous processes at the top and bottom of the chest spine (most of its length has none). They help hold the spine straight.","actions":["Help extend the spine, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["trunk.extension",null],"synergists":["spinalis_thoracis","multifidus"],"antagonists":["rectus_abdominis"],"wiki":"Interspinales_muscles","nerve":["Posterior rami of the spinal nerves, thoracic"]},"interspinales_lumborum":{"about":"Short muscles between the spinous processes of the lumbar vertebrae. They help straighten the lower back.","actions":["Help extend the lower back, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["trunk.extension",null],"synergists":["multifidus","longissimus_thoracis","iliocostalis_lumborum"],"antagonists":["rectus_abdominis","psoas_major"],"wiki":"Interspinales_muscles","nerve":["Posterior rami of the spinal nerves, lumbar"]},"intertransversarii_cervicis":{"about":"Small slips between the transverse processes of neighbouring neck vertebrae. They bend the neck to the side.","actions":["Help bend the neck to their own side, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["neck.lateral:same",null],"synergists":["scalenus_anterior","scalenus_medius","scalenus_posterior"],"antagonists":["Intertransversarii cervicis of the other side"],"wiki":"Intertransversarii","heads":[{"name":"anterior set","note":"Between the anterior tubercles of neighbouring transverse processes.","part":"Set of anterior cervical intertransversarii"},{"name":"posterior set","note":"Between the posterior tubercles.","part":"Set of posterior cervical intertransversarii"}],"nerve":["Anterior and posterior rami of the cervical nerves, cervical"]},"intertransversarii_lumborum":{"about":"Small muscles between the transverse processes of the lumbar vertebrae. They help bend the lower back to the side.","actions":["Help bend the lower back to their own side, one vertebra on the next","Steady the vertebrae and sense their position"],"moves":["trunk.lateral:same",null],"synergists":["quadratus_lumborum","iliocostalis_lumborum"],"antagonists":["Intertransversarii lumborum of the other side"],"wiki":"Intertransversarii","heads":[{"name":"lateral set","note":"Between neighbouring transverse processes.","part":"Lateral lumbar intertransversarius"},{"name":"medial set","note":"Between the accessory process of one vertebra and the mammillary process of the next.","part":"Medial lumbar intertransversarius"}],"nerve":["Anterior and posterior rami of the lumbar nerves, lumbar"]},"levatores_costarum":{"about":"Twelve small muscles on each side, each running from a vertebra's transverse process to the rib below it. They lift the ribs slightly.","actions":["Elevate the ribs, helping breathing in"],"moves":["ribs.elevation"],"synergists":["external_intercostals","serratus_posterior_superior","scalenus_anterior","scalenus_medius","scalenus_posterior"],"antagonists":["internal_intercostals","innermost_intercostals","transversus_thoracis","serratus_posterior_inferior"],"wiki":"Levatores_costarum_muscles","heads":[{"name":"short levatores","note":"The levatores costarum breves, each to the rib just below its vertebra.","part":"Set of right levatores costarum breves"},{"name":"long levatores","note":"The levatores costarum longi, lower down, each skipping a rib to the second rib below.","part":"Set of right levatores costarum longi"}],"nerve":["Posterior rami of the spinal nerves, C8–T11"]},"quadratus_lumborum":{"about":"A deep, flat muscle of the lower back, between the pelvis and the lowest rib. It bends the trunk to the side, hitches up the hip, and holds the twelfth rib in breathing.","actions":["One side: bends the trunk to its own side, or hitches the hip up on that side","Both sides: extend the lower back and steady it","Holds the 12th rib down as the diaphragm contracts"],"moves":["trunk.lateral:same","trunk.extension",null],"synergists":{"bending sideways":["iliocostalis_lumborum","external_oblique","internal_oblique"],"extension":["iliocostalis_lumborum","longissimus_thoracis","multifidus"],"holding the 12th rib":["serratus_posterior_inferior"]},"antagonists":{"bending sideways":["Quadratus lumborum of the other side"],"extension":["rectus_abdominis","external_oblique","internal_oblique"]},"wiki":"Quadratus_lumborum_muscle","nerve":["Subcostal nerve and anterior rami of L1 to L4, T12–L4"]},"pectoralis_major":{"about":"The large fan-shaped muscle of the chest. It pulls the arm across the body and turns it inward, and its upper, clavicular part helps raise the arm forward.","actions":["Adducts the arm and rotates it medially","Clavicular head: flexes the arm","Sternocostal head: extends the arm from a flexed position, bringing it back down","Draws the arm across the chest (horizontal adduction)"],"moves":[["shoulder.adduction","shoulder.medial_rotation"],null,"shoulder.lowering","shoulder.horizontal_adduction"],"synergists":{"adduction":["latissimus_dorsi","teres_major","coracobrachialis"],"medial rotation":["subscapularis","latissimus_dorsi","teres_major","deltoid: front fibres"],"flexion":["deltoid: front fibres","coracobrachialis","biceps_brachii"],"horizontal adduction":["deltoid: front fibres","coracobrachialis"]},"antagonists":{"adduction":["deltoid: middle fibres","supraspinatus"],"medial rotation":["infraspinatus","teres_minor","deltoid: back fibres"],"flexion":["latissimus_dorsi","teres_major","deltoid: back fibres"],"horizontal adduction":["deltoid: back fibres","infraspinatus","teres_minor"]},"wiki":"Pectoralis_major","heads":[{"name":"clavicular head","note":"From the medial half of the clavicle. It helps raise the arm forward."},{"name":"sternocostal head","note":"The largest part, from the sternum and the upper six costal cartilages. It brings the raised arm down and across."},{"name":"abdominal part","note":"A small slip from the sheath of rectus abdominis. The parts twist as they converge, so the lowest fibres end highest on the humerus."}],"nerve":["Lateral and medial pectoral nerves, C5–T1"]},"pectoralis_minor":{"about":"A thin, triangular muscle beneath the pectoralis major. It pulls the shoulder blade forward and down, and can lift the ribs in forced breathing.","actions":["Protracts the scapula, drawing it forward round the chest","Depresses it","Rotates it downward, so the socket tips down","With the scapula held: elevates ribs 3 to 5 in deep breathing in"],"moves":["scapula.protraction","scapula.depression","scapula.downward_rotation","ribs.elevation"],"synergists":{"protraction":["serratus_anterior"],"depression":["trapezius: lower fibres","latissimus_dorsi","subclavius"],"downward rotation":["rhomboid_major","rhomboid_minor","levator_scapulae"],"raising the ribs":["external_intercostals","scalenus_anterior","scalenus_medius","scalenus_posterior"]},"antagonists":{"protraction":["trapezius: middle fibres","rhomboid_major","rhomboid_minor"],"depression":["trapezius: upper fibres","levator_scapulae"],"downward rotation":["serratus_anterior","trapezius: upper and lower fibres"]},"wiki":"Pectoralis_minor","nerve":["Medial pectoral nerve, C8–T1"]},"subclavius":{"about":"A small muscle tucked under the collarbone. It holds the collarbone steady against the breastbone as the shoulder moves.","actions":["Depresses the clavicle and draws it forward","Steadies the sternoclavicular joint as the shoulder moves"],"moves":["clavicle.depression",null],"synergists":["pectoralis_minor"],"antagonists":["trapezius: upper fibres","sternocleidomastoid: clavicular head"],"wiki":"Subclavius_muscle","nerve":["Nerve to subclavius, C5–C6"]},"serratus_anterior":{"about":"A saw-toothed sheet on the side of the chest that wraps around to the shoulder blade. It slides the shoulder blade forward around the ribs, as in a punch, and helps raise the arm overhead.","actions":["Protracts the scapula, drawing it forward round the chest, as in reaching and punching","Rotates it upward, so the arm can rise overhead","Holds its inner border against the chest wall"],"moves":["scapula.protraction","scapula.upward_rotation",null],"synergists":{"protraction":["pectoralis_minor","pectoralis_major"],"upward rotation":["trapezius: upper and lower fibres"]},"antagonists":{"protraction":["rhomboid_major","rhomboid_minor","trapezius: middle fibres"],"upward rotation":["levator_scapulae","rhomboid_major","rhomboid_minor","pectoralis_minor"]},"wiki":"Serratus_anterior_muscle","nerve":["Long thoracic nerve, C5–C7"]},"external_intercostals":{"about":"The outer layer of muscle between the ribs, its fibres running down and forward. They lift the ribs as you breathe in.","actions":["Elevate the ribs in breathing in","Stiffen the spaces between the ribs"],"moves":["ribs.elevation",null],"synergists":["diaphragm","levatores_costarum","scalenus_anterior","scalenus_medius","scalenus_posterior"],"antagonists":["internal_intercostals","innermost_intercostals","transversus_thoracis"],"wiki":"External_intercostal_muscles","nerve":["Intercostal nerves, T1–T11"]},"internal_intercostals":{"about":"The middle layer of muscle between the ribs, at right angles to the outer one. They pull the ribs down when you breathe out hard.","actions":["Depress the ribs in forced breathing out","Their front parts, between the costal cartilages, help elevate the ribs","Stiffen the spaces between the ribs"],"moves":["ribs.depression","ribs.elevation",null],"synergists":["innermost_intercostals","transversus_thoracis","rectus_abdominis","external_oblique","internal_oblique"],"antagonists":["external_intercostals","diaphragm","scalenus_anterior","scalenus_medius","scalenus_posterior"],"wiki":"Internal_intercostal_muscles","nerve":["Intercostal nerves, T1–T11"]},"innermost_intercostals":{"about":"The deepest and thinnest layer between the ribs, clearest at the sides of the chest. They work with the internal intercostals.","actions":["Depress the ribs in forced breathing out, with the internal intercostals"],"moves":["ribs.depression"],"synergists":["internal_intercostals","transversus_thoracis"],"antagonists":["external_intercostals","diaphragm"],"wiki":"Innermost_intercostal_muscle","nerve":["Intercostal nerves, T1–T11"]},"transversus_thoracis":{"about":"A thin sheet on the inside of the front of the chest, fanning from the breastbone to the costal cartilages. It draws the ribs down a little as you breathe out.","actions":["Depresses the costal cartilages in forced breathing out"],"moves":["ribs.depression"],"synergists":["internal_intercostals","innermost_intercostals"],"antagonists":["external_intercostals","diaphragm"],"wiki":"Transversus_thoracis_muscle","nerve":["Intercostal nerves 2 to 6, T2–T6"]},"diaphragm":{"about":"The dome of muscle between the chest and the belly, and the main muscle of breathing. As it contracts it flattens, drawing air into the lungs.","actions":["Its dome flattens and descends, drawing air into the lungs: the main muscle of breathing in","Raises the pressure in the belly, for straining, coughing and lifting"],"moves":["ribs.elevation",null],"synergists":{"breathing in":["external_intercostals","scalenus_anterior","scalenus_medius","scalenus_posterior","sternocleidomastoid: deep breathing"],"raising the pressure in the belly":["transversus_abdominis","internal_oblique","external_oblique","rectus_abdominis"]},"antagonists":{"breathing in":["transversus_abdominis","internal_oblique","external_oblique","rectus_abdominis","internal_intercostals"]},"wiki":"Thoracic_diaphragm","heads":[{"name":"sternal part","note":"Two small slips from the back of the xiphoid process."},{"name":"costal part","note":"The largest part, from the inner surfaces of the lower six ribs and their cartilages on both sides."},{"name":"lumbar part","note":"From the upper lumbar vertebrae through the right and left crura. All three parts end in the central tendon at the top of the dome."}],"nerve":["Phrenic nerve, C3–C5"]},"rectus_abdominis":{"about":"The long strap down the front of the belly, crossed by bands of tendon into the 'six-pack'. It bends the trunk forward.","actions":["Flexes the trunk, bringing the ribs and the pelvis together","Tilts the pelvis backward","Compresses the belly, for forced breathing out and straining"],"moves":["trunk.flexion","pelvis.posterior_tilt",null],"synergists":{"flexing the trunk":["external_oblique","internal_oblique","psoas_major"],"compressing the belly":["transversus_abdominis","internal_oblique","external_oblique"]},"antagonists":{"flexing the trunk":["iliocostalis_lumborum","longissimus_thoracis","spinalis_thoracis","multifidus","quadratus_lumborum"],"compressing the belly":["diaphragm: when breathing out"]},"wiki":"Rectus_abdominis_muscle","nerve":["Thoraco-abdominal nerves (intercostals 7 to 11) and the subcostal nerve, T7–T12"]},"external_oblique":{"about":"The outermost and largest of the flat belly muscles, its fibres running down and forward like hands in pockets. It bends and twists the trunk and tightens the belly.","actions":["Both sides: flex the trunk and compress the belly","One side: bends the trunk to its own side and rotates it toward the opposite side"],"moves":["trunk.flexion",["trunk.lateral:same","trunk.rotation:opposite"]],"synergists":{"flexing the trunk":["rectus_abdominis","internal_oblique"],"bending sideways":["internal_oblique","quadratus_lumborum","iliocostalis_lumborum"],"rotation":["Internal oblique of the other side","multifidus"],"compressing the belly":["transversus_abdominis","internal_oblique","rectus_abdominis"]},"antagonists":{"flexing the trunk":["iliocostalis_lumborum","longissimus_thoracis","spinalis_thoracis","multifidus"],"bending sideways":["The obliques and quadratus lumborum of the other side"],"rotation":["internal_oblique","External oblique of the other side"]},"wiki":"Abdominal_external_oblique_muscle","nerve":["Thoraco-abdominal nerves (intercostals 7 to 11) and the subcostal nerve, T7–T12"]},"internal_oblique":{"about":"The middle layer of the side of the belly, its fibres at right angles to the external oblique's. It twists the trunk toward its own side and supports the belly.","actions":["Both sides: flex the trunk and compress the belly","One side: bends the trunk to its own side and rotates it to that side"],"moves":["trunk.flexion",["trunk.lateral:same","trunk.rotation:same"]],"synergists":{"flexing the trunk":["rectus_abdominis","external_oblique"],"bending sideways":["external_oblique","quadratus_lumborum","iliocostalis_lumborum"],"rotation":["External oblique of the other side"],"compressing the belly":["transversus_abdominis","external_oblique","rectus_abdominis"]},"antagonists":{"flexing the trunk":["iliocostalis_lumborum","longissimus_thoracis","spinalis_thoracis","multifidus"],"bending sideways":["The obliques and quadratus lumborum of the other side"],"rotation":["external_oblique","multifidus","Internal oblique of the other side"]},"wiki":"Abdominal_internal_oblique_muscle","nerve":["Thoraco-abdominal nerves, the subcostal, iliohypogastric and ilio-inguinal nerves, T7–L1"]},"transversus_abdominis":{"about":"The deepest of the flat belly muscles, its fibres running across like a belt. It tightens the belly wall and steadies the lower spine.","actions":["Compresses the belly like a corset, raising the pressure inside it","Steadies the lower back and pelvis before the limbs move","Helps forced breathing out"],"moves":[null,null,null],"synergists":{"compressing the belly":["internal_oblique","external_oblique","rectus_abdominis"],"steadying the spine":["multifidus","internal_oblique","pubococcygeus","iliococcygeus"]},"antagonists":{"compressing the belly":["diaphragm: when breathing out"]},"wiki":"Transverse_abdominal_muscle","nerve":["Thoraco-abdominal nerves, the subcostal, iliohypogastric and ilio-inguinal nerves, T7–L1"]},"coccygeus":{"about":"A small muscle at the back of the pelvic floor, from the spine of the ischium to the coccyx. It supports the pelvic organs and pulls the coccyx forward.","actions":["Supports the pelvic organs from behind","Draws the coccyx forward again after defecation and childbirth"],"moves":[null,null],"synergists":["iliococcygeus","pubococcygeus"],"antagonists":"None in the usual sense. The pelvic floor holds against the pressure that the diaphragm and the abdominal wall raise, and lets go for urine, stool and childbirth.","wiki":"Coccygeus_muscle","nerve":["Anterior rami of S4 and S5, S4–S5"]},"iliococcygeus":{"about":"The back part of the levator ani, a thin sheet in the floor of the pelvis. It supports the pelvic organs.","actions":["Supports the pelvic organs, holding them up as the pressure in the belly rises","Elevates the pelvic floor"],"moves":[null,null],"synergists":["pubococcygeus","coccygeus"],"antagonists":"None in the usual sense. The pelvic floor holds against the pressure that the diaphragm and the abdominal wall raise, and lets go for urine, stool and childbirth.","wiki":"Levator_ani#Iliococcygeus_muscle","nerve":["Nerve to levator ani, and the pudendal nerve, S3–S4"]},"pubococcygeus":{"about":"The main part of the levator ani, running back from the pubis toward the coccyx. It supports the pelvic organs and helps control the bladder and bowel.","actions":["Supports the pelvic organs","Elevates the pelvic floor and helps keep the urethra, the vagina and the anal canal closed","Relaxes to let urine and stool pass"],"moves":[null,null,null],"synergists":["iliococcygeus","coccygeus","transversus_abdominis"],"antagonists":"None in the usual sense. The pelvic floor holds against the pressure that the diaphragm and the abdominal wall raise, and lets go for urine, stool and childbirth.","wiki":"Levator_ani#Pubococcygeus_muscle","nerve":["Nerve to levator ani, and the pudendal nerve, S3–S4"]},"deltoid":{"about":"The rounded muscle that caps the shoulder. Its middle part raises the arm to the side, its front part lifts it forward, and its back part draws it back.","actions":["Middle fibres: abduct the arm, with supraspinatus, which helps start the movement","Front fibres: flex the arm and rotate it medially","Back fibres: extend the arm and rotate it laterally"],"moves":["shoulder.abduction",["shoulder.flexion","shoulder.medial_rotation"],["shoulder.extension","shoulder.lateral_rotation"]],"synergists":{"abduction":["supraspinatus","trapezius: turns the scapula upward","serratus_anterior: turns the scapula upward"],"flexion":["pectoralis_major: clavicular head","coracobrachialis","biceps_brachii"],"extension":["latissimus_dorsi","teres_major","triceps_brachii: long head"]},"antagonists":{"abduction":["pectoralis_major","latissimus_dorsi","teres_major"],"flexion":["latissimus_dorsi","teres_major","Its own back fibres"],"extension":["pectoralis_major: clavicular head","coracobrachialis","Its own front fibres"]},"wiki":"Deltoid_muscle","heads":[{"name":"anterior part","note":"The clavicular part, from the lateral third of the clavicle. It lifts the arm forward and turns it inward."},{"name":"middle part","note":"The acromial part, from the acromion. It raises the arm out to the side."},{"name":"posterior part","note":"The spinal part, from the spine of the scapula. It draws the arm back and turns it outward."}],"nerve":["Axillary nerve, C5–C6"]},"supraspinatus":{"about":"A rotator cuff muscle above the spine of the shoulder blade. It starts raising the arm to the side and holds the head of the humerus in its socket.","actions":["Starts abduction of the arm and helps the deltoid continue it","Holds the head of the humerus in its socket (rotator cuff)"],"moves":["shoulder.abduction",null],"synergists":{"abduction":["deltoid: middle fibres"],"steadying the shoulder":["infraspinatus","teres_minor","subscapularis"]},"antagonists":{"abduction":["pectoralis_major","latissimus_dorsi","teres_major"]},"wiki":"Supraspinatus_muscle","nerve":["Suprascapular nerve, C5–C6"]},"infraspinatus":{"about":"A thick rotator cuff muscle below the spine of the shoulder blade. It turns the arm outward and steadies the shoulder joint.","actions":["Rotates the arm laterally","Holds the head of the humerus in its socket (rotator cuff)"],"moves":["shoulder.lateral_rotation",null],"synergists":{"lateral rotation":["teres_minor","deltoid: back fibres"],"steadying the shoulder":["supraspinatus","teres_minor","subscapularis"]},"antagonists":{"lateral rotation":["subscapularis","pectoralis_major","latissimus_dorsi","teres_major"]},"wiki":"Infraspinatus_muscle","nerve":["Suprascapular nerve, C5–C6"]},"teres_minor":{"about":"A narrow rotator cuff muscle along the outer edge of the shoulder blade. With the infraspinatus it turns the arm outward.","actions":["Rotates the arm laterally","Helps adduct it","Holds the head of the humerus in its socket (rotator cuff)"],"moves":["shoulder.lateral_rotation","shoulder.adduction",null],"synergists":{"lateral rotation":["infraspinatus","deltoid: back fibres"],"steadying the shoulder":["supraspinatus","infraspinatus","subscapularis"]},"antagonists":{"lateral rotation":["subscapularis","pectoralis_major","latissimus_dorsi","teres_major"]},"wiki":"Teres_minor_muscle","nerve":["Axillary nerve, C5–C6"]},"teres_major":{"about":"A thick muscle from the lower corner of the shoulder blade to the humerus. It pulls the arm down and back and turns it inward.","actions":["Extends the arm","Adducts it","Rotates it medially"],"moves":["shoulder.extension",null,"shoulder.medial_rotation"],"synergists":{"extension":["latissimus_dorsi","deltoid: back fibres","triceps_brachii: long head"],"adduction":["pectoralis_major","latissimus_dorsi"],"medial rotation":["subscapularis","pectoralis_major","latissimus_dorsi"]},"antagonists":{"extension":["deltoid: front fibres","pectoralis_major: clavicular head","coracobrachialis"],"adduction":["deltoid: middle fibres","supraspinatus"],"medial rotation":["infraspinatus","teres_minor"]},"wiki":"Teres_major_muscle","nerve":["Lower subscapular nerve, C5–C6"]},"subscapularis":{"about":"The largest rotator cuff muscle, lining the front of the shoulder blade against the ribs. It turns the arm inward and holds the shoulder joint together.","actions":["Rotates the arm medially","Holds the head of the humerus in its socket from the front (rotator cuff)"],"moves":["shoulder.medial_rotation",null],"synergists":{"medial rotation":["pectoralis_major","latissimus_dorsi","teres_major","deltoid: front fibres"],"steadying the shoulder":["supraspinatus","infraspinatus","teres_minor"]},"antagonists":{"medial rotation":["infraspinatus","teres_minor","deltoid: back fibres"]},"wiki":"Subscapularis_muscle","nerve":["Upper and lower subscapular nerves, C5–C6"]},"coracobrachialis":{"about":"A slender muscle on the inner upper arm, from the coracoid process to the middle of the humerus. It draws the arm forward and in toward the body.","actions":["Flexes the arm at the shoulder","Adducts it"],"moves":["shoulder.flexion","shoulder.adduction"],"synergists":{"flexion":["deltoid: front fibres","pectoralis_major: clavicular head","biceps_brachii"],"adduction":["pectoralis_major","latissimus_dorsi","teres_major"]},"antagonists":{"flexion":["latissimus_dorsi","teres_major","deltoid: back fibres"],"adduction":["deltoid: middle fibres","supraspinatus"]},"wiki":"Coracobrachialis_muscle","nerve":["Musculocutaneous nerve, C5–C7"]},"biceps_brachii":{"about":"The two-headed muscle on the front of the upper arm. It bends the elbow, and is the strongest muscle turning the forearm palm-up.","actions":["Flexes the forearm at the elbow","Supinates the forearm, most strongly with the elbow bent","Helps flex the arm at the shoulder"],"moves":["elbow.flexion","forearm.supination","shoulder.flexion"],"synergists":{"elbow flexion":["brachialis","brachioradialis"],"supination":["supinator"],"shoulder flexion":["deltoid: front fibres","pectoralis_major: clavicular head","coracobrachialis"]},"antagonists":{"elbow flexion":["triceps_brachii","anconeus"],"supination":["pronator_quadratus","pronator_teres"]},"wiki":"Biceps","heads":[{"name":"long head","note":"From the supraglenoid tubercle. Its tendon runs through the shoulder joint and down the intertubercular sulcus."},{"name":"short head","note":"From the tip of the coracoid process, beside the coracobrachialis."}],"nerve":["Musculocutaneous nerve, C5–C6"]},"brachialis":{"about":"The muscle beneath the biceps at the front of the elbow. It is the main bender of the elbow, whichever way the palm faces.","actions":["Flexes the forearm at the elbow, whatever the position of the forearm: the workhorse of elbow flexion"],"moves":["elbow.flexion"],"synergists":["biceps_brachii","brachioradialis","pronator_teres"],"antagonists":["triceps_brachii","anconeus"],"wiki":"Brachialis_muscle","nerve":["Musculocutaneous nerve, and a little of the radial nerve, C5–C7"]},"triceps_brachii":{"about":"The three-headed muscle that fills the back of the upper arm. It straightens the elbow, and its long head also helps draw the arm back.","actions":["Extends the forearm at the elbow","Long head: helps extend and adduct the arm at the shoulder"],"moves":["elbow.extension",["shoulder.extension","shoulder.adduction"]],"synergists":{"elbow extension":["anconeus"],"shoulder extension":["latissimus_dorsi","teres_major","deltoid: back fibres"]},"antagonists":{"elbow extension":["biceps_brachii","brachialis","brachioradialis"],"shoulder extension":["deltoid: front fibres","pectoralis_major: clavicular head","coracobrachialis"]},"wiki":"Triceps","heads":[{"name":"long head","note":"From the infraglenoid tubercle; the only head that crosses the shoulder."},{"name":"lateral head","note":"From the posterior humerus, above the radial groove."},{"name":"medial head","note":"The deepest head, from the posterior humerus below the radial groove."}],"nerve":["Radial nerve, C6–C8"]},"anconeus":{"about":"A small, triangular muscle at the back of the elbow. It helps the triceps straighten the elbow and steadies the joint.","actions":["Helps extend the forearm at the elbow","Steadies the elbow joint"],"moves":["elbow.extension",null],"synergists":["triceps_brachii"],"antagonists":["biceps_brachii","brachialis","brachioradialis"],"wiki":"Anconeus_muscle","nerve":["Radial nerve, C7–C8"]},"pronator_teres":{"about":"A muscle crossing the front of the upper forearm. It turns the forearm palm-down and helps bend the elbow.","actions":["Pronates the forearm","Helps flex the elbow"],"moves":["forearm.pronation","elbow.flexion"],"synergists":{"pronation":["pronator_quadratus"],"elbow flexion":["biceps_brachii","brachialis","brachioradialis"]},"antagonists":{"pronation":["supinator","biceps_brachii"],"elbow flexion":["triceps_brachii","anconeus"]},"wiki":"Pronator_teres_muscle","heads":[{"name":"humeral head","note":"The larger head, from the medial epicondyle (the common flexor origin)."},{"name":"ulnar head","note":"A small head from the coronoid process of the ulna. The median nerve passes between the two heads."}],"nerve":["Median nerve, C6–C7"]},"flexor_carpi_radialis":{"about":"A forearm muscle whose tendon stands out at the thumb side of the wrist. It bends the wrist and tilts the hand toward the thumb.","actions":["Flexes the hand at the wrist","Abducts it, bending the wrist toward the thumb side (radial deviation)"],"moves":["wrist.flexion","wrist.radial_deviation"],"synergists":{"wrist flexion":["flexor_carpi_ulnaris","Palmaris longus","flexor_digitorum_superficialis","flexor_digitorum_profundus"],"radial deviation":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","abductor_pollicis_longus"]},"antagonists":{"wrist flexion":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"],"radial deviation":["flexor_carpi_ulnaris","extensor_carpi_ulnaris"]},"wiki":"Flexor_carpi_radialis_muscle","nerve":["Median nerve, C6–C7"]},"flexor_carpi_ulnaris":{"about":"The flexor along the little-finger side of the forearm. It bends the wrist and tilts the hand toward the little finger.","actions":["Flexes the hand at the wrist","Adducts it, bending the wrist toward the little-finger side (ulnar deviation)"],"moves":["wrist.flexion","wrist.ulnar_deviation"],"synergists":{"wrist flexion":["flexor_carpi_radialis","Palmaris longus","flexor_digitorum_superficialis","flexor_digitorum_profundus"],"ulnar deviation":["extensor_carpi_ulnaris"]},"antagonists":{"wrist flexion":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"],"ulnar deviation":["flexor_carpi_radialis","extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","abductor_pollicis_longus"]},"wiki":"Flexor_carpi_ulnaris_muscle","heads":[{"name":"humeral head","note":"From the medial epicondyle (the common flexor origin)."},{"name":"ulnar head","note":"From the olecranon and the posterior border of the ulna. The ulnar nerve enters the forearm between the two heads."}],"nerve":["Ulnar nerve, C7–T1"]},"flexor_digitorum_superficialis":{"about":"A forearm muscle with four tendons, each splitting to let a tendon of the deeper flexor through. It bends the middle joints of the four fingers.","actions":["Flexes the middle joints of the four fingers","Helps flex their knuckles and the wrist"],"moves":["fingers.pip_flexion","wrist.flexion"],"synergists":{"finger flexion":["flexor_digitorum_profundus","Lumbricals: at the knuckles"],"wrist flexion":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"]},"antagonists":{"finger flexion":["extensor_digitorum","extensor_indicis","extensor_digiti_minimi"],"wrist flexion":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"]},"wiki":"Flexor_digitorum_superficialis_muscle","heads":[{"name":"humero-ulnar head","note":"From the medial epicondyle and the coronoid process of the ulna."},{"name":"radial head","note":"A thin sheet from the anterior oblique line of the radius."}],"nerve":["Median nerve, C7–T1"]},"flexor_digitorum_profundus":{"about":"The deep finger flexor, its tendons passing through the superficial flexor's to the fingertips. It is the only muscle that bends the last joint of the fingers.","actions":["Flexes the end joints of the four fingers: the only muscle that does","Helps flex their other joints and the wrist"],"moves":["fingers.flexion","wrist.flexion"],"synergists":{"finger flexion":["flexor_digitorum_superficialis","Lumbricals: at the knuckles"],"wrist flexion":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"]},"antagonists":{"finger flexion":["extensor_digitorum","extensor_indicis","extensor_digiti_minimi"],"wrist flexion":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"]},"wiki":"Flexor_digitorum_profundus_muscle","nerve":["Outer half: anterior interosseous nerve (median), C8–T1","Inner half: ulnar nerve, C8–T1"]},"flexor_pollicis_longus":{"about":"The long flexor of the thumb, deep in the forearm. It bends the thumb, and is the only muscle that bends its last joint.","actions":["Flexes the end joint of the thumb: the only muscle that does","Helps flex the thumb's other joints"],"moves":["thumb.flexion",null],"synergists":["flexor_pollicis_brevis"],"antagonists":["extensor_pollicis_longus","extensor_pollicis_brevis"],"wiki":"Flexor_pollicis_longus_muscle","nerve":["Anterior interosseous nerve (median), C7–C8"]},"pronator_quadratus":{"about":"A square muscle across the front of the forearm just above the wrist. It is the main muscle turning the forearm palm-down.","actions":["Pronates the forearm: the prime mover","Holds the radius and the ulna together at the wrist"],"moves":["forearm.pronation",null],"synergists":["pronator_teres"],"antagonists":["supinator","biceps_brachii"],"wiki":"Pronator_quadratus_muscle","nerve":["Anterior interosseous nerve (median), C7–C8"]},"brachioradialis":{"about":"The muscle forming the outer edge of the forearm. It bends the elbow, most strongly with the thumb pointing up, as when lifting a mug.","actions":["Flexes the forearm at the elbow, most strongly with the forearm midway between pronation and supination","Returns the forearm to that midway position"],"moves":["elbow.flexion","forearm.midprone"],"synergists":["biceps_brachii","brachialis"],"antagonists":["triceps_brachii","anconeus"],"wiki":"Brachioradialis","nerve":["Radial nerve, C5–C6"]},"extensor_carpi_radialis_longus":{"about":"A forearm extensor on the thumb side. It straightens the wrist and tilts the hand toward the thumb, and holds the wrist steady when you grip.","actions":["Extends the hand at the wrist","Abducts it, bending the wrist toward the thumb side (radial deviation)"],"moves":["wrist.extension","wrist.radial_deviation"],"synergists":{"wrist extension":["extensor_carpi_radialis_brevis","extensor_carpi_ulnaris","extensor_digitorum"],"radial deviation":["flexor_carpi_radialis","extensor_carpi_radialis_brevis","abductor_pollicis_longus"]},"antagonists":{"wrist extension":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"],"radial deviation":["flexor_carpi_ulnaris","extensor_carpi_ulnaris"]},"wiki":"Extensor_carpi_radialis_longus_muscle","nerve":["Radial nerve, C6–C7"]},"extensor_carpi_radialis_brevis":{"about":"The shorter companion of the long radial wrist extensor. It straightens the wrist; where it starts, at the elbow, is where tennis elbow usually hurts.","actions":["Extends the hand at the wrist","Abducts it, bending the wrist toward the thumb side (radial deviation)"],"moves":["wrist.extension","wrist.radial_deviation"],"synergists":{"wrist extension":["extensor_carpi_radialis_longus","extensor_carpi_ulnaris","extensor_digitorum"],"radial deviation":["flexor_carpi_radialis","extensor_carpi_radialis_longus","abductor_pollicis_longus"]},"antagonists":{"wrist extension":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"],"radial deviation":["flexor_carpi_ulnaris","extensor_carpi_ulnaris"]},"wiki":"Extensor_carpi_radialis_brevis_muscle","nerve":["Deep branch of the radial nerve, C7–C8"]},"extensor_digitorum":{"about":"The main extensor of the fingers, on the back of the forearm. Its four tendons fan out over the back of the hand to straighten the fingers.","actions":["Extends the four fingers at the knuckles and, with the small muscles of the hand, at their other joints","Helps extend the wrist"],"moves":["fingers.extension","wrist.extension"],"synergists":{"finger extension":["extensor_indicis","extensor_digiti_minimi","Lumbricals: at the finger joints","dorsal_interossei_hand: at the finger joints","palmar_interossei: at the finger joints"],"wrist extension":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_carpi_ulnaris"]},"antagonists":{"finger extension":["flexor_digitorum_superficialis","flexor_digitorum_profundus"],"wrist extension":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"]},"wiki":"Extensor_digitorum_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_digiti_minimi":{"about":"A slender muscle beside the extensor digitorum, with a tendon of its own to the little finger, which it straightens.","actions":["Extends the little finger","Helps extend the wrist"],"moves":["little.extension","wrist.extension"],"synergists":["extensor_digitorum"],"antagonists":["flexor_digitorum_superficialis","flexor_digitorum_profundus","flexor_digiti_minimi_hand"],"wiki":"Extensor_digiti_minimi_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_carpi_ulnaris":{"about":"A forearm extensor along the little-finger side. It straightens the wrist and tilts the hand toward the little finger.","actions":["Extends the hand at the wrist","Adducts it, bending the wrist toward the little-finger side (ulnar deviation)"],"moves":["wrist.extension","wrist.ulnar_deviation"],"synergists":{"wrist extension":["extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","extensor_digitorum"],"ulnar deviation":["flexor_carpi_ulnaris"]},"antagonists":{"wrist extension":["flexor_carpi_radialis","flexor_carpi_ulnaris","Palmaris longus"],"ulnar deviation":["flexor_carpi_radialis","extensor_carpi_radialis_longus","extensor_carpi_radialis_brevis","abductor_pollicis_longus"]},"wiki":"Extensor_carpi_ulnaris_muscle","heads":[{"name":"humeral head","note":"From the lateral epicondyle (the common extensor origin)."},{"name":"ulnar head","note":"From the posterior border of the ulna."}],"nerve":["Posterior interosseous nerve (radial), C7–C8"]},"supinator":{"about":"A deep muscle wrapped around the top of the radius. It turns the forearm palm-up, and does most of that work when the elbow is straight.","actions":["Supinates the forearm, whatever the position of the elbow"],"moves":["forearm.supination"],"synergists":["biceps_brachii: strongest with the elbow bent"],"antagonists":["pronator_quadratus","pronator_teres"],"wiki":"Supinator_muscle","nerve":["Deep branch of the radial nerve, C5–C6"]},"abductor_pollicis_longus":{"about":"A deep forearm muscle whose tendon edges the hollow at the base of the thumb, the anatomical snuffbox. It draws the thumb out from the palm.","actions":["Abducts the thumb and extends it at its base (the carpometacarpal joint)","Helps bend the wrist toward the thumb side"],"moves":[["thumb.extension"],"wrist.radial_deviation"],"synergists":{"abducting the thumb":["abductor_pollicis_brevis"],"extending the thumb":["extensor_pollicis_brevis","extensor_pollicis_longus"]},"antagonists":{"abducting the thumb":["adductor_pollicis"],"extending the thumb":["flexor_pollicis_longus","flexor_pollicis_brevis"]},"wiki":"Abductor_pollicis_longus_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_pollicis_brevis":{"about":"A small forearm muscle running beside the long abductor of the thumb. It straightens the thumb at its knuckle.","actions":["Extends the thumb at its knuckle (the metacarpophalangeal joint) and at its base"],"moves":["thumb.extension"],"synergists":["extensor_pollicis_longus","abductor_pollicis_longus"],"antagonists":["flexor_pollicis_brevis","flexor_pollicis_longus"],"wiki":"Extensor_pollicis_brevis_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_pollicis_longus":{"about":"The long extensor of the thumb. Its tendon hooks round a bump on the radius and borders the anatomical snuffbox; it straightens the whole thumb.","actions":["Extends the end joint of the thumb, and its other joints with it"],"moves":["thumb.extension"],"synergists":["extensor_pollicis_brevis","abductor_pollicis_longus"],"antagonists":["flexor_pollicis_longus","flexor_pollicis_brevis"],"wiki":"Extensor_pollicis_longus_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"extensor_indicis":{"about":"A slim, deep forearm muscle whose tendon joins the extensor tendon of the index finger, so that finger can straighten on its own, as in pointing.","actions":["Extends the index finger on its own, as in pointing","Helps extend the wrist"],"moves":["index.extension","wrist.extension"],"synergists":["extensor_digitorum"],"antagonists":["flexor_digitorum_superficialis","flexor_digitorum_profundus"],"wiki":"Extensor_indicis_muscle","nerve":["Posterior interosseous nerve (radial), C7–C8"]},"abductor_pollicis_brevis":{"about":"A small muscle in the fleshy ball of the thumb. It draws the thumb out from the palm.","actions":["Abducts the thumb, lifting it forward from the palm","Helps oppose it"],"moves":["thumb.abduction","thumb.opposition"],"synergists":{"abduction":["abductor_pollicis_longus"],"opposition":["opponens_pollicis","flexor_pollicis_brevis"]},"antagonists":{"abduction":["adductor_pollicis"]},"wiki":"Abductor_pollicis_brevis_muscle","nerve":["Recurrent branch of the median nerve, C8–T1"]},"flexor_pollicis_brevis":{"about":"A muscle in the ball of the thumb. It bends the thumb at its knuckle.","actions":["Flexes the thumb at its knuckle (the metacarpophalangeal joint)","Helps oppose it"],"moves":["thumb.mcp_flexion","thumb.opposition"],"synergists":{"flexion":["flexor_pollicis_longus"],"opposition":["opponens_pollicis","abductor_pollicis_brevis"]},"antagonists":{"flexion":["extensor_pollicis_brevis","extensor_pollicis_longus"]},"wiki":"Flexor_pollicis_brevis_muscle","heads":[{"name":"superficial head","note":"From the flexor retinaculum and the trapezium."},{"name":"deep head","note":"From the trapezoid and the capitate."}],"nerve":["Superficial head: recurrent branch of the median nerve, C8–T1","Deep head: deep branch of the ulnar nerve, C8–T1"]},"opponens_pollicis":{"about":"A muscle beneath the ball of the thumb. It swings the thumb across the palm to meet the fingertips, the movement behind every grip.","actions":["Opposes the thumb: swings its metacarpal across the palm and turns it, so the pad of the thumb can meet the fingers"],"moves":["thumb.opposition"],"synergists":["abductor_pollicis_brevis","flexor_pollicis_brevis","adductor_pollicis"],"antagonists":["extensor_pollicis_longus","extensor_pollicis_brevis","abductor_pollicis_longus"],"wiki":"Opponens_pollicis_muscle","nerve":["Recurrent branch of the median nerve, C8–T1"]},"adductor_pollicis":{"about":"A fan-shaped muscle deep in the palm. It pulls the thumb in toward the palm, as when pinching.","actions":["Adducts the thumb, drawing it back against the palm: the power of a pinch"],"moves":["thumb.adduction"],"synergists":["flexor_pollicis_brevis","dorsal_interossei_hand: the first"],"antagonists":["abductor_pollicis_longus","abductor_pollicis_brevis"],"wiki":"Adductor_pollicis_muscle","heads":[{"name":"oblique head","note":"From the capitate and the bases of the second and third metacarpals."},{"name":"transverse head","note":"From the front of the third metacarpal. The two heads meet at a sesamoid bone at the base of the thumb."}],"nerve":["Deep branch of the ulnar nerve, C8–T1"]},"abductor_digiti_minimi_hand":{"about":"The muscle along the little-finger edge of the palm. It spreads the little finger away from the others.","actions":["Abducts the little finger, spreading it from the ring finger","Helps flex it at the knuckle"],"moves":["little.abduction","little.mcp_flexion"],"synergists":["flexor_digiti_minimi_hand: flexing the knuckle"],"antagonists":["palmar_interossei: the one to the little finger"],"wiki":"Abductor_digiti_minimi_muscle_of_the_hand","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"flexor_digiti_minimi_hand":{"about":"A small muscle in the heel of the hand, beside the abductor of the little finger. It bends the little finger at its knuckle.","actions":["Flexes the little finger at its knuckle"],"moves":["little.mcp_flexion"],"synergists":["abductor_digiti_minimi_hand","Lumbricals","flexor_digitorum_superficialis","flexor_digitorum_profundus"],"antagonists":["extensor_digiti_minimi","extensor_digitorum"],"wiki":"Flexor_digiti_minimi_brevis_muscle_of_hand","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"opponens_digiti_minimi_hand":{"about":"A deep muscle under the ball of the little finger. It draws its metacarpal forward, cupping the palm.","actions":["Draws the little finger's metacarpal forward and turns it toward the thumb, cupping the palm"],"moves":["little.opposition"],"synergists":["flexor_digiti_minimi_hand","opponens_pollicis: from the other side of the palm"],"antagonists":["extensor_digiti_minimi"],"wiki":"Opponens_digiti_minimi_muscle_of_hand","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"palmar_interossei":{"about":"Small muscles between the metacarpals on the palm side. They draw the fingers together.","actions":["Adduct the index, ring and little fingers toward the middle finger","With the lumbricals, flex the knuckles while straightening the finger joints"],"moves":["fingers.adduction","fingers.mcp_flexion"],"synergists":{"flexing the knuckles with the fingers straight":["Lumbricals","dorsal_interossei_hand"]},"antagonists":{"adduction":["dorsal_interossei_hand","abductor_digiti_minimi_hand"]},"wiki":"Palmar_interossei_muscles","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"dorsal_interossei_hand":{"about":"Four two-headed muscles filling the spaces between the metacarpals. They spread the fingers apart.","actions":["Abduct the index, middle and ring fingers away from the line of the middle finger","With the lumbricals, flex the knuckles while straightening the finger joints"],"moves":["fingers.abduction",null],"synergists":{"abduction":["abductor_digiti_minimi_hand: for the little finger"],"flexing the knuckles with the fingers straight":["Lumbricals","palmar_interossei"]},"antagonists":{"abduction":["palmar_interossei"]},"wiki":"Dorsal_interossei_of_the_hand","nerve":["Deep branch of the ulnar nerve, C8–T1"]},"iliacus":{"about":"A fan-shaped muscle filling the inner bowl of the hip bone. With the psoas major it is the strongest bender of the hip.","actions":["Flexes the thigh at the hip (with psoas major, as iliopsoas: the strongest hip flexor)","With the thigh fixed: tilts the pelvis forward and flexes the trunk on the hip"],"moves":["hip.flexion",["pelvis.anterior_tilt","hip.trunk_flexion"]],"synergists":["psoas_major","rectus_femoris","sartorius","Tensor fasciae latae","pectineus"],"antagonists":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"],"wiki":"Iliacus_muscle","nerve":["Femoral nerve, L2–L3"]},"psoas_major":{"about":"A long muscle beside the lumbar spine that passes over the brim of the pelvis to the thigh. It bends the hip, lifting the thigh, and steadies the lower back.","actions":["Flexes the thigh at the hip (with iliacus, as iliopsoas: the strongest hip flexor)","With the thigh fixed: flexes the trunk on the hip, as in sitting up","One side: bends the lower back to its own side"],"moves":["hip.flexion","hip.trunk_flexion","trunk.lateral:same"],"synergists":{"hip flexion":["iliacus","rectus_femoris","sartorius","Tensor fasciae latae","pectineus"],"flexing the trunk":["iliacus","rectus_abdominis"]},"antagonists":{"hip flexion":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"]},"wiki":"Psoas_major_muscle","nerve":["Anterior rami of the lumbar nerves, L1–L3"]},"gluteus_maximus":{"about":"The largest muscle in the body, forming the buttock. It straightens the hip powerfully, as when climbing stairs or rising from a chair.","actions":["Extends the thigh at the hip, most strongly from a bent position: climbing, rising from a seat","Rotates it laterally","Upper fibres abduct it; lower fibres adduct it","Through the iliotibial tract, steadies the straightened knee"],"moves":["hip.extension","hip.lateral_rotation",["hip.abduction","hip.adduction"],null],"synergists":{"hip extension":["biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"],"lateral rotation":["piriformis","obturator_internus","gemellus_superior","gemellus_inferior","quadratus_femoris","obturator_externus"]},"antagonists":{"hip extension":["iliacus","psoas_major","rectus_femoris","sartorius","Tensor fasciae latae"],"lateral rotation":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"]},"wiki":"Gluteus_maximus","nerve":["Inferior gluteal nerve, L5–S2"]},"gluteus_medius":{"about":"A thick, fan-shaped muscle on the side of the hip, under the gluteus maximus. It keeps the pelvis level when you stand on one leg.","actions":["Abducts the thigh at the hip","Front fibres rotate it medially; back fibres rotate it laterally","Keeps the pelvis level when the other foot is off the ground"],"moves":["hip.abduction",["hip.medial_rotation","hip.lateral_rotation"],null],"synergists":{"abduction":["gluteus_minimus","Tensor fasciae latae","sartorius"],"medial rotation":["gluteus_minimus","Tensor fasciae latae"]},"antagonists":{"abduction":["adductor_longus","adductor_brevis","adductor_magnus","gracilis","pectineus"],"medial rotation":["gluteus_maximus","piriformis","obturator_internus","quadratus_femoris"]},"wiki":"Gluteus_medius","nerve":["Superior gluteal nerve, L4–S1"]},"gluteus_minimus":{"about":"The smallest and deepest of the gluteal muscles, beneath the gluteus medius. It helps keep the pelvis level and turns the thigh inward.","actions":["Abducts the thigh at the hip","Rotates it medially","Keeps the pelvis level when the other foot is off the ground"],"moves":["hip.abduction",null,null],"synergists":{"abduction":["gluteus_medius","Tensor fasciae latae"],"medial rotation":["gluteus_medius: front fibres","Tensor fasciae latae"]},"antagonists":{"abduction":["adductor_longus","adductor_brevis","adductor_magnus","gracilis","pectineus"],"medial rotation":["gluteus_maximus","piriformis","obturator_internus","quadratus_femoris"]},"wiki":"Gluteus_minimus","nerve":["Superior gluteal nerve, L4–S1"]},"piriformis":{"about":"A pear-shaped muscle that leaves the pelvis through the greater sciatic foramen. It turns the thigh outward; the sciatic nerve usually passes just below it.","actions":["Rotates the extended thigh laterally","Abducts the flexed thigh","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation","hip.horizontal_abduction",null],"synergists":{"lateral rotation":["gluteus_maximus","obturator_internus","gemellus_superior","gemellus_inferior","quadratus_femoris","obturator_externus"],"abduction":["gluteus_medius","gluteus_minimus"]},"antagonists":{"lateral rotation":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"abduction":["adductor_longus","adductor_brevis","adductor_magnus"]},"wiki":"Piriformis_muscle","nerve":["Nerve to piriformis, S1–S2"]},"gemellus_superior":{"about":"A small muscle running alongside the tendon of the obturator internus, above it. It helps turn the thigh outward.","actions":["Rotates the extended thigh laterally, with obturator internus","Abducts the flexed thigh","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation","hip.horizontal_abduction",null],"synergists":["piriformis","obturator_internus","gemellus_inferior","quadratus_femoris","obturator_externus"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"Gemelli_muscles#Superior_gemellus_muscle","nerve":["Nerve to obturator internus, L5–S2"]},"gemellus_inferior":{"about":"A small muscle running alongside the tendon of the obturator internus, below it. It helps turn the thigh outward.","actions":["Rotates the extended thigh laterally, with obturator internus","Abducts the flexed thigh","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation","hip.horizontal_abduction",null],"synergists":["piriformis","obturator_internus","gemellus_superior","quadratus_femoris","obturator_externus"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"Gemelli_muscles#Inferior_gemellus_muscle","nerve":["Nerve to quadratus femoris, L4–S1"]},"obturator_internus":{"about":"A muscle lining the inside of the pelvis whose tendon turns sharply around the edge of the ischium to reach the hip. It turns the thigh outward.","actions":["Rotates the extended thigh laterally","Abducts the flexed thigh","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation","hip.horizontal_abduction",null],"synergists":["piriformis","gemellus_superior","gemellus_inferior","quadratus_femoris","obturator_externus"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"Internal_obturator_muscle","nerve":["Nerve to obturator internus, L5–S2"]},"obturator_externus":{"about":"A flat muscle covering the outside of the obturator foramen, the large opening in the hip bone. It turns the thigh outward.","actions":["Rotates the thigh laterally","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation",null],"synergists":["piriformis","obturator_internus","gemellus_superior","gemellus_inferior","quadratus_femoris"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"External_obturator_muscle","nerve":["Obturator nerve, posterior branch, L3–L4"]},"quadratus_femoris":{"about":"A flat, square muscle at the back of the hip, below the hip joint. It turns the thigh outward.","actions":["Rotates the thigh laterally","Holds the head of the femur in its socket"],"moves":["hip.lateral_rotation",null],"synergists":["piriformis","obturator_internus","gemellus_superior","gemellus_inferior","obturator_externus"],"antagonists":["gluteus_minimus","gluteus_medius: front fibres","Tensor fasciae latae"],"wiki":"Quadratus_femoris_muscle","nerve":["Nerve to quadratus femoris, L4–S1"]},"sartorius":{"about":"The longest muscle in the body, a strap running diagonally across the thigh. It helps cross the legs: it bends the hip and knee and turns the thigh outward.","actions":["At the hip: flexes the thigh, abducts it and rotates it laterally","At the knee: flexes the leg and, once it is bent, rotates it medially","Together these cross one leg over the other, the tailor's position"],"moves":[["hip.flexion","hip.abduction","hip.lateral_rotation"],["knee.flexion","knee.medial_rotation"],"hip.tailor"],"synergists":{"hip flexion":["iliacus","psoas_major","rectus_femoris","Tensor fasciae latae"],"knee flexion":["biceps_femoris","semitendinosus","semimembranosus","gracilis"],"medial rotation of the leg":["semitendinosus","semimembranosus","gracilis","popliteus"]},"antagonists":{"hip flexion":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"],"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"]},"wiki":"Sartorius_muscle","nerve":["Femoral nerve, L2–L3"]},"rectus_femoris":{"about":"The middle muscle of the quadriceps, and the only one that crosses the hip. It straightens the knee and helps bend the hip, as in a kick.","actions":["Extends the leg at the knee (with the three vasti, as quadriceps)","Flexes the thigh at the hip: the only part of quadriceps that crosses it"],"moves":["knee.extension","hip.flexion"],"synergists":{"knee extension":["vastus_lateralis","vastus_medialis","vastus_intermedius"],"hip flexion":["iliacus","psoas_major","sartorius","Tensor fasciae latae","pectineus"]},"antagonists":{"knee extension":["biceps_femoris","semitendinosus","semimembranosus"],"hip flexion":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"]},"wiki":"Rectus_femoris_muscle","heads":[{"name":"straight head","note":"From the anterior inferior iliac spine."},{"name":"reflected head","note":"From a groove just above the rim of the hip socket."}],"nerve":["Femoral nerve, L2–L4"]},"vastus_lateralis":{"about":"The largest part of the quadriceps, on the outer side of the thigh. It straightens the knee.","actions":["Extends the leg at the knee"],"moves":["knee.extension"],"synergists":["rectus_femoris","vastus_medialis","vastus_intermedius"],"antagonists":["biceps_femoris","semitendinosus","semimembranosus"],"wiki":"Vastus_lateralis_muscle","nerve":["Femoral nerve, L2–L4"]},"vastus_medialis":{"about":"The quadriceps muscle of the inner thigh, with a teardrop-shaped bulge above the knee. It straightens the knee and keeps the kneecap on track.","actions":["Extends the leg at the knee","Its lowest fibres keep the patella on track"],"moves":["knee.extension",null],"synergists":["rectus_femoris","vastus_lateralis","vastus_intermedius"],"antagonists":["biceps_femoris","semitendinosus","semimembranosus"],"wiki":"Vastus_medialis","nerve":["Femoral nerve, L2–L4"]},"vastus_intermedius":{"about":"The deepest part of the quadriceps, lying on the femur under the rectus femoris. It straightens the knee.","actions":["Extends the leg at the knee"],"moves":["knee.extension"],"synergists":["rectus_femoris","vastus_lateralis","vastus_medialis"],"antagonists":["biceps_femoris","semitendinosus","semimembranosus"],"wiki":"Vastus_intermedius_muscle","nerve":["Femoral nerve, L2–L4"]},"pectineus":{"about":"A flat, square muscle at the top of the inner thigh. It draws the thigh inward and bends the hip.","actions":["Adducts the thigh","Flexes it at the hip"],"moves":["hip.adduction","hip.flexion"],"synergists":{"adduction":["adductor_longus","adductor_brevis","adductor_magnus","gracilis"],"hip flexion":["iliacus","psoas_major","rectus_femoris","sartorius"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"],"hip flexion":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus","adductor_magnus: hamstring part"]},"wiki":"Pectineus_muscle","nerve":["Femoral nerve, sometimes the obturator nerve as well, L2–L3"]},"adductor_longus":{"about":"A fan-shaped muscle of the inner thigh, the most forward of the adductors. It draws the thigh inward, and is the one usually hurt in a groin strain.","actions":["Adducts the thigh","Helps flex it at the hip"],"moves":["hip.adduction","hip.flexion"],"synergists":{"adduction":["adductor_brevis","adductor_magnus","gracilis","pectineus"],"hip flexion":["iliacus","psoas_major","pectineus"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"]},"wiki":"Adductor_longus_muscle","nerve":["Obturator nerve, anterior branch, L2–L4"]},"adductor_brevis":{"about":"A short adductor lying beneath the adductor longus. It draws the thigh inward.","actions":["Adducts the thigh","Helps flex it at the hip"],"moves":["hip.adduction",null],"synergists":{"adduction":["adductor_longus","adductor_magnus","gracilis","pectineus"],"hip flexion":["iliacus","psoas_major","pectineus"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"]},"wiki":"Adductor_brevis_muscle","nerve":["Obturator nerve, L2–L4"]},"adductor_magnus":{"about":"The largest of the adductors, a big triangular muscle of the inner thigh. It draws the thigh inward, and its hamstring part also straightens the hip.","actions":["Adducts the thigh","Its front (adductor) part helps flex the thigh at the hip","Its back (hamstring) part extends it"],"moves":["hip.adduction",null,"hip.extension"],"synergists":{"adduction":["adductor_longus","adductor_brevis","gracilis","pectineus"],"hip extension":["gluteus_maximus","biceps_femoris: long head","semitendinosus","semimembranosus"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"],"hip extension":["iliacus","psoas_major","rectus_femoris"]},"wiki":"Adductor_magnus_muscle","heads":[{"name":"adductor part","note":"From the inferior pubic ramus and the ischial ramus, to the linea aspera. It draws the thigh in."},{"name":"hamstring part","note":"From the ischial tuberosity, to the adductor tubercle. It also straightens the hip."}],"nerve":["Adductor part: obturator nerve, posterior branch, L2–L4","Hamstring part: tibial part of the sciatic nerve, L4"]},"adductor_minimus":{"about":"The upper part of the adductor magnus, often separate from the rest. It draws the thigh inward.","actions":["Adducts the thigh and rotates it laterally: the uppermost part of adductor magnus"],"moves":[["hip.adduction","hip.lateral_rotation"]],"synergists":["adductor_magnus","adductor_brevis","adductor_longus","pectineus"],"antagonists":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"],"wiki":"Adductor_minimus_muscle","nerve":["Obturator nerve, posterior branch, L2–L4"]},"gracilis":{"about":"A long, thin muscle down the inside of the thigh. It draws the thigh inward and bends the knee.","actions":["Adducts the thigh","Flexes the leg at the knee","Rotates the bent leg medially"],"moves":["hip.adduction","knee.flexion","knee.medial_rotation"],"synergists":{"adduction":["adductor_longus","adductor_brevis","adductor_magnus","pectineus"],"knee flexion":["biceps_femoris","semitendinosus","semimembranosus","sartorius"],"medial rotation of the leg":["semitendinosus","semimembranosus","sartorius","popliteus"]},"antagonists":{"adduction":["gluteus_medius","gluteus_minimus","Tensor fasciae latae"],"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"],"medial rotation of the leg":["biceps_femoris"]},"wiki":"Gracilis_muscle","nerve":["Obturator nerve, anterior branch, L2–L3"]},"biceps_femoris":{"about":"The outer hamstring, with a long head and a short head. It bends the knee and straightens the hip.","actions":["Flexes the leg at the knee","Rotates the bent leg laterally","Long head: extends the thigh at the hip"],"moves":["knee.flexion","knee.lateral_rotation","hip.extension"],"synergists":{"knee flexion":["semitendinosus","semimembranosus","gracilis","sartorius","gastrocnemius","popliteus"],"hip extension":["gluteus_maximus","semitendinosus","semimembranosus","adductor_magnus: hamstring part"]},"antagonists":{"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"],"hip extension":["iliacus","psoas_major","rectus_femoris"],"lateral rotation of the leg":["semitendinosus","semimembranosus","gracilis","sartorius","popliteus"]},"wiki":"Biceps_femoris_muscle","heads":[{"name":"long head","note":"From the ischial tuberosity, with the semitendinosus. It crosses the hip as well as the knee."},{"name":"short head","note":"From the lateral lip of the linea aspera. It crosses the knee only."}],"nerve":["Long head: tibial part of the sciatic nerve, L5–S2","Short head: common fibular part of the sciatic nerve, L5–S2"]},"semitendinosus":{"about":"One of the inner hamstrings, named for its long tendon. It bends the knee and straightens the hip.","actions":["Flexes the leg at the knee","Rotates the bent leg medially","Extends the thigh at the hip"],"moves":["knee.flexion","knee.medial_rotation","hip.extension"],"synergists":{"knee flexion":["biceps_femoris","semimembranosus","gracilis","sartorius","gastrocnemius","popliteus"],"hip extension":["gluteus_maximus","biceps_femoris: long head","semimembranosus","adductor_magnus: hamstring part"],"medial rotation of the leg":["semimembranosus","gracilis","sartorius","popliteus"]},"antagonists":{"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"],"hip extension":["iliacus","psoas_major","rectus_femoris"],"medial rotation of the leg":["biceps_femoris"]},"wiki":"Semitendinosus_muscle","nerve":["Tibial part of the sciatic nerve, L5–S2"]},"semimembranosus":{"about":"The broad, flat inner hamstring beneath the semitendinosus. It bends the knee and straightens the hip.","actions":["Flexes the leg at the knee","Rotates the bent leg medially","Extends the thigh at the hip"],"moves":["knee.flexion","knee.medial_rotation","hip.extension"],"synergists":{"knee flexion":["biceps_femoris","semitendinosus","gracilis","sartorius","gastrocnemius","popliteus"],"hip extension":["gluteus_maximus","biceps_femoris: long head","semitendinosus","adductor_magnus: hamstring part"],"medial rotation of the leg":["semitendinosus","gracilis","sartorius","popliteus"]},"antagonists":{"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"],"hip extension":["iliacus","psoas_major","rectus_femoris"],"medial rotation of the leg":["biceps_femoris"]},"wiki":"Semimembranosus_muscle","nerve":["Tibial part of the sciatic nerve, L5–S2"]},"tibialis_anterior":{"about":"The muscle down the front of the shin. It lifts the foot at the ankle and turns the sole inward; when it is weak, the toes drag.","actions":["Dorsiflexes the foot at the ankle","Inverts it, turning the sole inward","Holds up the inner arch of the foot"],"moves":["ankle.dorsiflexion","foot.inversion",null],"synergists":{"dorsiflexion":["extensor_digitorum_longus","extensor_hallucis_longus","fibularis_tertius"],"inversion":["tibialis_posterior","flexor_hallucis_longus","flexor_digitorum_longus"]},"antagonists":{"dorsiflexion":["gastrocnemius","soleus","tibialis_posterior"],"inversion":["fibularis_longus","fibularis_brevis","fibularis_tertius"]},"wiki":"Tibialis_anterior_muscle","nerve":["Deep fibular nerve, L4–L5"]},"extensor_hallucis_longus":{"about":"A thin muscle between the tibialis anterior and the long toe extensor. It lifts the big toe and helps lift the foot.","actions":["Extends the big toe","Helps dorsiflex the foot"],"moves":["bigtoe.extension","ankle.dorsiflexion"],"synergists":{"extending the big toe":["extensor_hallucis_brevis"],"dorsiflexion":["tibialis_anterior","extensor_digitorum_longus","fibularis_tertius"]},"antagonists":{"extending the big toe":["flexor_hallucis_longus","flexor_hallucis_brevis"],"dorsiflexion":["gastrocnemius","soleus"]},"wiki":"Extensor_hallucis_longus_muscle","nerve":["Deep fibular nerve, L5–S1"]},"extensor_digitorum_longus":{"about":"A muscle on the front of the leg whose four tendons fan out to the smaller toes. It lifts the toes and the foot.","actions":["Extends the four smaller toes","Helps dorsiflex the foot"],"moves":["toes.extension","ankle.dorsiflexion"],"synergists":{"extending the toes":["extensor_digitorum_brevis"],"dorsiflexion":["tibialis_anterior","extensor_hallucis_longus","fibularis_tertius"]},"antagonists":{"extending the toes":["flexor_digitorum_longus","flexor_digitorum_brevis"],"dorsiflexion":["gastrocnemius","soleus"]},"wiki":"Extensor_digitorum_longus_muscle","nerve":["Deep fibular nerve, L5–S1"]},"fibularis_tertius":{"about":"A small muscle split off the long toe extensor, going to the fifth metatarsal. It lifts the foot and turns the sole outward.","actions":["Helps dorsiflex the foot","Everts it, turning the sole outward"],"moves":["ankle.dorsiflexion","foot.eversion"],"synergists":{"dorsiflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"],"eversion":["fibularis_longus","fibularis_brevis"]},"antagonists":{"dorsiflexion":["gastrocnemius","soleus"],"eversion":["tibialis_anterior","tibialis_posterior"]},"wiki":"Fibularis_tertius","nerve":["Deep fibular nerve, L5–S1"]},"fibularis_longus":{"about":"A muscle on the outer side of the leg whose tendon passes behind the ankle and right across the sole. It turns the sole outward and supports the arches.","actions":["Everts the foot, turning the sole outward","Helps plantarflex it","Holds up the transverse arch and presses the ball of the big toe to the ground"],"moves":["foot.eversion",null,null],"synergists":{"eversion":["fibularis_brevis","fibularis_tertius"],"plantarflexion":["gastrocnemius","soleus","fibularis_brevis"]},"antagonists":{"eversion":["tibialis_anterior","tibialis_posterior"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Fibularis_longus","nerve":["Superficial fibular nerve, L5–S2"]},"fibularis_brevis":{"about":"A muscle lying under the fibularis longus, ending at the outer edge of the foot. It turns the sole outward.","actions":["Everts the foot, turning the sole outward","Helps plantarflex it"],"moves":["foot.eversion",null],"synergists":{"eversion":["fibularis_longus","fibularis_tertius"],"plantarflexion":["gastrocnemius","soleus","fibularis_longus"]},"antagonists":{"eversion":["tibialis_anterior","tibialis_posterior"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Fibularis_brevis","nerve":["Superficial fibular nerve, L5–S2"]},"gastrocnemius":{"about":"The two-headed muscle that shapes the calf. Through the Achilles tendon it points the foot, giving the push in walking, running and jumping.","actions":["Plantarflexes the foot at the ankle: rising on the toes, pushing off","Helps flex the leg at the knee"],"moves":["ankle.plantarflexion",null],"synergists":{"plantarflexion":["soleus","plantaris","tibialis_posterior","flexor_hallucis_longus","flexor_digitorum_longus","fibularis_longus","fibularis_brevis"],"knee flexion":["biceps_femoris","semitendinosus","semimembranosus","popliteus"]},"antagonists":{"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus","fibularis_tertius"],"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"]},"wiki":"Gastrocnemius_muscle","heads":[{"name":"medial head","note":"The larger head, from just above the medial condyle of the femur."},{"name":"lateral head","note":"From the lateral surface of the lateral condyle."}],"nerve":["Tibial nerve, S1–S2"]},"soleus":{"about":"A broad, flat calf muscle beneath the gastrocnemius, sharing its Achilles tendon. It points the foot, and keeps you from tipping forward as you stand.","actions":["Plantarflexes the foot at the ankle","Steadies the leg over the foot in standing"],"moves":["ankle.plantarflexion",null],"synergists":["gastrocnemius","plantaris","tibialis_posterior","flexor_hallucis_longus","flexor_digitorum_longus","fibularis_longus","fibularis_brevis"],"antagonists":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus","fibularis_tertius"],"wiki":"Soleus_muscle","nerve":["Tibial nerve, S1–S2"]},"plantaris":{"about":"A small muscle with a very long, thin tendon down the calf; some people have none. It weakly helps point the foot.","actions":["Weakly helps plantarflex the foot and flex the knee"],"moves":[["ankle.plantarflexion"]],"synergists":["gastrocnemius","soleus"],"antagonists":["tibialis_anterior"],"wiki":"Plantaris_muscle","nerve":["Tibial nerve, S1–S2"]},"popliteus":{"about":"A small muscle behind the knee. It unlocks the straightened knee, turning the femur on the tibia so the knee can bend.","actions":["Unlocks the straightened knee: rotates the tibia medially on the femur, or the femur laterally on the planted tibia","Helps flex the leg at the knee"],"moves":["knee.medial_rotation",null],"synergists":{"medial rotation of the leg":["semitendinosus","semimembranosus","gracilis","sartorius"],"knee flexion":["biceps_femoris","semitendinosus","semimembranosus"]},"antagonists":{"medial rotation of the leg":["biceps_femoris"],"knee flexion":["rectus_femoris","vastus_lateralis","vastus_medialis","vastus_intermedius"]},"wiki":"Popliteus_muscle","nerve":["Tibial nerve, L4–S1"]},"flexor_hallucis_longus":{"about":"A deep calf muscle whose tendon runs under the foot to the big toe. It bends the big toe and gives the last push off the ground in walking.","actions":["Flexes the big toe: the push-off in walking","Helps plantarflex the foot and invert it","Holds up the inner arch of the foot"],"moves":["bigtoe.flexion",["ankle.plantarflexion","foot.inversion"],null],"synergists":{"flexing the big toe":["flexor_hallucis_brevis"],"plantarflexion":["gastrocnemius","soleus","tibialis_posterior","flexor_digitorum_longus"]},"antagonists":{"flexing the big toe":["extensor_hallucis_longus","extensor_hallucis_brevis"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Flexor_hallucis_longus_muscle","nerve":["Tibial nerve, S2–S3"]},"flexor_digitorum_longus":{"about":"A deep calf muscle whose tendon splits into four under the foot. It curls the smaller toes and helps point the foot.","actions":["Flexes the four smaller toes","Helps plantarflex the foot and invert it"],"moves":["toes.flexion",null],"synergists":{"flexing the toes":["flexor_digitorum_brevis","Quadratus plantae","Lumbricals of the foot: at the knuckles"],"plantarflexion":["gastrocnemius","soleus","tibialis_posterior","flexor_hallucis_longus"]},"antagonists":{"flexing the toes":["extensor_digitorum_longus","extensor_digitorum_brevis"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Flexor_digitorum_longus_muscle","nerve":["Tibial nerve, S2–S3"]},"tibialis_posterior":{"about":"The deepest calf muscle, its tendon passing behind the inner ankle. It points the foot, turns the sole inward and holds up the arch.","actions":["Inverts the foot, turning the sole inward","Helps plantarflex it","The main support of the inner arch of the foot"],"moves":["foot.inversion","ankle.plantarflexion",null],"synergists":{"inversion":["tibialis_anterior","flexor_hallucis_longus","flexor_digitorum_longus"],"plantarflexion":["gastrocnemius","soleus","flexor_hallucis_longus","flexor_digitorum_longus"]},"antagonists":{"inversion":["fibularis_longus","fibularis_brevis","fibularis_tertius"],"plantarflexion":["tibialis_anterior","extensor_digitorum_longus","extensor_hallucis_longus"]},"wiki":"Tibialis_posterior_muscle","nerve":["Tibial nerve, L4–L5"]},"extensor_digitorum_brevis":{"about":"A small muscle on the top of the foot. It helps straighten the second, third and fourth toes.","actions":["Helps extend the second, third and fourth toes"],"moves":["toes.extension"],"synergists":["extensor_digitorum_longus"],"antagonists":["flexor_digitorum_longus","flexor_digitorum_brevis"],"wiki":"Extensor_digitorum_brevis_muscle","nerve":["Deep fibular nerve, L5–S1"]},"extensor_hallucis_brevis":{"about":"The part of the short toe extensor that goes to the big toe. It straightens the big toe.","actions":["Helps extend the big toe at its knuckle"],"moves":["bigtoe.extension"],"synergists":["extensor_hallucis_longus"],"antagonists":["flexor_hallucis_brevis","flexor_hallucis_longus"],"wiki":"Extensor_hallucis_brevis_muscle","nerve":["Deep fibular nerve, L5–S1"]},"abductor_hallucis":{"about":"The muscle along the inner edge of the sole. It draws the big toe away from the others and supports the arch.","actions":["Abducts the big toe, away from the second toe","Helps flex it","Supports the inner arch of the foot"],"moves":["bigtoe.abduction","bigtoe.flexion",null],"synergists":["flexor_hallucis_brevis: flexing the big toe"],"antagonists":["adductor_hallucis"],"wiki":"Abductor_hallucis_muscle","nerve":["Medial plantar nerve, S2–S3"]},"flexor_digitorum_brevis":{"about":"The middle muscle of the sole. It bends the middle joints of the four smaller toes.","actions":["Flexes the four smaller toes at their middle joints","Supports the arch of the foot"],"moves":["toes.flexion",null],"synergists":["flexor_digitorum_longus","Quadratus plantae","Lumbricals of the foot: at the knuckles"],"antagonists":["extensor_digitorum_longus","extensor_digitorum_brevis"],"wiki":"Flexor_digitorum_brevis_muscle","nerve":["Medial plantar nerve, S2–S3"]},"abductor_digiti_minimi_foot":{"about":"The muscle along the outer edge of the sole. It draws the little toe away from the others and bends it.","actions":["Abducts the little toe and helps flex it","Supports the outer arch of the foot"],"moves":[["littletoe.abduction","littletoe.flexion"],null],"synergists":["flexor_digiti_minimi_foot: flexing the little toe"],"antagonists":["plantar_interossei: the one to the little toe"],"wiki":"Abductor_digiti_minimi_muscle_of_foot","nerve":["Lateral plantar nerve, S2–S3"]},"flexor_hallucis_brevis":{"about":"A two-headed muscle under the big toe's metatarsal. It bends the big toe at its base; two small sesamoid bones sit in its tendons.","actions":["Flexes the big toe at its knuckle"],"moves":["bigtoe.mtp_flexion"],"synergists":["flexor_hallucis_longus","abductor_hallucis","adductor_hallucis"],"antagonists":["extensor_hallucis_longus","extensor_hallucis_brevis"],"wiki":"Flexor_hallucis_brevis_muscle","heads":[{"name":"medial head","note":"Ends on the medial base of the big toe’s proximal phalanx, alongside the abductor hallucis."},{"name":"lateral head","note":"Ends on the lateral base, alongside the adductor hallucis. A sesamoid bone sits in each head’s tendon."}],"nerve":["Medial plantar nerve, S2–S3"]},"adductor_hallucis":{"about":"A deep muscle of the sole with two heads, one slanting and one running across. It draws the big toe toward the others and supports the arch.","actions":["Adducts the big toe, toward the second toe","Holds the heads of the metatarsals together, keeping the transverse arch"],"moves":["bigtoe.adduction",null],"synergists":["flexor_hallucis_brevis: flexing the big toe"],"antagonists":["abductor_hallucis"],"wiki":"Adductor_hallucis_muscle","heads":[{"name":"oblique head","note":"From the bases of the second to fourth metatarsals."},{"name":"transverse head","note":"From the plantar ligaments of the joints at the bases of the third to fifth toes, running across the sole."}],"nerve":["Deep branch of the lateral plantar nerve, S2–S3"]},"flexor_digiti_minimi_foot":{"about":"A small muscle under the fifth metatarsal. It bends the little toe at its base.","actions":["Flexes the little toe at its knuckle"],"moves":["littletoe.flexion"],"synergists":["abductor_digiti_minimi_foot","flexor_digitorum_longus","flexor_digitorum_brevis"],"antagonists":["extensor_digitorum_longus"],"wiki":"Flexor_digiti_minimi_brevis_muscle_of_foot","nerve":["Lateral plantar nerve, superficial branch, S2–S3"]},"plantar_interossei":{"about":"Three muscles on the underside of the foot, between the metatarsals. They draw the toes together.","actions":["Adduct the third, fourth and fifth toes toward the second toe","Flex their knuckles"],"moves":["toes.adduction",null],"synergists":{"flexing the knuckles":["Lumbricals of the foot","dorsal_interossei_foot"]},"antagonists":{"adduction":["dorsal_interossei_foot","abductor_digiti_minimi_foot"]},"wiki":"Plantar_interossei_muscles","heads":[{"name":"first plantar interosseous","note":"To the third toe.","part":"First plantar interosseous of right foot"},{"name":"second plantar interosseous","note":"To the fourth toe.","part":"Second plantar interosseous of right foot"},{"name":"third plantar interosseous","note":"To the little toe.","part":"Third plantar interosseous of right foot"}],"nerve":["Lateral plantar nerve, S2–S3"]},"dorsal_interossei_foot":{"about":"Four two-headed muscles between the metatarsals. They spread the toes apart.","actions":["Abduct the second, third and fourth toes away from the line of the second toe","Flex their knuckles"],"moves":["toes.abduction",null],"synergists":{"abduction":["abductor_digiti_minimi_foot: for the little toe","abductor_hallucis: for the big toe"],"flexing the knuckles":["Lumbricals of the foot","plantar_interossei"]},"antagonists":{"abduction":["plantar_interossei"]},"wiki":"Dorsal_interossei_of_the_foot","nerve":["Lateral plantar nerve, S2–S3"]}}`)},Vi=`https://en.wikipedia.org/wiki/`,Hi=/^[a-z0-9_]+$/;function Ui(e,t){let n=Bi.muscles[e];if(!n)return null;let[r,i]=n.wiki.split(`#`),a=e=>e.replace(/_/g,` `);return{about:n.about,url:Vi+n.wiki,title:i?`${a(r)}: ${a(i)}`:a(r),heads:n.heads??[],actions:n.actions??[],synergists:t?Gi(n.synergists,t):[],antagonists:t?Gi(n.antagonists,t):[],facts:n.nerve?.length?[[`Nerve`,n.nerve.map(e=>({text:e}))]]:[]}}function Wi(e){return(Bi.muscles[e]?.moves??[]).map(e=>e==null?[]:Array.isArray(e)?e:[e])}function Gi(e,t){if(!e)return[];if(typeof e==`string`)return[{text:e}];let n=e=>e.map(e=>Ki(e,t)).join(`, `);return Array.isArray(e)?[{text:n(e)}]:Object.entries(e).map(([e,t])=>({label:Ri(e),text:n(t)}))}function Ki(e,t){let n=e.indexOf(`: `),r=n<0?e:e.slice(0,n),i=n<0?``:e.slice(n+2),a=Hi.test(r)&&t(r)||Ri(r.replace(/_/g,` `));return i?a.endsWith(`)`)?`${a}, ${i}`:`${a} (${i})`:a}var qi={organs:JSON.parse(`{"frontal_lobe":{"about":"The largest lobe of the cerebrum, in front of the central sulcus. It plans and starts movement, and handles judgement, attention and working memory; on the left it usually produces speech.","wiki":"Frontal_lobe"},"parietal_lobe":{"about":"The lobe behind the central sulcus. Its front strip receives touch, pain and position sense from the body; the rest brings the senses together to place the body and things around it in space.","wiki":"Parietal_lobe"},"temporal_lobe":{"about":"The lobe below the lateral sulcus, beside the ear. It holds the hearing cortex, helps understand language and recognise faces, and through the hippocampus inside it lays down new memories.","wiki":"Temporal_lobe"},"occipital_lobe":{"about":"The lobe at the back of the cerebrum, behind the parieto-occipital sulcus. It is the brain's centre for sight: the primary visual cortex lines the calcarine sulcus on its inner face.","wiki":"Occipital_lobe"},"insula":{"about":"A lobe of cortex folded deep in the lateral sulcus, hidden by the frontal, parietal and temporal lobes and ringed by the circular sulcus. It senses the body's inner state: heartbeat, gut, taste, pain.","wiki":"Insular_cortex"},"limbic_lobe":{"about":"The ring of cortex on the inner face of each hemisphere, curving around the corpus callosum: the cingulate and parahippocampal gyri, with the hippocampus. It is central to emotion and memory.","wiki":"Limbic_lobe"},"midbrain":{"about":"The top of the brainstem, between the diencephalon and the pons. Its back carries the colliculi, relays for sight and hearing; it holds nuclei that move the eyes and the substantia nigra.","wiki":"Midbrain"},"pons":{"about":"The bulging middle of the brainstem, between the midbrain and the medulla. It relays signals from the cerebrum to the cerebellum and holds nuclei for chewing, facial movement and breathing rhythm.","wiki":"Pons"},"medulla":{"about":"The lowest part of the brainstem, becoming the spinal cord at the foramen magnum. Its centres keep the heart beating, set blood pressure and drive breathing, and run swallowing and coughing.","wiki":"Medulla_oblongata"},"cerebellum":{"about":"The 'little brain' under the occipital lobes, behind the pons. It coordinates movement, balance and posture and fine-tunes skilled actions; three pairs of peduncles tie it to the brainstem.","wiki":"Cerebellum"},"lateral_ventricle":{"about":"The largest of the brain's four fluid-filled cavities, one in each hemisphere, curving from the frontal lobe back and down into the temporal lobe. Their choroid plexus makes most spinal fluid.","wiki":"Lateral_ventricles"},"choroid_plexus":{"about":"Tufts of capillaries wrapped in special lining cells inside the ventricles. They filter blood plasma into cerebrospinal fluid, about half a litre a day.","wiki":"Choroid_plexus"},"third_ventricle":{"about":"A narrow slit of a ventricle in the midline between the two thalami. Spinal fluid enters it from the lateral ventricles and leaves down the cerebral aqueduct.","wiki":"Third_ventricle"},"cerebral_aqueduct":{"about":"The narrow channel through the midbrain joining the third and fourth ventricles. If it narrows, fluid backs up in the ventricles above it: hydrocephalus.","wiki":"Cerebral_aqueduct"},"fourth_ventricle":{"about":"The tent-shaped ventricle between the pons and medulla in front and the cerebellum behind. Spinal fluid leaves it through three openings into the space round the brain.","wiki":"Fourth_ventricle"},"central_canal":{"about":"The tiny fluid-filled canal down the middle of the spinal cord, carrying on from the fourth ventricle. In adults it is often closed in places.","wiki":"Central_canal"},"cranial_subarachnoid_space":{"about":"The fluid-filled space between the arachnoid and the pia round the brain. Spinal fluid circulates here and drains into the venous sinuses through the arachnoid granulations.","wiki":"Meninges#Subarachnoid_space"},"spinal_subarachnoid_space":{"about":"The fluid-filled space round the spinal cord inside the dura, reaching down to the 2nd sacral vertebra. Below the cord's end, fluid is drawn from it by lumbar puncture.","wiki":"Meninges#Subarachnoid_space"},"nasal_mucosa":{"about":"The moist lining of the nasal cavity. Rich in blood vessels and mucous glands, it warms, moistens and filters the air, and its cilia sweep trapped dust back to the throat.","wiki":"Nasal_mucosa"},"eyeball":{"about":"The globe of the eye, about 24 mm across: the tough white sclera, with the clear cornea in front. The lens focuses light on the retina, whose signals leave through the optic nerve at the back.","wiki":"Human_eye"},"pituitary":{"about":"A pea-sized gland hanging from the hypothalamus by a stalk, seated in the sella turcica of the sphenoid. Its hormones govern growth, the thyroid and adrenal glands, reproduction and water balance.","wiki":"Pituitary_gland"},"pineal":{"about":"A small gland shaped like a pine cone, behind the third ventricle and above the midbrain. It makes melatonin, mostly at night, which helps set the daily rhythm of sleep and waking.","wiki":"Pineal_gland"},"parotid":{"about":"The largest salivary gland, wrapped around the ramus of the mandible in front of the ear. Its duct opens inside the cheek opposite the upper second molar; the facial nerve branches inside it.","wiki":"Parotid_gland"},"submandibular":{"about":"A salivary gland the size of a walnut, under the body of the mandible in the submandibular fossa. It makes most of the saliva at rest; its duct opens under the tongue, beside the frenulum.","wiki":"Submandibular_gland"},"sublingual":{"about":"The smallest of the three main salivary glands, under the tongue in the sublingual fossa of the mandible. It drains through many small ducts into the floor of the mouth.","wiki":"Sublingual_gland"},"thyroid":{"about":"A butterfly-shaped gland in the front of the neck: two lobes beside the larynx and trachea, joined by an isthmus across the second to fourth tracheal rings. Its hormones set the pace of metabolism.","wiki":"Thyroid"},"trachea":{"about":"The windpipe: a tube about 11 cm long, held open by C-shaped rings of cartilage, from the cricoid cartilage of the larynx down to the carina, where it divides into the two main bronchi.","wiki":"Trachea"},"right_bronchus":{"about":"The airway from the carina into the right lung. Shorter, wider and more upright than the left, it is where an inhaled object most often lodges; it divides into a bronchus for each of the three lobes.","wiki":"Bronchus"},"left_bronchus":{"about":"The airway from the carina into the left lung. Longer and more level than the right, it passes under the arch of the aorta and divides into a bronchus for each of the two lobes.","wiki":"Bronchus"},"right_upper_lobe":{"about":"The top lobe of the right lung, above the horizontal fissure. Its apex rises above the first rib into the root of the neck.","wiki":"Lung#Right_lung"},"right_middle_lobe":{"about":"The smallest lobe of the right lung, a wedge at the front between the horizontal and oblique fissures. The left lung has no middle lobe; the lingula of its upper lobe matches it.","wiki":"Lung#Right_lung"},"right_lower_lobe":{"about":"The lowest and largest lobe of the right lung, below and behind the oblique fissure. Its base rests on the dome of the diaphragm.","wiki":"Lung#Right_lung"},"left_upper_lobe":{"about":"The upper lobe of the left lung, above and in front of the oblique fissure. Its front edge has the cardiac notch, where the heart sits, and below it the tongue-like lingula.","wiki":"Lung#Left_lung"},"left_lower_lobe":{"about":"The lower lobe of the left lung, behind and below the oblique fissure, resting on the diaphragm. The left lung is smaller than the right, to make room for the heart.","wiki":"Lung#Left_lung"},"thymus":{"about":"A gland in the anterior mediastinum, behind the sternum and in front of the great vessels. T cells mature here; it is largest in childhood and slowly turns to fat after puberty.","wiki":"Thymus"},"right_atrium":{"about":"Receives blood returning from the body through the superior and inferior venae cavae and passes it through the tricuspid valve to the right ventricle. The heart's pacemaker, the sinoatrial node, is in its wall.","wiki":"Atrium_(heart)#Right_atrium"},"right_ventricle":{"about":"Pumps blood through the pulmonary valve into the pulmonary trunk and on to the lungs. It forms most of the front of the heart; its wall is thinner than the left's, as the lungs need little pressure.","wiki":"Ventricle_(heart)"},"left_atrium":{"about":"Receives oxygen-rich blood from the lungs through the four pulmonary veins and passes it through the mitral valve to the left ventricle. It forms the back of the heart, in front of the esophagus.","wiki":"Atrium_(heart)#Left_atrium"},"left_ventricle":{"about":"The heart's strongest chamber, its wall about three times as thick as the right's. It takes blood in through the mitral valve and pumps it through the aortic valve into the aorta.","wiki":"Ventricle_(heart)"},"ascending_aorta":{"about":"The first part of the aorta, rising about 5 cm from the aortic valve of the left ventricle. The coronary arteries, which feed the heart itself, branch from its root.","wiki":"Ascending_aorta"},"aortic_arch":{"about":"The aorta's curve over the root of the left lung, at the level of the sternal angle. Its branches, the brachiocephalic trunk and the left common carotid and subclavian arteries, feed the head, neck and arms.","wiki":"Aortic_arch"},"thoracic_aorta":{"about":"The descending aorta in the chest, beside the spine from the end of the arch (T4) to the aortic hiatus of the diaphragm (T12). It supplies the chest wall, the esophagus and the bronchi.","wiki":"Thoracic_aorta"},"abdominal_aorta":{"about":"The aorta in the abdomen, from the aortic hiatus at T12 to its bifurcation into the common iliac arteries at L4. Its branches supply the gut, the kidneys and the abdominal wall.","wiki":"Abdominal_aorta"},"pulmonary_trunk":{"about":"The great artery leaving the right ventricle through the pulmonary valve. About 5 cm long, it carries oxygen-poor blood up and back and divides into the right and left pulmonary arteries.","wiki":"Pulmonary_artery#Pulmonary_trunk"},"right_pulmonary_artery":{"about":"Carries oxygen-poor blood from the pulmonary trunk to the right lung, passing behind the ascending aorta and the superior vena cava to the hilum of the right lung.","wiki":"Pulmonary_artery"},"left_pulmonary_artery":{"about":"Carries oxygen-poor blood from the pulmonary trunk to the left lung, in front of the descending aorta. A cord, the ligamentum arteriosum, ties it to the arch of the aorta.","wiki":"Pulmonary_artery"},"right_upper_pulmonary_vein":{"about":"One of the four pulmonary veins, which bring oxygen-rich blood from the lungs to the left atrium. This one drains the upper and middle lobes of the right lung.","wiki":"Pulmonary_vein"},"right_lower_pulmonary_vein":{"about":"One of the four pulmonary veins, which bring oxygen-rich blood from the lungs to the left atrium. This one drains the lower lobe of the right lung.","wiki":"Pulmonary_vein"},"left_upper_pulmonary_vein":{"about":"One of the four pulmonary veins, which bring oxygen-rich blood from the lungs to the left atrium. This one drains the upper lobe of the left lung, with the lingula.","wiki":"Pulmonary_vein"},"left_lower_pulmonary_vein":{"about":"One of the four pulmonary veins, which bring oxygen-rich blood from the lungs to the left atrium. This one drains the lower lobe of the left lung.","wiki":"Pulmonary_vein"},"svc":{"about":"Returns blood from the head, neck, arms and chest to the heart. It forms where the two brachiocephalic veins join, behind the right first costal cartilage, and empties into the right atrium.","wiki":"Superior_vena_cava"},"ivc":{"about":"The body's largest vein, bringing blood from the legs, pelvis and abdomen to the right atrium. It forms from the common iliac veins at L5 and passes behind the liver and through the diaphragm.","wiki":"Inferior_vena_cava"},"esophagus":{"about":"The muscular tube, about 25 cm long, that carries swallowed food from the pharynx to the stomach. It runs behind the trachea and the heart and through the diaphragm to the cardia.","wiki":"Esophagus"},"stomach":{"about":"A J-shaped muscular bag under the left dome of the diaphragm, where food is stored, churned and digested by acid and enzymes. It runs from the cardia, where the esophagus enters, to the pylorus.","wiki":"Stomach"},"duodenum":{"about":"The first part of the small intestine, a C-shaped loop about 25 cm long around the head of the pancreas. Bile and pancreatic juice enter it at the major duodenal papilla.","wiki":"Duodenum"},"jejunum":{"about":"The middle part of the small intestine, from the duodenojejunal flexure. Wide, thick-walled and deeply folded inside, it absorbs most of the nutrients from food.","wiki":"Jejunum"},"ileum":{"about":"The last and longest part of the small intestine, mostly in the lower right abdomen. It absorbs vitamin B12 and bile salts, and empties into the cecum through the ileocecal valve.","wiki":"Ileum"},"cecum":{"about":"The pouch at the start of the large intestine, in the right iliac fossa, below where the ileum opens into it. The appendix hangs from it; above, it carries on as the ascending colon.","wiki":"Cecum"},"appendix":{"about":"A narrow tube, usually 6 to 10 cm long, closed at its tip and opening into the cecum. Its wall is rich in lymphoid tissue; blocked and inflamed, it causes appendicitis.","wiki":"Appendix_(anatomy)"},"ascending_colon":{"about":"The large intestine's climb up the right side of the abdomen, from the cecum to the underside of the liver, where it turns left at the right colic (hepatic) flexure.","wiki":"Ascending_colon"},"transverse_colon":{"about":"The longest and most mobile part of the large intestine, slung across the abdomen on its mesentery from the right colic flexure to the left colic (splenic) flexure.","wiki":"Transverse_colon"},"descending_colon":{"about":"The large intestine's run down the left side of the abdomen, from the left colic flexure to the pelvic brim, where it becomes the sigmoid colon.","wiki":"Descending_colon"},"sigmoid_colon":{"about":"The S-shaped loop of the large intestine in the pelvis, from the pelvic brim to the rectum at about the level of the third sacral vertebra. It holds stool until it moves on.","wiki":"Sigmoid_colon"},"rectum":{"about":"The last part of the large intestine, about 12 cm long, following the curve of the sacrum from the rectosigmoid junction to the anal canal. It holds stool until defecation.","wiki":"Rectum"},"liver_right":{"about":"The largest lobe of the liver, right of the falciform ligament and the gallbladder. Of the liver's eight functional segments it holds V to VIII.","wiki":"Lobes_of_liver#Right_lobe"},"liver_left":{"about":"The left lobe of the liver, a thinner part reaching across the stomach toward the spleen, left of the falciform ligament. It holds segments II and III.","wiki":"Lobes_of_liver#Left_lobe"},"liver_quadrate":{"about":"A square lobe on the underside of the liver, between the gallbladder and the fissure for the ligamentum teres, in front of the porta hepatis. Here it is shown with the rest of segment IV.","wiki":"Lobes_of_liver#Quadrate_lobe"},"liver_caudate":{"about":"A small lobe at the back of the liver, between the inferior vena cava and the fissure for the ligamentum venosum, behind the porta hepatis. It is segment I, with a blood supply of its own.","wiki":"Lobes_of_liver#Caudate_lobe"},"gallbladder":{"about":"A pear-shaped sac in the gallbladder fossa under the liver that stores and concentrates bile. After a fatty meal it squeezes bile through the cystic and common bile ducts into the duodenum.","wiki":"Gallbladder"},"pancreas":{"about":"A long gland behind the stomach. Its head sits in the curve of the duodenum, where its juice enters at the major duodenal papilla; its tail reaches the spleen. Its islets make insulin.","wiki":"Pancreas"},"spleen":{"about":"A fist-sized organ in the upper left abdomen, behind the stomach under ribs 9 to 11. It filters the blood, clearing old red cells, and is part of the immune system. Its vessels enter at the hilum.","wiki":"Spleen"},"right_kidney":{"about":"One of two bean-shaped organs on the back wall of the abdomen, about 11 cm long, that filter the blood into urine. The right kidney sits a little lower than the left, under the liver.","wiki":"Kidney"},"left_kidney":{"about":"One of two bean-shaped organs on the back wall of the abdomen, about 11 cm long, that filter the blood into urine. The left kidney sits a little higher than the right, near the spleen.","wiki":"Kidney"},"right_adrenal":{"about":"A small pyramid-shaped gland capping the upper pole of the right kidney. Its cortex makes cortisol and aldosterone; its medulla makes adrenaline and noradrenaline.","wiki":"Adrenal_gland"},"left_adrenal":{"about":"A small crescent-shaped gland on the upper pole of the left kidney, toward its inner edge. Its cortex makes cortisol and aldosterone; its medulla makes adrenaline and noradrenaline.","wiki":"Adrenal_gland"},"right_ureter":{"about":"The muscular tube, 25 to 30 cm long, that carries urine from the renal pelvis of the right kidney down to the bladder. Waves of contraction push the urine along.","wiki":"Ureter"},"left_ureter":{"about":"The muscular tube, 25 to 30 cm long, that carries urine from the renal pelvis of the left kidney down to the bladder. Waves of contraction push the urine along.","wiki":"Ureter"},"bladder":{"about":"The hollow muscular organ in the pelvis that stores urine. The ureters enter at its back and urine leaves at its neck, through the internal urethral orifice; the three openings mark the trigone.","wiki":"Bladder"},"right_testis":{"about":"The right testis, an oval gland in the scrotum that makes sperm and testosterone. Sperm leave by small ducts into the head of the epididymis, on its back.","wiki":"Testicle"},"left_testis":{"about":"The left testis, an oval gland in the scrotum that makes sperm and testosterone; it usually hangs a little lower than the right. Sperm leave into the head of the epididymis.","wiki":"Testicle"},"right_epididymis":{"about":"The tightly coiled tube along the back of the right testis, where sperm mature and are stored. It runs from its head at the top to its tail, which carries on as the ductus deferens.","wiki":"Epididymis"},"left_epididymis":{"about":"The tightly coiled tube along the back of the left testis, where sperm mature and are stored. It runs from its head at the top to its tail, which carries on as the ductus deferens.","wiki":"Epididymis"},"right_ductus_deferens":{"about":"The muscular tube that carries sperm from the right epididymis up the spermatic cord, through the groin and behind the bladder, where it meets the seminal vesicle's duct.","wiki":"Vas_deferens"},"left_ductus_deferens":{"about":"The muscular tube that carries sperm from the left epididymis up the spermatic cord, through the groin and behind the bladder, where it meets the seminal vesicle's duct.","wiki":"Vas_deferens"},"right_seminal_vesicle":{"about":"A coiled gland about 5 cm long behind the bladder that makes most of the fluid in semen. Its duct joins the ductus deferens as the ejaculatory duct, which runs through the prostate.","wiki":"Seminal_vesicles"},"left_seminal_vesicle":{"about":"A coiled gland about 5 cm long behind the bladder that makes most of the fluid in semen. Its duct joins the ductus deferens as the ejaculatory duct, which runs through the prostate.","wiki":"Seminal_vesicles"},"prostate":{"about":"The walnut-sized gland under the bladder that wraps the first part of the urethra and adds a thin fluid to semen. The two ejaculatory ducts pass through it into the urethra.","wiki":"Prostate"},"urethra":{"about":"The tube that takes urine from the bladder, and semen, out of the body: through the prostate and along the corpus spongiosum to the tip of the glans. In a man it is about 20 cm long.","wiki":"Urethra"},"corpus_cavernosum":{"about":"The two columns of erectile tissue along the top of the penis. At its root they part as the crura, fixed to the ischiopubic rami; filling with blood, they make the penis erect.","wiki":"Corpus_cavernosum_penis"},"corpus_spongiosum":{"about":"The column of erectile tissue along the underside of the penis, around the urethra. It starts at the bulb, on the perineal membrane, and widens at its end into the glans.","wiki":"Corpus_spongiosum"},"glans_penis":{"about":"The rounded tip of the penis: the widened end of the corpus spongiosum, capping the ends of the corpora cavernosa. The urethra opens at its tip.","wiki":"Glans_penis"},"uterus":{"about":"The hollow muscular organ between the bladder and the rectum where a pregnancy grows. The uterine tubes open into its upper corners; its neck, the cervix, opens into the vagina below.","wiki":"Uterus"},"right_uterine_tube":{"about":"The right of the two tubes, about 10 cm long, from the uterus out to the ovaries. Its fringed end, the fimbriae, takes up the egg the ovary releases; it is usually fertilized here.","wiki":"Fallopian_tube"},"left_uterine_tube":{"about":"The left of the two tubes, about 10 cm long, from the uterus out to the ovaries. Its fringed end, the fimbriae, takes up the egg the ovary releases; it is usually fertilized here.","wiki":"Fallopian_tube"},"right_ovary":{"about":"The right ovary, an almond-shaped gland beside the uterus that holds the eggs and makes estrogen and progesterone. The ovarian ligament ties it to the uterus.","wiki":"Ovary"},"left_ovary":{"about":"The left ovary, an almond-shaped gland beside the uterus that holds the eggs and makes estrogen and progesterone. The ovarian ligament ties it to the uterus.","wiki":"Ovary"},"right_mammary_gland":{"about":"The milk-making gland of the right breast: 15 to 20 lobes whose ducts widen into lactiferous sinuses and open at the nipple. It lies in the breast's fat, on the fascia of pectoralis major.","wiki":"Mammary_gland"},"left_mammary_gland":{"about":"The milk-making gland of the left breast: 15 to 20 lobes whose ducts widen into lactiferous sinuses and open at the nipple. It lies in the breast's fat, on the fascia of pectoralis major.","wiki":"Mammary_gland"}}`)},Ji=`https://en.wikipedia.org/wiki/`;function Yi(e){let t=qi.organs[e];if(!t)return null;let[n,r]=t.wiki.split(`#`),i=e=>e.replace(/_/g,` `);return{about:t.about,url:Ji+t.wiki,title:r?`${i(n)}: ${i(r)}`:i(n)}}var Xi=16,Zi=.7,Qi=.8,$i=.22,ea=.22,ta=.7,na=[Math.PI/3,-Math.PI/3,2*Math.PI/3,-2*Math.PI/3,Math.PI],ra=new Ue,ia=new T,aa=new T;function oa(e,t){return t.position?t.position():t.state===`placed`?t.home:e.positionOf?e.positionOf(t):t.mesh.position}function sa(e,t){let{stage:n,game:r}=e,{rig:i}=n,a=oa(r,t).clone(),o=ca(t),s=r.solids?r.solids(t):[],c=(e,t,n)=>(ia.set(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)).multiplyScalar(n).add(a),la(ia,o,s)),l=2*i.tanHalfFov*Math.min(1,i.camera.aspect),u=Math.min(Math.max(t.radius/($i*l),ea),i.fitDistance()),d=e.inspector?.aside??0,f=n.project(a),p=t.radius*n.pixelsPerMetre(a),m=Math.min(i.width,i.height),h=t.radius*i.height/(2*u*i.tanHalfFov);if(f.visible&&f.x>2*d+.1*(i.width-2*d)&&f.x<.9*i.width&&f.y>.1*i.height&&f.y<.9*i.height&&p>=.5*h&&p<=.46*m){let e=la(n.camera.position,o,s);if(e>=Qi)return{moved:!1,share:e}}let g=new T(0,0,1).applyQuaternion(t.pose.clone().invert()),_={yaw:Math.atan2(g.x,g.z),tilt:Math.max(-.7,Math.min(ta,Math.asin(Math.max(-1,Math.min(1,g.y)))))},v={..._,share:c(_.yaw,_.tilt,u)};if(v.share<Zi)for(let e of na){let t=c(_.yaw+e,0,u);t>v.share+1e-6&&(v={yaw:_.yaw+e,tilt:0,share:t})}let y=2*u*i.tanHalfFov/i.height,b=a.clone().addScaledVector(aa.set(Math.cos(v.yaw),0,-Math.sin(v.yaw)),-d*y);return i.flyTo({target:b,dist:u,yaw:v.yaw,tilt:v.tilt,roll:0},560),{moved:!0,share:v.share}}function ca(e){let{mesh:t}=e;t.updateMatrixWorld();let n=t.geometry.getAttribute(`position`),r=[];for(let e=0;e<Xi;e++){let i=Math.min(n.count-1,Math.floor((e+.5)*n.count/Xi));r.push(new T().fromBufferAttribute(n,i).applyMatrix4(t.matrixWorld))}return r}function la(e,t,n){if(!n.length)return 1;let r=0;for(let i of t){let t=aa.subVectors(i,e).length();ra.set(e,aa.divideScalar(t)),ra.near=0,ra.far=t-.004;let a=!1;for(let e of n)if(ra.intersectObject(e,!1).length){a=!0;break}a||(r+=1)}return r/t.length}var ua=30,da=`(min-aspect-ratio: 5/4) and (min-width: 620px) and (min-height: 521px)`,fa={bone:`a bone`,muscle:`a muscle`,organ:`an organ`,feature:`a feature`},pa={tray:`in the drawer`,loose:`out of the drawer`,placed:`in place`},ma={bone:e=>Pi(e.id),muscle:e=>Ui(e.kind),organ:e=>Yi(e.kind)},ha=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,` `).trim();function ga(e,t){let n=` ${t}`,r=!0;for(let i of e){if(!t.includes(i))return-1;n.includes(` ${i}`)||(r=!1)}return t.startsWith(e.join(` `))?0:r?1:2}var _a=class{constructor(e,t){this.app=e,this.els=t,this._indexes=new WeakMap,this._drawer=null,this._rows=[],this._active=-1,this._wide=window.matchMedia(da),this._wide.addEventListener(`change`,()=>{this.compact||this._collapse()});let{input:n,list:r,open:i,close:a}=t;i.addEventListener(`click`,()=>this.open()),a.addEventListener(`click`,()=>this.close({refocus:!0})),n.addEventListener(`input`,()=>this._render()),n.addEventListener(`focus`,()=>{n.value.trim()&&this._render()}),n.addEventListener(`blur`,()=>this._leave()),n.addEventListener(`keydown`,e=>this._onKey(e)),r.addEventListener(`mousedown`,e=>e.preventDefault()),a.addEventListener(`mousedown`,e=>e.preventDefault()),r.addEventListener(`click`,e=>{let t=e.target.closest(`.find-row`);t&&this.pick(this._rows[Number(t.dataset.row)].item)}),r.addEventListener(`pointermove`,e=>{let t=e.target.closest(`.find-row`);t&&e.pointerType===`mouse`&&this._activate(Number(t.dataset.row),{scroll:!1})}),window.addEventListener(`keydown`,e=>{e.key!==`/`||e.ctrlKey||e.metaKey||e.altKey||t.root.hidden||(e.target instanceof HTMLElement?e.target:null)?.closest(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||(e.preventDefault(),this.open())}),e.onGame(`state`,()=>{r.hidden||this._syncWhere()}),e.onGame(`deal`,()=>{this.sync(),r.hidden||this._render()}),this.sync()}get compact(){return!this._wide.matches}_collapse(){this.els.drawer.classList.remove(`is-finding`),this.els.open.setAttribute(`aria-expanded`,`false`)}_named(e){return e.named?e.items.length>0&&e.items.every(t=>e.named(t)):this.app.settings.names}sync(){let{game:e}=this.app,{root:t,input:n,open:r,close:i,list:a}=this.els,o=`Find ${e.one??fa[e.noun]}`;t.hidden=!this._named(e),n.placeholder=o,n.setAttribute(`aria-label`,`${o} by name`),r.setAttribute(`aria-label`,`${o} by name`),r.title=`${o} by name`,i.setAttribute(`aria-label`,`Close the search`),i.title=`Close the search`,a.setAttribute(`aria-label`,`${Ri(e.nouns??`${e.noun}s`)} found`);let s=e.drawerKey??e;(this._drawer!==s||t.hidden)&&this.close(),this._drawer=s}open(){let{drawer:e,open:t,input:n}=this.els;this.compact&&(e.classList.add(`is-finding`),t.setAttribute(`aria-expanded`,`true`)),n.focus(),n.select()}close({refocus:e=!1}={}){let{open:t,input:n}=this.els,r=this.compact;if(n.value=``,this._render(),this._collapse(),document.activeElement===n){if(e&&!r)return;n.blur()}e&&r&&t.focus()}pick(e,{byKey:t=!1}={}){let{app:n}=this;this.close(),n.game.select(e),e.state!==`shelf`&&(e.state===`tray`?n.tray.reveal(e,{focus:t}):(n.game.face?n.game.face(e):sa(n,e),n.hud.ring(e)))}_leave(){let{list:e,input:t}=this.els;e.hidden=!0,t.setAttribute(`aria-expanded`,`false`),!t.value.trim()&&this.els.drawer.classList.contains(`is-finding`)&&this.close(),(window.scrollX||window.scrollY)&&window.scrollTo(0,0)}_onKey(e){let{list:t}=this.els;if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(t.hidden||!this._rows.length)return;e.preventDefault();let n=this._rows.length;this._activate((this._active+(e.key===`ArrowDown`?1:n-1))%n)}else e.key===`Enter`?(e.preventDefault(),!t.hidden&&this._rows[this._active]&&this.pick(this._rows[this._active].item,{byKey:!0})):e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.close({refocus:this.els.input.value!==``||this.compact}))}_index(e){let t=e.drawerKey??e,{items:n}=e,r=this._indexes.get(t);if(!r||r.length!==n.length||r.some((e,t)=>e.item!==n[t])){let i=new Map(e.regions.map(e=>[e.id,e.name]));r=n.map(t=>{let{meta:n}=t,r=e.infoFor?e.infoFor(n):ma[e.noun]?.(n);return{item:t,region:i.get(n.region)??``,name:ha(n.name),plain:ha(n.name.replace(/^(Left|Right) /,``)),latin:n.latin?ha(n.latin):``,said:ha([r?.about,...r?.actions??[]].filter(Boolean).join(` `))}}),this._indexes.set(t,r)}return r}search(e){let t=ha(e).split(` `).filter(Boolean);if(!t.length)return{rows:[],more:0,mentions:!1};let n=this._index(this.app.game),r=t.join(` `),i=[];for(let e of n){let n=ga(t,e.name);if(n>0&&e.plain.startsWith(r)&&(n=0),e.latin){let r=ga(t,e.latin);r>=0&&(n<0||r+.5<n)&&(n=r+.5)}n>=0&&i.push([n,e])}let a=!i.length;if(a)for(let e of n){let n=ga(t,e.said);n>=0&&n<2&&i.push([0,e])}return i.sort((e,t)=>e[0]-t[0]||e[1].plain.localeCompare(t[1].plain,`en`,{numeric:!0})||e[1].name.localeCompare(t[1].name,`en`)),{rows:i.slice(0,ua).map(([,e])=>e),more:Math.max(0,i.length-ua),mentions:a}}_render(){let{list:e,input:t,count:n}=this.els,r=this.app.game.noun,i=t.value.trim(),{rows:a,more:o,mentions:s}=this.search(i);this._rows=a,this._active=a.length?0:-1;let c=i!==``&&document.activeElement===t;if(e.hidden=!c,t.setAttribute(`aria-expanded`,String(c)),!c){e.replaceChildren(),t.removeAttribute(`aria-activedescendant`),n.textContent=``;return}let l=a.length+o,u=[];l?s&&u.push(this._note(`No ${r} has that name. ${l===1?`This one mentions`:`These mention`} it:`)):u.push(this._note(`No ${r} found for “${i}”.`)),a.forEach((e,t)=>u.push(this._row(e,t))),o&&u.push(this._note(`${o} more. Type more of the name to narrow them down.`)),e.replaceChildren(...u),e.scrollTop=0,n.textContent=l?`${l} found`:`No ${r} found`,this._mark({scroll:!1})}_note(e){let t=document.createElement(`li`);return t.className=`find-note`,t.setAttribute(`role`,`presentation`),t.textContent=e,t}_row({item:e,region:t},n){let r=document.createElement(`li`);r.className=`find-row`,r.id=`find-row-${n}`,r.dataset.row=n,r.dataset.id=e.id,r.setAttribute(`role`,`option`);let i=document.createElement(`span`);if(i.className=`find-name`,i.textContent=e.meta.name,e.meta.latin){let t=document.createElement(`i`);t.lang=`la`,t.textContent=e.meta.latin,i.append(` `,t)}let a=document.createElement(`span`);return a.className=`find-where`,r.append(i,a),this._where(a,e,t),r}_where(e,t,n){e.dataset.state=t.state;let r=this.app.game.where?.(t)??pa[t.state]??``;e.textContent=n&&r?`${n}, ${r}`:n||Ri(r)}_syncWhere(){this.els.list.querySelectorAll(`.find-row`).forEach(e=>{let t=this._rows[Number(e.dataset.row)];t&&this._where(e.querySelector(`.find-where`),t.item,t.region)})}_activate(e,t){this._active=e,this._mark(t)}_mark({scroll:e=!0}={}){let{list:t,input:n}=this.els,r=null;t.querySelectorAll(`.find-row`).forEach(e=>{let t=Number(e.dataset.row)===this._active;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-selected`,String(t)),t&&(r=e)}),r?(n.setAttribute(`aria-activedescendant`,r.id),e&&r.scrollIntoView({block:`nearest`})):n.removeAttribute(`aria-activedescendant`)}},va={lift:8,set:12,done:12};function ya(e){let t=va[e];if(t)try{navigator.vibrate?.(t)}catch{}}var ba={native:!1,enabled:!0,_play:ya,log:null,play(e){this.log?.push(e),this.enabled&&this._play(e)},use(e){this._play=e,this.native=!0}};function xa(e){let t=null;e.onGame(`fit`,(n,r)=>{let{game:i}=e;if(i.dragging!==n){t!==n&&i.dragging||(t=null);return}let a=r.near&&i.mode.feedback;a&&t!==n&&ba.play(`near`),t=a?n:null}),e.onGame(`attach`,t=>{e.isApplying()||t.attached.size<t.ends.length&&ba.play(`attach`)}),e.onGame(`set`,()=>{e.isApplying()||ba.play(e.game.complete?`done`:`set`)}),e.onGame(`out`,()=>{e.isApplying()||ba.play(`lift`)}),e.onGame(`deal`,()=>{t=null})}function Sa(e){"@babel/helpers - typeof";return Sa=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Sa(e)}function Ca(e,t){if(Sa(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(Sa(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function wa(e){var t=Ca(e,`string`);return Sa(t)==`symbol`?t:t+``}function Ta(e,t,n){return(t=wa(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Ea=`bones206:v2`,Da=`bones206:muscles:v1`,Oa=`bones206:organs:v1`,ka=`bones206:features:v1`,Aa=`bones206:fascia:v1`,ja=`bones206:vessels:v1`,Ma=`bones206:nerves:v1`,Na=`bones206:lymph:v1`,Pa=`bones206:sen:v1`,Fa=`bones206:v1`,Ia=`bones206:profile`,La=e=>e.replace(/^bones206:/,`bones206:whole:`),Ra=[Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa],za=e=>e.replace(/^bones206:/,`bones206:full:`),Ba=Ra.filter(e=>e!==ka),Va=[...Ra,...Ba.map(La),...Ba.map(za),Ia],Ha=class e{constructor(e=Ea){this.key=e,this.old=e===`bones206:v2`?Fa:null,this.available=Ga()}read(){return qa(Ka(this.key))??(this.old?qa(Ka(this.old)):null)}write(t){let n=JSON.stringify(t);try{localStorage.setItem(this.key,n),this.old&&!this._oldGone&&(localStorage.removeItem(this.old),this._oldGone=!0)}catch{return this.available=!1,!1}return e.mirror?.(this.key,n),!0}watch(e){window.addEventListener(`storage`,t=>{if(t.key!==this.key)return;let n=qa(t.newValue);n&&e(n)})}};Ta(Ha,`mirror`,null);function Ua(){try{let e=JSON.parse(Ka(Ia));return e?.full===!0?`full`:e?.whole===!0?`whole`:null}catch{return null}}function Wa(e){let t=JSON.stringify({v:1,whole:e===`whole`,full:e===`full`});try{localStorage.setItem(Ia,t)}catch{return!1}return Ha.mirror?.(Ia,t),!0}function Ga(){try{let e=`${Ea}:probe`;return localStorage.setItem(e,`1`),localStorage.removeItem(e),!0}catch{return!1}}function Ka(e){try{return localStorage.getItem(e)}catch{return null}}function qa(e){try{let t=JSON.parse(e);return t&&typeof t==`object`&&Number.isInteger(t.seed)?t:null}catch{return null}}var Ja=`206 Bones`,Ya=4194304,Xa=6e3,Za=[`bones`,`muscles`,`organs`,`features`,`fascia`,`vessels`,`nerves`,`lymph`,`sen`],Qa=`bones206:v1`,$a=e=>typeof e==`boolean`,eo=e=>Number.isFinite(e)&&e>=0,to=e=>typeof e==`string`&&e.length<=120,no=e=>to(e)&&e.length>0,ro=e=>Array.isArray(e)&&e.length<=Xa&&e.every(no),io=e=>Array.isArray(e)&&e.length===3&&e.every(Number.isFinite),ao=e=>!!e&&typeof e==`object`&&!Array.isArray(e)&&Object.keys(e).length<=Xa,oo=e=>t=>ao(t)&&Object.entries(t).every(([t,n])=>no(t)&&e(n)),so=e=>t=>e.includes(t),co=e=>t=>t===null||e(t),lo=e=>Array.isArray(e)&&e.length<=Xa&&e.every(e=>Array.isArray(e)&&e.length===4&&no(e[0])&&io(e.slice(1))),uo=e=>ao(e)&&[e.yaw,e.tilt,e.roll,e.dist].every(Number.isFinite)&&io(e.target),fo=e=>Array.isArray(e)&&e.length<=32&&e.every(e=>Number.isInteger(e)&&e>=0&&e<64),po={v:Number.isFinite,seed:Number.isInteger,hints:eo,ms:eo,savedAt:Number.isFinite,region:co(to),clear:ro},mo={...po,mode:so(Object.keys(Di)),names:$a,haptics:$a,sex:so(ki),game:so(Za),placed:ro,loose:lo,about:co($a),view:uo,body:$a,out:ro},ho={...po,placed:ro,attached:oo(fo),loose:lo,bonesClear:$a,body:$a,out:ro},go={v:Number.isFinite,seed:Number.isInteger,ms:eo,savedAt:Number.isFinite,region:co(to),open:co(no),names:$a,bones:oo(e=>ao(e)&&(e.placed===void 0||oo(e=>e===0||e===1)(e.placed))&&(e.loose===void 0||oo(io)(e.loose))&&(e.hints===void 0||eo(e.hints))&&(e.ms===void 0||eo(e.ms)))},_o={v:Number.isFinite,whole:$a,full:$a};function vo(e){return e===`bones206:profile`?_o:e===`bones206:features:v1`?go:/^bones206:(whole:|full:)?v2$/.test(e)?mo:ho}function yo(e,t){let n=vo(e);if(!ao(t))return{record:null,field:``};let r={};for(let e of Object.keys(t))if(Object.prototype.hasOwnProperty.call(n,e)){if(!n[e](t[e]))return{record:null,field:e};r[e]=t[e]}return n!==_o&&!Number.isInteger(r.seed)?{record:null,field:`seed`}:{record:r,field:null}}function bo(){let e={};for(let t of Va){let n=null;try{n=JSON.parse(localStorage.getItem(t))}catch{}ao(n)&&(e[t]=n)}return e}function xo(e,{version:t=``,now:n=new Date}={}){return{name:`206-bones-progress-${`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}-${String(n.getDate()).padStart(2,`0`)}`}.json`,text:`${JSON.stringify({app:Ja,format:1,version:t,exported:n.toISOString(),records:e},null,1)}\n`}}function So(e){if(typeof e!=`string`||!e.trim())return Co(`There is nothing in it.`);if(e.length>Ya)return Co(`It is too large to be a progress file.`);let t;try{t=JSON.parse(e)}catch{return Co(`It is not a JSON file (it could not be read as one).`)}if(!ao(t)||!ao(t.records)||t.app!==void 0&&t.app!==Ja||t.format!==void 0&&!(Number.isInteger(t.format)&&t.format>=1))return Co(`It is not a 206 Bones progress file.`);if(t.format>1)return Co(`It was made by a newer version of 206 Bones than this one. Update this one, then import it.`);let n={};for(let e of Va){if(!Object.prototype.hasOwnProperty.call(t.records,e))continue;let{record:r,field:i}=yo(e,t.records[e]);if(!r)return Co(`Its record "${e}" is not in the form the app writes${i?` (${i})`:``}, so nothing was imported.`);n[e]=r}let r=Object.keys(n).filter(e=>e!==Ia);return r.length?{ok:!0,records:n,exported:typeof t.exported==`string`&&!Number.isNaN(Date.parse(t.exported))?new Date(t.exported):null,version:to(t.version)?t.version:``,profile:n[`bones206:profile`]?.full?`full`:n[`bones206:profile`]?.whole?`whole`:null,modes:r.filter(e=>!/^bones206:(whole|full):/.test(e)).length,whole:r.some(e=>e.startsWith(`bones206:whole:`)),full:r.some(e=>e.startsWith(`bones206:full:`))}:Co(`It holds no progress.`)}var Co=e=>({ok:!1,reason:e});function wo(e){let t=new Map,n=[...Va,Qa];try{for(let e of n)t.set(e,localStorage.getItem(e));for(let t of n)e[t]?localStorage.setItem(t,JSON.stringify(e[t])):localStorage.removeItem(t)}catch{try{for(let[e,n]of t)n==null?localStorage.removeItem(e):localStorage.setItem(e,n)}catch{}return!1}return Promise.all(Va.map(t=>Ha.mirror?.(t,e[t]?JSON.stringify(e[t]):null))).then(()=>!0,()=>!0)}var To=1600,Eo=2400,Do=3e3,Oo={bone:`bones in place`,muscle:`muscles attached`,organ:`organs in place`},ko={bone:1,muscle:.55,organ:.42},Ao=class{constructor(e,t){this.app=e,this.els=t,this._setLabel=null,this._site=null,this._found=null,this._spin=!1;let{stage:n}=e;e.onGame(`progress`,()=>this._renderTally()),e.onGame(`set`,e=>this._announceSet(e)),e.onGame(`hint`,()=>n.invalidate()),e.onGame(`hintend`,()=>{t.beacon.hidden=!0}),e.onGame(`select`,()=>n.invalidate()),e.onGame(`complete`,()=>this._finish()),e.onGame(`fit`,(e,t)=>this._siteFit(e,t)),e.onGame(`attach`,(e,t)=>this._showSite(t,!0)),e.onGame(`select`,()=>{this._site&&!this._site.attached&&this._hideSite()}),e.onGame(`select`,e=>{e!==this._found&&this._unring()}),e.onGame(`deal`,()=>this._unfinish()),e.onGame(`out`,()=>{(!t.done.hidden||this._spin)&&this._unfinish()}),n.onRender(()=>this._placeMarkers()),t.views.addEventListener(`click`,e=>{let t=e.target.closest(`[data-view]`);t&&(this._spin=!1,n.rig.flyToView(t.dataset.view))}),n.canvas.addEventListener(`pointerdown`,()=>{this._spin=!1}),this._bindOptions(),this._renderTally()}switchGame(){this._unring(),this._unfinish(),this._renderTally(),this.app.game.complete&&this._finish({quiet:!0})}_renderTally(){let{game:e}=this.app,{els:t}=this,n=e.tally??{count:e.placedCount,total:e.items.length,noun:Oo[e.noun]},r=n.count,i=n.total;t.tallyCount.textContent=r,t.tallyTotal.textContent=i,t.tallyNoun.textContent=n.noun,t.progress.setAttribute(`aria-label`,Ri(n.noun)),t.progress.setAttribute(`aria-valuenow`,r),t.progress.setAttribute(`aria-valuemax`,i),t.progressFill.style.transform=`scaleX(${r/i})`}ring(e){let t=this.els.found;this._spin=!1,this._found=e,t.hidden=!0,t.offsetWidth,t.hidden=!1,clearTimeout(this._foundTimer),this._foundTimer=setTimeout(()=>this._unring(),Do),this._endFlash=e.mesh?this.app.stage.flash(e.mesh,Z.brass,Do):null,this.app.stage.invalidate()}_unring(){clearTimeout(this._foundTimer),this._endFlash?.(),this._endFlash=null,this._found=null,this.els.found.hidden=!0}_announceSet(e){let t=this.els.setLabel;t.textContent=e.meta.name,t.hidden=!1,t.classList.remove(`is-leaving`),this._setLabel={bone:e,until:performance.now()+To},clearTimeout(this._setLabelTimer),this._setLabelTimer=setTimeout(()=>{t.classList.add(`is-leaving`),this._setLabelTimer=setTimeout(()=>{t.hidden=!0,this._setLabel=null},260)},To),this.app.stage.invalidate()}_siteFit(e,t){let{game:n,settings:r}=this.app;e.ends&&(t?.near&&t.end&&n.mode.feedback&&r.names&&n.dragging===e?this._showSite(t.end,!1):this._site&&!this._site.attached&&this._hideSite())}_showSite(e,t){let n=this.els.siteLabel;(!this._site||this._site.end!==e||this._site.attached!==t||n.classList.contains(`is-leaving`))&&(n.textContent=zi(e.label),n.classList.toggle(`is-attached`,t),n.classList.remove(`is-leaving`),n.hidden=!1,this._site={anchor:new T().fromArray(e.site.anchor),end:e,attached:t}),clearTimeout(this._siteTimer),t&&(this._siteTimer=setTimeout(()=>this._hideSite(),Eo)),this.app.stage.invalidate()}_hideSite(){let e=this.els.siteLabel;clearTimeout(this._siteTimer),this._site&&(e.classList.add(`is-leaving`),this._siteTimer=setTimeout(()=>{e.hidden=!0,this._site=null},260))}_placeMarkers(){let{game:e,stage:t}=this.app,{beacon:n,locator:r,found:i,setLabel:a,siteLabel:o}=this.els,s=e.hinted,c=s&&e.hintSpot(s);if(n.hidden=!c,c){let e=t.project(c.position),r=Math.max(44,2.4*c.radius*t.pixelsPerMetre(c.position));n.style.transform=`translate(${e.x}px, ${e.y}px)`,n.style.setProperty(`--size`,`${Math.min(r,240)}px`)}let l=e.selected,u=l&&l.state===`loose`&&(e.positionOf?e.positionOf(l):l.mesh.position),d=u&&l.radius*t.pixelsPerMetre(u)<13;if(r.hidden=!d,d){let e=t.project(u);r.style.transform=`translate(${e.x}px, ${e.y}px)`}if(this._found){let n=oa(e,this._found),r=t.project(n),a=Math.max(52,2.3*this._found.radius*t.pixelsPerMetre(n));i.style.transform=`translate(${r.x}px, ${r.y}px)`,i.style.setProperty(`--size`,`${Math.round(Math.min(a,.92*Math.min(t.rig.width,t.rig.height)))}px`)}if(this._site){let e=t.project(this._site.anchor);o.style.transform=`translate(${e.x}px, ${e.y-16}px) translate(-50%, -100%)`}if(this._setLabel){let e=t.project(this._setLabel.bone.home),n=14+this._setLabel.bone.radius*t.pixelsPerMetre(this._setLabel.bone.home)*.5;a.style.transform=`translate(${e.x}px, ${e.y-Math.min(n,90)}px) translate(-50%, -100%)`}}_bindOptions(){let{els:e,app:t}=this,{settings:n}=t;e.modes.replaceChildren(...Object.entries(Di).map(([e,t])=>{let n=document.createElement(`label`);n.className=`mode`;let r=document.createElement(`input`);r.type=`radio`,r.name=`mode`,r.value=e,r.id=`mode-${e}`;let i=document.createElement(`span`),a=document.createElement(`strong`);a.textContent=t.label;let o=document.createElement(`small`);return o.textContent=t.blurb,i.append(a,o),n.append(r,i),n})),e.sexes.replaceChildren(...Object.entries(Ai).map(([e,t])=>{let n=document.createElement(`label`);n.className=`mode`;let r=document.createElement(`input`);r.type=`radio`,r.name=`sex`,r.value=e,r.id=`sex-${e}`;let i=document.createElement(`span`),a=document.createElement(`strong`);a.textContent=t.label;let o=document.createElement(`small`);return o.textContent=t.blurb,i.append(a,o),n.append(r,i),n}));let r=()=>{var r;for(let t of e.modes.querySelectorAll(`input`))t.checked=t.value===n.mode;for(let t of e.sexes.querySelectorAll(`input`))t.checked=t.value===n.sex;e.names.checked=n.names,e.whole.checked=!!n.whole,e.full.checked=!!n.full,e.hapticsSection.hidden=!ba.native,e.haptics.checked=n.haptics;let{game:i}=t,a=i.placedCount,o=i.noun,s=i.nouns??`${o}s`,c=i.restartText?.();if(e.restartNote.textContent=c?c.note:a?`This puts all ${a} ${a===1?o:s} in place back in the drawer.`:`This reshuffles the drawer.`,e.restart.textContent=c?c.label:`Start the ${s} again`,(r=e.restartYes.dataset).text??(r.text=e.restartYes.textContent),e.restartYes.textContent=c?.confirm??e.restartYes.dataset.text,e.restartConfirm.hidden=!0,e.restart.hidden=!1,n.full){let t=i.items.length-a;e.restartNote.textContent=t?`${t===1?`1 ${o} is`:`${t} ${s} are`} out of the body. This puts ${t===1?`it`:`them all`} back in place.`:`Every ${o} is in place. Take one out from its panel (tap it in the body, then Take it out) to place it yourself.`,e.restart.textContent=t===1?`Put it back in place`:`Put them all back in place`,e.restart.hidden=!t}e.saveNote.textContent=t.slot.available?t.native?`Progress is saved as you go, on this device. Removing the app starts the game over.`:`Progress is saved as you go, in this browser on this device. Clearing this site's data starts the game over.`:`This browser is not letting the page save (a private window can do this), so progress will be lost when the page closes.`,e.saveNote.classList.toggle(`is-warning`,!t.slot.available)};e.open.addEventListener(`click`,()=>{r(),e.sheet.showModal()}),e.close.addEventListener(`click`,()=>e.sheet.close()),e.sheet.addEventListener(`click`,t=>{t.target===e.sheet&&e.sheet.close()}),e.modes.addEventListener(`change`,e=>{e.target.name===`mode`&&t.setMode(e.target.value)}),e.names.addEventListener(`change`,()=>t.setNames(e.names.checked)),e.whole.addEventListener(`change`,()=>{e.sheet.close(),t.setProfile(e.whole.checked?`whole`:null)}),e.full.addEventListener(`change`,()=>{e.sheet.close(),t.setProfile(e.full.checked?`full`:null)}),e.haptics.addEventListener(`change`,()=>t.setHaptics(e.haptics.checked)),e.sexes.addEventListener(`change`,n=>{n.target.name===`sex`&&(e.sheet.close(),t.setSex(n.target.value))}),e.restart.addEventListener(`click`,()=>{t.game.placedCount===0||n.full?(t.restart(),e.sheet.close()):(e.restart.hidden=!0,e.restartConfirm.hidden=!1)}),e.restartYes.addEventListener(`click`,()=>{t.restart(),e.sheet.close()}),e.restartNo.addEventListener(`click`,()=>{e.restartConfirm.hidden=!0,e.restart.hidden=!1}),e.again.addEventListener(`click`,()=>t.restart()),this._bindTransfer(),e.sheet.addEventListener(`close`,()=>this._resetTransfer())}_bindTransfer(){let{els:e,app:t}=this;e.exportProgress.addEventListener(`click`,async()=>{this._offer(null);let n=t.exportProgress();e.progressText.value=n.text,this._say(``),this._say(await this._handOver(n))}),e.importProgress.addEventListener(`click`,()=>e.importFile.click()),e.importFile.addEventListener(`change`,async()=>{let t=e.importFile.files?.[0];if(e.importFile.value=``,!t)return;if(t.size>8e6){this._offer({ok:!1,reason:`It is too large to be a progress file.`},t.name);return}let n=``;try{n=await t.text()}catch{}this._offer(So(n),t.name)}),e.importText.addEventListener(`click`,()=>this._offer(So(e.progressText.value))),e.copyProgress.addEventListener(`click`,async()=>{e.progressText.value||(e.progressText.value=t.exportProgress().text),this._say(await this._copy(e.progressText.value)?`Copied. Paste it somewhere to keep it: a note, a message to yourself.`:`This browser would not copy it. Select the text above and copy it by hand.`,!1)}),e.importYes.addEventListener(`click`,async()=>{let n=this._pending;n&&(e.importYes.disabled=!0,await t.importProgress(n.records)||(e.importYes.disabled=!1,this._offer(null),this._say(`Not imported: this browser is not letting the page save, so there is nowhere to put it.`,!0)))}),e.importNo.addEventListener(`click`,()=>{this._offer(null),this._say(`Nothing was changed.`)})}_say(e,t=!1){let{transferNote:n}=this.els;n.textContent=e,n.hidden=!e,n.classList.toggle(`is-warning`,t)}_offer(e,t=``){let{els:n}=this;if(this._pending=e?.ok?e:null,n.importConfirm.hidden=!this._pending,n.importYes.disabled=!1,!e)return;if(!e.ok){this._say(`Not imported. ${e.reason}`,!0);return}let r=e.exported?` exported on ${e.exported.toLocaleDateString(void 0,{dateStyle:`long`})} at ${e.exported.toLocaleTimeString(void 0,{timeStyle:`short`})}`:``,i=[`${e.modes===1?`1 mode`:`${e.modes} modes`}`,...e.whole?[`the whole body`]:[],...e.full?[`the body with everything in place`]:[]],a=i.length>1?`${i.slice(0,-1).join(`, `)} and ${i[i.length-1]}`:i[0];this._say(`${t?`${t}:`:`This text:`}${r}${e.version?`${r?`,`:``} from version ${e.version}`:``}. It holds progress in ${a}. Importing it replaces all progress on this device with that, and cannot be undone.`)}_resetTransfer(){this._offer(null),this._say(``)}async _handOver({name:e,text:t}){let{app:n,els:r}=this,i=null;try{i=new File([t],e,{type:`application/json`})}catch{}let a=n.native===`ios`||window.matchMedia(`(pointer: coarse)`).matches;if(i&&a&&navigator.canShare?.({files:[i]}))try{return await navigator.share({files:[i]}),`Handed over as ${e}.`}catch(e){if(e?.name===`AbortError`)return`Not exported: the share sheet was closed. Your progress is also under As text, below.`}if(i&&!n.native)try{let t=URL.createObjectURL(i),n=document.createElement(`a`);return n.href=t,n.download=e,n.hidden=!0,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),6e4),window.top!==window.self&&(r.transferText.open=!0),`Exported as ${e}, to where this browser keeps its downloads. If no file appeared, your progress is also under As text, below.`}catch{}return r.transferText.open=!0,await this._copy(t)?`Copied as text (this app cannot write a file from here). Paste it somewhere to keep it: a note, a message to yourself. It is also under As text, below.`:`This app cannot write a file from here. Your progress is under As text, below: copy it from there.`}async _copy(e){try{return await navigator.clipboard.writeText(e),!0}catch{}let{transferText:t,progressText:n}=this.els;try{t.open=!0,n.value=e,n.focus(),n.select();let r=document.execCommand(`copy`);return n.setSelectionRange(0,0),r}catch{return!1}}_finish({quiet:e=!1}={}){if(this.app.settings.full)return;let{app:t,els:n}=this,{stage:r,game:i}=t,a=i.hints;if(n.doneTitle.textContent=i.doneTitle?i.doneTitle():i.noun===`muscle`?`All ${i.items.length} muscles are attached`:`All ${i.items.length} ${i.nouns??`${i.noun}s`} are in place`,n.doneSummary.textContent=i.doneSummary?i.doneSummary(t.elapsed()):`${Ii(t.elapsed())}, ${a===0?`no hints`:a===1?`1 hint`:`${a} hints`}.`,n.done.hidden=!1,e){r.setBodyOpacity(0);return}let o=r.materials.body.uniforms.uFade.value;if(r.tween(1400,e=>r.setBodyOpacity(o*(1-e))),r.rig.flyToView(`front`,900),!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){this._spin=!0;let e=0,t=n=>{this._spin&&i.complete&&(e&&!r.rig.flying&&r.rig.spin((n-e)*22e-5),e=n,requestAnimationFrame(t))};setTimeout(()=>requestAnimationFrame(t),950)}}_unfinish(){this._spin=!1,this.els.done.hidden=!0,this.app.stage.setBodyOpacity(this.app.game.bodyOpacity??ko[this.app.game.noun])}},jo=new T,Mo=new H,No=new T(0,0,1);function Po(e,t,n){let r=Math.hypot(e,t);return r===0?Mo.identity():(jo.set(t,e,0).divideScalar(r),Mo.setFromAxisAngle(jo,r/n*1.4))}function Fo(e){return Mo.setFromAxisAngle(No,-e)}function Io(e,t){let n=e-t;return Math.atan2(Math.sin(n),Math.cos(n))}var Lo=.76,Ro=320,zo=`(min-width: 900px) and (min-height: 620px)`,Bo=1e3,Vo={bone:`Pull a bone out of the drawer and into the body.`,muscle:`Pull a muscle out of the drawer and put each of its ends where it attaches.`,organ:`Pull an organ out of the drawer and join each of its connections where it belongs.`},Ho=class{constructor(e,t){this.app=e,this.els=t,this._fit=null,this._view=new H,this._lensPending=!1,this._rimAngle=0,this._drag=null,this._lastTap=0,t.about.open=window.matchMedia(zo).matches,t.about.addEventListener(`toggle`,()=>{this._renderReading(),e.persistSoon?.()}),this.label=t.root.querySelector(`.label`),this.label.addEventListener(`scroll`,()=>this._renderMore(),{passive:!0}),new ResizeObserver(()=>this._renderMore()).observe(this.label),e.onGame(`select`,()=>{this._fit=null,this.resetView(),this.label.scrollTop=0,this.render()}),e.onGame(`state`,t=>{t===e.game.selected&&this.render()}),e.onGame(`hold`,t=>{t===e.game.selected&&this.render()}),e.onGame(`mode`,()=>this.render()),e.onGame(`progress`,()=>{this.els.coach.hidden=!!e.game.selected||e.game.complete||!!e.game.note}),e.onGame(`fit`,(t,n)=>{t===e.game.selected&&(this._fit=n,this._renderFit())}),new ResizeObserver(()=>this._requestLens()).observe(t.lens),t.hint.addEventListener(`click`,()=>{e.game.selected&&e.game.showHint(e.game.selected)}),t.back.addEventListener(`click`,()=>{e.game.selected&&e.game.toTray(e.game.selected)}),t.out.addEventListener(`click`,()=>{e.game.selected&&e.game.takeOut?.(e.game.selected)}),t.clear.addEventListener(`click`,()=>{let t=e.game.selected;t&&e.game.setClear([t.id],!e.game.clear.has(t.id))}),e.onGame(`clear`,()=>this._renderClear()),this._bindViewer(),this._bindMover(),this.render()}render(){let{game:e,settings:t}=this.app,{els:n}=this,r=e.selected,i=(r&&e.nounOf?.(r))??e.noun;if(n.root.hidden=!r,n.root.parentElement?.classList.toggle(`is-holding`,!!r),n.root.setAttribute(`aria-label`,`${Ri(i)} in hand`),n.coach.textContent=this.app.tray?.listing?`Pick a name in the list to find it in the body.`:e.coach??Vo[i],n.coach.hidden=!!r||e.complete||!!e.note,n.aboutSummary.textContent=`About this ${i}`,!r)return;let{meta:a,state:o}=r,s=!!r.ends,c=e.named?e.named(r):t.names||o===`placed`;n.name.textContent=c?a.name:`Unnamed ${i}`,n.latin.textContent=c&&a.latin?a.latin:``,n.latin.hidden=!c||!a.latin,n.length.textContent=a.detail??`${Fi(a.len)} long`,n.lens.hidden=!r.geometry,n.note.hidden=!a.standin,n.hint.hidden=o===`placed`,n.back.hidden=o!==`loose`,n.out.hidden=o!==`placed`||!e.takeOut,n.out.title=`Take this ${i} out of the body and put it back in the drawer`,this._renderClear(),n.root.dataset.state=o,this._renderEnds(s?r:null,c);let l=e.info?e.info(r):i===`organ`?Yi(a.kind):s?Ui(a.kind,t=>e.kindNames.get(t)):Pi(a.id);this._renderAbout(c?l:null,s?r:null),this._renderMover(),this._renderFit(),this._renderMore(),this._requestLens()}_renderEnds(e,t){let{ends:n}=this.els;if(n.hidden=!e,!e)return;let r=e.heldEnd,i=e.ends.map(n=>{let i=document.createElement(`li`);i.dataset.role=n.role,i.dataset.index=n.index;let a=e.attached.has(n.index),o=t||a;i.classList.toggle(`is-on`,a),i.classList.toggle(`is-held`,n===r),i.classList.toggle(`is-head`,n.headIndex>=0&&n.headIndex===e.heldHead);let s=document.createElement(`b`);s.textContent=Uo[n.role]??`Insertion`,i.append(s);let c=o&&n.head?` of the ${n.head}`:``;if(o&&(n.label||c)){let e=document.createElement(`span`);e.className=`end-label`,e.textContent=n.label?`${c}: ${n.label}`:c,i.append(e)}let l=Wo.has(n.role)?`, joined`:`, attached`;return i.setAttribute(`aria-label`,`${s.textContent}${c}${a?l:``}${o&&n.label?`: ${n.label}`:``}`),i});n.replaceChildren(...i)}_bindMover(){let{els:e,app:t}=this;this._chosen=new Map;let n=()=>t.game.motion,r=e=>n().playing?.m===e?n().playing:null,i=e=>{let t=this._moverKey(e);return r(e)?.key!==t&&n().begin(e,t),r(e)};e.moverMoves.addEventListener(`click`,e=>{let i=e.target.closest(`[data-key]`),a=t.game.selected;if(!i||!a||(this._chosen.set(a.id,i.dataset.key),r(a)?.key===i.dataset.key))return;let o=r(a)?.running;n().begin(a,i.dataset.key),o&&n().play(),this._renderMover()}),e.moverAmount.addEventListener(`input`,()=>{let r=t.game.selected;r&&i(r)&&(n().pause(),n().setAmount(e.moverAmount.valueAsNumber/Bo))}),e.moverPlay.addEventListener(`click`,()=>{let e=t.game.selected;e&&(r(e)?.running?n().pause():i(e)&&n().play())}),e.moverStop.addEventListener(`click`,()=>n().end()),t.onGame(`move`,()=>this._renderMover()),t.onGame(`moveamount`,e=>this._renderAmount(e))}_moverKey(e){let t=this.app.game.motion.movesOf(e),n=this.app.game.motion.playing;if(n?.m===e)return n.key;let r=this._chosen.get(e.id);return t.some(e=>e.key===r)?r:t[0]?.key}_renderMover(){let{els:e}=this,{game:t}=this.app,n=t.selected,r=t.noun===`muscle`&&!!t.motion&&n?.state===`placed`;if(e.mover.hidden=!r,e.root.parentElement?.classList.toggle(`is-posing`,!!t._motion?.playing),!r){e.root.classList.remove(`has-mover`),e.root.parentElement?.classList.remove(`has-mover`);return}let{motion:i}=t,a=i.movesOf(n);if(e.root.classList.toggle(`has-mover`,a.length>0),e.root.parentElement?.classList.toggle(`has-mover`,a.length>0),e.moverBody.hidden=!a.length,e.moverNone.hidden=a.length>0,!a.length)return;let o=this._moverKey(n),s=a.find(e=>e.key===o),c=i.playing?.m===n?i.playing:null,l=Ui(n.meta.kind);e.moverMoves.dataset.of!==n.id&&(e.moverMoves.dataset.of=n.id,e.moverMoves.replaceChildren(...a.map(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`mover-move`,t.dataset.key=e.key,t.setAttribute(`role`,`radio`),t.textContent=e.name;let n=e.lines.map(e=>l?.actions[e]).filter(Boolean);return n.length&&(t.title=n.join(`
`)),t})));for(let t of e.moverMoves.children)t.setAttribute(`aria-checked`,String(t.dataset.key===o));let{rest:u}=s.move;if(e.mover.style.setProperty(`--rest`,u.toFixed(4)),e.moverTrack.style.setProperty(`--rest`,u.toFixed(4)),e.mover.classList.toggle(`is-rest-end`,u<.12||u>.88),this._renderAmount(c?c.amount:u),e.moverPlay.setAttribute(`aria-pressed`,String(!!c?.running)),e.moverPlay.setAttribute(`aria-label`,c?.running?`Pause`:`Play: ${s.name}`),e.moverStop.hidden=!c,e.moverKey.hidden=!c,c){let t=(e,t,n)=>e===1?t:n.replace(`#`,e);e.moverWith.textContent=c.with.length?t(c.with.length,`1 working with it`,`# working with it`):``,e.moverAgainst.textContent=c.against.length?t(c.against.length,`1 against it`,`# against it`):``}}_renderAmount(e){let{moverAmount:t}=this.els,n=Math.round(e*Bo);t.valueAsNumber!==n&&(t.value=String(n));let r=this.app.game.selected,i=r&&this.app.game.motion?.movesOf(r).find(e=>e.key===this._moverKey(r));if(!i)return;let{rest:a}=i.move,o=`At rest`;e>a+.005?o=`Contracted, ${Math.round(100*(e-a)/Math.max(1-a,1e-6))}% of the way`:e<a-.005&&(o=`Stretched, ${Math.round(100*(a-e)/Math.max(a,1e-6))}% of the way`),t.setAttribute(`aria-valuetext`,`${i.name}: ${o}`)}_renderClear(){let{game:e}=this.app,t=e.selected,{clear:n}=this.els;if(n.hidden=!t||t.state!==`placed`||e.seeThrough===!1,n.hidden)return;let r=e.clear.has(t.id);n.setAttribute(`aria-pressed`,String(r));let i=e.nounOf?.(t)??e.noun;n.title=r?`Make this ${i} solid again`:`Make this ${i} see-through`}get aboutOpen(){return this.els.about.open}set aboutOpen(e){this.els.about.open=!!e,this._renderReading()}_renderAbout(e,t){let{about:n,aboutText:r,aboutLink:i,aboutHeads:a,aboutFacts:o}=this.els;n.hidden=!e,e&&(r.textContent=e.about,i.href=e.url,i.title=`${e.title} (Wikipedia)`,i.setAttribute(`aria-label`,`Read more on Wikipedia: ${e.title} (opens in a new tab)`));let s=e?.heads??[];if(a.hidden=!s.length,s.length){let e=document.createElement(`h3`);e.className=`about-heads-title`,e.textContent=s.every(e=>/head$/.test(e.name))?`Heads`:s.every(e=>/belly$/.test(e.name))?`Bellies`:`Parts`;let n=document.createElement(`ul`),r=t&&t.heldHead>=0?t.heads[t.heldHead]:null;for(let e of s){let t=document.createElement(`li`);t.classList.toggle(`is-held`,e.name===r);let i=document.createElement(`b`);i.textContent=Ri(e.name),t.append(i,` ${e.note}`),n.append(t)}a.replaceChildren(e,n)}let c=[[`Action`,(e?.actions??[]).map(e=>({text:e}))],[`Synergists`,e?.synergists??[]],[`Antagonists`,e?.antagonists??[]],...e?.facts??[]].filter(([,e])=>e.length);o.hidden=!c.length,o.replaceChildren(...c.map(([e,t])=>{let n=document.createElement(`section`);n.dataset.fact=e.toLowerCase();let r=document.createElement(`h3`);r.className=`about-heads-title`,r.textContent=e;let i=document.createElement(`ul`);for(let{label:e,text:n}of t){let t=document.createElement(`li`);if(e){let n=document.createElement(`b`);n.textContent=e,t.append(n,` `)}t.append(n),i.append(t)}return n.append(r,i),n})),this._renderReading()}_renderReading(){let{about:e,root:t}=this.els;t.classList.toggle(`is-reading`,!e.hidden&&e.open),this._renderMore()}get aside(){let{root:e}=this.els;if(e.hidden)return 0;let t=e.getBoundingClientRect(),n=this.label.getBoundingClientRect(),r=n.right-t.left;return n.bottom>t.top+.45*t.height&&r<.55*t.width?r/2:0}_renderMore(){let{label:e}=this;e.classList.toggle(`is-more`,e.scrollHeight-e.scrollTop-e.clientHeight>8)}_renderFit(){let{game:e}=this.app,t=e.selected;if(!t)return;let n=t.state===`loose`?this._fit??e.fit(t):null;if(e.tip)return this._setTip(e.tip(t,n));if(t.ends)return this._setTip(this._muscleTip(t,n));let r;r=t.state===`placed`?`In place.`:t.state===`tray`?`Drag it into the body, or tap its place.`:e.mode.feedback?n.wrongSide?`Right place, wrong side.`:n.near?e.dragging===t?`It fits. Let go.`:`It fits. Tap it to set it.`:`Move it to its place, or tap there.`:`Move it to where it belongs.`,this._setTip(r)}_setTip(e){let{tip:t}=this.els;t.textContent!==e&&(t.textContent=e)}_muscleTip(e,t){let n=this.app.game;if(n.connects)return this._organTip(e,t);let r=e.ends.length,i=e.attached.size;if(e.state===`placed`)return`In place.`;if(e.state===`tray`)return r===1?`Drag it to where it attaches.`:`Drag it out by an end, and put each end where it attaches.`;let a=e.heldEnd,o=this.app.settings.names;if(n.dragging===e){if(t?.near&&n.mode.feedback)return o?`That's ${t.end.label}. Let go to attach it.`:`It fits. Let go.`;if(a)return`Take ${o&&a.head?`the ${a.head}'s ${Go(a,!0)}`:`the ${Go(a,!0)}`} to ${o?a.label:`where it attaches`}.`;let r=o&&e.heldHead>=0?e.heads[e.heldHead]:null;return r?`Holding the ${r}. To attach it, drag one of its ends by the handle.`:`Holding it by the middle. To attach it, grab an end by its handle.`}return i===0?r===1?`Drag it to where it attaches.`:`Drag an end to where it attaches.`:`${i} of ${r} ends attached. Drag ${r-i===1?`the last loose end`:`a loose end`} to its spot.`}_organTip(e,t){let n=this.app.game,r=e.ends.length,i=e.attached.size;if(e.state===`placed`)return`In place.`;if(e.state===`tray`)return r===1?`Drag it to where it joins.`:`Drag it out by a connection, and join each where it belongs.`;let a=e.heldEnd,o=this.app.settings.names;return n.dragging===e?t?.near&&n.mode.feedback?o&&t.end.label?`That's ${t.end.label}. Let go to join it there.`:`It fits. Let go.`:a?`Take this connection to ${(e=>o&&e.label?e.label:e.role===`end`?`where its far end lies`:`where it joins`)(a)}.`:`Holding it by the middle. To join it, drag a connection by its handle.`:i===0?r===1?`Drag it by its handle to where it joins.`:`Drag a connection by its handle to where it joins.`:`${i} of ${r} connections made. Drag ${r-i===1?`the last one`:`another`} to its spot.`}resetView(){let e=this.app.game.selected;e?.pose&&this._view.copy(e.pose),this._rimAngle=0,this.els.rim.style.transform=``,this._requestLens()}turnView(e){this.app.game.selected&&(this._view.premultiply(e).normalize(),this._requestLens())}_requestLens(){this._lensPending||(this._lensPending=!0,requestAnimationFrame(()=>{this._lensPending=!1;let{game:e,portraits:t}=this.app,n=e.selected;if(!n?.geometry)return;let r=this.els.lensCanvas,i=Math.round(r.clientWidth*Math.min(window.devicePixelRatio||1,2));i>0&&r.width!==i&&(r.width=r.height=i),t.draw(n,this._view,r,.9)}))}_bindViewer(){let{lens:e,rim:t}=this.els,{app:n}=this;e.addEventListener(`pointerdown`,t=>{if(!n.game.selected||this._drag)return;let r=e.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=r.width/2,s=t.clientX-i,c=t.clientY-a;this._drag={id:t.pointerId,cx:i,cy:a,radius:o,x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,onRim:Math.hypot(s,c)>o*Lo,angle:Math.atan2(c,s),moved:!1},e.setPointerCapture(t.pointerId),t.preventDefault()}),e.addEventListener(`pointermove`,e=>{let n=this._drag;if(n&&e.pointerId===n.id&&!(!n.moved&&Math.hypot(e.clientX-n.x0,e.clientY-n.y0)<4)){if(n.moved=!0,n.onRim){let r=Math.atan2(e.clientY-n.cy,e.clientX-n.cx),i=Io(r,n.angle);n.angle=r,this._rimAngle+=i,t.style.transform=`rotate(${this._rimAngle}rad)`,this.turnView(Fo(i))}else this.turnView(Po(e.clientX-n.x,e.clientY-n.y,n.radius));n.x=e.clientX,n.y=e.clientY}});let r=(t,n)=>{let r=this._drag;if(!r||t.pointerId!==r.id)return;if(this._drag=null,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),r.moved||n){this._lastTap=0;return}let i=performance.now();i-this._lastTap<Ro?(this._lastTap=0,this.resetView()):this._lastTap=i};e.addEventListener(`pointerup`,e=>r(e,!1)),e.addEventListener(`pointercancel`,e=>r(e,!0))}},Uo={attachment:`Attaches`,origin:`Origin`,insertion:`Insertion`,connection:`Joins`,from:`From`,into:`Into`,on:`On to`,end:`Far end`,lies:`Lies on`,drains:`Drains to`,ends:`Ends at`,at:`At`},Wo=new Set([`connection`,`from`,`into`,`on`,`end`,`drains`,`ends`,`at`]);function Go(e,t=!1){let n=e?e.role===`attachment`?`It`:e.role===`origin`?`Origin`:`Insertion`:`It`;return t?Li(n===`It`?`end`:n):n===`It`?`It`:`The ${Li(n)}`}async function Ko(e,t){let{header:n,payload:r}=await Ne(e,`MUSC`,t);return{header:n,kinds:n.muscles.map(e=>{let t=Ke(r,e,n.qbits),i=e.off+e.nbytes,a=r.slice(i,i+e.nv*4),o=r.slice(i+e.nv*4,i+e.nv*5),s=new Float32Array(e.nv);for(let t=0;t<e.nv;t++)s[t]=a[t*4+3]/255;return t.setAttribute(`tendon`,new Ye(s,1)),{meta:e,geometry:t,skin:a,part:o}}),cartilages:n.cartilages.map(e=>({meta:e,geometry:Ke(r,e,n.qbits)}))}}function qo(e){let t=e.clone(),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++)n.setX(e,-n.getX(e));let r=t.getIndex();for(let e=0;e<r.count;e+=3){let t=r.getX(e+1);r.setX(e+1,r.getX(e+2)),r.setX(e+2,t)}return t.computeVertexNormals(),t.computeBoundingSphere(),t}var Jo=1.25,Yo=65535,Xo=2**-24,Zo=Symbol(`SKIP_GENERATION`),Qo={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Zo]:!1};function $o(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function es(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function ts(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function ns(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function rs(e,t){return t[e+15]===Yo}function is(e,t){return t[e+6]}function as(e,t){return t[e+14]}function os(e){return e+8}function ss(e,t){return e+t[e+6]*8}function cs(e,t){return t[e+7]}function ls(e){return e}function us(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var ds=8,fs=8,ps=new Int32Array(ds),ms=new Float32Array(48),hs=new Float32Array(48),gs=new Float32Array(6),_s=new Float32Array(6),vs=new Int32Array(fs),ys=new Float32Array(48);function bs(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function xs(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function Ss(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=es(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=es(e),o!==-1&&(s=Cs(n,r,i,o));else if(a===2){let a=ns(e),c=Jo*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/ds;if(i<fs){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[vs[a-1]+2*e]>i;)vs[a]=vs[a-1],a--;vs[a]=r}for(let e=0;e<3;e++)gs[e]=1/0,gs[e+3]=-1/0,_s[e]=1/0,_s[e+3]=-1/0;for(let e=i-1;e>=0;e--)ts(vs[e],n,_s),ys.set(_s,e*6);for(let t=0;t<i-1;t++){ts(vs[t],n,gs);let r=n[vs[t+1]+2*e];if(n[vs[t]+2*e]===r)continue;let l=t+1,u=i-l,d=ns(gs)/a,f=xs(ys,l*6)/a,p=1+Jo*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<ds;e++){ps[e]=0;for(let t=0;t<3;t++)ms[e*6+t]=1/0,ms[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=ds&&(i=7),ps[i]++,bs(t,n,ms,i*6)}for(let e=0;e<6;e++)hs[42+e]=ms[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)hs[t+e]=Math.min(ms[t+e],hs[n+e]),hs[t+e+3]=Math.max(ms[t+e+3],hs[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=ps[n];if(d!==0)for(let e=0;e<3;e++)t===0?(gs[e]=ms[u+e],gs[e+3]=ms[u+e+3]):(gs[e]=Math.min(gs[e],ms[u+e]),gs[e+3]=Math.max(gs[e+3],ms[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=ns(gs)/a);let m=i-t;m!==0&&(p=xs(hs,u+6)/a);let h=1+Jo*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function Cs(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function ws(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var Ts=2**32,Es=new Float32Array(6),Ds=new Float32Array(6);function Os(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return us(t,n,r,Es,Ds),C(n,r,0),h.slice(0,y*32);function x(e){d&&d((e-a.offset)/a.count)}function S(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=Yo,x(t+n)}function C(e,n,r){let i=y++,a=i*8;g.set(Es,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){S(a,e,n);return}let f=Ss(Es,Ds,t,e,n,u),h=f.axis===-1?-1:ws(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){S(a,e,n);return}f.axis=Math.max(0,es(Es)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;us(t,e,v,Es,Ds),C(e,v,r+1);let x=y-i;if(x>Ts)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=x;let w=n-v;us(t,h,w,Es,Ds),C(h,w,r+1)}}function ks(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>Os(e,o,n.offset,n.count,t,a))}var As=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},js=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Ms,Ns,Ps=[],Fs=new As(()=>new pe);function Is(e,t,n,r,i,a){Ms=Fs.getPrimitive(),Ns=Fs.getPrimitive(),Ps.push(Ms,Ns),js.setBuffer(e._roots[t]);let o=Ls(0,e.geometry,n,r,i,a);js.clearBuffer(),Fs.releasePrimitive(Ms),Fs.releasePrimitive(Ns),Ps.pop(),Ps.pop();let s=Ps.length;return s>0&&(Ns=Ps[s-1],Ms=Ps[s-2]),o}function Ls(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=js,u=e*2;if(rs(u,c)){let t=is(e,l),n=as(u,c);return $o(ls(e),s,Ms),r(t,n,!1,o,a+e/8,Ms)}{let u=os(e),d=ss(e,l),f=u,p=d,m,h,g,_;if(i&&(g=Ms,_=Ns,$o(ls(f),s,g),$o(ls(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=Ms,$o(ls(f),s,g));let v=rs(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&Ls(f,t,n,r,i,a,o+1);if(b)return!0;_=Ns,$o(ls(p),s,_);let x=rs(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&Ls(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=js,r=e*2;for(;!rs(r,t);)e=os(e),r=e*2;return is(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=js,r=e*2;for(;!rs(r,t);)e=ss(e,n),r=e*2;return is(e,n)+as(r,t)}}}var Rs=new js.constructor,zs=new js.constructor,Bs=new As(()=>new pe),Vs=new pe,Hs=new pe,Us=new pe,Ws=new pe,Gs=!1;function Ks(t,n,r,i){if(Gs)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);Gs=!0;let a=t._roots,o=n._roots,s,c=0,l=0,u=new e().copy(r).invert();for(let e=0,t=a.length;e<t;e++){Rs.setBuffer(a[e]),l=0;let t=Bs.getPrimitive();$o(ls(0),Rs.float32Array,t),t.applyMatrix4(u);for(let e=0,n=o.length;e<n&&(zs.setBuffer(o[e]),s=qs(0,0,r,u,i,c,l,0,0,t),zs.clearBuffer(),l+=o[e].byteLength/32,!s);e++);if(Bs.releasePrimitive(t),Rs.clearBuffer(),c+=a[e].byteLength/32,s)break}return Gs=!1,s}function qs(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=zs,f=Rs):(d=Rs,f=zs);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=rs(y,h),S=rs(b,v),C=!1;if(S&&x)C=u?i(is(t,_),as(t*2,v),is(e,m),as(e*2,h),c,o+t/8,s,a+e/8):i(is(e,m),as(e*2,h),is(t,_),as(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=Bs.getPrimitive();$o(ls(t),g,l),l.applyMatrix4(n);let d=os(e),f=ss(e,m);$o(ls(d),p,Vs),$o(ls(f),p,Hs);let h=l.intersectsBox(Vs),_=l.intersectsBox(Hs);C=h&&qs(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&qs(t,f,r,n,i,o,a,c,s+1,l,!u),Bs.releasePrimitive(l)}else{let d=os(t),f=ss(t,_);$o(ls(d),g,Us),$o(ls(f),g,Ws);let h=l.intersectsBox(Us),v=l.intersectsBox(Ws);if(h&&v)C=qs(e,d,n,r,i,a,o,s,c+1,l,u)||qs(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=qs(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=Bs.getPrimitive();t.copy(Us).applyMatrix4(n);let l=os(e),f=ss(e,m);$o(ls(l),p,Vs),$o(ls(f),p,Hs);let h=t.intersectsBox(Vs),g=t.intersectsBox(Hs);C=h&&qs(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&qs(d,f,r,n,i,o,a,c,s+1,t,!u),Bs.releasePrimitive(t)}}else if(v){if(x)C=qs(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=Bs.getPrimitive();t.copy(Ws).applyMatrix4(n);let l=os(e),d=ss(e,m);$o(ls(l),p,Vs),$o(ls(d),p,Hs);let h=t.intersectsBox(Vs),g=t.intersectsBox(Hs);C=h&&qs(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&qs(f,d,r,n,i,o,a,c,s+1,t,!u),Bs.releasePrimitive(t)}}}return C}var Js=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!rs(r,n);)e=os(e),r=e*2;return is(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!rs(r,n);)e=ss(e,t),r=e*2;return is(e,t)+as(r,n)};let i=(e,r,a)=>{let o=rs(r*2,n);if(!e(a,o,r)&&!o){let n=os(r),o=ss(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=cs(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},Ys=new pe,Xs=new Float32Array(6),Zs=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Qo,...e},`maxLeafSize`in e&&(console.warn(`BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.`),e={...e,targetLeafSize:e.maxLeafSize}),ks(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,Xs,0);let[e,t,r,u,d,f]=Xs;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,Xs,0);let[e,t,a,o,s,c]=Xs,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*Xo,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*Xo,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*Xo}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,r=t.length;n<r;n++)t[n]+=e;else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;rs(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){Js.setBVH(this,t),Js.traverse(e),Js.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(rs(n,i)){let e=is(t,r),o=as(n,i);this.writePrimitiveRangeBounds(e,o,Xs,0),a.set(Xs,t)}else{let e=os(t),n=ss(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{$o(0,new Float32Array(t),Ys),e.union(Ys)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||(r=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n);let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=Is(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return Ks(this,e,t,r)}};function Qs(){return typeof SharedArrayBuffer<`u`}function $s(e){return e.index?e.index.count:e.attributes.position.count}function ec(e){return $s(e)/3}function tc(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function nc(e,t){if(!e.index){let n=e.attributes.position.count,r=tc(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new Ye(r,1));for(let e=0;e<n;e++)r[e]=e}}function rc(e,t,n){let r=$s(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function ic(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function ac(e,t,n){let r=rc(e,t,n),i=ic(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=$s(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function oc(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var sc=class extends Zs{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!Qs())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Qo,...t},t[Zo]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=oc(ac(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else nc(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new pe))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:ac(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},cc=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};cc.prototype.setFromBox=(function(){let e=new T;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var lc=(function(){let e=new T,t=new T,n=new T;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),uc=(function(){let e=new W,t=new T,n=new T;return function(r,i,a,o){lc(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),dc=(function(){let e=new T,t=new T,n=new ye,r=new N;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),fc=[`x`,`y`,`z`],pc=1e-15,mc=pc*pc;function hc(e){return Math.abs(e)<pc}var gc=class extends it{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new T),this.satBounds=[,,,,].fill().map(()=>new cc),this.points=[this.a,this.b,this.c],this.plane=new ye,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new N,this.needsUpdate=!0}intersectsSphere(e){return dc(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<pc?h<pc||g<pc?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<pc?g<pc?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<pc&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};gc.prototype.closestPointToSegment=(function(){let e=new T,t=new T,n=new N;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),uc(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),gc.prototype.intersectsTriangle=(function(){let e=new gc,t=new cc,n=new cc,r=new T,i=new T,a=new T,o=new T,s=new N,c=new N,l=new T,u=new W,d=new W;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return hc(o)?hc(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):hc(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return hc(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<mc&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(hc(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:hc(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<mc&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);hc(g)&&(g=0),hc(_)&&(_=0),hc(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);hc(S)&&(S=0),hc(C)&&(C=0),hc(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),ee=0,te=Math.abs(D.x),ne=Math.abs(D.y);ne>te&&(te=ne,ee=1),Math.abs(D.z)>te&&(ee=2);let O=fc[ee],k=this.a[O],re=this.b[O],A=this.c[O],ie=t.a[O],j=t.b[O],M=t.c[O];if(m(this,k,re,A,b,x,g,_,y,u,s)||m(t,ie,j,M,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),gc.prototype.distanceToPoint=(function(){let e=new T;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),gc.prototype.distanceToTriangle=(function(){let e=new T,t=new T,n=[`a`,`b`,`c`],r=new N,i=new N;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),uc(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var _c=class{constructor(t,n,r){this.isOrientedBox=!0,this.min=new T,this.max=new T,this.matrix=new e,this.invMatrix=new e,this.points=Array(8).fill().map(()=>new T),this.satAxes=[,,,].fill().map(()=>new T),this.satBounds=[,,,].fill().map(()=>new cc),this.alignedSatBounds=[,,,].fill().map(()=>new cc),this.needsUpdate=!1,t&&this.min.copy(t),n&&this.max.copy(n),r&&this.matrix.copy(r)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};_c.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),_c.prototype.intersectsBox=(function(){let e=new cc;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),_c.prototype.intersectsTriangle=(function(){let e=new gc,t=[,,,],n=new cc,r=new cc,i=new T;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),_c.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),_c.prototype.distanceToPoint=(function(){let e=new T;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),_c.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new N),n=Array(12).fill().map(()=>new N),r=new T,i=new T;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.closestPointToPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];uc(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var vc=new class extends As{constructor(){super(()=>new gc)}},yc=new T,bc=new T;function xc(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(yc.copy(t).clamp(e.min,e.max),yc.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,yc);let r=t.distanceToSquared(yc);return r<s&&(bc.copy(yc),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(bc):n.point=bc.clone(),n.distance=l,n.faceIndex=c,n}var Sc=!0,Cc=new T,wc=new T,Tc=new T,Ec=new W,Dc=new W,Oc=new W,kc=new T,Ac=new T,jc=new T,Mc=new T;function Nc(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function Pc(e,t,n,r,i,a,o,s,c,l,u){Cc.fromBufferAttribute(t,a),wc.fromBufferAttribute(t,o),Tc.fromBufferAttribute(t,s);let d=Nc(e,Cc,wc,Tc,Mc,c,l,u);if(d){if(r){Ec.fromBufferAttribute(r,a),Dc.fromBufferAttribute(r,o),Oc.fromBufferAttribute(r,s),d.uv=new W;let e=it.getInterpolation(Mc,Cc,wc,Tc,Ec,Dc,Oc,d.uv);Sc||(d.uv=e)}if(i){Ec.fromBufferAttribute(i,a),Dc.fromBufferAttribute(i,o),Oc.fromBufferAttribute(i,s),d.uv1=new W;let e=it.getInterpolation(Mc,Cc,wc,Tc,Ec,Dc,Oc,d.uv1);Sc||(d.uv1=e)}if(n){kc.fromBufferAttribute(n,a),Ac.fromBufferAttribute(n,o),jc.fromBufferAttribute(n,s),d.normal=new T;let t=it.getInterpolation(Mc,Cc,wc,Tc,kc,Ac,jc,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),Sc||(d.normal=t)}let t={a,b:o,c:s,normal:new T,materialIndex:0};if(it.getNormal(Cc,wc,Tc,t.normal),d.face=t,d.faceIndex=a,Sc){let e=new T;it.getBarycoord(Mc,Cc,wc,Tc,e),d.barycoord=e}}return d}function Fc(e){return e&&e.isMaterial?e.side:e}function Ic(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=Fc(t[v]),s=Pc(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=Fc(t),s=Pc(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function Lc(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function Rc(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)Ic(c,t,n,e,a,o,s)}function zc(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=Ic(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Bc(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,Lc(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Vc(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(rs(l,s)){let t=is(e,o),n=as(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=os(e),i=ss(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function Hc(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function Uc(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)Ic(c,t,n,l?l[e]:e,a,o,s)}function Wc(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=Ic(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Gc(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),Lc(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Kc(e,t,n,r,i,a,o){js.setBuffer(e._roots[t]),Hc(0,js.float32Array,r,a,o)&&qc(0,e,n,r,i,a,o),js.clearBuffer()}function qc(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=js,u=e*2;if(rs(u,c))Rc(t,n,r,is(e,l),as(u,c),i,a,o);else{let c=os(e);Hc(c,s,r,a,o)&&qc(c,t,n,r,i,a,o);let u=ss(e,l);Hc(u,s,r,a,o)&&qc(u,t,n,r,i,a,o)}}var Jc=[`x`,`y`,`z`];function Yc(e,t,n,r,i,a){js.setBuffer(e._roots[t]);let o=null;return Hc(0,js.float32Array,r,i,a)&&(o=Xc(0,e,n,r,i,a)),js.clearBuffer(),o}function Xc(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=js,l=e*2;if(rs(l,s))return zc(t,n,r,is(e,c),as(l,s),i,a);{let s=cs(e,c),l=Jc[s],u=r.direction[l]>=0,d,f;u?(d=os(e),f=ss(e,c)):(d=ss(e,c),f=os(e));let p=Hc(d,o,r,i,a)?Xc(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Hc(f,o,r,i,a)?Xc(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var Zc=new pe,Qc=new gc,$c=new gc,el=new e,tl=new _c,nl=new _c;function rl(e,t,n,r){js.setBuffer(e._roots[t]);let i=il(0,e,n,r);return js.clearBuffer(),i}function il(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=js,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),tl.set(n.boundingBox.min,n.boundingBox.max,r),i=tl),rs(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=is(e,s),m=as(c,o);if(el.copy(r).invert(),n.boundsTree)return $o(ls(e),a,nl),nl.matrix.copy(el),nl.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>nl.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(Lc($c,t,l,u),$c.needsUpdate=!0,e.intersectsTriangle($c))return!0;return!1}});{let e=ec(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){Lc(Qc,t,l,u),Qc.a.applyMatrix4(el),Qc.b.applyMatrix4(el),Qc.c.applyMatrix4(el),Qc.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(Lc($c,t,d,f),$c.needsUpdate=!0,Qc.intersectsTriangle($c))return!0}}}else{let o=os(e),c=ss(e,s);return $o(ls(o),a,Zc),!!(i.intersectsBox(Zc)&&il(o,t,n,r,i)||($o(ls(c),a,Zc),i.intersectsBox(Zc)&&il(c,t,n,r,i)))}}var al=new e,ol=new _c,sl=new _c,cl=new T,ll=new T,ul=new T,dl=new T;function fl(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),ol.set(t.boundingBox.min,t.boundingBox.max,n),ol.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=vc.getPrimitive(),p=vc.getPrimitive(),m=cl,h=ll,g=null,_=null;i&&(g=ul,_=dl);let v=1/0,y=null,b=null;return al.copy(n).invert(),sl.matrix.copy(al),e.shapecast({boundsTraverseOrder:e=>ol.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(sl.min.copy(e.min),sl.max.copy(e.max),sl.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>sl.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){Lc(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){Lc(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=ec(t);for(let t=0,o=i;t<o;t++){Lc(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){Lc(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),vc.releasePrimitive(f),vc.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(al),h.applyMatrix4(al),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function pl(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(rs(u,s)){let t=is(n,o),a=as(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=os(n),r=ss(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function ml(e,t,n,r,i,a,o){js.setBuffer(e._roots[t]),Hc(0,js.float32Array,r,a,o)&&hl(0,e,n,r,i,a,o),js.clearBuffer()}function hl(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=js,u=e*2;if(rs(u,c))Uc(t,n,r,is(e,l),as(u,c),i,a,o);else{let c=os(e);Hc(c,s,r,a,o)&&hl(c,t,n,r,i,a,o);let u=ss(e,l);Hc(u,s,r,a,o)&&hl(u,t,n,r,i,a,o)}}var gl=[`x`,`y`,`z`];function _l(e,t,n,r,i,a){js.setBuffer(e._roots[t]);let o=null;return Hc(0,js.float32Array,r,i,a)&&(o=vl(0,e,n,r,i,a)),js.clearBuffer(),o}function vl(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=js,l=e*2;if(rs(l,s))return Wc(t,n,r,is(e,c),as(l,s),i,a);{let s=cs(e,c),l=gl[s],u=r.direction[l]>=0,d,f;u?(d=os(e),f=ss(e,c)):(d=ss(e,c),f=os(e));let p=Hc(d,o,r,i,a)?vl(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Hc(f,o,r,i,a)?vl(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var yl=new pe,bl=new gc,xl=new gc,Sl=new e,Cl=new _c,wl=new _c;function Tl(e,t,n,r){js.setBuffer(e._roots[t]);let i=El(0,e,n,r);return js.clearBuffer(),i}function El(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=js,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),Cl.set(n.boundingBox.min,n.boundingBox.max,r),i=Cl),rs(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=is(e,s),m=as(c,o);if(Sl.copy(r).invert(),n.boundsTree)return $o(ls(e),a,wl),wl.matrix.copy(Sl),wl.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>wl.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(Lc(xl,3*t.resolveTriangleIndex(n),l,u),xl.needsUpdate=!0,e.intersectsTriangle(xl))return!0;return!1}});{let e=ec(n);for(let n=p,r=m+p;n<r;n++){Lc(bl,3*t.resolveTriangleIndex(n),l,u),bl.a.applyMatrix4(Sl),bl.b.applyMatrix4(Sl),bl.c.applyMatrix4(Sl),bl.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(Lc(xl,t,d,f),xl.needsUpdate=!0,bl.intersectsTriangle(xl))return!0}}}else{let o=os(e),c=ss(e,s);return $o(ls(o),a,yl),!!(i.intersectsBox(yl)&&El(o,t,n,r,i)||($o(ls(c),a,yl),i.intersectsBox(yl)&&El(c,t,n,r,i)))}}var Dl=new e,Ol=new _c,kl=new _c,Al=new T,jl=new T,Ml=new T,Nl=new T;function Pl(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Ol.set(t.boundingBox.min,t.boundingBox.max,n),Ol.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=vc.getPrimitive(),p=vc.getPrimitive(),m=Al,h=jl,g=null,_=null;i&&(g=Ml,_=Nl);let v=1/0,y=null,b=null;return Dl.copy(n).invert(),kl.matrix.copy(Dl),e.shapecast({boundsTraverseOrder:e=>Ol.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(kl.min.copy(e.min),kl.max.copy(e.max),kl.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>kl.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);Lc(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);Lc(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=ec(t);for(let t=0,s=o;t<s;t++){Lc(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);Lc(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),vc.releasePrimitive(f),vc.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Dl),h.applyMatrix4(Dl),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Fl(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var Il=new _c,Ll=new Pe,Rl=new T,zl=new e,Bl=new T,Vl=[`getX`,`getY`,`getZ`],Hl=class e extends sc{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[Zo]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new Ye(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;rs(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn(`MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.`),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[Vl[e]](c),i=a[Vl[e]](l),o=a[Vl[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*Xo}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;zl.copy(e.matrixWorld).invert(),Ll.copy(t.ray).applyMatrix4(zl),Bl.setFromMatrixScale(e.matrixWorld),Rl.copy(Ll.direction).multiply(Bl);let i=Rl.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(Ll,r,a,o);i=Fl(i,e,t),i&&n.push(i)}else{let i=this.raycast(Ll,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=Fl(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?pl:Vc)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?ml:Kc;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?_l:Yc;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?Tl:rl;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=vc.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Gc:Bc});return vc.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=vc.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?e=>{let t=this.resolveTriangleIndex(e);Lc(o,t*3,s,c)}:e=>{Lc(o,e*3,s,c)},u=vc.getPrimitive(),d=t.geometry.index,f=t.geometry.attributes.position,p=t.indirect?e=>{let n=t.resolveTriangleIndex(e);Lc(u,n*3,d,f)}:e=>{Lc(u,e*3,d,f)};if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,t,r,i,s,c,d,f)=>{for(let m=r,h=r+i;m<h;m++){p(m),u.a.applyMatrix4(n),u.b.applyMatrix4(n),u.c.applyMatrix4(n),u.needsUpdate=!0;for(let n=e,r=e+t;n<r;n++)if(l(n),o.needsUpdate=!0,a(o,u,n,m,s,c,d,f))return!0}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return Il.set(e.min,e.max,t),Il.needsUpdate=!0,this.shapecast({intersectsBounds:e=>Il.intersectsBox(e),intersectsTriangle:e=>Il.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?Pl:fl)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return xc(this,e,t,n,r)}},Ul={Mesh:V.prototype.raycast,Line:m.prototype.raycast,LineSegments:f.prototype.raycast,LineLoop:oe.prototype.raycast,Points:Me.prototype.raycast,BatchedMesh:J.prototype.raycast},Wl=new V,Gl=[];function Kl(e,t){if(this.isBatchedMesh)ql.call(this,e,t);else{let{geometry:n}=this;if(n.boundsTree)n.boundsTree.raycastObject3D(this,e,t);else{let n;if(this instanceof V)n=Ul.Mesh;else if(this instanceof f)n=Ul.LineSegments;else if(this instanceof oe)n=Ul.LineLoop;else if(this instanceof m)n=Ul.Line;else if(this instanceof Me)n=Ul.Points;else throw Error(`BVH: Fallback raycast function not found.`);n.call(this,e,t)}}}function ql(e,t){if(this.boundsTrees){let n=this.boundsTrees,r=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,a=this.matrixWorld;Wl.material=this.material,Wl.geometry=this.geometry;let o=Wl.geometry.boundsTree,s=Wl.geometry.drawRange;Wl.geometry.boundingSphere===null&&(Wl.geometry.boundingSphere=new ue);for(let o=0,s=r.length;o<s;o++){if(!this.getVisibleAt(o))continue;let s=r[o].geometryIndex;if(Wl.geometry.boundsTree=n[s],this.getMatrixAt(o,Wl.matrixWorld).premultiply(a),!Wl.geometry.boundsTree){this.getBoundingBoxAt(s,Wl.geometry.boundingBox),this.getBoundingSphereAt(s,Wl.geometry.boundingSphere);let e=i[s];Wl.geometry.setDrawRange(e.start,e.count)}Wl.raycast(e,Gl);for(let e=0,n=Gl.length;e<n;e++){let n=Gl[e];n.object=this,n.batchId=o,t.push(n)}Gl.length=0}Wl.geometry.boundsTree=o,Wl.geometry.drawRange=s,Wl.material=null,Wl.geometry=null}else Ul.BatchedMesh.call(this,e,t)}var Jl=.03,Yl=.004,Xl=new T,Zl=new T,Ql=new T,$l=new T;new T,new T;var eu=new T,tu=new pe,nu={point:new T,distance:0,faceIndex:0},ru=new it,iu=new T,au=class{constructor(e){this.bones=e.map(e=>{let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),{tree:t.boundsTree,position:t.getAttribute(`position`),normal:t.getAttribute(`normal`),index:t.index,origin:e.position.clone(),centre:t.boundingSphere.center.clone().add(e.position),radius:t.boundingSphere.radius}}),this._near=[]}contacts(e,t){let{x:n,pin:r,n:i,contact:a,touching:o}=e;o.fill(0),tu.makeEmpty();let s=0;for(let e=0;e<i;e++)r[e]||t[e]<=0||(tu.expandByPoint(Xl.fromArray(n,3*e)),s=Math.max(s,t[e]));if(tu.isEmpty())return;tu.expandByScalar(s+Jl);let c=this._near;c.length=0;for(let e of this.bones)tu.distanceToPoint(e.centre)<=e.radius&&c.push(e);if(c.length)for(let e=0;e<i;e++){let i=t[e];if(r[e]||i<=0)continue;Xl.fromArray(n,3*e);let s=1/0,l=1/0;for(let t of c){let n=this._nearest(t,Xl,i+Yl);if(!n)continue;let{distance:r}=n;r>=l||(r<s?(a.copyWithin(14*e+7,14*e,14*e+7),l=s,s=r,ou(a,14*e,n,i)):(l=r,ou(a,14*e+7,n,i)))}o[e]=(s<1/0)+(l<1/0)}}signedDistance(e,t=Jl){let n=1/0;for(let r of this.bones){let i=this._nearest(r,e,t,!0);i&&Math.abs(i.signed)<Math.abs(n)&&(n=i.signed)}return n}_nearest(e,t,n,r=!1){if(t.distanceTo(e.centre)>e.radius+Math.max(n,Jl))return null;Zl.copy(t).sub(e.origin);let i=e.tree.closestPointToPoint(Zl,nu,0,Math.max(n,Jl));if(!i)return null;su(e,i.faceIndex,i.point,Ql);let a=eu.copy(Zl).sub(i.point).dot(Ql)<0;return!a&&i.distance>=n&&!r?null:(!a&&i.distance>1e-6&&Ql.copy(eu).normalize(),$l.copy(i.point).add(e.origin),{distance:i.distance,signed:a?-i.distance:i.distance,point:$l,normal:Ql})}};function ou(e,t,n,r){e[t]=n.point.x,e[t+1]=n.point.y,e[t+2]=n.point.z,e[t+3]=n.normal.x,e[t+4]=n.normal.y,e[t+5]=n.normal.z,e[t+6]=r}function su(e,t,n,r){let{position:i,normal:a,index:o}=e,s=o?o.getX(3*t):3*t,c=o?o.getX(3*t+1):3*t+1,l=o?o.getX(3*t+2):3*t+2;return ru.a.fromBufferAttribute(i,s),ru.b.fromBufferAttribute(i,c),ru.c.fromBufferAttribute(i,l),!a||!ru.getBarycoord(n,iu)?ru.getNormal(r):(r.set(0,0,0),r.addScaledVector($l.fromBufferAttribute(a,s),iu.x),r.addScaledVector($l.fromBufferAttribute(a,c),iu.y),r.addScaledVector($l.fromBufferAttribute(a,l),iu.z),r.lengthSq()>1e-12?r.normalize():ru.getNormal(r))}var cu={note:`Written by tools/build_motion.py from the bones in skeleton.bin and the landmarks in features.bin. Metres in the body at rest (x left, y up, z forward); a positive turn follows the right-hand rule about its axis.`,joints:[{id:`pelvis`,parent:null,bones:[`hip_R`,`hip_L`,`sacrum`,`coccyx`],c:[3e-5,.95695,-.06953],dofs:{tilt:{axis:[1,-.00178,-76e-5],at:[1e-4,.89026,-.02164]}}},{id:`l5`,parent:`pelvis`,bones:[`l5`],c:[0,.9973,-.03494],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.74426,-.66789]},rot:{axis:[0,.66789,.74426]}}},{id:`l4`,parent:`l5`,bones:[`l4`],c:[0,1.01965,-.01449],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.24891,-.96853]},rot:{axis:[0,.96853,.24891]}}},{id:`l3`,parent:`l4`,bones:[`l3`],c:[0,1.05168,-.00625],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.05932,-.99824]},rot:{axis:[0,.99824,.05932]}}},{id:`l2`,parent:`l3`,bones:[`l2`],c:[0,1.08476,-.00429],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.10079,-.99491]},rot:{axis:[0,.99491,-.10079]}}},{id:`l1`,parent:`l2`,bones:[`l1`],c:[0,1.11781,-.00764],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.05842,-.99829]},rot:{axis:[0,.99829,-.05842]}}},{id:`t12`,parent:`l1`,bones:[`t12`],c:[0,1.14965,-.0095],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.15551,-.98783]},rot:{axis:[0,.98783,-.15551]}}},{id:`t11`,parent:`t12`,bones:[`t11`],c:[0,1.17982,-.01425],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.34948,-.93694]},rot:{axis:[0,.93694,-.34948]}}},{id:`t10`,parent:`t11`,bones:[`t10`],c:[0,1.20731,-.0245],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.29689,-.95491]},rot:{axis:[0,.95491,-.29689]}}},{id:`t9`,parent:`t10`,bones:[`t9`],c:[0,1.23402,-.03281],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.22733,-.97382]},rot:{axis:[0,.97382,-.22733]}}},{id:`t8`,parent:`t9`,bones:[`t8`],c:[0,1.26008,-.03889],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.21629,-.97633]},rot:{axis:[0,.97633,-.21629]}}},{id:`t7`,parent:`t8`,bones:[`t7`],c:[0,1.28546,-.04451],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.14448,-.98951]},rot:{axis:[0,.98951,-.14448]}}},{id:`t6`,parent:`t7`,bones:[`t6`],c:[0,1.31147,-.04831],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.00625,-.99998]},rot:{axis:[0,.99998,-.00625]}}},{id:`t5`,parent:`t6`,bones:[`t5`],c:[0,1.33779,-.04848],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.07614,-.9971]},rot:{axis:[0,.9971,.07614]}}},{id:`t4`,parent:`t5`,bones:[`t4`],c:[0,1.36564,-.04635],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.19259,-.98128]},rot:{axis:[0,.98128,.19259]}}},{id:`t3`,parent:`t4`,bones:[`t3`],c:[0,1.3914,-.04129],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.31737,-.9483]},rot:{axis:[0,.9483,.31737]}}},{id:`t2`,parent:`t3`,bones:[`t2`],c:[0,1.41192,-.03442],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.26844,-.9633]},rot:{axis:[0,.9633,.26844]}}},{id:`t1`,parent:`t2`,bones:[`t1`],c:[0,1.43053,-.02924],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.35489,-.93491]},rot:{axis:[0,.93491,.35489]}}},{id:`c7`,parent:`t1`,bones:[`c7`],c:[0,1.44682,-.02306],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.30549,-.9522]},rot:{axis:[0,.9522,.30549]}}},{id:`c6`,parent:`c7`,bones:[`c6`],c:[0,1.46208,-.01816],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,.00971,-.99995]},rot:{axis:[0,.99995,.00971]}}},{id:`c5`,parent:`c6`,bones:[`c5`],c:[0,1.47829,-.018],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.08171,-.99666]},rot:{axis:[0,.99666,-.08171]}}},{id:`c4`,parent:`c5`,bones:[`c4`],c:[0,1.49358,-.01926],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.09662,-.99532]},rot:{axis:[0,.99532,-.09662]}}},{id:`c3`,parent:`c4`,bones:[`c3`],c:[0,1.50827,-.02068],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.08972,-.99597]},rot:{axis:[0,.99597,-.08972]}}},{id:`c2`,parent:`c3`,bones:[`c2`],c:[0,1.52804,-.02246],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.08794,-.99613]},rot:{axis:[0,.99613,-.08794]}}},{id:`c1`,parent:`c2`,bones:[`c1`],c:[0,1.55317,-.02157],dofs:{flex:{axis:[1,0,0]},lat:{axis:[0,-.08794,-.99613]},rot:{axis:[0,.99613,-.08794]}}},{id:`head`,parent:`c1`,bones:`frontal.occipital.sphenoid.ethmoid.vomer.parietal_R.parietal_L.temporal_R.temporal_L.nasal_R.nasal_L.maxilla_R.maxilla_L.zygomatic_R.zygomatic_L.lacrimal_R.lacrimal_L.palatine_R.palatine_L.concha_R.concha_L.malleus_R.malleus_L.incus_R.incus_L.stapes_R.stapes_L`.split(`.`),c:[0,1.56353,-.03021],dofs:{flex:{axis:[1,0,0]},lat:{axis:[-0,-0,-1]},rot:{axis:[0,1,0]}}},{id:`mandible`,parent:`head`,bones:[`mandible`],c:[-65e-5,1.58232,-.00589],dofs:{open:{axis:[.99999,79e-5,.00337]},fwd:{axis:[0,-.33035,.94386],slide:!0},protrude:{axis:[0,0,1],slide:!0},swingL:{axis:[0,1,0],at:[.04153,1.58235,-.00574]},swingR:{axis:[-0,-1,-0],at:[-.04282,1.58228,-.00603]}}},{id:`hyoid`,parent:`c3`,bones:[`hyoid`],c:[-39e-5,1.51101,.01318],dofs:{up:{axis:[0,1,0],slide:!0},fwd:{axis:[0,0,1],slide:!0}}},{id:`larynx`,parent:`hyoid`,bones:[`thyroid_cart`],c:[-39e-5,1.48101,.01318],dofs:{up:{axis:[0,1,0],slide:!0}}},{id:`sternum`,parent:`t4`,bones:[`sternum`],c:[51e-5,1.32261,.08065],dofs:{lift:{axis:[0,.75569,.65493],slide:!0}}},{id:`rib1_R`,parent:`t1`,bones:[`rib1_R`],c:[-.01751,1.44199,-.02946],dofs:{elev:{axis:[-.90956,.25116,-.33109]}}},{id:`rib1_L`,parent:`t1`,bones:[`rib1_L`],c:[.01683,1.44193,-.02983],dofs:{elev:{axis:[-.9134,-.26518,.30883]}}},{id:`rib2_R`,parent:`t2`,bones:[`rib2_R`],c:[-.01801,1.42788,-.03673],dofs:{elev:{axis:[-.78298,.2685,-.56111]}}},{id:`rib2_L`,parent:`t2`,bones:[`rib2_L`],c:[.01615,1.42768,-.03645],dofs:{elev:{axis:[-.77896,-.29978,.55078]}}},{id:`rib3_R`,parent:`t3`,bones:[`rib3_R`],c:[-.01413,1.41022,-.04796],dofs:{elev:{axis:[-.78377,-.17922,-.59464]}}},{id:`rib3_L`,parent:`t3`,bones:[`rib3_L`],c:[.0145,1.40997,-.04975],dofs:{elev:{axis:[-.78533,.16415,.59692]}}},{id:`rib4_R`,parent:`t4`,bones:[`rib4_R`],c:[-.01605,1.38767,-.0532],dofs:{elev:{axis:[-.68624,-.03217,-.72666]}}},{id:`rib4_L`,parent:`t4`,bones:[`rib4_L`],c:[.01478,1.38792,-.05367],dofs:{elev:{axis:[-.6913,.01514,.72241]}}},{id:`rib5_R`,parent:`t5`,bones:[`rib5_R`],c:[-.01569,1.35887,-.06072],dofs:{elev:{axis:[-.72868,.0385,-.68377]}}},{id:`rib5_L`,parent:`t5`,bones:[`rib5_L`],c:[.01429,1.35898,-.06049],dofs:{elev:{axis:[-.72255,-.03293,.69054]}}},{id:`rib6_R`,parent:`t6`,bones:[`rib6_R`],c:[-.01482,1.33154,-.06224],dofs:{elev:{axis:[-.64232,.03028,-.76584]}}},{id:`rib6_L`,parent:`t6`,bones:[`rib6_L`],c:[.01301,1.33318,-.06209],dofs:{elev:{axis:[-.66484,.09012,.74153]}}},{id:`rib7_R`,parent:`t7`,bones:[`rib7_R`],c:[-.01612,1.30492,-.06089],dofs:{elev:{axis:[-.61534,-.09728,-.78223]}}},{id:`rib7_L`,parent:`t7`,bones:[`rib7_L`],c:[.01482,1.3053,-.0608],dofs:{elev:{axis:[-.6246,.07183,.77763]}}},{id:`rib8_R`,parent:`t8`,bones:[`rib8_R`],c:[-.01619,1.28143,-.057],dofs:{elev:{axis:[-.54259,-.3814,-.74842]}}},{id:`rib8_L`,parent:`t8`,bones:[`rib8_L`],c:[.0146,1.28186,-.05724],dofs:{elev:{axis:[-.54391,.38385,.74621]}}},{id:`rib9_R`,parent:`t9`,bones:[`rib9_R`],c:[-.01857,1.25574,-.05078],dofs:{elev:{axis:[-.46749,-.36966,-.803]}}},{id:`rib9_L`,parent:`t9`,bones:[`rib9_L`],c:[.0165,1.25802,-.05157],dofs:{elev:{axis:[-.49123,.41292,.76694]}}},{id:`rib10_R`,parent:`t10`,bones:[`rib10_R`],c:[-.01744,1.22856,-.04671],dofs:{elev:{axis:[-.43289,-.41525,-.80011]}}},{id:`rib10_L`,parent:`t10`,bones:[`rib10_L`],c:[.01618,1.22861,-.04661],dofs:{elev:{axis:[-.42886,.39606,.81192]}}},{id:`rib11_R`,parent:`t11`,bones:[`rib11_R`],c:[-.01942,1.19638,-.04403],dofs:{elev:{axis:[-.30641,-.31966,-.89662]}}},{id:`rib11_L`,parent:`t11`,bones:[`rib11_L`],c:[.01759,1.1958,-.04397],dofs:{elev:{axis:[-.32864,.29516,.89715]}}},{id:`rib12_R`,parent:`t12`,bones:[`rib12_R`],c:[-.01982,1.16442,-.03548],dofs:{elev:{axis:[-.4543,-.32611,-.82901]}}},{id:`rib12_L`,parent:`t12`,bones:[`rib12_L`],c:[.01848,1.16464,-.03562],dofs:{elev:{axis:[-.43229,.40718,.80457]}}},{id:`clavicle_R`,parent:`sternum`,bones:[`clavicle_R`],c:[-.03063,1.41286,.03688],dofs:{elev:{axis:[.57144,-.10502,-.81389]},prot:{axis:[0,1,0]},roll:{axis:[-.80049,.14711,-.58101]}}},{id:`scapula_R`,parent:`clavicle_R`,bones:[`scapula_R`],c:[-.13368,1.4318,-.03791],dofs:{up:{axis:[-.56471,.18949,-.80324]},wing:{axis:[0,1,0]},tilt:{axis:[.82529,.12966,-.54962]}},frame:`sternum`},{id:`humerus_R`,parent:`scapula_R`,bones:[`humerus_R`],c:[-.16515,1.39718,-.02218],dofs:{flex:{axis:[-1,-0,-0]},abd:{axis:[-0,-0,-1]},rot:{axis:[-.17161,-.98467,-.03111]}}},{id:`ulna_R`,parent:`humerus_R`,bones:[`ulna_R`],c:[-.21301,1.12257,-.03086],dofs:{flex:{axis:[-.9652,.1737,-.19548]}}},{id:`radius_R`,parent:`ulna_R`,bones:[`radius_R`],c:[-.23073,1.10612,-.02932],dofs:{pro:{axis:[.03746,.97822,-.20414]}}},{id:`hand_R`,parent:`radius_R`,bones:[`scaphoid_R`,`lunate_R`,`triquetrum_R`,`pisiform_R`,`trapezium_R`,`trapezoid_R`,`capitate_R`,`hamate_R`,`mc2_R`,`mc3_R`,`mc4_R`],c:[-.25612,.87762,.01982],dofs:{flex:{axis:[-.99013,.09011,-.10735]},dev:{axis:[.07964,-.26856,-.95996]}}},{id:`mc5_R`,parent:`hand_R`,bones:[`mc5_R`],c:[-.24116,.86324,.02414],dofs:{flex:{axis:[-.97997,-.19742,-.02607]}}},{id:`index_proximal_R`,parent:`hand_R`,bones:[`index_proximal_R`],c:[-.28526,.8043,.0349],dofs:{flex:{axis:[-.95301,.26186,-.15232]},spread:{axis:[.07964,-.26856,-.95996]}}},{id:`index_middle_R`,parent:`index_proximal_R`,bones:[`index_middle_R`],c:[-.29749,.76837,.05224],dofs:{flex:{axis:[-.95394,.25888,-.15156]}}},{id:`index_distal_R`,parent:`index_middle_R`,bones:[`index_distal_R`],c:[-.30492,.75225,.06925],dofs:{flex:{axis:[-.98959,.09453,-.10854]}}},{id:`middle_proximal_R`,parent:`hand_R`,bones:[`middle_proximal_R`],c:[-.2656,.80523,.0356],dofs:{flex:{axis:[-.99056,.08646,-.10636]},spread:{axis:[.07964,-.26856,-.95996]}}},{id:`middle_middle_R`,parent:`middle_proximal_R`,bones:[`middle_middle_R`],c:[-.2717,.76618,.05958],dofs:{flex:{axis:[-.99151,.07792,-.10405]}}},{id:`middle_distal_R`,parent:`middle_middle_R`,bones:[`middle_distal_R`],c:[-.2755,.74344,.07768],dofs:{flex:{axis:[-.99544,.02934,-.09079]}}},{id:`ring_proximal_R`,parent:`hand_R`,bones:[`ring_proximal_R`],c:[-.24727,.80913,.03513],dofs:{flex:{axis:[-.99661,-.00164,-.08222]},spread:{axis:[.07964,-.26856,-.95996]}}},{id:`ring_middle_R`,parent:`ring_proximal_R`,bones:[`ring_middle_R`],c:[-.24865,.77165,.057],dofs:{flex:{axis:[-.99489,.03862,-.09334]}}},{id:`ring_distal_R`,parent:`ring_middle_R`,bones:[`ring_distal_R`],c:[-.2497,.75042,.077],dofs:{flex:{axis:[-.99525,.03269,-.09171]}}},{id:`little_proximal_R`,parent:`mc5_R`,bones:[`little_proximal_R`],c:[-.23111,.81609,.03738],dofs:{flex:{axis:[-.98947,-.13807,-.04346]},spread:{axis:[.07964,-.26856,-.95996]}}},{id:`little_middle_R`,parent:`little_proximal_R`,bones:[`little_middle_R`],c:[-.22635,.78458,.0552],dofs:{flex:{axis:[-.94942,-.31389,.00905]}}},{id:`little_distal_R`,parent:`little_middle_R`,bones:[`little_distal_R`],c:[-.22255,.76792,.06878],dofs:{flex:{axis:[-.98001,-.19722,-.02613]}}},{id:`mc1_R`,parent:`hand_R`,bones:[`mc1_R`],c:[-.27669,.87058,.02841],dofs:{flex:{axis:[.0965,.46296,.88111]},abd:{axis:[-.76581,.6,-.23139]},roll:{axis:[.63579,.65243,-.41243]}}},{id:`thumb_proximal_R`,parent:`mc1_R`,bones:[`thumb_proximal_R`],c:[-.30293,.84471,.04535],dofs:{flex:{axis:[-.0174,.41611,.90915]}}},{id:`thumb_distal_R`,parent:`thumb_proximal_R`,bones:[`thumb_distal_R`],c:[-.31395,.81834,.05908],dofs:{flex:{axis:[.02259,.48019,.87687]}}},{id:`femur_R`,parent:`pelvis`,bones:[`femur_R`],c:[-.08705,.89041,-.02158],dofs:{flex:{axis:[-1,-0,-0]},abd:{axis:[-0,-0,-1]},rot:{axis:[.03456,-.99937,-.00789]}}},{id:`tibia_R`,parent:`femur_R`,bones:[`tibia_R`,`fibula_R`],c:[-.07257,.47186,-.02488],dofs:{flex:{axis:[.99601,-.08216,-.0347]},rot:{axis:[.00131,-.99997,-.00805]}}},{id:`patella_R`,parent:`femur_R`,bones:[`patella_R`],c:[-.07257,.47186,-.02488],dofs:{flex:{axis:[.99601,-.08216,-.0347]}},follow:[`tibia_R`,`flex`,.6]},{id:`talus_R`,parent:`tibia_R`,bones:[`talus_R`],c:[-.07203,.06116,-.02819],dofs:{flex:{axis:[.69972,.47981,.52932]}}},{id:`foot_R`,parent:`talus_R`,bones:[`calcaneus_R`,`navicular_R`,`cuboid_R`,`cuneiform_med_R`,`cuneiform_int_R`,`cuneiform_lat_R`,`mt1_R`,`mt2_R`,`mt3_R`,`mt4_R`,`mt5_R`],c:[-.07083,.05332,-.031],dofs:{inv:{axis:[-.02349,.66913,.74277]}}},{id:`bigtoe_proximal_R`,parent:`foot_R`,bones:[`bigtoe_proximal_R`],c:[-.09453,.02136,.08475],dofs:{flex:{axis:[.81004,-0,.58637]},spread:{axis:[-0,-1,-0]}}},{id:`bigtoe_distal_R`,parent:`bigtoe_proximal_R`,bones:[`bigtoe_distal_R`],c:[-.10899,.01489,.11257],dofs:{flex:{axis:[.83191,-0,.55491]}}},{id:`toe2_proximal_R`,parent:`foot_R`,bones:[`toe2_proximal_R`],c:[-.11467,.01972,.07927],dofs:{flex:{axis:[.8644,-0,.5028]},spread:{axis:[-0,-1,-0]}}},{id:`toe2_middle_R`,parent:`toe2_proximal_R`,bones:[`toe2_middle_R`],c:[-.12864,.01529,.10729],dofs:{flex:{axis:[.91182,0,.41058]}}},{id:`toe2_distal_R`,parent:`toe2_middle_R`,bones:[`toe2_distal_R`],c:[-.13546,.01299,.12145],dofs:{flex:{axis:[.96289,0,.26991]}}},{id:`toe3_proximal_R`,parent:`foot_R`,bones:[`toe3_proximal_R`],c:[-.12701,.01938,.07322],dofs:{flex:{axis:[.89471,-0,.44665]},spread:{axis:[-0,-1,-0]}}},{id:`toe3_middle_R`,parent:`toe3_proximal_R`,bones:[`toe3_middle_R`],c:[-.14164,.01372,.09852],dofs:{flex:{axis:[.95855,0,.28492]}}},{id:`toe3_distal_R`,parent:`toe3_middle_R`,bones:[`toe3_distal_R`],c:[-.1482,.01181,.11294],dofs:{flex:{axis:[.97597,0,.21792]}}},{id:`toe4_proximal_R`,parent:`foot_R`,bones:[`toe4_proximal_R`],c:[-.13555,.01726,.06284],dofs:{flex:{axis:[.81398,0,.58089]},spread:{axis:[-0,-1,-0]}}},{id:`toe4_middle_R`,parent:`toe4_proximal_R`,bones:[`toe4_middle_R`],c:[-.15201,.01266,.08478],dofs:{flex:{axis:[.86223,0,.50652]}}},{id:`toe4_distal_R`,parent:`toe4_middle_R`,bones:[`toe4_distal_R`],c:[-.15801,.01274,.0957],dofs:{flex:{axis:[.93944,0,.34272]}}},{id:`toe5_proximal_R`,parent:`foot_R`,bones:[`toe5_proximal_R`],c:[-.14462,.01549,.04713],dofs:{flex:{axis:[.86,0,.51029]},spread:{axis:[-0,-1,-0]}}},{id:`toe5_middle_R`,parent:`toe5_proximal_R`,bones:[`toe5_middle_R`],c:[-.16061,.01135,.07079],dofs:{flex:{axis:[.06867,-0,.99764]}}},{id:`toe5_distal_R`,parent:`toe5_middle_R`,bones:[`toe5_distal_R`],c:[-.16617,.0102,.07381],dofs:{flex:{axis:[.97676,-0,.21431]}}},{id:`clavicle_L`,parent:`sternum`,bones:[`clavicle_L`],c:[.03012,1.41248,.03573],dofs:{elev:{axis:[.56148,.10562,.82072]},prot:{axis:[-0,-1,-0]},roll:{axis:[-.80658,-.15172,.57133]}}},{id:`scapula_L`,parent:`clavicle_L`,bones:[`scapula_L`],c:[.13352,1.43193,-.03751],dofs:{up:{axis:[-.5656,-.18791,.80299]},wing:{axis:[-0,-1,-0]},tilt:{axis:[.82468,-.12887,.55072]}},frame:`sternum`},{id:`humerus_L`,parent:`scapula_L`,bones:[`humerus_L`],c:[.16418,1.39239,-.02456],dofs:{flex:{axis:[-1,-0,-0]},abd:{axis:[0,0,1]},rot:{axis:[-.16983,.98523,.02189]}}},{id:`ulna_L`,parent:`humerus_L`,bones:[`ulna_L`],c:[.21074,1.12225,-.03056],dofs:{flex:{axis:[-.94447,-.15416,.29019]}}},{id:`radius_L`,parent:`ulna_L`,bones:[`radius_L`],c:[.23075,1.10515,-.02921],dofs:{pro:{axis:[.03836,-.97905,.19996]}}},{id:`hand_L`,parent:`radius_L`,bones:[`scaphoid_L`,`lunate_L`,`triquetrum_L`,`pisiform_L`,`trapezium_L`,`trapezoid_L`,`capitate_L`,`hamate_L`,`mc2_L`,`mc3_L`,`mc4_L`],c:[.25484,.87897,.01929],dofs:{flex:{axis:[-.98945,-.10002,.10477]},dev:{axis:[.07485,.26626,.96099]}}},{id:`mc5_L`,parent:`hand_L`,bones:[`mc5_L`],c:[.24166,.86296,.02393],dofs:{flex:{axis:[-.97816,.207,.01883]}}},{id:`index_proximal_L`,parent:`hand_L`,bones:[`index_proximal_L`],c:[.2852,.80434,.03505],dofs:{flex:{axis:[-.95315,-.26414,.14742]},spread:{axis:[.07485,.26626,.96099]}}},{id:`index_middle_L`,parent:`index_proximal_L`,bones:[`index_middle_L`],c:[.29747,.76829,.05268],dofs:{flex:{axis:[-.95805,-.24816,.14337]}}},{id:`index_distal_L`,parent:`index_middle_L`,bones:[`index_distal_L`],c:[.3048,.75204,.06949],dofs:{flex:{axis:[-.98764,-.11328,.10831]}}},{id:`middle_proximal_L`,parent:`hand_L`,bones:[`middle_proximal_L`],c:[.2655,.80512,.03514],dofs:{flex:{axis:[-.98918,-.10208,.10532]},spread:{axis:[.07485,.26626,.96099]}}},{id:`middle_middle_L`,parent:`middle_proximal_L`,bones:[`middle_middle_L`],c:[.27163,.76626,.05896],dofs:{flex:{axis:[-.99499,-.04414,.08972]}}},{id:`middle_distal_L`,parent:`middle_middle_L`,bones:[`middle_distal_L`],c:[.27548,.74326,.07743],dofs:{flex:{axis:[-.99691,-.00312,.07851]}}},{id:`ring_proximal_L`,parent:`hand_L`,bones:[`ring_proximal_L`],c:[.24729,.80907,.03469],dofs:{flex:{axis:[-.99718,.01441,.07367]},spread:{axis:[.07485,.26626,.96099]}}},{id:`ring_middle_L`,parent:`ring_proximal_L`,bones:[`ring_middle_L`],c:[.24865,.77166,.05739],dofs:{flex:{axis:[-.99686,.04488,.06521]}}},{id:`ring_distal_L`,parent:`ring_middle_L`,bones:[`ring_distal_L`],c:[.24969,.75053,.07727],dofs:{flex:{axis:[-.98286,-.14313,.1162]}}},{id:`little_proximal_L`,parent:`mc5_L`,bones:[`little_proximal_L`],c:[.23113,.81588,.03732],dofs:{flex:{axis:[-.97967,.1995,.02103]},spread:{axis:[.07485,.26626,.96099]}}},{id:`little_middle_L`,parent:`little_proximal_L`,bones:[`little_middle_L`],c:[.22645,.78466,.05526],dofs:{flex:{axis:[-.98001,.19779,.02153]}}},{id:`little_distal_L`,parent:`little_middle_L`,bones:[`little_distal_L`],c:[.22285,.76772,.0686],dofs:{flex:{axis:[-.98008,.19742,.02163]}}},{id:`mc1_L`,parent:`hand_L`,bones:[`mc1_L`],c:[.27719,.87032,.02767],dofs:{flex:{axis:[.14044,-.50032,-.85437]},abd:{axis:[-.76611,-.60154,.22633]},roll:{axis:[.62718,-.62276,.46778]}}},{id:`thumb_proximal_L`,parent:`mc1_L`,bones:[`thumb_proximal_L`],c:[.30293,.84534,.04556],dofs:{flex:{axis:[-.01363,-.43311,-.90124]}}},{id:`thumb_distal_L`,parent:`thumb_proximal_L`,bones:[`thumb_distal_L`],c:[.31374,.81819,.05888],dofs:{flex:{axis:[-.0151,-.40738,-.91313]}}},{id:`femur_L`,parent:`pelvis`,bones:[`femur_L`],c:[.08724,.8901,-.02171],dofs:{flex:{axis:[-1,-0,-0]},abd:{axis:[0,0,1]},rot:{axis:[.01197,.99989,.00864]}}},{id:`tibia_L`,parent:`femur_L`,bones:[`tibia_L`,`fibula_L`],c:[.08223,.47187,-.02532],dofs:{flex:{axis:[.99857,.05196,.01289]},rot:{axis:[.01773,.99982,.00743]}}},{id:`patella_L`,parent:`femur_L`,bones:[`patella_L`],c:[.08223,.47187,-.02532],dofs:{flex:{axis:[.99857,.05196,.01289]}},follow:[`tibia_L`,`flex`,.6]},{id:`talus_L`,parent:`tibia_L`,bones:[`talus_L`],c:[.07498,.06254,-.02837],dofs:{flex:{axis:[.84398,-.1287,-.52071]}}},{id:`foot_L`,parent:`talus_L`,bones:[`calcaneus_L`,`navicular_L`,`cuboid_L`,`cuneiform_med_L`,`cuneiform_int_L`,`cuneiform_lat_L`,`mt1_L`,`mt2_L`,`mt3_L`,`mt4_L`,`mt5_L`],c:[.06983,.05373,-.03098],dofs:{inv:{axis:[-.02993,-.66913,-.74254]}}},{id:`bigtoe_proximal_L`,parent:`foot_L`,bones:[`bigtoe_proximal_L`],c:[.09452,.02131,.08398],dofs:{flex:{axis:[.91226,0,-.40961]},spread:{axis:[0,1,0]}}},{id:`bigtoe_distal_L`,parent:`bigtoe_proximal_L`,bones:[`bigtoe_distal_L`],c:[.10895,.01501,.11297],dofs:{flex:{axis:[.85057,0,-.52586]}}},{id:`toe2_proximal_L`,parent:`foot_L`,bones:[`toe2_proximal_L`],c:[.11468,.01957,.0793],dofs:{flex:{axis:[.91774,-0,-.39719]},spread:{axis:[0,1,0]}}},{id:`toe2_middle_L`,parent:`toe2_proximal_L`,bones:[`toe2_middle_L`],c:[.12859,.01534,.10727],dofs:{flex:{axis:[.92807,0,-.37242]}}},{id:`toe2_distal_L`,parent:`toe2_middle_L`,bones:[`toe2_distal_L`],c:[.13519,.01298,.12147],dofs:{flex:{axis:[.9677,0,-.2521]}}},{id:`toe3_proximal_L`,parent:`foot_L`,bones:[`toe3_proximal_L`],c:[.12701,.01944,.07359],dofs:{flex:{axis:[.85855,0,-.51273]},spread:{axis:[0,1,0]}}},{id:`toe3_middle_L`,parent:`toe3_proximal_L`,bones:[`toe3_middle_L`],c:[.14168,.01353,.09852],dofs:{flex:{axis:[.93207,0,-.36228]}}},{id:`toe3_distal_L`,parent:`toe3_middle_L`,bones:[`toe3_distal_L`],c:[.14833,.01149,.11277],dofs:{flex:{axis:[.93264,0,-.3608]}}},{id:`toe4_proximal_L`,parent:`foot_L`,bones:[`toe4_proximal_L`],c:[.13563,.01717,.06217],dofs:{flex:{axis:[.81035,0,-.58595]},spread:{axis:[0,1,0]}}},{id:`toe4_middle_L`,parent:`toe4_proximal_L`,bones:[`toe4_middle_L`],c:[.15207,.01258,.08462],dofs:{flex:{axis:[.89297,-0,-.45011]}}},{id:`toe4_distal_L`,parent:`toe4_middle_L`,bones:[`toe4_distal_L`],c:[.15797,.013,.09598],dofs:{flex:{axis:[.94235,0,-.33463]}}},{id:`toe5_proximal_L`,parent:`foot_L`,bones:[`toe5_proximal_L`],c:[.14466,.01547,.04692],dofs:{flex:{axis:[.85324,0,-.52152]},spread:{axis:[0,1,0]}}},{id:`toe5_middle_L`,parent:`toe5_proximal_L`,bones:[`toe5_middle_L`],c:[.16055,.01134,.07063],dofs:{flex:{axis:[-.03162,-0,-.9995]}}},{id:`toe5_distal_L`,parent:`toe5_middle_L`,bones:[`toe5_distal_L`],c:[.16602,.01017,.07383],dofs:{flex:{axis:[.97773,0,-.20985]}}}]},lu=[`l5`,`l4`,`l3`,`l2`,`l1`],uu=[`t12`,`t11`,`t10`,`t9`,`t8`,`t7`,`t6`,`t5`,`t4`,`t3`,`t2`,`t1`],du=[`c7`,`c6`,`c5`,`c4`,`c3`,`c2`],fu=Array.from({length:12},(e,t)=>`rib${t+1}$`),pu=[`index`,`middle`,`ring`,`little`],mu=[`toe2`,`toe3`,`toe4`,`toe5`],hu=(e,t,n)=>Object.fromEntries(e.map(r=>[`${r}.${t}`,n/e.length])),gu=(e,t,n)=>Object.fromEntries(e.map(e=>[`${e}.${t}`,n])),_u=e=>Object.fromEntries(Object.entries(e).flatMap(([e,t])=>e.includes(`$`)?[[e.replace(`$`,`_R`),t],[e.replace(`$`,`_L`),t]]:[[e,t]])),vu=(e,t)=>e.map(e=>`${e}_${t}$`),yu=(e,t,n,r)=>({...gu(vu(e,`proximal`),`flex`,t),...gu(vu(e,`middle`),`flex`,n),...gu(vu(e,`distal`),`flex`,r)}),bu={"humerus$.flex":90,"humerus$.abd":90,"humerus$.rot":-90},xu={"ulna$.flex":90},Su={"femur$.flex":60,"tibia$.flex":90},Cu={"femur$.flex":90,"tibia$.flex":90},wu={"jaw.elevation":{name:`Jaw closing (elevation)`,pose:{},opposite:`jaw.depression`},"jaw.depression":{name:`Jaw opening (depression)`,pose:{"mandible.open":28,"mandible.fwd":.008},opposite:`jaw.elevation`},"jaw.protrusion":{name:`Jaw protrusion`,pose:{"mandible.protrude":.007},opposite:`jaw.retraction`},"jaw.retraction":{name:`Jaw retraction`,pose:{},opposite:`jaw.protrusion`},"jaw.swing":{name:`Jaw swing to the {side}`,sided:!0,pose:{"mandible.swingL":9}},"hyoid.elevation":{name:`Hyoid elevation`,pose:{"hyoid.up":.012},opposite:`hyoid.depression`},"hyoid.elevation_forward":{name:`Hyoid elevation, forward`,pose:{"hyoid.up":.01,"hyoid.fwd":.007},opposite:`hyoid.depression`,groups:[`hyoid.elevation`]},"hyoid.elevation_back":{name:`Hyoid elevation, backward`,pose:{"hyoid.up":.01,"hyoid.fwd":-.006},opposite:`hyoid.depression`,groups:[`hyoid.elevation`]},"hyoid.depression":{name:`Hyoid depression`,pose:{"hyoid.up":-.008,"larynx.up":.005},opposite:`hyoid.elevation`},"larynx.elevation":{name:`Larynx elevation`,pose:{"larynx.up":.006},opposite:`larynx.depression`},"larynx.depression":{name:`Larynx depression`,pose:{"larynx.up":-.005},opposite:`larynx.elevation`},"neck.flexion":{name:`Neck flexion`,pose:{...hu(du,`flex`,35),"c1.flex":5,"head.flex":12},opposite:`neck.extension`},"neck.extension":{name:`Neck extension`,pose:{...hu(du,`flex`,-45),"c1.flex":-5,"head.flex":-15},opposite:`neck.flexion`},"neck.lateral":{name:`Neck side bend to the {side}`,sided:!0,pose:{...hu(du,`lat`,35),"c1.lat":3,"head.lat":5}},"neck.rotation":{name:`Head and neck rotation to the {side}`,sided:!0,pose:{...hu(du,`rot`,30),"c1.rot":40}},"head.flexion":{name:`Head flexion (nodding)`,pose:{"head.flex":15,"c1.flex":5},opposite:`head.extension`,groups:[`neck.flexion`]},"head.extension":{name:`Head extension`,pose:{"head.flex":-20,"c1.flex":-5},opposite:`head.flexion`,groups:[`neck.extension`]},"head.lateral":{name:`Head side bend to the {side}`,sided:!0,pose:{"head.lat":8,"c1.lat":3},groups:[`neck.lateral`]},"head.rotation":{name:`Head rotation to the {side}`,sided:!0,pose:{"c1.rot":40},groups:[`neck.rotation`]},"trunk.flexion":{name:`Trunk flexion`,pose:{...hu(lu,`flex`,45),...hu(uu,`flex`,22)},opposite:`trunk.extension`},"trunk.extension":{name:`Trunk extension`,pose:{...hu(lu,`flex`,-20),...hu(uu,`flex`,-12)},opposite:`trunk.flexion`},"trunk.lateral":{name:`Trunk side bend to the {side}`,sided:!0,pose:{...hu(lu,`lat`,20),...hu(uu,`lat`,18)}},"trunk.rotation":{name:`Trunk rotation to the {side}`,sided:!0,pose:{...hu(lu,`rot`,7),...hu(uu,`rot`,34)}},"pelvis.anterior_tilt":{name:`Pelvis: anterior tilt`,opposite:`pelvis.posterior_tilt`,with:[`hip.flexion`,`trunk.extension`],pose:{"pelvis.tilt":12,..._u({"femur$.flex":12}),...hu(lu,`flex`,-12)}},"pelvis.posterior_tilt":{name:`Pelvis: posterior tilt`,opposite:`pelvis.anterior_tilt`,with:[`trunk.flexion`,`hip.extension`],pose:{"pelvis.tilt":-10,..._u({"femur$.flex":-10}),...hu(lu,`flex`,10)}},"hip.trunk_flexion":{name:`Trunk flexion at the hips`,opposite:`hip.trunk_extension`,groups:[`hip.flexion`],pose:{"pelvis.tilt":65,..._u({"femur$.flex":65})}},"hip.trunk_extension":{name:`Trunk extension at the hips`,opposite:`hip.trunk_flexion`,groups:[`hip.extension`],pose:{"pelvis.tilt":-15,..._u({"femur$.flex":-15})}},"ribs.elevation":{name:`Breathing in (the ribs rise)`,pose:{..._u(gu(fu,`elev`,12)),"sternum.lift":.012},opposite:`ribs.depression`},"ribs.depression":{name:`Forced breathing out (the ribs fall)`,pose:{..._u(gu(fu,`elev`,-6)),"sternum.lift":-.006},opposite:`ribs.elevation`},"scapula.elevation":{name:`Scapular elevation`,pose:{"clavicle$.elev":25},opposite:`scapula.depression`},"scapula.depression":{name:`Scapular depression`,pose:{"clavicle$.elev":-10},opposite:`scapula.elevation`},"scapula.protraction":{name:`Scapular protraction`,pose:{"clavicle$.prot":20,"scapula$.wing":15},opposite:`scapula.retraction`},"scapula.retraction":{name:`Scapular retraction`,pose:{"clavicle$.prot":-20,"scapula$.wing":-10},opposite:`scapula.protraction`},"scapula.upward_rotation":{name:`Scapular upward rotation`,pose:{"scapula$.up":45,"clavicle$.elev":12},opposite:`scapula.downward_rotation`},"scapula.downward_rotation":{name:`Scapular downward rotation`,pose:{"scapula$.up":-12},opposite:`scapula.upward_rotation`},"clavicle.depression":{name:`Clavicle depression`,pose:{"clavicle$.elev":-10,"clavicle$.prot":6},opposite:`scapula.elevation`,groups:[`scapula.depression`]},"shoulder.flexion":{name:`Shoulder flexion`,pose:{"humerus$.flex":120,"scapula$.up":40,"clavicle$.elev":8},opposite:`shoulder.extension`,with:[`scapula.upward_rotation`]},"shoulder.extension":{name:`Shoulder extension`,pose:{"humerus$.flex":-50},opposite:`shoulder.flexion`},"shoulder.lowering":{name:`Shoulder extension from a raised arm`,pose:{},opposite:`shoulder.flexion`,groups:[`shoulder.extension`]},"shoulder.abduction":{name:`Shoulder abduction`,pose:{"humerus$.abd":120,"scapula$.up":45,"clavicle$.elev":10},opposite:`shoulder.adduction`,with:[`scapula.upward_rotation`]},"shoulder.adduction":{name:`Shoulder adduction`,pose:{"humerus$.abd":-22,"humerus$.flex":18},opposite:`shoulder.abduction`},"shoulder.medial_rotation":{name:`Shoulder medial rotation`,base:xu,pose:{"humerus$.rot":-55},opposite:`shoulder.lateral_rotation`},"shoulder.lateral_rotation":{name:`Shoulder lateral rotation`,base:xu,pose:{"humerus$.rot":70},opposite:`shoulder.medial_rotation`},"shoulder.horizontal_adduction":{name:`Shoulder horizontal adduction`,base:bu,opposite:`shoulder.horizontal_abduction`,with:[`shoulder.flexion`],pose:{"humerus$.abd":-30,"clavicle$.prot":15,"scapula$.wing":12}},"shoulder.horizontal_abduction":{name:`Shoulder horizontal abduction`,base:bu,opposite:`shoulder.horizontal_adduction`,with:[`shoulder.extension`],pose:{"humerus$.abd":120,"clavicle$.prot":-15,"scapula$.wing":-8}},"elbow.flexion":{name:`Elbow flexion`,pose:{"ulna$.flex":138},opposite:`elbow.extension`},"elbow.extension":{name:`Elbow extension`,pose:{},opposite:`elbow.flexion`},"forearm.pronation":{name:`Forearm pronation`,pose:{"radius$.pro":100},opposite:`forearm.supination`},"forearm.supination":{name:`Forearm supination`,pose:{},opposite:`forearm.pronation`},"forearm.midprone":{name:`Forearm to the mid position`,pose:{"radius$.pro":70},opposite:`forearm.supination`,groups:[`forearm.pronation`]},"wrist.flexion":{name:`Wrist flexion`,pose:{"hand$.flex":70},opposite:`wrist.extension`},"wrist.extension":{name:`Wrist extension`,pose:{"hand$.flex":-65},opposite:`wrist.flexion`},"wrist.radial_deviation":{name:`Wrist radial deviation (abduction)`,pose:{"hand$.dev":20},opposite:`wrist.ulnar_deviation`},"wrist.ulnar_deviation":{name:`Wrist ulnar deviation (adduction)`,pose:{"hand$.dev":-30},opposite:`wrist.radial_deviation`},"fingers.flexion":{name:`Finger flexion`,pose:yu(pu,85,100,65),opposite:`fingers.extension`},"fingers.pip_flexion":{name:`Finger flexion at the middle joints`,pose:yu(pu,35,100,0),opposite:`fingers.extension`,groups:[`fingers.flexion`]},"fingers.mcp_flexion":{name:`Finger flexion at the knuckles`,pose:gu(vu(pu,`proximal`),`flex`,85),opposite:`fingers.extension`},"fingers.extension":{name:`Finger extension`,pose:gu(vu(pu,`proximal`),`flex`,-25),opposite:`fingers.flexion`},"fingers.abduction":{name:`Finger abduction (spreading)`,pose:{"index_proximal$.spread":20,"ring_proximal$.spread":-15,"little_proximal$.spread":-28},opposite:`fingers.adduction`},"fingers.adduction":{name:`Finger adduction (closing)`,pose:{"index_proximal$.spread":-6,"ring_proximal$.spread":5,"little_proximal$.spread":9},opposite:`fingers.abduction`},"index.extension":{name:`Index finger extension`,pose:{"index_proximal$.flex":-25},stretch:yu([`index`],85,100,65),opposite:`fingers.flexion`,groups:[`fingers.extension`]},"little.extension":{name:`Little finger extension`,pose:{"little_proximal$.flex":-25},stretch:yu([`little`],85,100,65),opposite:`fingers.flexion`,groups:[`fingers.extension`]},"little.abduction":{name:`Little finger abduction`,pose:{"little_proximal$.spread":-28},stretch:{"little_proximal$.spread":9},opposite:`fingers.adduction`,groups:[`fingers.abduction`]},"little.mcp_flexion":{name:`Little finger flexion at the knuckle`,pose:{"little_proximal$.flex":85,"mc5$.flex":8},stretch:{"little_proximal$.flex":-25},opposite:`fingers.extension`},"little.opposition":{name:`Little finger opposition`,pose:{"mc5$.flex":22,"little_proximal$.flex":20},stretch:{},opposite:null},"thumb.flexion":{name:`Thumb flexion`,pose:{"mc1$.flex":22,"thumb_proximal$.flex":50,"thumb_distal$.flex":75},opposite:`thumb.extension`},"thumb.mcp_flexion":{name:`Thumb flexion at the knuckle`,pose:{"mc1$.flex":10,"thumb_proximal$.flex":55},opposite:`thumb.extension`,groups:[`thumb.flexion`]},"thumb.extension":{name:`Thumb extension`,pose:{"mc1$.flex":-25,"thumb_distal$.flex":-10},opposite:`thumb.flexion`},"thumb.abduction":{name:`Thumb abduction`,pose:{"mc1$.abd":45},opposite:`thumb.adduction`},"thumb.adduction":{name:`Thumb adduction`,pose:{"mc1$.abd":-12},opposite:`thumb.abduction`},"thumb.opposition":{name:`Thumb opposition`,pose:{"mc1$.flex":25,"mc1$.abd":35,"mc1$.roll":35,"thumb_proximal$.flex":20},opposite:`thumb.extension`},"hip.flexion":{name:`Hip flexion`,pose:{"femur$.flex":110},opposite:`hip.extension`},"hip.extension":{name:`Hip extension`,pose:{"femur$.flex":-20},opposite:`hip.flexion`},"hip.abduction":{name:`Hip abduction`,pose:{"femur$.abd":45},opposite:`hip.adduction`},"hip.adduction":{name:`Hip adduction`,pose:{"femur$.abd":-25,"femur$.flex":15},opposite:`hip.abduction`},"hip.medial_rotation":{name:`Hip medial rotation`,pose:{"femur$.rot":-35},opposite:`hip.lateral_rotation`},"hip.lateral_rotation":{name:`Hip lateral rotation`,pose:{"femur$.rot":40},opposite:`hip.medial_rotation`},"hip.horizontal_abduction":{name:`Hip abduction of the flexed thigh`,base:Cu,opposite:`hip.adduction`,with:[`hip.abduction`],pose:{"femur$.abd":45},stretch:{"femur$.abd":-20}},"hip.tailor":{name:`Crossing the leg (the tailor's position)`,opposite:`hip.extension`,with:[`hip.flexion`,`hip.abduction`,`hip.lateral_rotation`,`knee.flexion`],pose:{"femur$.flex":70,"femur$.abd":35,"femur$.rot":40,"tibia$.flex":100},stretch:{"femur$.flex":-15,"femur$.rot":-20}},"knee.flexion":{name:`Knee flexion`,pose:{"tibia$.flex":135},opposite:`knee.extension`},"knee.extension":{name:`Knee extension`,pose:{},opposite:`knee.flexion`},"knee.medial_rotation":{name:`Knee medial rotation (knee bent)`,base:Su,pose:{"tibia$.rot":-30},opposite:`knee.lateral_rotation`},"knee.lateral_rotation":{name:`Knee lateral rotation (knee bent)`,base:Su,pose:{"tibia$.rot":40},opposite:`knee.medial_rotation`},"ankle.plantarflexion":{name:`Ankle plantarflexion`,pose:{"talus$.flex":45},opposite:`ankle.dorsiflexion`},"ankle.dorsiflexion":{name:`Ankle dorsiflexion`,pose:{"talus$.flex":-20},opposite:`ankle.plantarflexion`},"foot.inversion":{name:`Foot inversion`,pose:{"foot$.inv":30},opposite:`foot.eversion`},"foot.eversion":{name:`Foot eversion`,pose:{"foot$.inv":-15},opposite:`foot.inversion`},"toes.flexion":{name:`Toe flexion`,pose:yu(mu,35,40,35),opposite:`toes.extension`},"toes.mtp_flexion":{name:`Toe flexion at the knuckles`,pose:gu(vu(mu,`proximal`),`flex`,35),opposite:`toes.extension`},"toes.extension":{name:`Toe extension`,pose:gu(vu(mu,`proximal`),`flex`,-50),opposite:`toes.flexion`},"toes.abduction":{name:`Toe abduction (spreading)`,pose:{"toe3_proximal$.spread":10,"toe4_proximal$.spread":14},opposite:`toes.adduction`},"toes.adduction":{name:`Toe adduction (closing)`,pose:{"toe3_proximal$.spread":-5,"toe4_proximal$.spread":-7,"toe5_proximal$.spread":-9},opposite:`toes.abduction`},"bigtoe.flexion":{name:`Big toe flexion`,pose:{"bigtoe_proximal$.flex":35,"bigtoe_distal$.flex":50},opposite:`bigtoe.extension`},"bigtoe.mtp_flexion":{name:`Big toe flexion at the knuckle`,pose:{"bigtoe_proximal$.flex":35},opposite:`bigtoe.extension`,groups:[`bigtoe.flexion`]},"bigtoe.extension":{name:`Big toe extension`,pose:{"bigtoe_proximal$.flex":-55},opposite:`bigtoe.flexion`},"bigtoe.abduction":{name:`Big toe abduction`,pose:{"bigtoe_proximal$.spread":-15},opposite:`bigtoe.adduction`},"bigtoe.adduction":{name:`Big toe adduction`,pose:{"bigtoe_proximal$.spread":10},opposite:`bigtoe.abduction`},"littletoe.abduction":{name:`Little toe abduction`,pose:{"toe5_proximal$.spread":15},stretch:{"toe5_proximal$.spread":-9},opposite:`toes.adduction`,groups:[`toes.abduction`]},"littletoe.flexion":{name:`Little toe flexion`,pose:{"toe5_proximal$.flex":35},stretch:{"toe5_proximal$.flex":-40},opposite:`toes.extension`,groups:[`toes.flexion`]}},Tu=2e3,Eu=new Set(cu.joints.flatMap(e=>Object.entries(e.dofs).filter(([,e])=>e.slide).map(([t])=>`${e.id}.${t}`))),Du={R:`L`,L:`R`},Ou={R:`right`,L:`left`},ku=new Map;for(let e of[0,1])for(let[t,n]of Object.entries(wu)){if(ku.has(t))continue;let r=[...Object.keys(n.pose),...Object.keys(n.base??{}),...Object.keys(n.stretch??{})];n.sided?ku.set(t,`sided`):r.length?ku.set(t,r.some(e=>e.includes(`$`))?`limb`:`midline`):e&&ku.set(t,ku.get(n.opposite)??`midline`)}function Au(e){let t=e.indexOf(`:`);return t<0?[e,null]:[e.slice(0,t),e.slice(t+1)]}function ju(e,t,n){let r={};for(let[i,a]of Object.entries(e))if(t===`limb`)r[i.replace(`$`,`_${n}`)]=a;else if(t===`sided`&&n===`R`){let[e,t]=i.split(`.`);t===`swingL`?r[`${e}.swingR`]=a:t===`swingR`?r[`${e}.swingL`]=a:r[i]=t===`lat`||t===`rot`?-a:a}else r[i]=a;return r}function Mu(e,t){return ku.get(e)===`midline`?e:`${e}.${t}`}function Nu(e,t,n,r){let i=ku.get(e);return i===`midline`?[e]:i===`sided`?[`${e}.${r}`]:t===`limb`?[`${e}.${n}`]:[`${e}.R`,`${e}.L`]}function Pu(e,t,n,r){let i=wu[e];return ku.get(e)===`sided`?[`${e}.${Du[r]}`]:i.opposite?Nu(i.opposite,t,n,r):[]}function Fu(e,t){let n=0;for(let r of new Set([...Object.keys(e),...Object.keys(t)])){let i=Math.abs((t[r]??0)-(e[r]??0));n=Math.max(n,Eu.has(r)?i*Tu:i)}return n}var Iu=new Map;function Lu(e,t){let n=`${e}|${t}`;if(Iu.has(n))return Iu.get(n);let[r,i]=Au(e),a=wu[r],o=null,s=a?ku.get(r):null;if(a&&(s===`midline`||t!==`M`)){let e=s===`sided`&&i===`opposite`?Du[t]:t,n=t=>ju(t,s,e),c=n(a.base??{}),l={...c,...n(a.pose)},u;if(a.stretch)u={...c,...n(a.stretch)};else if(s===`sided`)u={...c,...ju(a.pose,s,Du[e])};else if(a.opposite){let t=wu[a.opposite],n=t=>ju(t,ku.get(a.opposite),e);u={...c,...n(t.base??{}),...n(t.pose)}}else u={...c};let d=Fu(c,l),f=Fu(c,u),p=[r,...a.groups??[]];o={key:Mu(r,e),id:r,side:e,name:a.name.replace(`{side}`,Ou[e]??``),base:c,plus:l,minus:u,rest:d+f>0?f/(d+f):0,isa:p.flatMap(n=>Nu(n,s,t,e)),with:(a.with??[]).flatMap(n=>Nu(n,s,t,e)),undoes:p.flatMap(n=>Pu(n,s,t,e)),against:[...p,...a.with??[]].flatMap(n=>Pu(n,s,t,e))}}return Iu.set(n,o),o}function Ru(e,t,n={}){for(let e of Object.keys(n))delete n[e];let r=t>=e.rest?e.plus:e.minus,i=t>=e.rest?1-e.rest:e.rest,a=i>1e-9?Math.min(1,Math.abs(t-e.rest)/i):0;for(let t of new Set([...Object.keys(e.base),...Object.keys(r)])){let i=e.base[t]??0,o=i+((r[t]??0)-i)*a;o!==0&&(n[t]=o)}return n}function zu(e,t){let n=!1;for(let r of t){if(r.isa.some(t=>e.isa.includes(t)||e.with.includes(t)))return`with`;(r.isa.some(t=>e.against.includes(t))||r.undoes.some(t=>e.isa.includes(t)))&&(n=!0)}return n?`against`:null}var Bu=1/240,Vu=8,Hu=6,Uu=9.81,Wu=.991,Gu=.986,Ku=.02,qu=1.5,Ju=3.5,Yu=8e-6,Xu=90,Zu=2,Qu=.3,$u=.3,ed=.0015,td=3,nd=6;function rd(e,t,n){let r=t.length,i=(t,n)=>Math.hypot(e[3*t]-e[3*n],e[3*t+1]-e[3*n+1],e[3*t+2]-e[3*n+2]),a=[];for(let e=0;e<r;e++)t[e]>=0&&a.push(i(e,t[e]));a.sort((e,t)=>e-t);let o=a.length?a[a.length>>1]:.01,s=Float32Array.from({length:r},(e,t)=>Math.max(1.8*o,Math.min(n?n[t]:0,.06))),c=Array.from({length:r},()=>[]);for(let e=0;e<r;e++)t[e]>=0&&(c[e].push(t[e]),c[t[e]].push(e));let l=new Int16Array(r*r).fill(999);for(let e=0;e<r;e++){l[e*r+e]=0;let t=[e];for(let n=0;n<t.length;n++){let i=t[n];for(let n of c[i])l[e*r+n]===999&&(l[e*r+n]=l[e*r+i]+1,t.push(n))}}let u=Array.from({length:r},()=>[]);for(let e=0;e<r;e++)for(let t=0;t<r;t++){if(e===t)continue;let n=i(e,t);(n<=s[e]||l[e*r+t]===1)&&u[e].push([t,n])}return{reach:s,hops:l,near:u}}var id=class{constructor(e,t,{radius:n=null,core:r=null}={}){let i=t.length;this.n=i,this.parent=Int16Array.from(t),this.rest=Float32Array.from(e),this.x=Float32Array.from(e),this.px=Float32Array.from(e),this.pin=new Uint8Array(i),this.core=r?Float32Array.from(r):new Float32Array(i).fill(1),this.alignment=0,this.gravity=!1,this.damping=Wu,this.handled=!0,this.sleeping=!1,this._idle=0,this.collide=null,this.contact=new Float32Array(14*i),this.touching=new Uint8Array(i),this._still=0,this._carry=0,this._steps=0,this._weight=Float32Array.from(this.core,e=>e+.02);let a=0;this._restCentre=[0,0,0];for(let t=0;t<i;t++){a+=this._weight[t];for(let n=0;n<3;n++)this._restCentre[n]+=this._weight[t]*e[3*t+n]}for(let e=0;e<3;e++)this._restCentre[e]/=a;let{core:o}=this,s=[],c=(t,n)=>Math.hypot(e[3*t]-e[3*n],e[3*t+1]-e[3*n+1],e[3*t+2]-e[3*n+2]),l=e=>Ku+.83*o[e],u=Array.from({length:i},()=>[]);for(let e=0;e<i;e++)t[e]>=0&&(s.push([e,t[e],c(e,t[e]),0,1]),u[t[e]].push(e));for(let e=0;e<i;e++){let n=t[e];n>=0&&t[n]>=0&&s.push([e,t[n],c(e,t[n]),1,l(n)]);let r=u[e];for(let t=0;t<r.length;t++)for(let n=t+1;n<r.length;n++)s.push([r[t],r[n],c(r[t],r[n]),1,l(e)])}let{reach:d,hops:f,near:p}=rd(e,t,n);for(let e=0;e<i;e++)for(let[t,n]of p[e])t>e&&f[e*i+t]>=3&&n<=Math.min(d[e],d[t])&&s.push([e,t,n,1,$u*(.25+.75*Math.min(o[e],o[t]))]);this.pairs=s}reset(e){for(let t=0;t<this.n;t++)this.x[3*t]=this.rest[3*t]+e.x,this.x[3*t+1]=this.rest[3*t+1]+e.y,this.x[3*t+2]=this.rest[3*t+2]+e.z;this.px.set(this.x),this.wake()}_align(){let{x:e,pin:t,n,alignment:r,_weight:i,rest:a,_restCentre:o}=this,s=0,c=0,l=0,u=0;for(let r=0;r<n;r++)t[r]&&(s+=e[3*r]-a[3*r],c+=e[3*r+1]-a[3*r+1],l+=e[3*r+2]-a[3*r+2],u+=1);if(u)s/=u,c/=u,l/=u;else{for(let t=0;t<n;t++)s+=i[t]*e[3*t],c+=i[t]*e[3*t+1],l+=i[t]*e[3*t+2],u+=i[t];s=s/u-o[0],c=c/u-o[1],l=l/u-o[2]}for(let o=0;o<n;o++){if(t[o])continue;let n=Math.min(1,r*i[o]);e[3*o]+=n*(s+a[3*o]-e[3*o]),e[3*o+1]+=n*(c+a[3*o+1]-e[3*o+1]),e[3*o+2]+=n*(l+a[3*o+2]-e[3*o+2])}}get(e,t){return t.set(this.x[3*e],this.x[3*e+1],this.x[3*e+2])}setPinned(e,t){this.pin[e]=1,this.x[3*e]=t.x,this.x[3*e+1]=t.y,this.x[3*e+2]=t.z,this.wake()}movePinned(e,t){this.px[3*e]=this.x[3*e],this.px[3*e+1]=this.x[3*e+1],this.px[3*e+2]=this.x[3*e+2],this.x[3*e]=t.x,this.x[3*e+1]=t.y,this.x[3*e+2]=t.z,this.wake()}unpin(e){this.pin[e]=0,this.wake()}get pinnedCount(){let e=0;for(let t of this.pin)e+=t;return e}wake(){this.sleeping=!1,this._still=0,this._idle=0}set held(e){this.handled=e,this.damping=e?Wu:Gu,this.wake()}update(e){if(this.sleeping)return!1;if(!this.handled){if(this._idle+=Math.min(e,.1),this._idle>=Ju)return this.px.set(this.x),this.sleeping=!0,!0;let t=Math.max(0,(this._idle-qu)/2);this.damping=Gu+-.08599999999999997*t*t}this._carry=Math.min(this._carry+Math.min(e,.1),Vu*Bu);let t=!1;for(;this._carry>=Bu;)this._carry-=Bu,t=this._step()||t;return t||!this.sleeping}_step(){let{x:e,px:t,pin:n,n:r,damping:i}=this,a=this.gravity?Uu*Bu*Bu:0,o=0;for(let s=0;s<r;s++)if(!n[s])for(let n=0;n<3;n++){let r=3*s+n,c=(e[r]-t[r])*i;t[r]=e[r],e[r]+=c-(n===1?a:0),o=Math.max(o,Math.abs(c))}this.alignment>0&&this._align(),this.collide&&this._steps++%Zu===0&&this.collide(this);let{contact:s,touching:c}=this,l=!1;for(let e=0;e<r;e++)if(c[e]&&!n[e]){l=!0;break}for(let t=0;t<Hu;t++){for(let[t,r,i,a,o]of this.pairs){let s=+!n[t],c=+!n[r];if(!s&&!c)continue;let l=e[3*r]-e[3*t],u=e[3*r+1]-e[3*t+1],d=e[3*r+2]-e[3*t+2],f=Math.hypot(l,u,d)||1e-9,p=a===0?1:o,m=(f-i)/f*p/(s+c);e[3*t]+=s*m*l,e[3*t+1]+=s*m*u,e[3*t+2]+=s*m*d,e[3*r]-=c*m*l,e[3*r+1]-=c*m*u,e[3*r+2]-=c*m*d}if(l)for(let t=0;t<r;t++){if(!c[t]||n[t])continue;let r=3*t;for(let n=0;n<c[t];n++){let i=14*t+7*n,a=(e[r]-s[i])*s[i+3]+(e[r+1]-s[i+1])*s[i+4]+(e[r+2]-s[i+2])*s[i+5]-s[i+6];if(a<0){let t=Math.min(-a,ed);e[r]+=t*s[i+3],e[r+1]+=t*s[i+4],e[r+2]+=t*s[i+5]}}}}if(l)for(let i=0;i<r;i++){if(!c[i]||n[i])continue;let r=14*i,a=3*i;if((e[a]-s[r])*s[r+3]+(e[a+1]-s[r+1])*s[r+4]+(e[a+2]-s[r+2])*s[r+5]-s[r+6]>1e-4)continue;let o=e[a]-t[a],l=e[a+1]-t[a+1],u=e[a+2]-t[a+2],d=o*s[r+3]+l*s[r+4]+u*s[r+5];e[a]-=Qu*(o-d*s[r+3]),e[a+1]-=Qu*(l-d*s[r+4]),e[a+2]-=Qu*(u-d*s[r+5])}return o<Yu?++this._still>Xu&&(this.sleeping=!0):this._still=0,o>=Yu}},ad=class{constructor(e,t,n,r,i=null){let a=e.getAttribute(`position`),o=e.getAttribute(`normal`);this.count=a.count,this.restPos=Float32Array.from(a.array),this.restNrm=Float32Array.from(o.array),this.a=new Uint8Array(this.count),this.b=new Uint8Array(this.count),this.w=new Float32Array(this.count);for(let e=0;e<this.count;e++)this.a[e]=t[4*e],this.b[e]=t[4*e+1],this.w[e]=t[4*e+2]/255;this.parent=Int16Array.from(r),this.restNodes=Float32Array.from(n);let s=r.length;this.n=s,this.children=Array.from({length:s},()=>[]);for(let e=0;e<s;e++)r[e]>=0&&this.children[r[e]].push(e);this.order=[],this.roots=[];for(let e=0;e<s;e++){if(r[e]>=0)continue;this.roots.push(e);let t=[...this.children[e]];for(;t.length;){let e=t.shift();this.order.push(e),t.push(...this.children[e])}}this.restDir=Array.from({length:s},(e,t)=>r[t]>=0?_d(this.restNodes,t,r[t],new T):null),this.segQ=Array.from({length:s},()=>new H),this.rootDir=Array.from({length:s},()=>new T),this.nodeQ=Array.from({length:s},()=>new H);let{reach:c,near:l}=rd(this.restNodes,r,i);this.cluster=l.map((e,t)=>{let n=[[t,1],...e.map(([e,n])=>[e,r[t]===e||r[e]===t?1:.1+(1-(n/c[t])**2)**2])],i=0,a=[0,0,0];for(let[e,t]of n){i+=t;for(let n=0;n<3;n++)a[n]+=t*this.restNodes[3*e+n]}for(let e=0;e<3;e++)a[e]/=i;return{index:Int16Array.from(n,([e])=>e),weight:Float32Array.from(n,([,e])=>e/i),offset:Float32Array.from(n.flatMap(([e])=>[0,1,2].map(t=>this.restNodes[3*e+t]-a[t])))}}),this.resetFrames()}resetFrames(){for(let e of this.segQ)e.identity();for(let e of this.roots){let t=this.children[e][0];t!==void 0&&this.rootDir[e].copy(this.restDir[t]).negate()}}apply(e,t,n){let{n:r,parent:i,segQ:a,nodeQ:o,children:s,restDir:c}=this,l=od,u=sd,d=cd;for(let t of this.roots){let n=s[t][0];n!==void 0&&(_d(e,n,t,l).negate(),u.setFromUnitVectors(this.rootDir[t],l),a[t].premultiply(u).normalize(),this.rootDir[t].copy(l))}for(let t of this.order){let n=i[t],r=a[n];d.copy(c[t]).applyQuaternion(r),_d(e,t,n,l),u.setFromUnitVectors(d,l),a[t].copy(r).premultiply(u).normalize()}for(let t=0;t<r;t++){let n=o[t].set(0,0,0,0),r=null,c=e=>{let t=a[e];r||(r=t);let i=r.dot(t)<0?-1:1;n.x+=i*t.x,n.y+=i*t.y,n.z+=i*t.z,n.w+=i*t.w};i[t]>=0&&c(t);for(let e of s[t])c(e);r?n.normalize():n.copy(a[t]),fd(this.cluster[t],e,n)}this._write(e,t,n,null)}applyPosed(e,t,n,r,i){let{n:a,nodeQ:o}=this;for(let n=0;n<a;n++)fd(this.cluster[n],e,o[n].copy(t[n]),nd);this._write(e,r,i,n)}_write(e,t,n,r){let{nodeQ:i}=this,a=sd,o=t.getAttribute(`position`).array,s=t.getAttribute(`normal`).array,{restPos:c,restNrm:l,a:u,b:d,w:f,restNodes:p}=this,m=ld,h=ud,g=dd;for(let t=0;t<this.count;t++){let _=u[t],v=d[t],y=f[t],b=1-y;m.copy(i[_]),h.copy(i[v]),m.dot(h)<0&&h.set(-h.x,-h.y,-h.z,-h.w),a.set(m.x*y+h.x*b,m.y*y+h.y*b,m.z*y+h.z*b,m.w*y+h.w*b).normalize();let x=3*t,S=p[3*_]*y+p[3*v]*b,C=p[3*_+1]*y+p[3*v+1]*b,w=p[3*_+2]*y+p[3*v+2]*b,T=e[3*_]*y+e[3*v]*b,E=e[3*_+1]*y+e[3*v+1]*b,D=e[3*_+2]*y+e[3*v+2]*b;g.set(c[x]+n.x-S,c[x+1]+n.y-C,c[x+2]+n.z-w),r&&g.multiplyScalar(r[_]*y+r[v]*b),g.applyQuaternion(a),o[x]=T+g.x-n.x,o[x+1]=E+g.y-n.y,o[x+2]=D+g.z-n.z,g.set(l[x],l[x+1],l[x+2]).applyQuaternion(a),s[x]=g.x,s[x+1]=g.y,s[x+2]=g.z}t.getAttribute(`position`).needsUpdate=!0,t.getAttribute(`normal`).needsUpdate=!0,t.computeBoundingSphere()}},od=new T,sd=new H,cd=new T,ld=new H,ud=new H,dd=new T;function fd(e,t,n,r=td){let{index:i,weight:a,offset:o}=e,s=0,c=0,l=0;for(let e=0;e<i.length;e++){let n=3*i[e],r=a[e];s+=r*t[n],c+=r*t[n+1],l+=r*t[n+2]}let u=pd.fill(0);for(let e=0;e<i.length;e++){let n=3*i[e],r=a[e],d=r*(t[n]-s),f=r*(t[n+1]-c),p=r*(t[n+2]-l);for(let t=0;t<3;t++){let n=o[3*e+t];u[3*t]+=d*n,u[3*t+1]+=f*n,u[3*t+2]+=p*n}}for(let e=0;e<r;e++){md.makeRotationFromQuaternion(n);let e=md.elements,t=0,r=0,i=0,a=0;for(let n=0;n<3;n++){let o=e[4*n],s=e[4*n+1],c=e[4*n+2],l=u[3*n],d=u[3*n+1],f=u[3*n+2];t+=s*f-c*d,r+=c*l-o*f,i+=o*d-s*l,a+=o*l+s*d+c*f}let o=1/(Math.abs(a)+1e-9);t*=o,r*=o,i*=o;let s=Math.hypot(t,r,i);if(s<1e-6)break;hd.set(t/s,r/s,i/s),n.premultiply(gd.setFromAxisAngle(hd,s)).normalize()}return{cx:s,cy:c,cz:l}}var pd=new Float64Array(9),md=new e,hd=new T,gd=new H;function _d(e,t,n,r){return r.set(e[3*n]-e[3*t],e[3*n+1]-e[3*t+1],e[3*n+2]-e[3*t+2]).normalize()}var vd=Math.PI/180,yd=new e,bd=new e,xd=new T,Sd=new T,Cd=class{constructor(t=cu){this.list=t.joints.map((t,n)=>({id:t.id,index:n,parent:null,frame:null,follow:t.follow??null,c:new T().fromArray(t.c),bones:t.bones,dofs:Object.entries(t.dofs).map(([e,t])=>({name:e,axis:new T().fromArray(t.axis),slide:!!t.slide,at:t.at?new T().fromArray(t.at):null,value:0})),matrix:new e,turn:new H,dq:new Float64Array(8),moved:!1})),this.byId=new Map(this.list.map(e=>[e.id,e])),this.owner=new Map;for(let e of this.list){let n=t.joints[e.index];e.parent=n.parent?this.byId.get(n.parent):null,e.frame=n.frame?this.byId.get(n.frame):null,e.follow&&(e.follow={dof:this.dof(e.follow[0],e.follow[1]),ratio:e.follow[2]});for(let t of e.bones)this.owner.set(t,e)}}dof(e,t){let n=this.byId.get(e)?.dofs.find(e=>e.name===t);if(!n)throw Error(`No such way to move: ${e}.${t}`);return n}rest(){for(let e of this.list)for(let t of e.dofs)t.value=0}pose(e){this.rest();for(let[t,n]of Object.entries(e)){let e=t.lastIndexOf(`.`);this.dof(t.slice(0,e),t.slice(e+1)).value=n}return this.solve()}solve(){for(let e of this.list){let t=e.matrix.identity(),n=!1;e.dofs.forEach((r,i)=>{let a=i===0&&e.follow?e.follow.dof.value*e.follow.ratio:r.value;if(a){if(n=!0,r.slide)yd.makeTranslation(r.axis.x*a,r.axis.y*a,r.axis.z*a);else{let t=r.at??e.c;yd.makeRotationAxis(r.axis,a*vd),yd.setPosition(xd.copy(t).applyMatrix4(yd).negate().add(t))}t.multiply(yd)}});let{parent:r}=e;r?(e.frame?(xd.copy(e.c).applyMatrix4(r.matrix),bd.makeRotationFromQuaternion(e.frame.turn),bd.setPosition(Sd.copy(e.c).applyMatrix4(bd).negate().add(xd)),t.premultiply(bd),e.moved=n||r.moved||e.frame.moved):(t.premultiply(r.matrix),e.moved=n||r.moved),wd(e)):(e.moved=n,wd(e))}return this.list}path(e,t){let n=e=>{let t=[];for(let n=e;n;n=n.parent)t.push(n);return t},r=n(e),i=n(t),a=r.find(e=>i.includes(e));return[...r.slice(0,r.indexOf(a)+1),...i.slice(0,i.indexOf(a)).reverse()]}};function wd(e){e.matrix.decompose(xd,e.turn,Sd);let{x:t,y:n,z:r,w:i}=e.turn,a=e.matrix.elements,o=a[12],s=a[13],c=a[14],l=e.dq;l[0]=t,l[1]=n,l[2]=r,l[3]=i,l[4]=.5*(o*i+s*r-c*n),l[5]=.5*(-o*r+s*i+c*t),l[6]=.5*(o*n-s*t+c*i),l[7]=-.5*(o*t+s*n+c*r)}var Td=new Float64Array(8);function Ed(e,t,n=Td){n.fill(0);let r=e[0].dq;for(let i=0;i<t;i++){let{dq:t,w:a}=e[i];if(!a)continue;let o=t[0]*r[0]+t[1]*r[1]+t[2]*r[2]+t[3]*r[3]<0?-a:a;for(let e=0;e<8;e++)n[e]+=o*t[e]}let i=Math.hypot(n[0],n[1],n[2],n[3])||1;for(let e=0;e<8;e++)n[e]/=i;return n}function Dd(e,t,n,r,i,a=null){let o=e[0],s=e[1],c=e[2],l=e[3],u=(e,t,n,r)=>{let i=2*(s*n-c*t),a=2*(c*e-o*n),u=2*(o*t-s*e);r.x=e+l*i+(s*u-c*a),r.y=t+l*a+(c*i-o*u),r.z=n+l*u+(o*a-s*i)};return u(t,n,r,i),i.x+=2*(-e[7]*o+e[4]*l-e[5]*c+e[6]*s),i.y+=2*(-e[7]*s+e[4]*c+e[5]*l-e[6]*o),i.z+=2*(-e[7]*c-e[4]*s+e[5]*o+e[6]*l),a&&u(a.x,a.y,a.z,a),i}var Od=e=>e*e*(3-2*e),kd=R.clamp,Ad=3,jd=.001,Md=.5,Nd=1.6,Pd=24,Fd=24,Id=18,Ld=10,Rd=.006,zd=.055,Bd=1.05,Vd=4,Hd=3,Ud=4,Wd=.03,Gd=4,Kd=.5,qd=8,Jd=.03,Yd=.85,Xd=.75,Zd=.35,Qd=1.5,$d=.008,ef=.95,tf=1.6,nf=.01,rf=.01,af=14,of=.8,sf=1.45,cf=.78,lf=1e-6,Q=new T,uf=new T,df=new T,ff=new H,pf={point:new T,distance:0,faceIndex:0},mf=class{constructor(e,t){this.motion=e,this.m=t;let{joints:n}=e;this.n=t.parent.length;let r=t=>n.owner.get(t)??e.cartilageJoint(t);this.ends=t.ends.map(e=>[...new Set(e.site.bones.map(r).filter(Boolean))]);let i=[...new Set(this.ends.flat())],a=new Set(i);for(let e of i)for(let t of i)for(let r of n.path(e,t))a.add(r);let{collider:o}=e;for(let r=0;r<this.n&&o;r++)if(!(t.core[r]>=Zd)){Q.fromArray(t.restNodes,3*r);for(let t of n.list)if(!a.has(t))for(let{bone:n}of e.meshesOf(t)){if(!n||Q.distanceTo(n.centre)>n.radius+Rd)continue;let e=o._nearest(n,Q,Rd);if(e&&e.signed<Rd){a.add(t);break}}}this.joints=[...a].filter(t=>e.meshesOf(t).length>0||i.includes(t)),this.mode=null,this.bound=!1,this.ratio=1,this.following=!1,this.geometry=null,this.skinner=null}crossing(){let{joints:e}=this;if(e.length<2)return!1;let t=e[0].matrix.elements;for(let n=1;n<e.length;n++){let r=e[n].matrix.elements;for(let e=0;e<16;e++)if(Math.abs(t[e]-r[e])>lf)return!0}return!1}_nearest(e,t,n,r){let{lower:i,order:a}=this._search??(this._search={bones:this.joints.map(e=>this.motion.meshesOf(e).map(({bone:e})=>e)),lower:new Float64Array(this.joints.length),order:new Int32Array(this.joints.length)}),{bones:o}=this._search,s=o.length;for(let t=0;t<s;t++){let n=1/0;for(let r of o[t])n=Math.min(n,e.distanceTo(r.centre)-r.radius);i[t]=n;let r=t;for(;r>0&&i[a[r-1]]>n;)a[r]=a[r-1],r--;a[r]=t}n.fill(1/0),r.fill(-1);for(let c=0;c<s;c++){let s=a[c];if(i[s]>=n[t-1])break;let l=1/0;for(let r of o[s]){let i=Math.min(l,n[t-1],Kd);if(e.distanceTo(r.centre)-r.radius>=i)continue;let a=r.tree.closestPointToPoint(uf.copy(e).sub(r.origin),pf,0,i);a&&a.distance<l&&(l=a.distance)}if(l>=n[t-1])continue;let u=t-1;for(;u>0&&n[u-1]>l;)n[u]=n[u-1],r[u]=r[u-1],u--;n[u]=l,r[u]=s}}_decide(){let{m:e,motion:t}=this,n=e.geometry.getAttribute(`position`),r=e.kind.skin,i=e.restNodes,{home:a}=e,o=0,s=0;for(let e=0;e<n.count;e++){let t=r[4*e],c=r[4*e+1],l=r[4*e+2]/255,u=Math.hypot(n.getX(e)+a.x-(i[3*t]*l+i[3*c]*(1-l)),n.getY(e)+a.y-(i[3*t+1]*l+i[3*c+1]*(1-l)),n.getZ(e)+a.z-(i[3*t+2]*l+i[3*c+2]*(1-l)));o+=u,u>s&&(s=u)}let c=0;for(let t=0;t<this.n;t++)e.parent[t]>=0&&(c+=hf(i,t,e.parent[t]));let l=e.ends.map(e=>e.site.bones.length),u=e.ends.length===1?l[0]>=3:Math.min(...l)>=Vd;return o/n.count>=zd||s>=Bd*c||u?`bones`:`rig`}_bindBones(){let{m:e}=this,{geometry:t}=e,n=t.getAttribute(`position`),r=Hd,i=n.count,a=this.vj=new Uint8Array(r*i),o=this.vw=new Float32Array(r*i),s=new Float64Array(r),c=new Int32Array(r),l=t=>{this._nearest(Q.fromBufferAttribute(n,t).add(e.home),r,s,c);let i=0;for(let e=0;e<r;e++){let n=c[e]<0?0:1/Math.max(s[e],2*jd)**Ud;o[r*t+e]=n,a[r*t+e]=Math.max(0,c[e]),i+=n}for(let e=0;e<r;e++)o[r*t+e]=i>0?o[r*t+e]/i:+(e===0)},u=new Uint8Array(i),{index:d}=t;for(let e=0;e<i;e++)d&&e%Gd!==0||(l(e),u[e]=1);if(d){let e=new Int16Array(6*i).fill(-1),t=new Float32Array(6*i),n=(n,i)=>{for(let s=0;s<r;s++){let c=o[r*i+s];if(!c)continue;let l=a[r*i+s],u=-1,d=0;for(let r=0;r<6;r++){let i=6*n+r;if(e[i]===l||e[i]<0){u=i;break}t[i]<t[6*n+d]&&(d=r)}if(u<0){if(u=6*n+d,t[u]>=c)continue;t[u]=0}e[u]=l,t[u]+=c}},s=d.array;for(let e=0;e<s.length;e+=3){let t=s[e],r=s[e+1],i=s[e+2];u[t]||(u[r]&&n(t,r),u[i]&&n(t,i)),u[r]||(u[t]&&n(r,t),u[i]&&n(r,i)),u[i]||(u[t]&&n(i,t),u[r]&&n(i,r))}for(let n=0;n<i;n++)if(!u[n]){if(e[6*n]<0)l(n);else for(let i=0;i<r;i++){let s=-1;for(let r=0;r<6;r++)e[6*n+r]>=0&&(s<0||t[6*n+r]>t[6*n+s])&&(s=r);a[r*n+i]=s<0?0:e[6*n+s],o[r*n+i]=s<0?0:t[6*n+s],s>=0&&(e[6*n+s]=-1)}}}for(let e=0;e<i;e++){let t=0;for(let n=0;n<r;n++)t+=o[r*e+n];let n=0;for(let i=0;i<r;i++){let a=t>0?o[r*e+i]/t:+(i===0);o[r*e+i]=a>=Wd?a:0,n+=o[r*e+i]}for(let t=0;t<r;t++)o[r*e+t]/=n||1}}_writeBones(){let{m:e,joints:t,vj:n,vw:r,geometry:i}=this,a=Hd,o=e.geometry.getAttribute(`position`).array,s=e.geometry.getAttribute(`normal`).array,c=i.getAttribute(`position`).array,l=i.getAttribute(`normal`).array,u=e.home.x,d=e.home.y,f=e.home.z,p=this._some??(this._some=Array.from({length:a},()=>({dq:null,w:0})));for(let e=0,i=0;i<o.length;e++,i+=3){let m=0;for(let i=0;i<a;i++){let o=r[a*e+i];o&&(p[m].dq=t[n[a*e+i]].dq,p[m].w=o,m++)}let h=Ed(p,m);df.set(s[i],s[i+1],s[i+2]),Dd(h,o[i]+u,o[i+1]+d,o[i+2]+f,Q,df),c[i]=Q.x-u,c[i+1]=Q.y-d,c[i+2]=Q.z-f,l[i]=df.x,l[i+1]=df.y,l[i+2]=df.z}i.getAttribute(`position`).needsUpdate=!0,i.getAttribute(`normal`).needsUpdate=!0,i.computeBoundingSphere()}_bind(){let{m:e,n:t,motion:n,joints:r}=this;this.mode=this._decide();let i=new Float64Array(2),a=new Int32Array(2),o=(t,r)=>{let i=1/0;Q.fromArray(e.restNodes,3*r);for(let{bone:e}of n.meshesOf(t)){if(Q.distanceTo(e.centre)-e.radius>=i)continue;let t=e.tree.closestPointToPoint(uf.copy(Q).sub(e.origin),pf,0,Math.min(i,Kd));t&&t.distance<i&&(i=t.distance)}return i};this.ja=new Uint8Array(t),this.jb=new Uint8Array(t),this.w=new Float32Array(t).fill(1);for(let n=0;n<t;n++){this._nearest(df.fromArray(e.restNodes,3*n),2,i,a);let t=Math.max(0,a[0]),r=a[1]<0?t:a[1];this.ja[n]=t,this.jb[n]=r;let o=Math.max(i[0],jd)**Ad,s=Math.max(i[1],jd)**Ad;this.w[n]=a[1]<0?1:s/(o+s)}e.ends.forEach((e,t)=>{let n=-1,i=1/0;for(let a of this.ends[t]){let t=o(a,e.node);t<i&&(i=t,n=r.indexOf(a))}let a=this.ends[t][0];a&&r.indexOf(a)!==n&&o(a,e.node)<=i+rf&&(n=r.indexOf(a)),n>=0&&(this.ja[e.node]=this.jb[e.node]=n,this.w[e.node]=1)}),this.pinned=new Uint8Array(t);for(let t of e.ends)this.pinned[t.node]=1;this.pivot=new Int16Array(t).fill(-1),this.round=new Float32Array(t);for(let i=0;i<t;i++){if(this.pinned[i]||this.ja[i]===this.jb[i]||this.w[i]>.98)continue;let t=n.joints.path(r[this.ja[i]],r[this.jb[i]]),a=t.reduce((e,n)=>t.includes(n.parent)?e:n,t[0]);if(t.length>3||a!==t[0]&&a!==t[t.length-1])continue;let o=null,s=1/0;Q.fromArray(e.restNodes,3*i);for(let e of t){if(e===a)continue;let t=Q.distanceTo(e.c);t<s&&(s=t,o=e)}o&&(this.pivot[i]=o.index,this.round[i]=ef*s)}this.plane=new Int16Array(t).fill(-1),this.normal=new Float32Array(3*t),this.held=new Uint8Array(t),this.hits=Array.from({length:t},()=>[]);let s=e.kind.meta.nodeR,{collider:c}=n;for(let i=0;i<t&&c&&this.mode===`rig`;i++){if(this.pinned[i])continue;let t=s?.[i]??.005;Q.fromArray(e.restNodes,3*i);let a=[];for(let e of r)for(let{bone:t}of n.meshesOf(e)){let n=c._nearest(t,Q,Jd,!0);n&&n.signed<Jd&&a.push({bone:t,joint:e,d:n.signed})}if(a.sort((e,t)=>e.d-t.d),!a.length)continue;let o=Math.max(Qd*t,$d);if(a[0].d<=0||e.core[i]<Zd&&a[0].d<=o)this.held[i]=1;else{if(this.w[i]>.98&&r[this.ja[i]]===a[0].joint&&a[0].d<=Math.max(tf*t,nf)){let e=c._nearest(a[0].bone,Q,Jd,!0);e&&(this.plane[i]=a[0].joint.index,e.normal.toArray(this.normal,3*i))}this.hits[i]=a.slice(0,2).map(({bone:e,joint:n,d:r})=>({bone:e,joint:n,clear:Math.min(Yd*r,Xd*t)})).filter(e=>e.clear>.001)}}this.neighbours=Array.from({length:t},()=>[]);for(let n=0;n<t;n++){let t=e.parent[n];t>=0&&(this.neighbours[n].push(t),this.neighbours[t].push(n))}this.offset=new Float32Array(3*t);for(let n=0;n<t;n++){let t=this.neighbours[n];if(t.length){df.set(0,0,0);for(let n of t)df.add(uf.fromArray(e.restNodes,3*n));Q.fromArray(e.restNodes,3*n).addScaledVector(df,-1/t.length).toArray(this.offset,3*n)}}this.rest=new Float32Array(t),this.tendon=new Float32Array(t),this.children=Array.from({length:t},()=>[]);let l=0,u=0;for(let n=0;n<t;n++){let t=e.parent[n];t<0||(this.children[t].push(n),this.rest[n]=Q.fromArray(e.restNodes,3*n).distanceTo(uf.fromArray(e.restNodes,3*t)),this.tendon[n]=1-Math.min(e.core[n],e.core[t]),l+=this.tendon[n]*this.rest[n],u+=(1-this.tendon[n])*this.rest[n])}this.tendons=l,this.belly=u,this.path=new Float32Array(3*t),this.x=new Float32Array(3*t),this.want=new Float32Array(t),this.scale=new Float32Array(t).fill(1),this.turns=Array.from({length:t},()=>new H),this.mode===`bones`?this._bindBones():this.skinner=new ad(e.geometry,e.kind.skin,e.restNodes,e.parent,e.kind.meta.nodeR),this.geometry=e.geometry.clone(),this.geometry.boundsTree=void 0,this.bound=!0}release(){if(!this.following)return;let{mesh:e}=this.m;e.geometry=this.m.geometry,e.position.copy(this.m.home),e.quaternion.identity(),this.ratio=1,this.following=!1}dispose(){this.release(),this.geometry?.dispose()}follow(e=0,t=!1,n=!1){let{m:r,joints:i}=this;if(!i.some(e=>e.moved))return this.release(),!0;this.following=!0;let{mesh:a}=r,o=this.crossing();if(!o||!this.bound&&n){let e=o?this._middle():i[0];return a.geometry=r.geometry,a.quaternion.copy(e.turn),a.position.copy(r.home).applyMatrix4(e.matrix),this.ratio=1,!o}this.bound||this._bind();let{n:s,ja:c,jb:l,w:u,path:d,x:f}=this,p=this._two??(this._two=[{dq:null,w:0},{dq:null,w:0}]);for(let e=0;e<s;e++){p[0].dq=i[c[e]].dq,p[0].w=u[e],p[1].dq=i[l[e]].dq,p[1].w=1-u[e];let t=Ed(p,u[e]<1?2:1);Dd(t,r.restNodes[3*e],r.restNodes[3*e+1],r.restNodes[3*e+2],uf).toArray(d,3*e),this.turns[e].set(t[0],t[1],t[2],t[3])}return this.mode===`bones`?(this.ratio=this._spanRatio(),this._writeBones()):(this._shareTurns(),this._tighten(t),this._slide(),this._thicken(e),this._swing(),this.skinner.applyPosed(f,this.turns,this.scale,this.geometry,r.home)),a.geometry=this.geometry,a.position.copy(r.home),a.quaternion.identity(),!0}_shareTurns(){let{n:e,pinned:t,held:n,turns:r,neighbours:i}=this;for(let a=0;a<Pd;a++)for(let o=0;o<e;o++){let s=a%2?e-1-o:o,c=i[s];if(t[s]||n[s]||!c.length)continue;let l=r[c[0]],u=0,d=0,f=0,p=0;for(let e of c){let t=r[e],n=t.x*l.x+t.y*l.y+t.z*l.z+t.w*l.w<0?-1:1;u+=n*t.x,d+=n*t.y,f+=n*t.z,p+=n*t.w}r[s].set(u,d,f,p).normalize()}}_swing(){let{m:e,n:t,x:n,pinned:r,held:i,turns:a,children:o}=this,{parent:s,restNodes:c}=e;for(let e=0;e<t;e++){if(r[e]||i[e])continue;let t=(t,n)=>{n.set(0,0,0);for(let r of o[e])n.add(df.fromArray(t,3*r));return o[e].length?n.multiplyScalar(1/o[e].length):n.fromArray(t,3*e),n.sub(df.fromArray(t,3*(s[e]>=0?s[e]:e)))};t(c,Q).lengthSq()<1e-10||t(n,uf).lengthSq()<1e-10||(Q.normalize().applyQuaternion(a[e]),a[e].premultiply(ff.setFromUnitVectors(Q,uf.normalize())))}}_spanRatio(){let{m:e,joints:t,ja:n}=this,r=0,i=0;for(let a of e.ends)if(a.role!==`insertion`)for(let o of e.ends){if(o.role===`origin`||o===a||a.role!==`origin`&&o.role!==`insertion`)continue;let e=Q.fromArray(a.site.anchor),s=uf.fromArray(o.site.anchor);i+=e.distanceTo(s),e.applyMatrix4(t[n[a.node]].matrix),s.applyMatrix4(t[n[o.node]].matrix),r+=e.distanceTo(s)}return i>1e-9?r/i:1}_middle(){if(!this.middle){let e=new Float64Array(1),t=new Int32Array(1);this._nearest(df.copy(this.m.home),1,e,t),this.middle=this.joints[Math.max(0,t[0])]}return this.middle}_lengthOf(e){let{m:t,n}=this,r=0;for(let i=0;i<n;i++)t.parent[i]>=0&&(r+=hf(e,i,t.parent[i]));return this.belly>1e-6?kd((r-this.tendons)/this.belly,Md,Nd):1}_tighten(e=!1){let{m:t,n,path:r,pinned:i,held:a,turns:o,neighbours:s,offset:c,hits:l,motion:u,pivot:d,round:f,plane:p,normal:m}=this,{collider:h}=u,g=u.joints.list,_=e?Ld:Fd,v=this._surface??(this._surface=new Float32Array(6*n));for(let e=0;e<n;e++){if(p[e]<0)continue;let n=g[p[e]];uf.fromArray(t.restNodes,3*e).applyMatrix4(n.matrix).toArray(v,6*e),df.fromArray(m,3*e).applyQuaternion(n.turn).toArray(v,6*e+3)}for(let t=0;t<_;t++){let m=!e&&t>=Id&&t%2==0;for(let e=0;e<n;e++){let _=t%2?n-1-e:e,y=s[_];if(i[_]||a[_]||!y.length)continue;let b=0,x=0,S=0;for(let e of y)b+=r[3*e],x+=r[3*e+1],S+=r[3*e+2];if(Q.fromArray(c,3*_).applyQuaternion(o[_]),Q.set(b/y.length+Q.x,x/y.length+Q.y,S/y.length+Q.z),d[_]>=0){let e=g[d[_]];uf.copy(e.c).applyMatrix4(e.parent?e.parent.matrix:e.matrix);let t=Q.distanceTo(uf);t<f[_]&&t>1e-6&&Q.sub(uf).multiplyScalar(f[_]/t).add(uf)}if(p[_]>=0){let e=6*_,t=(Q.x-v[e])*v[e+3]+(Q.y-v[e+1])*v[e+4]+(Q.z-v[e+2])*v[e+5];t<0&&(Q.x-=t*v[e+3],Q.y-=t*v[e+4],Q.z-=t*v[e+5])}if(m)for(let{bone:e,joint:t,clear:n}of l[_]){uf.copy(Q).applyMatrix4(u.inverseOf(t));let r=h._nearest(e,uf,n);!r||r.signed>=n||(uf.addScaledVector(r.normal,n-r.signed),Q.copy(uf).applyMatrix4(t.matrix))}Q.toArray(r,3*_)}}}_slide(){let{m:e,n:t,path:n,x:r,rest:i,tendon:a,want:o,pinned:s,children:c}=this,{parent:l}=e;r.set(n);let u=0;for(let e=0;e<t;e++)l[e]>=0&&(u+=hf(n,e,l[e]));let d=this._lengthOf(n),f=0;for(let e=0;e<t;e++)o[e]=i[e]*(a[e]+(1-a[e])*d),f+=o[e];let p=f>1e-9?u/f:1;for(let e=0;e<t;e++)o[e]*=p;this.ratio=d*p;for(let e=0;e<af;e++){for(let e=0;e<t;e++){let t=l[e];if(t<0)continue;let n=+!s[e]+ +!s[t];if(!n)continue;let i=r[3*e]-r[3*t],a=r[3*e+1]-r[3*t+1],c=r[3*e+2]-r[3*t+2],u=Math.hypot(i,a,c)||1e-9,d=(u-o[e])/u/n;s[e]||(r[3*e]-=d*i,r[3*e+1]-=d*a,r[3*e+2]-=d*c),s[t]||(r[3*t]+=d*i,r[3*t+1]+=d*a,r[3*t+2]+=d*c)}for(let e=0;e<t;e++){if(s[e])continue;Q.fromArray(r,3*e);let t=1/0,i=(e,r)=>{if(e<0||r<0)return;gf(Q,n,e,r,uf);let i=Q.distanceToSquared(uf);i<t&&(t=i,df.copy(uf))},a=l[e];if(i(e,a),a>=0){i(a,l[a]);for(let t of c[a])t!==e&&i(t,a)}for(let t of c[e]){i(t,e);for(let e of c[t])i(e,t)}t<1/0&&Q.lerp(df,of).toArray(r,3*e)}}}_thicken(e){let{m:t,n,x:r,rest:i,scale:a,children:o}=this,{parent:s}=t;for(let c=0;c<n;c++){let n=0,l=0;s[c]>=0&&(n+=hf(r,c,s[c]),l+=i[c]);for(let e of o[c])n+=hf(r,e,c),l+=i[e];let u=l>1e-9?n/l:1,d=kd(1/Math.sqrt(Math.max(u,.05)),cf,sf);e>0&&u<1&&(d=Math.min(sf,d*(1+e*(1-u)))),a[c]=1+(d-1)*t.core[c]}}};function hf(e,t,n){return Math.hypot(e[3*t]-e[3*n],e[3*t+1]-e[3*n+1],e[3*t+2]-e[3*n+2])}function gf(e,t,n,r,i){let a=t[3*n],o=t[3*n+1],s=t[3*n+2],c=t[3*r]-a,l=t[3*r+1]-o,u=t[3*r+2]-s,d=c*c+l*l+u*u,f=d>1e-12?kd(((e.x-a)*c+(e.y-o)*l+(e.z-s)*u)/d,0,1):0;return i.set(a+f*c,o+f*l,s+f*u)}var _f=380,vf=1.6,yf=.3,bf=.35,xf=260,Sf=class{constructor(e){this.game=e,this.joints=new Cd,this.posed=!1,this.playing=null,this._values={},this._followers=new Map,this._moves=new Map,this._eager=new Map,this._cancelGlide=null,this._stopTick=null,this._bodyWas=1,this._cancelFade=null,this._stamp=0,this.collider=e.collider??new au(e._boneMeshes),this._meshes=new Map,this._bones=e._boneMeshes.map(t=>{let n=t.userData.boneId,r=t.position.clone(),i=this.joints.owner.get(n)??this.cartilageJoint(n);return i&&(this._meshes.has(i)||this._meshes.set(i,[]),this._meshes.get(i).push({geometry:t.geometry,rest:r,bone:this.collider.bones[e._boneMeshes.indexOf(t)]})),!this.joints.owner.has(n)&&i?{mesh:t,rest:r,joint:null,bend:{rib:i,sternum:this.joints.byId.get(`sternum`),weight:null,restGeometry:t.geometry,geometry:null}}:{mesh:t,rest:r,joint:i,bend:null}})}meshesOf(e){return this._meshes.get(e)??[]}inverseOf(t){return t.inverseStamp!==this._stamp&&((t.inverse??(t.inverse=new e)).copy(t.matrix).invert(),t.inverseStamp=this._stamp),t.inverse}cartilageJoint(e){let t=/^cart(\d+)_([RL])$/.exec(e);return t?this.joints.byId.get(`rib${t[1]}_${t[2]}`):null}setPose(e=null,t=null){let{joints:n,game:r}=this;this._values=e??{},n.pose(this._values),this._stamp+=1,this.posed=n.list.some(e=>e.moved);for(let e of this._bones){if(e.bend){this._bend(e);continue}let{mesh:t,rest:n,joint:r}=e;!r||!r.moved?(t.position.copy(n),t.quaternion.identity()):(t.quaternion.copy(r.turn),t.position.copy(n).applyMatrix4(r.matrix)),t.updateMatrixWorld(!0)}let i=0,a=0,o=(e,n)=>{let r=this._follower(e),o=!r.bound,s=o?performance.now():0,c=n===`actor`||!this.playing;r.follow(t?.get(e)??0,n===`rest`,!c&&i>=qd)||a++,o&&r.bound&&!c&&(i+=performance.now()-s),e.mesh.updateMatrixWorld(!0)},s=[];for(let e of r.items){if(e.state!==`placed`){this._followers.get(e)?.release();continue}if(!this.posed&&!this._followers.has(e))continue;let t=this.roleOf(e);t===`rest`?s.push(e):o(e,t)}for(let e of s)o(e,`rest`);this._eagerShown=t,this._wait(a);let{outline:c}=r.stage;c.parent?.userData.item?.mesh===c.parent&&(c.geometry=c.parent.geometry),r.stage.invalidate()}_wait(e){e?this._stopWaiting||(this._stopWaiting=this.game.stage.onTick(()=>this.playing?.running||this._cancelGlide?!1:(this.setPose(this._values,this._eagerShown),!0))):(this._stopWaiting?.(),this._stopWaiting=null)}_follower(e){let t=this._followers.get(e);return t||this._followers.set(e,t=new mf(this,e)),t}ratioOf(e){return this._followers.get(e)?.ratio??1}reset(){this._halt(),this._wait(0),this.playing&&(this.playing=null,this._leave(),this.game._emit(`move`,null)),this.setPose(null);for(let e of this._followers.values())e.dispose();this._followers.clear()}movesOf(e){let t=this._moves.get(e);return t||(t=[],Wi(e.meta.kind).forEach((n,r)=>{for(let i of n){let n=Lu(i,e.side);if(!n)continue;let a=t.find(e=>e.key===n.key);a?a.lines.push(r):t.push({key:n.key,name:n.name,lines:[r],move:n})}}),this._moves.set(e,t),t)}roleOf(e){let t=this.playing;return t?e===t.m?`actor`:t.roles.get(e)??`rest`:null}begin(e,t){let n=this.movesOf(e).find(e=>e.key===t);if(!n||e.state!==`placed`)return!1;let r=!this.playing;this._halt();let{move:i}=n,a=this._partners(e,i),o=e=>[...a].filter(([,t])=>t===e).map(([e])=>e);return this.playing={m:e,key:t,name:i.name,move:i,lines:n.lines,amount:i.rest,running:!1,roles:a,with:o(`with`),against:o(`against`)},r&&this._enter(),this.game._repaint(),this._glide(Ru(i,i.rest)),this.game._emit(`move`,this.playing),!0}_partners(e,t){let n=this.game.items.filter(t=>t!==e&&t.state===`placed`),r=new Set;for(let e of[t.plus,t.minus]){this.joints.pose(e);for(let e of n)this._follower(e).crossing()&&r.add(e)}this.joints.pose(this._values);let i=new Map;for(let e of n){if(!r.has(e))continue;let n=zu(t,this.movesOf(e).map(e=>e.move));n&&i.set(e,n)}return i}setAmount(e){let t=this.playing;t&&(this._cancelGlide?.(),this._cancelGlide=null,t.amount=kd(e,0,1),this._show(),this.game._emit(`moveamount`,t.amount))}_show(){let e=this.playing,{move:t,amount:n}=e,r=this._eager;if(r.clear(),n>t.rest){let i=bf*(n-t.rest)/(1-t.rest);r.set(e.m,i);for(let t of e.with)r.set(t,i)}else if(n<t.rest){let i=bf*(t.rest-n)/t.rest;for(let t of e.against)r.set(t,i)}this.setPose(Ru(t,n,{}),r)}play(e=1/0){let t=this.playing;if(!t)return;if(this._cancelGlide){this._then=()=>this.play(e),t.running=!0,this.game._emit(`move`,t);return}this._halt();let{stage:n}=this.game,{move:r}=t,i=[1,0,r.rest].filter((e,n,r)=>e!==(n?r[n-1]:t.amount));if(!i.length)return;let a=null,o=0,s=e;t.running=!0,this._stopTick=n.onTick(e=>{if(!a){if(o>=i.length){if(--s,s<=0)return this.pause(),!0;o=0}let e=t.amount,n=i[o++];a={from:e,to:n,t:0,seconds:Math.max(yf,Math.abs(n-e)*vf)}}return a.t=Math.min(1,a.t+e/a.seconds),t.amount=a.from+(a.to-a.from)*Od(a.t),a.t>=1&&(t.amount=a.to,a=null),this._show(),this.game._emit(`moveamount`,t.amount),!0}),this.game._emit(`move`,t)}pause(){let e=this.playing;e?.running&&(this._stopTick?.(),this._stopTick=null,this._then=null,e.running=!1,this.game._emit(`move`,e))}end({glide:e=!0}={}){this.playing&&(this._halt(),this.playing=null,this._leave(),this.game._repaint(),e?this._glide({}):this.setPose(null),this.game._emit(`move`,null))}_halt(){this._cancelGlide?.(),this._cancelGlide=null,this._then=null,this._stopTick?.(),this._stopTick=null,this.playing&&(this.playing.running=!1)}_glide(e){let t={...this._values},n=[...new Set([...Object.keys(t),...Object.keys(e)])];if(!n.some(n=>Math.abs((t[n]??0)-(e[n]??0))>1e-9))return;let{stage:r}=this.game,i=r=>{let i=Od(r),a={};for(let r of n){let n=(t[r]??0)+((e[r]??0)-(t[r]??0))*i;n!==0&&(a[r]=n)}this.setPose(a,this.playing?this._eager:null)};this._cancelGlide=r.tween(_f,i,()=>{this._cancelGlide=null;let e=this._then;this._then=null,e?.()})}_enter(){let{game:e}=this,{stage:t}=e;this._bodyWas=t.materials.body.uniforms.uFade.value,this._fadeBody(0),e.posing=!0;for(let t of e.items)t.state===`loose`&&(t.mesh.visible=!1);e._refreshKnobs(),e._emit(`pose`)}_leave(){let{game:e}=this;this._fadeBody(this._bodyWas),e.posing=!1;for(let t of e.items)t.mesh.visible=!0;e._refreshKnobs(),e._emit(`pose`)}_fadeBody(e){let{stage:t}=this.game;this._cancelFade?.();let n=t.materials.body.uniforms.uFade.value;n!==e&&(this._cancelFade=t.tween(xf,r=>t.setBodyOpacity(n+(e-n)*r),()=>{this._cancelFade=null},{hold:!0}))}_bend(e){let{mesh:t,rest:n,bend:r}=e,{rib:i,sternum:a}=r;if(!i.moved&&!a.moved){t.geometry!==r.restGeometry&&(t.geometry=r.restGeometry);return}let o=r.restGeometry.getAttribute(`position`);if(!r.weight){let e=0,t=1/0;for(let r=0;r<o.count;r++){let i=Math.abs(o.getX(r)+n.x);e=Math.max(e,i),t=Math.min(t,i)}r.weight=Float32Array.from({length:o.count},(r,i)=>Od((e-Math.abs(o.getX(i)+n.x))/Math.max(e-t,1e-6))),r.geometry=r.restGeometry.clone(),r.geometry.boundsTree=void 0}let s=r.geometry.getAttribute(`position`);for(let e=0;e<o.count;e++)xd.fromBufferAttribute(o,e).add(n),Sd.copy(xd).applyMatrix4(a.matrix),xd.applyMatrix4(i.matrix).lerp(Sd,r.weight[e]).sub(n),s.setXYZ(e,xd.x,xd.y,xd.z);s.needsUpdate=!0,r.geometry.computeVertexNormals(),r.geometry.computeBoundingSphere(),t.geometry=r.geometry}};function Cf(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function wf(e,t){let n=e.slice();for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}var Tf=()=>Math.random()*4294967295>>>0,Ef=new T(1,0,0),Df=new T(0,1,0),Of=new T(0,0,1),kf=new T,Af=new T,jf=new H,Mf=R.degToRad(85),Nf=320,Pf=8e-5,Ff={front:{yaw:0},back:{yaw:Math.PI},left:{yaw:Math.PI/2},right:{yaw:-Math.PI/2}},If=e=>e-2*Math.PI*Math.round(e/(2*Math.PI)),Lf=class{constructor(e,t){this.camera=e,this.onChange=t,this.target=new T,this.yaw=0,this.tilt=0,this.roll=0,this.quat=new H,this.dist=4,this.width=1,this.height=1,this.minDist=.09,this.maxDist=9,this.subject={center:new T(0,.86,0),height:1.72,width:.68},this._flight=null,this._glide=null}get tanHalfFov(){return Math.tan(R.degToRad(this.camera.fov/2))}get worldPerPixel(){return 2*this.dist*this.tanHalfFov/this.height}get turnPerPixel(){return Math.PI*1.15/Math.min(this.width,this.height)}get flying(){return this._flight!==null}get gliding(){return this._glide!==null}setSize(e,t){this.width=e,this.height=t,this.camera.aspect=e/t}fitDistance(e=1.12){let t=this.subject.height/2*e/this.tanHalfFov,n=this.subject.width/2*e/(this.tanHalfFov*this.camera.aspect);return R.clamp(Math.max(t,n),this.minDist,this.maxDist)}isFitted(){return Math.abs(this.dist/this.fitDistance()-1)<.02&&this.target.distanceTo(this.subject.center)<.02}stop(){this._flight=null,this._glide=null}refit(){this.stop(),this.target.copy(this.subject.center),this.dist=this.fitDistance(),this._changed()}jumpToView(e){this.stop(),this.yaw=Ff[e].yaw,this.tilt=0,this.roll=0,this.target.copy(this.subject.center),this.dist=this.fitDistance(),this._changed()}getView(){return{yaw:this.yaw,tilt:this.tilt,roll:this.roll,target:this.target.toArray(),dist:this.dist}}setView(e){let t=e=>typeof e==`number`&&Number.isFinite(e);return!e||![e.yaw,e.tilt,e.roll,e.dist].every(t)||!Array.isArray(e.target)||e.target.length!==3||!e.target.every(t)?!1:(this.stop(),this.yaw=If(e.yaw),this.tilt=R.clamp(e.tilt,-Mf,Mf),this.roll=If(e.roll),this.dist=R.clamp(e.dist,this.minDist,this.maxDist),this.target.fromArray(e.target),this._keepInReach(),this._changed(),!0)}flyToView(e,t=520){this.flyTo({yaw:Ff[e].yaw,tilt:0,roll:0,target:this.subject.center,dist:this.fitDistance()},t)}flyTo({target:e=this.target,dist:t=this.dist,yaw:n=this.yaw,tilt:r=this.tilt,roll:i=this.roll},a=420){this._glide=null,this._flight={t0:performance.now(),ms:Math.max(1,a),from:{target:this.target.clone(),dist:this.dist,yaw:this.yaw,tilt:this.tilt,roll:this.roll},to:{target:e.clone(),dist:R.clamp(t,this.minDist,this.maxDist),yaw:this.yaw+If(n-this.yaw),tilt:R.clamp(r,-Mf,Mf),roll:this.roll+If(i-this.roll)}},this.onChange()}update(e){let t=this._flight;if(t){let n=Math.min(1,Math.max(0,(e-t.t0)/t.ms)),r=1-(1-n)**3;return this.target.lerpVectors(t.from.target,t.to.target,r),this.dist=Math.exp(R.lerp(Math.log(t.from.dist),Math.log(t.to.dist),r)),this.yaw=R.lerp(t.from.yaw,t.to.yaw,r),this.tilt=R.lerp(t.from.tilt,t.to.tilt,r),this.roll=R.lerp(t.from.roll,t.to.roll,r),n>=1&&(this._flight=null,this.yaw=If(this.yaw),this.roll=If(this.roll)),this._sync(),!0}let n=this._glide;if(n){let t=Math.min(64,Math.max(0,e-n.last));n.last=e,this.yaw=If(this.yaw+n.yaw*t);let r=this.tilt+n.tilt*t;this.tilt=R.clamp(r,-Mf,Mf),this.tilt!==r&&(n.tilt=0);let i=Math.exp(-t/Nf);return n.yaw*=i,n.tilt*=i,Math.abs(n.yaw)<Pf&&Math.abs(n.tilt)<Pf&&(this._glide=null),this._sync(),!0}return!1}orbit(e,t){this.stop();let[n,r]=this._turnFromDrag(e,t);this.yaw=If(this.yaw+n),this.tilt=R.clamp(this.tilt+r,-Mf,Mf),this._changed()}glide(e,t){let[n,r]=this._turnFromDrag(e,t);this._flight=null,this._glide={yaw:n,tilt:r,last:performance.now()},this.onChange()}_turnFromDrag(e,t){let n=Math.cos(this.roll),r=Math.sin(this.roll),i=this.turnPerPixel;return[-(e*n+t*r)*i,(t*n-e*r)*i]}spin(e){this.yaw=If(this.yaw+e),this._changed()}rollBy(e){this.stop(),this.roll=If(this.roll+e),this._changed()}settleRoll(){this.roll!==0&&Math.abs(this.roll)<.16&&this.flyTo({roll:0},180)}pan(e,t){this.stop();let n=this.worldPerPixel;kf.set(1,0,0).applyQuaternion(this.quat),Af.set(0,1,0).applyQuaternion(this.quat),this.target.addScaledVector(kf,-e*n).addScaledVector(Af,t*n),this._keepInReach(),this._changed()}zoom(e,t=0,n=0){this.stop();let r=R.clamp(this.dist*e,this.minDist,this.maxDist),i=(1-r/this.dist)*this.worldPerPixel;kf.set(1,0,0).applyQuaternion(this.quat),Af.set(0,1,0).applyQuaternion(this.quat),this.target.addScaledVector(kf,t*i).addScaledVector(Af,n*i),this.dist=r,this._keepInReach(),this._changed()}_keepInReach(){let e=this.subject.center;this.target.x=R.clamp(this.target.x,e.x-.7,e.x+.7),this.target.y=R.clamp(this.target.y,e.y-1.1,e.y+1.1),this.target.z=R.clamp(this.target.z,e.z-.7,e.z+.7)}_sync(){this.quat.setFromAxisAngle(Df,this.yaw),this.quat.multiply(jf.setFromAxisAngle(Ef,-this.tilt)),this.quat.multiply(jf.setFromAxisAngle(Of,this.roll))}_changed(){this._sync(),this.onChange()}apply(){let e=this.camera;e.position.set(0,0,this.dist).applyQuaternion(this.quat).add(this.target),e.quaternion.copy(this.quat),e.near=Math.max(.004,this.dist*.03),e.far=this.dist+12,e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}},Rf=new W,zf=new T,Bf=new T,Vf=new ye,Hf=new Pe,Uf=class{constructor(e,t){this.canvas=e,this.host=t,this.renderer=new _i({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.scene=new je,this.scene.background=qf(),this.camera=new ge(30,1,.02,40),this.scene.add(this.camera),this.raycaster=new Ue,this.scene.add(new S(16777215,4153945,1.25));let n=new l(16775920,2);n.position.set(-.6,.85,1),n.target.position.set(0,0,-1),this.camera.add(n,n.target);let r=new l(13496035,.8);r.position.set(.6,.9,-1),this.scene.add(r),this.layers={};for(let e of[`bones`,`muscles`,`organs`,`fascia`,`vessels`,`nerves`,`lymph`,`sen`])this.layers[e]=new u,this.layers[e].visible=e===`bones`,this.scene.add(this.layers[e]);this.materials={bone:new z({color:Z.bone,roughness:.78,metalness:0}),muscle:new z({vertexColors:!0,roughness:.52,metalness:0}),muscleLoose:new z({vertexColors:!0,roughness:.48,metalness:0,emissive:Z.brass,emissiveIntensity:.12,side:2}),loose:new z({color:Z.boneLoose,roughness:.6,metalness:0,emissive:Z.brass,emissiveIntensity:.1}),body:Jf(),outline:Yf()},this.materials.boneClear=Gf(this.materials.bone,`bone`),this.materials.muscleClear=Gf(this.materials.muscle,`muscle`),this.materials.muscleWith=Kf(this.materials.muscle,`with`,Z.withIt),this.materials.muscleAgainst=Kf(this.materials.muscle,`against`,Z.againstIt),this.outline=new V(new he,this.materials.outline),this.outline.visible=!1,this.body=null,this._bodyBVH=null,this._dirty=!0,this._viewChanged=!0,this._tweens=new Set,this._viewListeners=[],this._renderListeners=[],this._tickers=[],this._lastFrame=0,this.rig=new Lf(this.camera,()=>{this._viewChanged=!0,this._dirty=!0}),this._frame=this._frame.bind(this),this.resize(),new ResizeObserver(()=>this.resize()).observe(t),e.addEventListener(`webglcontextrestored`,()=>this.invalidate()),document.addEventListener(`visibilitychange`,()=>{document.hidden||this.invalidate()}),requestAnimationFrame(this._frame)}invalidate(){this._dirty=!0}get reducedMotion(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}onView(e){return Wf(this._viewListeners,e)}onRender(e){return Wf(this._renderListeners,e)}onTick(e){return Wf(this._tickers,e)}tween(e,t,n,{hold:r=!1}={}){let i=!r&&this.reducedMotion,a={t0:performance.now(),ms:i?1:e,step:t,done:n};return this._tweens.add(a),this._dirty=!0,()=>this._tweens.delete(a)}resize(){let e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight),n=this.rig.width===1&&this.rig.height===1,r=this.rig.isFitted();this.renderer.setSize(e,t,!1),this.rig.setSize(e,t),this.materials.outline.uniforms.uResolution.value.set(e,t),n?this.rig.jumpToView(`front`):r&&this.rig.refit(),this._viewChanged=!0,this._dirty=!0}_frame(e){requestAnimationFrame(this._frame);let t=this._lastFrame?Math.min((e-this._lastFrame)/1e3,.1):0;this._lastFrame=e;for(let e of this._tickers)e(t)&&(this._dirty=!0);if(this.rig.update(e)&&(this._viewChanged=!0,this._dirty=!0),this._tweens.size){for(let t of[...this._tweens]){let n=Math.min(1,Math.max(0,(e-t.t0)/t.ms));t.step(n),n>=1&&this._tweens.delete(t)&&t.done?.()}this._dirty=!0}if(this._dirty){if(this._dirty=!1,this.rig.apply(),this._viewChanged){this._viewChanged=!1;for(let e of this._viewListeners)e()}this.renderer.render(this.scene,this.camera);for(let e of this._renderListeners)e()}}setBody(e,t,{keepView:n=!1}={}){let r=this.body?.visible??!0;this.body?.removeFromParent(),this.body=new V(e,this.materials.body),this.body.position.fromArray(t.c),this.body.renderOrder=5,this.body.visible=r,this.body.updateMatrixWorld(!0),this.scene.add(this.body),this._bodyBVH=new Hl(e),this.rig.subject.height=t.height,this.rig.subject.center.set(0,t.height/2,0),n||this.rig.jumpToView(`front`),this.invalidate()}setBodyOpacity(e){this.materials.body.uniforms.uFade.value=e,this.body&&(this.body.visible=e>.002),this.invalidate()}_syncCamera(){this._viewChanged&&this.rig.apply()}rayFromClient(e,t){this._syncCamera();let n=this.canvas.getBoundingClientRect();return Rf.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(Rf,this.camera),this.raycaster.ray}bodyHits(e){if(!this._bodyBVH)return[];Hf.copy(e),Hf.origin.sub(this.body.position);let t=this._bodyBVH.raycast(Hf,2);return t.sort((e,t)=>e.distance-t.distance),t.map(t=>({point:t.point.add(this.body.position),distance:t.distance,leaving:t.face.normal.dot(e.direction)>0,face:t.face}))}dropPoint(e,t,n=new T){let r=this.rayFromClient(e,t),i=this.bodyHits(r);if(i.length){let e=i[0];if(e.leaving)return n.copy(r.origin).lerp(e.point,.5);let t=i.find((e,t)=>t>0&&e.leaving);return t?n.copy(e.point).lerp(t.point,.5):n.copy(e.point).addScaledVector(r.direction,.03)}return this.pointOnViewPlane(r,this.rig.target,n)}pointOnViewPlane(e,t,n=new T){return Vf.setFromNormalAndCoplanarPoint(this.viewDirection(Bf),t),e.intersectPlane(Vf,n)??n.copy(t)}viewDirection(e=new T){return e.set(0,0,-1).applyQuaternion(this.rig.quat)}project(e){return this._syncCamera(),zf.copy(e).project(this.camera),{x:(zf.x*.5+.5)*this.rig.width,y:(-zf.y*.5+.5)*this.rig.height,visible:zf.z<1&&Math.abs(zf.x)<=1&&Math.abs(zf.y)<=1}}pixelsPerMetre(e){this._syncCamera();let t=zf.copy(e).sub(this.camera.position).dot(this.viewDirection(Bf));return this.rig.height/(2*Math.max(t,.001)*this.rig.tanHalfFov)}flash(e,t,n){this._endFlash?.();let r=this._flash??(this._flash=new V(new he,new Je({transparent:!0,opacity:0,depthTest:!1,depthWrite:!1})));r.renderOrder=19,r.material.color.set(t),r.geometry=e.geometry,e.add(r);let i=()=>{a(),r.removeFromParent(),this._endFlash=null,this.invalidate()},a=this.tween(n,e=>{let t=.5-.5*Math.cos(e*Math.PI*6);r.material.opacity=(.1+.3*t)*Math.min(1,(1-e)/.2)},i,{hold:!0});return this._endFlash=i,i}setOutline(e,t){let n=this.outline;e?(n.geometry=e.geometry,n.visible=!0,n.parent!==e&&e.add(n),this.materials.outline.uniforms.uColor.value.set(t)):(n.removeFromParent(),n.visible=!1),this.invalidate()}};function Wf(e,t){return e.push(t),()=>{let n=e.indexOf(t);n>=0&&e.splice(n,1)}}function Gf(e,t,{face:n=.14,edge:r=.62,shader:i=null}={}){let a=e.clone();return a.transparent=!0,a.depthWrite=!1,a.onBeforeCompile=(e,t)=>{i?.(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
float glassFacing = abs(dot(normalize(normal), normalize(vViewPosition)));
diffuseColor.a *= ${n.toFixed(3)} + ${r.toFixed(3)} * pow(1.0 - glassFacing, 2.0);
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>`glass-${t}`,a}function Kf(e,t,n,r=.78){let i=e.clone(),a={value:new U(n)};return i.onBeforeCompile=e=>{e.uniforms.uTint=a,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;`).replace(`#include <color_fragment>`,`#include <color_fragment>
float tintLight = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (0.62 + 0.75 * tintLight), ${r.toFixed(3)});`)},i.customProgramCacheKey=()=>`tint-${t}`,i}function qf(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=t.createRadialGradient(256,215.04,20.48,256,256,378.88);n.addColorStop(0,Z.baize),n.addColorStop(1,Z.baizeDeep),t.fillStyle=n,t.fillRect(0,0,512,512);let r=t.getImageData(0,0,512,512);for(let e=0;e<r.data.length;e+=4){let t=(Math.random()-.5)*10;r.data[e]+=t,r.data[e+1]+=t,r.data[e+2]+=t}t.putImageData(r,0,0);let i=new Re(e);return i.colorSpace=ve,i}function Jf(){return new xe({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new U(Z.ghost)},uFade:{value:1}},vertexShader:`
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
      }`})}function Yf(){return new xe({side:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:8,uniforms:{uColor:{value:new U(Z.brass)},uThickness:{value:2.6},uResolution:{value:new W(1,1)}},vertexShader:`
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
      }`})}var Xf=e=>1-(1-e)**3,Zf=420,Qf=32,$f=128,ep=5,tp=.02,np=.75,rp=.025,ip=.002,ap=.02,op=.0015,sp=new U(16174970),cp=.45,lp=new T,up=new T,dp=new T,fp=new e,pp=new U(Z.origin),mp=new U(Z.insertion),hp={relaxed:{k:.35,min:.014,max:.045,sites:!0},standard:{k:.22,min:.009,max:.03,sites:!1},expert:{k:.12,min:.006,max:.016,sites:!1}},gp=class{constructor(e,t,n){let{meta:r}=e;this.kind=e,this.side=t,this.id=t===`M`?r.id:`${r.id}_${t}`;let i=t===`L`?-1:1;this.geometry=t===`L`?qo(e.geometry):e.geometry,t===`L`&&this.geometry.setAttribute(`color`,e.geometry.getAttribute(`color`)),this.home=new T(r.c[0]*i,r.c[1],r.c[2]),this.radius=r.r,this.parent=r.parent,this.restNodes=new Float32Array(r.nodes.length*3),r.nodes.forEach((e,t)=>this.restNodes.set([e[0]*i,e[1],e[2]],3*t)),this.thickness=Float32Array.from(r.nodeR,e=>Math.min(np*e,rp)),this.neighbours=r.parent.map(()=>[]),r.parent.forEach((e,t)=>{e>=0&&(this.neighbours[t].push(e),this.neighbours[e].push(t))}),this.clear=new Float32Array(r.parent.length),this.core=this._coreOf(e);let a=this._headsOf(e);this.heads=a.names,this.heldHead=-1,this._painted=-1,this.ends=r.ends.map((e,n)=>({...e,index:n,head:e.head??null,headIndex:e.head?a.names.indexOf(e.head):-1,site:e.sites[t]??e.sites.M??e.sites.R}));let o=t===`R`?`Right `:t===`L`?`Left `:``;this.meta={id:this.id,kind:r.id,region:r.region,side:t===`M`?null:t,name:o?o+(r.proper?r.name:Li(r.name)):r.name,len:xp(this.geometry)*1e3,detail:r.detail},Object.assign(this,Sp(this,this._outward())),this.state=`tray`,this.attached=new Set,this.held=-1,this.body=null,this.skinner=null,this.dynamic=null,this.mesh=new V(this.geometry,n.muscle),this.mesh.position.copy(this.home),this.mesh.userData.item=this,this._cancelPlace=null}_coreOf(e){return yp(e)}_headsOf(e){return bp(e)}_outward(){let e=this.ends.map(e=>new T().fromArray(e.site.anchor)),t=e.reduce((e,t)=>e.add(t),new T).multiplyScalar(1/e.length),n=this.home.clone().sub(t);return n.y=0,(n.lengthSq()<1e-6||Math.abs(this.home.x)<.03&&n.z<0&&Math.abs(n.z)<.01)&&n.set(0,0,1),n}target(e,t=new T){let n=this.ends[e].node;return t.set(this.restNodes[3*n],this.restNodes[3*n+1],this.restNodes[3*n+2])}node(e,t=new T){return this.body?this.body.get(e,t):t.set(this.restNodes[3*e],this.restNodes[3*e+1],this.restNodes[3*e+2])}get freeEnds(){return this.ends.filter(e=>!this.attached.has(e.index))}get heldEnd(){return this.ends.find(e=>e.node===this.held&&!this.attached.has(e.index))??null}clearances(){let{clear:e,neighbours:t,roomy:n}=this,r=this.body.pin,i=new Int16Array(e.length).fill(99),a=[];for(let t=0;t<e.length;t++)r[t]&&(i[t]=0,a.push(t));for(let e=0;e<a.length;e++){let n=a[e];for(let e of t[n])i[e]>i[n]+1&&(i[e]=i[n]+1,a.push(e))}for(let t=0;t<e.length;t++){let r=Math.min(this.thickness[t],n[t])*Math.min(1,Math.max(0,(i[t]-1)/2));e[t]=r<ip?0:r}return e}},_p=class{constructor(e,t,n,r){this.stage=e,this.settings=r,this.layer=this._layerOf(e),this.regions=t.header.regions,this.credit=t.header.credit,this._colorise(t.kinds),this.items=[];for(let e of t.kinds)for(let t of e.meta.midline?[`M`]:[`R`,`L`])this.items.push(this._makeItem(e,t));this.byId=new Map(this.items.map(e=>[e.id,e])),this.kindNames=new Map(t.kinds.map(e=>[e.meta.id,e.meta.name])),this.order=this.items.slice(),this.selected=null,this.dragging=null,this.hinted=null,this.hints=0,this.seed=0,this._listeners=new Map,this._cancelHint=null,this._hintPulse=0,this.clear=new Set,this.posing=!1,this.bonesClear=this._bonesClearByDefault,[this.sites,this.sitesClear]=this._boneMaterials(),this.skeletonGroup=new u,this._boneMeshes=[],this._skeletonBoneIds=n.bones.map(({meta:e})=>e.id),this.ghosted=!1;for(let{meta:e,geometry:r}of[...n.bones,...t.cartilages]){r.boundsTree||(r.boundsTree=new Hl(r));let t=new V(r,this.bonesClear?this.sitesClear:this.sites);t.raycast=Kl,t.position.fromArray(e.c),t.userData.boneId=e.id,t.updateMatrixWorld(!0),this.skeletonGroup.add(t),this._boneMeshes.push(t)}this.layer.add(this.skeletonGroup),this.collider=this._collides?new au(this._boneMeshes):null,this._ghost=new V(new he,new Je({color:Z.fit,transparent:!0,opacity:.35,depthTest:!1,depthWrite:!1})),this._ghost.renderOrder=20;let i=new k(1,2),a=(e,t)=>new Je({color:t,side:e,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1});this._rings=new at(i,a(1,Z.tendon),$f),this._knobs=new at(i,a(0,16777215),$f),this._knobs.setColorAt(0,pp),this._rings.renderOrder=17,this._knobs.renderOrder=18;for(let e of[this._rings,this._knobs])e.count=0,e.frustumCulled=!1,this.layer.add(e);this._knobEnds=[],this._unlisten=[e.onTick(e=>this._tick(e)),e.onView(()=>{this._refreshKnobs(),this.mode.depth&&this.selected?.state===`loose`&&this._announceFit(this.selected)})]}dispose(){this._motion?.end({glide:!1}),this._endHint();for(let e of this._unlisten)e();this._listeners.clear(),this.stage.outline.parent&&this.items.some(e=>e.mesh===this.stage.outline.parent)&&this.stage.setOutline(null);for(let e of this.items)e._cancelPlace?.(),e.dynamic?.dispose(),e.side===`L`&&e.geometry.dispose();this.layer.clear();for(let e of[this._rings,this._knobs])e.geometry.dispose(),e.material.dispose(),e.dispose();this._ghost.material.dispose(),this.sites.dispose(),this.sitesClear.dispose(),this.collider=null,this.stage.invalidate()}get motion(){return this._motion??(this._motion=new Sf(this))}get bones(){return this.items}get mode(){return Di[this.settings.mode]}get reachMode(){return hp[this.settings.mode]}get placedCount(){return this.items.reduce((e,t)=>e+(t.state===`placed`),0)}get complete(){return this.placedCount===this.items.length}get noun(){return`muscle`}get soft(){return!0}_layerOf(e){return e.layers.muscles}_colorise(e){vp(e)}_makeItem(e,t){return new gp(e,t,this.stage.materials)}_boneMaterials(){return wp()}get _collides(){return!0}get _alignFree(){return ap}get _alignHung(){return op}_endColor(e,t){return t.role===`insertion`?mp:pp}_pulseSites(e){this.sites.uniforms.uPulse.value=e}get _bonesClearByDefault(){return!1}_placedMaterial(e){let{materials:t}=this.stage;if(this.ghosted)return t.muscleClear;let n=this._motion?.roleOf(e);return n?n===`actor`?t.muscle:n===`with`?t.muscleWith:n===`against`?t.muscleAgainst:t.muscleClear:this.clear.has(e.id)?t.muscleClear:t.muscle}_repaint(){for(let e of this.items)e.state===`placed`&&(e.mesh.material=this._placedMaterial(e));this.stage.invalidate()}setClear(e,t){for(let n of e){let e=this.byId.get(n);e&&(t?this.clear.add(n):this.clear.delete(n),e.state===`placed`&&(e.mesh.material=this._placedMaterial(e)))}this.stage.invalidate(),this._emit(`clear`)}showScaffold(e){for(let t of this._boneMeshes){let n=t.userData.boneId;t.visible=!!e&&(e.has(n)||!this._isBone(n)&&e.has(`sternum`))}this.stage.invalidate()}_isBone(e){return this._boneIds??(this._boneIds=new Set(this._skeletonBoneIds)),this._boneIds.has(e)}setGhosted(e){this.ghosted!==!!e&&(this.ghosted=!!e,this._repaint())}setBonesClear(e){this.bonesClear=!!e;for(let e of this._boneMeshes)e.material=this.bonesClear?this.sitesClear:this.sites;this.stage.invalidate(),this._emit(`clear`)}on(e,t){this._listeners.has(e)||this._listeners.set(e,[]),this._listeners.get(e).push(t)}_emit(e,...t){for(let n of this._listeners.get(e)??[])n(...t)}remaining(e){return this.items.reduce((t,n)=>t+(n.state!==`placed`&&(!e||n.meta.region===e)),0)}solids(e){let t=this.items.filter(t=>t!==e&&t.state===`placed`&&!this.clear.has(t.id)).map(e=>e.mesh);return this.bonesClear?t:[...this._boneMeshes,...t]}deal(e,{placed:t=[],attached:n={},hints:r=0}={}){this.seed=e,this._motion?.reset(),this._endHint(),this.order=wf(this.items,Cf(e));for(let e of this.items)this._reset(e);this.selected=null,this.dragging=null,this.hints=r;for(let e of t){let t=this.byId.get(e);t&&this._seat(t)}for(let[e,t]of Object.entries(n)){let n=this.byId.get(e);if(!n||n.state!==`tray`||!Array.isArray(t))continue;let r=t.filter(e=>Number.isInteger(e)&&n.ends[e]);if(r.length){this.toWorld(n,n.target(r[0]),{end:r[0]});for(let e of r)this._attach(n,e,{quiet:!0});this._release(n)}}this.stage.setOutline(null),this._refreshSites(),this._refreshKnobs(),this._emit(`deal`),this._emit(`select`,null),this._emit(`progress`),this.complete&&this._emit(`complete`)}modeChanged(){this._emit(`mode`),this._refreshSites(),this.selected?.state===`loose`&&this._announceFit(this.selected)}_reset(e){e._cancelPlace?.(),e._cancelPlace=null,e.mesh.removeFromParent(),e.mesh.geometry=e.geometry,e.mesh.material=this.stage.materials.muscle,e.dynamic?.dispose(),e.dynamic=null,e.body=null,e.skinner=null,e.attached.clear(),e.held=-1,e.heldHead=-1,e._painted=-1,e.state=`tray`}_seat(e){e.state=`placed`,e.attached=new Set(e.ends.map(e=>e.index)),e.mesh.geometry=e.geometry,e.mesh.material=this._placedMaterial(e),e.mesh.position.copy(e.home),this.layer.add(e.mesh)}select(e){this.selected!==e&&(this._motion?.end(),this.selected=e,this._refreshOutline(),this._refreshSites(),this._emit(`select`,e),e?.state===`loose`&&this._announceFit(e))}toWorld(e,t,{end:n}={}){if(e.state!==`tray`)return;let{stage:r}=this;e.state=`loose`,e.dynamic=e.geometry.clone(),e.body=new id(e.restNodes,e.parent,{radius:e.kind.meta.nodeR,core:e.core}),e.body.alignment=this._alignFree,this.collider&&(e.roomy??(e.roomy=Float32Array.from({length:e.parent.length},(t,n)=>{let r=this.collider.signedDistance(lp.fromArray(e.restNodes,3*n),rp);return r===1/0?rp:Math.max(0,.85*r)})),e.body.collide=t=>this.collider.contacts(t,e.clearances())),e.skinner=new ad(e.geometry,e.kind.skin,e.restNodes,e.parent,e.kind.meta.nodeR);let i=n??e.freeEnds[0]?.index??0,a=e.ends[i].node;e.body.reset(lp.copy(t).sub(e.target(i,up))),e.held=a,e.body.setPinned(a,t),e.body.gravity=!0,e.body.held=!0,e.mesh.geometry=e.dynamic,e.mesh.material=r.materials.muscleLoose,e.mesh.position.copy(e.home),e.skinner.apply(e.body.x,e.dynamic,e.home),this.layer.add(e.mesh),this._hold(e,e.ends[i].headIndex),this._refreshKnobs(),this._emit(`state`,e),this._refreshOutline(),this._announceFit(e)}toTray(e){e.state===`loose`&&(this.dragging===e&&(this.dragging=null),this._reset(e),this._refreshKnobs(),this._emit(`state`,e),this._refreshOutline(),this._refreshSites())}takeOut(e){return e?.state===`placed`&&(this._motion?.end({glide:!1}),this.selected===e&&this.select(null),this._reset(e),this._refreshOutline(),this._refreshSites(),this._refreshKnobs(),this.stage.invalidate(),this._emit(`state`,e),this._emit(`out`,e),this._emit(`progress`),!0)}grab(e,t,{vertex:n}={}){if(e.state!==`loose`)return-1;let r=-1,i=1/0;for(let n=0;n<e.body.n;n++){if(e.body.pin[n]&&n!==e.held)continue;let a=e.node(n,lp).distanceTo(t);a<i&&(i=a,r=n)}if(r<0)return-1;let a=null,o=1/0;for(let n of e.freeEnds){let r=e.node(n.node,lp).distanceTo(t);r<o&&(o=r,a=n)}a&&o<=Math.max(tp,2*i)&&(r=a.node),e.held>=0&&e.held!==r&&!this._isAttachedNode(e,e.held)&&e.body.unpin(e.held),e.held=r,e.body.setPinned(r,e.node(r,lp)),e.body.gravity=!0,e.body.held=!0;let s=e.ends.find(e=>e.node===r),c=e.kind.heads;return this._hold(e,s?s.headIndex:n!=null&&c.vertexHead[n]>=0?c.vertexHead[n]:c.nodeHead[r]),r}_isAttachedNode(e,t){return e.ends.some(n=>n.node===t&&e.attached.has(n.index))}grabNode(e,t){if(e.state!==`loose`||this._isAttachedNode(e,t))return;e.held>=0&&e.held!==t&&!this._isAttachedNode(e,e.held)&&e.body.unpin(e.held),e.held=t,e.body.setPinned(t,e.node(t,lp)),e.body.gravity=!0,e.body.held=!0;let n=e.ends.find(e=>e.node===t);this._hold(e,n?n.headIndex:e.kind.heads.nodeHead[t])}_hold(e,t){e.heldHead=t,this._paintHead(e),this._emit(`hold`,e)}_paintHead(e){if(!e.dynamic||e._painted===e.heldHead)return;let t=e.dynamic.getAttribute(`color`),n=t.array;if(n.set(e.geometry.getAttribute(`color`).array),e.heldHead>=0){let{vertexHead:t}=e.kind.heads;for(let r=0;r<t.length;r++)t[r]===e.heldHead&&(n[3*r]+=(sp.r-n[3*r])*cp,n[3*r+1]+=(sp.g-n[3*r+1])*cp,n[3*r+2]+=(sp.b-n[3*r+2])*cp)}t.needsUpdate=!0,e._painted=e.heldHead,this.stage.invalidate()}tapPlace(e,t){if(e.state!==`placed`){if(e.state===`tray`)this.toWorld(e,t);else{let n=e.heldEnd??e.freeEnds[0];if(!n)return;this.grabNode(e,n.node),e.body.movePinned(n.node,t)}this.drop(e)}}dropPoint(e,t){let n=this.stage.rayFromClient(e,t);return this.surfacePoint(n)??this.stage.dropPoint(e,t)}positionOf(e,t=new T){let n=e.mesh.geometry;return n.boundingSphere||n.computeBoundingSphere(),t.copy(n.boundingSphere.center).add(e.mesh.position)}beginDrag(e){this.dragging=e,this._announceFit(e)}endDrag(e){this.dragging===e&&(this.dragging=null,e.state===`loose`&&this._announceFit(e))}moveTo(e,t){e.state!==`loose`||e.held<0||(e.body.movePinned(e.held,t),this.stage.invalidate(),this._announceFit(e))}drop(e){if(e.state!==`loose`)return!1;let t=e.heldEnd,n=!!t&&this.endFit(e,t).near,r=t?e.node(t.node,new T):null;return n&&this._attach(e,t.index),e.state===`loose`&&this._release(e),t&&!n&&this._emit(`miss`,e,r),n}letGo(e){e.state===`loose`&&this._release(e),this._announceFit(e)}_release(e){e.held>=0&&!this._isAttachedNode(e,e.held)&&e.body.unpin(e.held),e.held=-1,e.body.gravity=e.attached.size>0,e.body.alignment=e.attached.size>0?this._alignHung:this._alignFree,e.body.held=!1,e.body.wake(),e.heldHead>=0&&this._hold(e,-1)}_attach(e,t,{quiet:n=!1}={}){if(e.attached.has(t))return;e.attached.add(t);let r=e.ends[t].node;e.body.setPinned(r,e.target(t,lp)),e.body.alignment=this._alignHung,e.held===r&&(e.held=-1),this._refreshSites(),this._refreshKnobs(),n||(this._emit(`attach`,e,e.ends[t]),this._emit(`state`,e)),e.attached.size===e.ends.length&&this.place(e,{animate:!n})}reach(e){let t=this.reachMode;return R.clamp(t.k*e.radius,t.min,t.max)}endFit(e,t){let n=this.reach(e),r=e.node(t.node,lp).sub(e.target(t.index,up)),i=this.mode.depth;if(!i)return{near:r.length()<=n};let a=r.dot(this.stage.viewDirection(dp));return{near:Math.sqrt(Math.max(0,r.lengthSq()-a*a))<=n&&Math.abs(a)<=Math.max(i.min*.5,i.k*n)}}fit(e){if(e.state!==`loose`)return{near:!1,wrongSide:!1,end:null};let t=e.heldEnd;return{near:!!t&&this.endFit(e,t).near,wrongSide:!1,end:t??e.freeEnds[0]??null}}_announceFit(e){let t=this.fit(e);if(this.selected===e){let e=t.near&&this.mode.feedback?Z.fit:Z.brass;this.stage.materials.outline.uniforms.uColor.value.set(e),this.stage.invalidate()}this._emit(`fit`,e,t)}_refreshOutline(){let e=this.selected;e&&e.state!==`tray`?this.stage.setOutline(e.mesh,Z.brass):this.stage.setOutline(null)}place(e,{animate:t=!0}={}){if(e.state===`placed`)return;let{stage:n}=this;this.dragging===e&&(this.dragging=null),this.hinted===e&&this._endHint();let r=()=>{e._cancelPlace=null,e.state===`placed`&&(e.mesh.geometry=e.geometry,e.dynamic?.dispose(),e.dynamic=null,e.body=null,e.skinner=null,n.invalidate())};if(e.heldHead>=0&&this._hold(e,-1),e.state=`placed`,e.held=-1,e.mesh.material=this._placedMaterial(e),t&&e.body&&!n.reducedMotion){let t=Float32Array.from(e.body.x),{body:i,skinner:a}=e;for(let e=0;e<i.n;e++)i.pin[e]=1;e._cancelPlace=n.tween(Zf,n=>{let r=Xf(n);for(let n=0;n<t.length;n++)i.x[n]=t[n]+(e.restNodes[n]-t[n])*r;a.apply(i.x,e.dynamic,e.home)},r)}else r();this.layer.add(e.mesh),this.selected===e&&this.select(null),this._refreshOutline(),this._refreshSites(),this._refreshKnobs(),n.invalidate(),this._emit(`state`,e),this._emit(`set`,e),this._emit(`progress`),this.complete&&this._emit(`complete`)}_tick(e){if(this.posing)return!1;let t=!1;for(let n of this.items)n.state===`loose`&&n.body&&n.body.update(e)&&(n.skinner.apply(n.body.x,n.dynamic,n.home),t=!0,n===this.selected&&!this.dragging&&this._announceFit(n));return t&&this._refreshKnobs(),t}_refreshKnobs(){let e=this._knobEnds;e.length=0;for(let t of this.items)if(t.state===`loose`&&t.body&&!this.posing)for(let n of t.freeEnds)e.length<$f&&e.push({m:t,e:n});for(let t=0;t<e.length;t++){let{m:n,e:r}=e[t];n.node(r.node,lp);let i=ep/this.stage.pixelsPerMetre(lp);this._knobs.setMatrixAt(t,fp.makeScale(i,i,i).setPosition(lp)),this._rings.setMatrixAt(t,fp.makeScale(1.5*i,1.5*i,1.5*i).setPosition(lp)),this._knobs.setColorAt(t,this._endColor(n,r))}this._knobs.count=this._rings.count=e.length,this._knobs.instanceMatrix.needsUpdate=this._rings.instanceMatrix.needsUpdate=!0,this._knobs.instanceColor.needsUpdate=!0,this.stage.invalidate()}knobAt(e,t,n=22){let r=null,i=n;for(let{m:n,e:a}of this._knobEnds){let o=n.node(a.node,new T),s=this.stage.project(o);if(!s.visible)continue;let c=Math.hypot(s.x-e,s.y-t)-(n===this.selected?3:0);c<i&&(i=c,r={item:n,node:a.node,point:o})}return r}surfacePoint(e,t=new T){this.stage.raycaster.ray.copy(e),this.stage.raycaster.firstHitOnly=!0;let n=this.stage.raycaster.intersectObjects(this._boneMeshes,!1)[0];return this.stage.raycaster.firstHitOnly=!1,n?t.copy(n.point).addScaledVector(e.direction,-.003):null}muscleAt(e){let t=this.items.filter(e=>e.state===`placed`).map(e=>e.mesh);this.stage.raycaster.ray.copy(e);let n=this.stage.raycaster.intersectObjects(t,!1)[0];return n?n.object.userData.item:null}_refreshSites(){let e=this.sites.uniforms,t=this.selected,n=0;if(t&&t.state!==`placed`&&(this.reachMode.sites||this.hinted===t)){let r=this.hinted===t&&t.heldEnd?[t.heldEnd]:t.freeEnds;for(let t of r)for(let r of t.site.spheres){if(n>=Qf)break;e.uSites.value[n].set(r[0],r[1],r[2],r[3]),e.uKinds.value[n]=t.role===`insertion`?2:1,n++}}e.uCount.value=n,this.stage.invalidate()}hintSpot(e){let t=e.heldEnd??e.freeEnds[0];return t?{position:new T().fromArray(t.site.anchor),radius:Math.max(.012,Cp(t.site.spheres))}:null}showHint(e){if(e.state===`placed`)return;let{stage:t}=this;this._endHint(),this.hints+=1,this.hinted=e;let n=this._ghost;n.geometry=e.geometry,n.position.copy(e.home),this.layer.add(n),this._refreshSites(),this._cancelHint=t.tween(ji,e=>{n.material.opacity=.12+.28*(.5-.5*Math.cos(e*Math.PI*8)),this._pulseSites(.5-.5*Math.cos(e*Math.PI*8))},()=>{this._cancelHint=null,this._endHint()},{hold:!0});let r=this.hintSpot(e);if(r){let{rig:e}=t,n=t.project(r.position),i=Math.min(e.height*Math.max(r.radius,.03)/(80*e.tanHalfFov),e.fitDistance());(!n.visible||r.radius*t.pixelsPerMetre(r.position)<18)&&e.flyTo({target:r.position,dist:i})}this._emit(`hint`,e)}_endHint(){this._cancelHint?.(),this._cancelHint=null,this._ghost.removeFromParent(),this._pulseSites(0),this.hinted&&(this.hinted=null,this._refreshSites(),this._emit(`hintend`)),this.stage.invalidate()}};function vp(e){let t=new U(Z.muscle),n=new U(Z.tendon);for(let r of e){let e=r.geometry.getAttribute(`tendon`),i=new Float32Array(e.count*3),a=new U;for(let r=0;r<e.count;r++)a.copy(t).lerp(n,e.getX(r)),i.set([a.r,a.g,a.b],3*r);r.geometry.setAttribute(`color`,new Ye(i,3))}}function yp(e){if(e.core)return e.core;let{nodes:t,parent:n,nodeR:r,ends:i}=e.meta,a=n.length,o=Float32Array.from(r).sort()[Math.min(a-1,Math.floor(.8*a))],s=Math.min(.22*o,.0022),c=Math.min(.42*o,.0042),l=(e,n)=>Math.hypot(t[e][0]-t[n][0],t[e][1]-t[n][1],t[e][2]-t[n][2]),u=Array.from({length:a},()=>[]);n.forEach((e,t)=>{e>=0&&(u[t].push(e),u[e].push(t))});let d=new Float64Array(a).fill(1/0);for(let e of i)d[e.node]=0;for(let e=0,t=!0;t&&e<a;e++){t=!1;for(let e=0;e<a;e++)for(let n of u[e]){let r=d[e]+l(e,n);r<d[n]-1e-12&&(d[n]=r,t=!0)}}let f=0;for(let e of d)e<1/0&&(f=Math.max(f,e));let p=R.clamp(.35*f,.008,.05);return e.core=Float32Array.from({length:a},(e,t)=>(1-R.clamp((c-r[t])/Math.max(c-s,1e-6),0,1))*R.smoothstep(Math.min(d[t],p),0,p)),e.core}function bp(e){if(e.heads)return e.heads;let{meta:t}=e,n=Ui(t.id)?.heads??[],r=n.map(e=>e.name);for(let e of t.ends)e.head&&!r.includes(e.head)&&r.push(e.head);let i=t.parent.length,a=Array.from({length:i},()=>[]);t.parent.forEach((e,t)=>{e>=0&&a[e].push(t)});let o=new Int8Array(t.nv).fill(-1);r.forEach((r,i)=>{let s=n.find(e=>e.name===r),c=t.ends.filter(e=>e.head===r),l=s?.part?[t.parts.indexOf(s.part)].filter(e=>e>=0):[...new Set(c.map(e=>e.part).filter(e=>e!=null))];if(l.length){for(let n=0;n<t.nv;n++)l.includes(e.part[n])&&(o[n]=i);return}let u=new Set;for(let e of c)for(let n=e.node;n>=0&&a[n].length<=1;n=t.parent[n])u.add(n);for(let n=0;n<t.nv;n++)u.has(e.skin[4*n])&&(o[n]=i)});let s=Array.from({length:i},()=>new Map);for(let n=0;n<t.nv;n++){if(o[n]<0)continue;let t=e.skin[4*n];s[t].set(o[n],(s[t].get(o[n])??0)+1)}return e.heads={names:r,vertexHead:o,nodeHead:Int8Array.from(s,e=>{let t=-1,n=0;for(let[r,i]of e)i>n&&(n=i,t=r);return t})},e.heads}function xp(e){let t=e.getAttribute(`position`),n=Math.max(1,Math.floor(t.count/240)),r=[];for(let e=0;e<t.count;e+=n)r.push(new T().fromBufferAttribute(t,e));let i=0;for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++)i=Math.max(i,r[e].distanceToSquared(r[t]));return Math.sqrt(i)}function Sp(e,t){let n=new H().setFromAxisAngle(new T(0,1,0),-Math.atan2(t.x,t.z)),r=e.geometry.getAttribute(`position`),i=[];for(let e=0;e<r.count;e++)i.push(new T().fromBufferAttribute(r,e).applyQuaternion(n));let a=0,o=0;for(let e of i)a+=e.x,o+=e.y;a/=i.length,o/=i.length;let s=0,c=0,l=0;for(let e of i){let t=e.x-a,n=e.y-o;s+=t*t,c+=n*n,l+=t*n}let u=Math.hypot(s-c,2*l),d=(s+c+u)/2,f=Math.max((s+c-u)/2,1e-12),p=0;if(d/f>2.5){let e=.5*Math.atan2(2*l,s-c),t=[Math.PI/4,-Math.PI/4].map(t=>{let n=t-e;for(;n>Math.PI/2;)n-=Math.PI;for(;n<=-Math.PI/2;)n+=Math.PI;return n});p=Math.abs(t[0])<=Math.abs(t[1])?t[0]:t[1]}let m=new H().setFromAxisAngle(new T(0,0,1),p).multiply(n),h=Math.cos(p),g=Math.sin(p),_=1/0,v=-1/0,y=1/0,b=-1/0;for(let e of i){let t=h*e.x-g*e.y,n=g*e.x+h*e.y;_=Math.min(_,t),v=Math.max(v,t),y=Math.min(y,n),b=Math.max(b,n)}return{pose:m,portrait:{half:Math.max(v-_,b-y)/2,cx:(_+v)/2,cy:(y+b)/2}}}function Cp(e){if(!e.length)return .01;let t=e.reduce((e,t)=>e.add(new T(t[0],t[1],t[2])),new T).multiplyScalar(1/e.length);return Math.max(...e.map(e=>t.distanceTo(new T(e[0],e[1],e[2]))+e[3]))}function wp(){let e={uSites:{value:Array.from({length:Qf},()=>new D)},uKinds:{value:new Float32Array(Qf)},uCount:{value:0},uPulse:{value:0},uOrigin:{value:new U(Z.origin)},uInsertion:{value:new U(Z.insertion)}},t=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSiteWorld;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vSiteWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSiteWorld;
uniform vec4 uSites[${Qf}];
uniform float uKinds[${Qf}];
uniform int uCount;
uniform float uPulse;
uniform vec3 uOrigin;
uniform vec3 uInsertion;`).replace(`#include <color_fragment>`,`#include <color_fragment>
for (int i = 0; i < ${Qf}; i++) {
  if (i >= uCount) break;
  float d = distance(vSiteWorld, uSites[i].xyz);
  float inside = 1.0 - smoothstep(uSites[i].w * 0.72, uSites[i].w, d);
  vec3 tint = uKinds[i] > 1.5 ? uInsertion : uOrigin;
  diffuseColor.rgb = mix(diffuseColor.rgb, tint, inside * (0.72 + 0.28 * uPulse));
}`)},n=new z({color:Z.bone,roughness:.78,metalness:0}),r=Gf(n,`muscle-sites`,{shader:t});return n.onBeforeCompile=t,n.customProgramCacheKey=()=>`muscle-sites`,n.uniforms=r.uniforms=e,[n,r]}var Tp=`(min-width: 900px) and (min-height: 620px)`,Ep=class{constructor(e,t){this.app=e,this.els=t,this.card=null,t.about.open=window.matchMedia(Tp).matches,t.close.addEventListener(`click`,()=>e.game.closeNote?.()),t.prev.addEventListener(`click`,()=>this.card?.prev?.go()),t.next.addEventListener(`click`,()=>this.card?.next?.go()),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&this.card&&!t.defaultPrevented&&e.game.closeNote?.()}),e.onGame(`note`,e=>this.render(e)),e.onGame(`select`,t=>{t&&e.game.closeNote?.()})}render(e){let{els:t}=this;if(this.card=e,t.root.hidden=!e,this.app.inspector?.render(),e){t.kind.textContent=e.kind,t.summary.textContent=e.kind.startsWith(`Dermatome`)?`About this dermatome`:`About this site`,t.title.textContent=e.title,t.sub.textContent=e.sub,t.text.textContent=e.about,t.facts.replaceChildren(...e.facts.map(([e,t])=>{let n=document.createElement(`section`);n.dataset.fact=e.toLowerCase();let r=document.createElement(`h3`);r.className=`about-heads-title`,r.textContent=e;let i=document.createElement(`ul`);for(let{text:e}of t){let t=document.createElement(`li`);t.textContent=e,i.append(t)}return n.append(r,i),n})),t.foot.hidden=!e.foot,t.foot.textContent=e.foot??``,t.link.href=e.url,t.link.title=`${e.linkTitle} (Wikipedia)`,t.link.setAttribute(`aria-label`,`Read more on Wikipedia: ${e.linkTitle} (opens in a new tab)`);for(let[n,r,i]of[[t.prev,e.prev,`before`],[t.next,e.next,`after`]])n.hidden=!r,r&&(n.textContent=i===`before`?`‹ ${r.text}`:`${r.text} ›`,n.setAttribute(`aria-label`,r.label),n.title=r.label);t.root.setAttribute(`aria-label`,`${e.kind}: ${e.title}`),t.plate.scrollTop=0}}};async function Dp(e,t){let{header:n,payload:r}=await Ne(e,`ORGN`,t);return{header:n,kinds:n.organs.map(e=>{let t=Ke(r,e,n.qbits),i=e.off+e.nbytes;return{meta:e,geometry:t,skin:r.slice(i,i+e.nv*4),part:r.slice(i+e.nv*4,i+e.nv*5)}}),cartilages:n.cartilages.map(e=>({meta:e,geometry:Ke(r,e,n.qbits)}))}}var Op=6e3,kp=.016,Ap={sa:.085,pa:.07,sv:.04,pv:.05,po:.035,lymph:.016,csf:.012,motor:.11,sensory:.09,autonomic:.05,sen:.1},jp={sa:16739159,pa:6989567,sv:6984959,pv:16739159,po:12293119,lymph:16053404,csf:13825023,motor:16757575,sensory:9430783,autonomic:14067967,sen:16773577},Mp={motor:[`motor`],sensory:[`sensory`],mixed:[`motor`,`sensory`],autonomic:[`autonomic`],sen:[`sen`]},Np=8,Pp=new e,Fp=new T,Ip=new U;function Lp(e,t,n){let r=t=>{let n=[];for(let r=t,i=0;r>=0&&i<4096;r=e[r],i++)n.push(r);return n},i=r(t),a=r(n),o=new Map(a.map((e,t)=>[e,t])),s=i.findIndex(e=>o.has(e));return s<0?i:[...i.slice(0,s+1),...a.slice(0,o.get(i[s])).reverse()]}function Rp(e,t,n){let r=e.parent.length,i=Array.from({length:r},()=>[]);e.parent.forEach((e,t)=>{e>=0&&(i[t].push(e),i[e].push(t))});let a=t=>Fp.set(e.restNodes[3*t],e.restNodes[3*t+1],e.restNodes[3*t+2]);if(n){let n=t;for(let t=0;t<r;t++)e.restNodes[3*t+1]>e.restNodes[3*n+1]&&(n=t);return n}let o=new Float64Array(r).fill(1/0);o[t]=0;let s=[t];for(let e=0;e<s.length;e++){let t=s[e],n=a(t).clone();for(let e of i[t])o[e]===1/0&&(o[e]=o[t]+n.distanceTo(a(e)),s.push(e))}let c=t;for(let e=0;e<r;e++)o[e]!==1/0&&o[e]>o[c]&&(c=e);return c}function zp(e){let t=e;for(let e=0;e<2&&t.length>2;e++){let e=[t[0]];for(let n=0;n<t.length-1;n++)e.push(t[n].clone().lerp(t[n+1],.25),t[n].clone().lerp(t[n+1],.75));e.push(t[t.length-1]),t=e}return t}var Bp=class{constructor(e){this.game=e,this.running=!1,this._t=0,this._paths=[];let t=new k(1,1);this.mesh=new at(t,new Je({transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),Op),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.mesh.setColorAt(0,Ip.set(16777215)),e.layer.add(this.mesh),this._stopTick=e.stage.onTick(e=>this._tick(e))}get available(){return this.game.items.some(e=>this._kindOf(e))}_kindOf(e){let t=e.kind.meta;return t.signal?t.signal:t.fluid?t.fluid:t.circ&&t.circ!==`heart`&&t.flow?t.circ:null}toggle(){this.running?this.stop():this.start()}start(){this.running=!0,this.rebuild(),this.game._repaint()}stop(){this.running=!1,this.mesh.count=0,this.game._repaint(),this.game.stage.invalidate()}dispose(){this._stopTick(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}rebuild(){let e=[];for(let t of this.game.items){if(t.state!==`placed`)continue;let n=this._kindOf(t);if(!n)continue;let r=t.kind.meta,i=e=>new T(t.restNodes[3*e],t.restNodes[3*e+1],t.restNodes[3*e+2]);if(r.signal){this._signalPaths(t,i,e);continue}let a;if(r.drains!=null){let e=this._drainTarget(t);if(!e)continue;let n=t.home.clone();a=[n,n.clone().lerp(e,.5).add(new T(0,.004,0)),e]}else{let e=t.ends[0]?.node??0,n=t.ends.length>1&&!r.flowTo?t.ends[1].node:Rp(t,e,r.flowTo===`top`);if(e===n)continue;a=Lp(t.parent,e,n).map(i),(r.flow??1)<0&&a.reverse()}a=zp(a);let o=[0];for(let e=1;e<a.length;e++)o.push(o[e-1]+a[e].distanceTo(a[e-1]));let s=o[o.length-1];if(s<.004)continue;let c=r.nodeR?.length?r.nodeR.reduce((e,t)=>e+t,0)/r.nodeR.length:.004;e.push({kind:n,id:t.id,pts:a,cum:o,length:s,speed:Ap[n]??.04,color:jp[n]??16777215,size:R.clamp(c*.42,9e-4,n===`csf`?.0026:.0034),count:Math.max(1,Math.round(s/(n===`csf`||n===`lymph`?kp*.75:kp)))})}let t=e.reduce((e,t)=>e+t.count,0);if(t>Op){let n=Op/t;for(let t of e)t.count=Math.max(1,Math.floor(t.count*n));t=e.reduce((e,t)=>e+t.count,0)}let n=0;for(let t of e){t.first=n;for(let e=0;e<t.count&&n<Op;e++,n++)this.mesh.setColorAt(n,Ip.set(t.color))}this.mesh.count=n,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this._paths=e,this._place()}_signalPaths(e,t,n){let r=e.parent.length,i=Array.from({length:r},()=>[]);e.parent.forEach((e,t)=>{e>=0&&(i[t].push(e),i[e].push(t))});let a=e.ends[0]?.node??0,o=new Float64Array(r).fill(1/0);o[a]=0;let s=[a];for(let e=0;e<s.length;e++){let n=s[e];for(let e of i[n])o[e]===1/0&&(o[e]=o[n]+t(n).distanceTo(t(e)),s.push(e))}let c=[];for(let e=0;e<r;e++)e!==a&&i[e].length===1&&o[e]!==1/0&&c.push(e);c.length||(c=[Rp(e,a,!1)]),c=c.sort((e,t)=>o[t]-o[e]).slice(0,Np);let l=Mp[e.kind.meta.signal]??[`motor`],u=R.clamp((e.kind.meta.nodeR?.[0]??.001)*.9,.0012,.0024);for(let r of c){if(r===a)continue;let i=zp(Lp(e.parent,a,r).map(t));for(let t of l){let r=t===`sensory`?[...i].reverse():i,a=[0];for(let e=1;e<r.length;e++)a.push(a[e-1]+r[e].distanceTo(r[e-1]));let o=a[a.length-1];o<.004||n.push({kind:t,id:e.id,pts:r,cum:a,length:o,speed:Ap[t],color:jp[t],size:u,count:Math.max(1,Math.round(o/(kp*(l.length>1?1.6:1.1))))})}}}_drainTarget(e){let t=e.ends[0],n=e.kind.meta.drains;if(n){let t=this.game.byId.get(e.side===`M`?n:`${n}_${e.side}`)??this.game.byId.get(n)??this.game.byId.get(`${n}_R`);if(t?.state===`placed`)return t.home.clone()}return t?new T().fromArray(t.site.anchor):null}_place(){let e=this._t;for(let t of this._paths)for(let n=0;n<t.count;n++){let r=t.first+n;if(r>=Op)break;let i=(n/t.count*t.length+e*t.speed)%t.length,a=1;for(;a<t.cum.length-1&&t.cum[a]<i;)a++;let o=t.cum[a]-t.cum[a-1]||1;Fp.copy(t.pts[a-1]).lerp(t.pts[a],(i-t.cum[a-1])/o);let s=Math.min(i,t.length-i)/Math.min(.01,t.length/4),c=t.size*Math.min(1,Math.max(.15,s));Pp.makeScale(c,c,c).setPosition(Fp),this.mesh.setMatrixAt(r,Pp)}this.mesh.instanceMatrix.needsUpdate=!0}_tick(e){return!this.running||!this.game.layer.visible?!1:(this._t+=Math.min(e,.1),this._place(),!0)}},Vp=.06,Hp=.035,Up=8,Wp=.32,Gp=3.5,Kp=.95,qp=2.5,Jp=.07,Yp=.6,Xp=new T,Zp=new T,Qp=new e,$p=[3124891,14916141,10321635].map(e=>new U(e)),em=class extends gp{_coreOf(e){if(e.core)return e.core;let{nodes:t,parent:n,ends:r,firm:i}=e.meta,a=n.length,o=(e,n)=>Math.hypot(t[e][0]-t[n][0],t[e][1]-t[n][1],t[e][2]-t[n][2]),s=Array.from({length:a},()=>[]);n.forEach((e,t)=>{e>=0&&(s[t].push(e),s[e].push(t))});let c=new Float64Array(a).fill(1/0);for(let e of r)c[e.node]=0;for(let e=0,t=!0;t&&e<a;e++){t=!1;for(let e=0;e<a;e++)for(let n of s[e]){let r=c[e]+o(e,n);r<c[n]-1e-12&&(c[n]=r,t=!0)}}let l=.55+.45*i;return e.core=Float32Array.from({length:a},(e,t)=>l*(.7+.3*R.smoothstep(Math.min(c[t],.015),0,.015))),e.core}_headsOf(e){return e.heads??(e.heads={names:[],vertexHead:new Int8Array(e.meta.nv).fill(-1),nodeHead:new Int8Array(e.meta.parent.length).fill(-1)}),e.heads}_outward(){let e=this.home.x>.004?1:-1;switch(this.kind.meta.view){case`side`:return new T(e,0,0);case`medial`:return new T(-e,0,0);case`back`:return new T(0,0,-1);default:return new T(0,0,1)}}},tm=class extends _p{constructor(e,t,n,r){super(e,t,n,r);let i=new k(1,3),a=e=>new Je({transparent:!0,opacity:e,depthTest:!1,depthWrite:!1,toneMapped:!1});this._halos=new at(i,a(Wp),Up),this._dots=new at(i,a(Kp),Up),this._halos.renderOrder=15,this._dots.renderOrder=16;for(let e of[this._halos,this._dots])e.setColorAt(0,$p[0]),e.count=0,e.frustumCulled=!1,this.layer.add(e);this._spots=[],this.lining=!1,this._own={},this._flow=null,this.on(`progress`,()=>{this._flow?.running&&this._flow.rebuild()}),this.on(`deal`,()=>{this._flow?.running&&this._flow.rebuild()})}get noun(){return`organ`}get nouns(){return`organs`}get connects(){return!0}dispose(){this._flow?.dispose(),super.dispose();for(let e of[this._halos,this._dots])e.material.dispose(),e.dispose();this._halos.geometry.dispose();for(let e of Object.values(this._own))e.dispose()}info(e){let t=Yi(e.meta.kind),n=e.kind?.meta.lining??this.kindMeta(e.meta.kind)?.lining;return t&&n&&(t.facts=[[`Lining`,[{label:`Mucous membrane:`,text:n}]]]),t}kindMeta(e){return this._kinds??(this._kinds=new Map(this.items.map(e=>[e.kind.meta.id,e.kind.meta]))),this._kinds.get(e)??null}_material(e,t){var n;return(n=this._own)[e]??(n[e]=t())}get flow(){return this._flow===null&&(this._flow=new Bp(this)),this._flow.available?this._flow:null}_placedMaterial(e){let{materials:t}=this.stage,n=e.kind.meta;return this.ghosted?t.muscleClear:this.lining?n.lining?this._material(`mucosa`,()=>Kf(t.muscle,`mucosa`,Z.mucosa,.62)):t.muscleClear:this.clear.has(e.id)?t.muscleClear:this._flow?.running&&this._flow._kindOf(e)?this._material(`flowing`,()=>Gf(t.muscle,`flowing`,{face:.3,edge:.75})):n.glass?this._material(`fluid`,()=>Gf(t.muscle,`fluid`,{face:.34,edge:.7})):t.muscle}setLining(e){this.lining=!!e,this._repaint(),this._emit(`clear`)}get extraToggles(){let e=[];return this.items.some(e=>e.kind.meta.lining)&&e.push({kind:`lining`,text:`Linings`}),this.flow&&e.push({kind:`flow`,text:this.flowText??`Flow`}),e}toggleExtra(e){e===`lining`&&this.setLining(!this.lining),e===`flow`&&(this.flow?.toggle(),this._emit(`clear`))}extraToggled(e){return e===`lining`?this.lining:e===`flow`&&!!this._flow?.running}extraLabel(e){return e===`lining`?this.lining?`Show every organ as it is`:`Show the mucous membranes: the organs lined by one`:e===`flow`?this.flowLabel??(this._flow?.running?`Stop the flow`:`Show the flow of ${this.fluidName} through what is in place`):e}get fluidName(){return`cerebrospinal fluid`}_layerOf(e){return e.layers.organs}_makeItem(e,t){return new em(e,t,this.stage.materials)}_boneMaterials(){return[new z({color:Z.bone,roughness:.78,metalness:0}),nm()]}get _bonesClearByDefault(){return!0}get _collides(){return!1}get _alignFree(){return Vp}get _alignHung(){return Hp}_endColor(e,t){return $p[t.index%$p.length]}_pulseSites(e){this._halos&&(this._halos.material.opacity=Wp+.4*e)}deal(e,{placed:t=[],attached:n={},hints:r=0}={}){super.deal(e,{placed:[...t,...Object.keys(n)],hints:r})}drop(e){let t=super.drop(e);return this._joinResting(e),t}_tick(e){let t=super._tick(e);if(t)for(let e of this.items)e.state===`loose`&&e.attached.size&&this.dragging!==e&&this._joinResting(e);return t}_joinResting(e){if(e.state!==`loose`||!e.body||!e.attached.size||this.dragging===e||e.held>=0)return;let t=this.reach(e);for(let n of[...e.freeEnds]){if(e.state!==`loose`)break;e.node(n.node,Xp).distanceTo(e.target(n.index,Zp))<=t&&this._attach(e,n.index)}}_colorise(e){let t=new U;for(let n of e){t.set(n.meta.color);let e=n.geometry.getAttribute(`position`).count,r=new Float32Array(e*3);for(let n=0;n<e;n++)r.set([t.r,t.g,t.b],3*n);n.geometry.setAttribute(`color`,new Ye(r,3))}}surfacePoint(e,t=new T){let n=this.dragging??this.selected,r=n?.state===`loose`?n.heldEnd:null;if(r){let i=n.target(r.index,Xp),a=Zp.copy(i).sub(e.origin).dot(e.direction);if(t.copy(e.origin).addScaledVector(e.direction,a),a>0&&t.distanceTo(i)<=qp*this.reach(n))return t}return this._offSpot(e,t)}_offSpot(e,t){let n=this.stage.bodyHits(e);if(!n.length)return null;let r=n[0];if(r.leaving)return t.copy(e.origin).lerp(r.point,.5);let i=n.find((e,t)=>t>0&&e.leaving);return i?t.copy(r.point).lerp(i.point,.5):null}_refreshSites(){if(!this._halos)return;let e=this.selected,t=this._spots;if(t.length=0,e&&e.state!==`placed`&&(this.reachMode.sites||this.hinted===e)){let n=this.hinted===e&&e.heldEnd?[e.heldEnd]:e.freeEnds;for(let r of n)t.length<Up&&t.push({s:r.site.spheres[0],color:this._endColor(e,r)})}this._placeSpots()}_placeSpots(){let{_halos:e,_dots:t,_spots:n}=this;n.forEach(({s:n,color:r},i)=>{let a=R.clamp(n[3]*.6,.005,.012);e.setMatrixAt(i,Qp.makeScale(a,a,a).setPosition(n[0],n[1],n[2]));let o=Gp/this.stage.pixelsPerMetre(Xp.set(n[0],n[1],n[2]));t.setMatrixAt(i,Qp.makeScale(o,o,o).setPosition(n[0],n[1],n[2])),e.setColorAt(i,r),t.setColorAt(i,r)});for(let r of[e,t])r.count=n.length,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0);this.stage.invalidate()}_refreshKnobs(){super._refreshKnobs(),this._spots?.length&&this._placeSpots()}};function nm(){let e=new z({color:Z.bone,roughness:.7,metalness:0,transparent:!0,depthWrite:!1});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
float xrayFacing = abs(dot(normalize(normal), normalize(vViewPosition)));
diffuseColor.a = ${Jp.toFixed(3)} + ${Yp.toFixed(3)} * pow(1.0 - xrayFacing, 2.0);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`organ-xray`,e}var rm=[`muscles`,`organs`,`fascia`,`vessels`,`nerves`,`lymph`],im=class{constructor(e){this.stage=e,this.group=new u,this.group.visible=!1,e.scene.add(this.group),this.material=am(),this.behind=am({behind:!0}),this.sex=null,this.failed=!1}get shown(){return this.group.visible}build(e,t){this.clear();for(let n of rm){let r=new V(om(K(e[n].kinds,t),n===`muscles`),this.material);r.name=n,r.userData.out=new Set,this.group.add(r)}this.sex=t}show(e,{except:t=null,behind:n=!1}={}){for(let e of this.group.children)e.visible=e.name!==t,e.material=n?this.behind:this.material,e.renderOrder=n?-10:0;this.group.visible=!!e,this.stage.invalidate()}setOut(e,t){var n;let r=this.group.children.find(t=>t.name===e);if(!r)return;let{runs:i}=r.geometry.userData,a=r.userData.out,o=new Set([...t].filter(e=>i.has(e)));if(o.size===a.size&&[...o].every(e=>a.has(e)))return;let s=r.geometry.getIndex(),c=(n=r.userData).whole??(n.whole=s.array.slice());for(let e of a){if(o.has(e))continue;let[t,n]=i.get(e);s.array.set(c.subarray(t,t+n),t),s.addUpdateRange(t,n)}for(let e of o){if(a.has(e))continue;let[t,n]=i.get(e);s.array.fill(0,t,t+n),s.addUpdateRange(t,n)}s.needsUpdate=!0,r.userData.out=o,this.stage.invalidate()}clear(){for(let e of this.group.children)e.geometry.dispose();this.group.clear(),this.sex=null,this.failed=!1}};function am({behind:e=!1}={}){return new xe({...e?{transparent:!1,blending:5,blendSrc:204,blendDst:205}:{transparent:!0},depthWrite:!1,vertexColors:!0,vertexShader:`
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
      }`})}function om(e,t){let n=0,r=0;for(let{meta:t,geometry:i}of e){let e=t.midline?1:2;n+=e*i.getAttribute(`position`).count,r+=e*i.getIndex().count}let i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint8Array(n*3),s=new Uint32Array(r),c=new U(Z.muscle),l=new U(Z.tendon),u=new U,d=new Map,f=0,p=0;for(let{meta:n,geometry:r}of e){let e=r.getAttribute(`position`).array,m=r.getAttribute(`normal`).array,h=t?r.getAttribute(`tendon`).array:null,g=r.getIndex().array,_=e.length/3;t||u.set(n.color);for(let r of n.midline?[1]:[1,-1]){d.set(n.midline?n.id:`${n.id}_${r===1?`R`:`L`}`,[p,g.length]);for(let s=0;s<_;s++){let d=3*(f+s);i[d]=r*(e[3*s]+n.c[0]),i[d+1]=e[3*s+1]+n.c[1],i[d+2]=e[3*s+2]+n.c[2],a[d]=r*m[3*s],a[d+1]=m[3*s+1],a[d+2]=m[3*s+2],t&&u.copy(c).lerp(l,h[s]),o[d]=Math.round(u.r*255),o[d+1]=Math.round(u.g*255),o[d+2]=Math.round(u.b*255)}for(let e=0;e<g.length;e+=3)s[p++]=f+g[e],s[p++]=f+g[r===1?e+1:e+2],s[p++]=f+g[r===1?e+2:e+1];f+=_}}let m=new he;return m.setAttribute(`position`,new Ye(i,3)),m.setAttribute(`normal`,new Ye(a,3)),m.setAttribute(`color`,new Ye(o,3,!0)),m.setIndex(new Ye(s,1)),m.computeBoundingSphere(),m.userData.runs=d,m}var sm=`https://en.wikipedia.org/wiki/`,cm={V1:`#f4a9c8`,V2:`#d9659b`,V3:`#f7cde0`,C2:`#a7bdf2`,C3:`#4a73c9`,C4:`#b9dcf7`,C5:`#2b5fa8`,C6:`#4cc3c9`,C7:`#1d6f86`,C8:`#b3b9f5`,T1:`#a4dca8`,T2:`#5bb36e`,T3:`#c8e9a9`,T4:`#3f9c5f`,T5:`#addf91`,T6:`#63bd85`,T7:`#d3eca0`,T8:`#4aa874`,T9:`#b9e49a`,T10:`#3a915c`,T11:`#cdeab4`,T12:`#6fbf8a`,L1:`#f8cf8a`,L2:`#e8913f`,L3:`#fbe0a6`,L4:`#d06f2c`,L5:`#f4b35f`,S1:`#bba0ea`,S2:`#8a66cf`,S3:`#d9c9f5`,"S4-S5":`#6a4bb3`},lm=new U(7305846);function um(e,t){if(!e)return null;let[n,r]=e.wiki.split(`#`),i=e=>e.replace(/_/g,` `);return{kind:t,title:e.name,sub:e.nerve,about:e.about,facts:(e.facts??[]).map(([e,t])=>[e,[{text:t}]]),url:sm+e.wiki,linkTitle:r?`${i(n)}: ${i(r)}`:i(n)}}var dm=class{constructor(e,t,n,r,i={},a=``){this.stage=e,this.names=n,this.words=i,this.why=a,this.picked=null;let o=e.body.geometry,s=o.attributes.position.count;if(this.ok=r.length===s,!this.ok){console.warn(`Dermatomes: ${r.length} labels for an outline of ${s} points; not shown`);return}this.codes=new Uint8Array(s);for(let e=0;e<s;e++)this.codes[e]=r.charCodeAt(e)-48;this.order=n.filter((e,t)=>e&&this.codes.includes(t)),this._base=new Float32Array(s*3);let c=new U;for(let e=0;e<s;e++)c.set(cm[n[this.codes[e]]]??`#888888`),c.toArray(this._base,e*3);let l=new he;l.setAttribute(`position`,o.attributes.position),l.setAttribute(`normal`,o.attributes.normal),l.setIndex(o.index),l.setAttribute(`color`,new Ye(this._base.slice(),3)),this.mesh=new V(l,new we({vertexColors:!0,transparent:!0,opacity:.92})),this.mesh.position.copy(e.body.position),this.mesh.renderOrder=6,this.mesh.visible=!1,this.mesh.name=`dermatomes`,t.add(this.mesh)}get shown(){return!!this.mesh?.visible}show(e){this.ok&&(this.mesh.visible=!!e,e||this.pick(null),this.stage.invalidate())}pick(e){if(!this.ok)return;this.picked=e;let t=e?this.names.indexOf(e):-1,n=this.mesh.geometry.attributes.color,r=n.array,i=new U;for(let e=0;e<this.codes.length;e++)i.fromArray(this._base,e*3),t>=0&&this.codes[e]!==t&&i.lerp(lm,.8),i.toArray(r,e*3);n.needsUpdate=!0,this.stage.invalidate()}labelAt(e,t){if(!this.shown)return null;let n=this.stage.bodyHits(this.stage.rayFromClient(e,t))[0];if(!n?.face)return null;let r=this.mesh.worldToLocal(n.point.clone()),i=this.mesh.geometry.attributes.position,a=null,o=1/0;for(let e of[n.face.a,n.face.b,n.face.c]){let t=r.distanceToSquared(new T().fromBufferAttribute(i,e));t<o&&(o=t,a=e)}return this.names[this.codes[a]]||null}facing(e){if(!this._facing){this._facing=new Map;let e=this.mesh.geometry.attributes.normal,t=this.names.map(()=>new T),n=this.names.map(()=>0),r=new T;for(let i=0;i<this.codes.length;i++)t[this.codes[i]].add(r.fromBufferAttribute(e,i)),n[this.codes[i]]+=1;this.names.forEach((e,r)=>{let i=t[r].divideScalar(Math.max(1,n[r]));e&&i.length()>.25&&this._facing.set(e,i.normalize())})}return this._facing.get(e)??null}note(e){let t=um(this.words[e],`Dermatome`);return t&&/^[CTLS]/.test(e)&&(t.foot=this.why),t}step(e,t){let n=this.order.indexOf(e);return this.order[(n+t+this.order.length)%this.order.length]}dispose(){if(!this.ok)return;this.mesh.removeFromParent();let{geometry:e}=this.mesh;e.deleteAttribute(`position`),e.deleteAttribute(`normal`),e.setIndex(null),e.dispose(),this.mesh.material.dispose()}};function fm(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.lineWidth=9,t.strokeStyle=`rgba(15, 42, 37, 0.85)`,t.beginPath(),t.arc(32,32,22,0,2*Math.PI),t.stroke(),t.lineWidth=5,t.strokeStyle=`#ffffff`,t.beginPath(),t.arc(32,32,22,0,2*Math.PI),t.stroke(),t.fillStyle=`rgba(15, 42, 37, 0.85)`,t.beginPath(),t.arc(32,32,8.5,0,2*Math.PI),t.fill(),t.fillStyle=`#ffffff`,t.beginPath(),t.arc(32,32,6,0,2*Math.PI),t.fill();let n=new Re(e);return n.colorSpace=ve,n}var pm=new U(`#ffb347`),mm=new U(`#fff6dc`),hm=20,gm=30,_m=.045,vm=.3,ym=class{constructor(e,t,n,r={}){this.stage=e,this.words=r,this.picked=null,this.marks=[];for(let e of[`R`,`L`])for(let{id:t,at:i}of n){if(!r[t])continue;let n=new T().fromArray(i);e===`L`&&(n.x=-n.x),this.marks.push({id:t,side:e,position:n})}this.order=n.map(e=>e.id).filter(e=>r[e]);let i=new Float32Array(this.marks.length*3),a=new Float32Array(this.marks.length*4);this.marks.forEach((e,t)=>{e.position.toArray(i,t*3),pm.toArray(a,t*4),a[t*4+3]=1,e.near=!0});let o=new he;o.setAttribute(`position`,new Ye(i,3)),o.setAttribute(`color`,new Ye(a,4)),this._texture=fm();let s=e=>new Se({size:e,sizeAttenuation:!1,map:this._texture,vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,alphaTest:.05});this.points=new Me(o,s(hm)),this.points.renderOrder=30,this.points.visible=!1,this.points.name=`entrapments`;let c=new he;c.setAttribute(`position`,new Ye(new Float32Array(3),3)),c.setAttribute(`color`,new Ye(new Float32Array(mm.toArray()),3)),this.pickedPoint=new Me(c,s(gm)),this.pickedPoint.renderOrder=31,this.pickedPoint.visible=!1,t.add(this.points,this.pickedPoint),this._unview=e.onView(()=>this._shade())}get shown(){return this.points.visible}show(e){this.points.visible=!!e,e?this._shade():this.pick(null),this.stage.invalidate()}_shade(){if(!this.points.visible)return;let e=this.stage.camera.position,t=this.points.geometry.attributes.color,n=new Pe;this.marks.forEach((r,i)=>{n.origin.copy(e),n.direction.copy(r.position).sub(e);let a=n.direction.length();n.direction.divideScalar(a);let o=this.stage.bodyHits(n)[0];r.near=!o||a-o.distance<_m,t.setW(i,r.near?1:vm)}),t.needsUpdate=!0}pick(e){this.picked=e,this.pickedPoint.visible=!!e&&this.points.visible,e&&(this.pickedPoint.geometry.attributes.position.array.set(e.position.toArray()),this.pickedPoint.geometry.attributes.position.needsUpdate=!0,this.pickedPoint.geometry.computeBoundingSphere()),this.stage.invalidate()}markAt(e,t){if(!this.shown)return null;let n=this.stage.canvas.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=null,o=1/0,s=this.stage.camera.position;for(let e of this.marks){let t=this.stage.project(e.position);if(!t.visible)continue;let n=Math.hypot(t.x-r,t.y-i);if(n>22)continue;let c=n+40*e.position.distanceTo(s)+(e.near?0:25);c<o&&(o=c,a=e)}return a}mark(e,t){return this.marks.find(n=>n.id===e&&n.side===t)??null}step(e,t){let n=this.order.indexOf(e.id);return this.mark(this.order[(n+t+this.order.length)%this.order.length],e.side)}note(e){return um(this.words[e],`Entrapment site`)}dispose(){this._unview?.(),this.points.removeFromParent(),this.pickedPoint.removeFromParent();for(let e of[this.points,this.pickedPoint])e.geometry.dispose(),e.material.dispose();this._texture.dispose()}},bm=`https://en.wikipedia.org/wiki/`;function xm(e,t){let n=e?.[t];if(!n)return null;let[r,i]=n.wiki.split(`#`),a=e=>e.replace(/_/g,` `);return{about:n.about,url:bm+n.wiki,title:i?`${a(r)}: ${a(i)}`:a(r),facts:(n.facts??[]).map(([e,t])=>[e,(Array.isArray(t)?t:[t]).map(e=>({text:e}))])}}var Sm=class extends tm{constructor(e,t,n,r){super(e,t,n,r),this._table=t.info??{}}info(e){return xm(this._table,e.meta.kind)}infoFor(e){return xm(this._table,e.kind)}get tally(){return{count:this.placedCount,total:this.items.length,noun:this.tallyNoun}}},Cm=class extends Sm{get noun(){return`structure`}get nouns(){return`structures`}get one(){return`a fascia or bursa`}get tallyNoun(){return`structures in place`}get coach(){return`Pull a fascia, retinaculum, tendon sheath or bursa out of the drawer and put it on the bones it attaches to.`}get bodyOpacity(){return .5}_layerOf(e){return e.layers.fascia}get _bonesClearByDefault(){return!1}},wm=class extends Sm{get noun(){return`vessel`}get nouns(){return`vessels`}get one(){return`a vessel`}get tallyNoun(){return`vessels in place`}get coach(){return`Pull a vessel out of the drawer and join its ends: an artery to the vessel it branches from, a vein to the one it drains into.`}get bodyOpacity(){return .42}get fluidName(){return`blood`}_layerOf(e){return e.layers.vessels}},Tm={greater_occipital:`back`,interscalene:`front`,scalenus_medius:`side`,costoclavicular:`front`,pectoralis_minor:`front`,suprascapular_notch:`back`,quadrangular_space:`back`,spiral_groove:`back`,cubital_tunnel:`back`,pronator_teres:`front`,radial_tunnel:`front`,carpal_tunnel:`front`,guyon_canal:`front`,piriformis:`back`,pudendal_canal:`back`,meralgia:`front`,adductor_canal:`front`,fibular_head:`side`,tarsal_tunnel:`front`,morton:`front`},Em=class extends Sm{constructor(e,t,n,r){super(e,t,n,r);let i=r.sex===`female`?`female`:`male`,a=t.notes??{},o=t.header?.dermatomes,s=o?.[i]&&e.body?new dm(e,this.layer,o.labels,o[i],a.dermatomes,a.why):null;this.dermatomes=s?.ok?s:null;let c=t.header?.entrapments?.[i];this.entrapments=c?.length&&a.entrapments?new ym(e,this.layer,c,a.entrapments):null,this.note=null}get noun(){return`nerve`}get nouns(){return`nerves`}get one(){return`a nerve`}get tallyNoun(){return`nerves in place`}get coach(){let e=this.dermatomes?.shown,t=this.entrapments?.shown;return e&&t?`Tap the skin to name its dermatome, or a ring to read about the nerve pinched there.`:e?`Tap the skin to see which spinal nerve feels it: its dermatome.`:t?`Tap a ring to read about the nerve that can be pinched there.`:`Pull a nerve out of the drawer and join it where it branches off: the cord, a plexus or the nerve it comes from.`}get bodyOpacity(){return this.dermatomes?.shown?0:.42}get flowText(){return`Signals`}get flowLabel(){return this._flow?.running?`Stop the signals`:`Show the signals: out from the cord to the muscles, and back in from the skin`}_layerOf(e){return e.layers.nerves}get extraToggles(){let e=super.extraToggles;return this.dermatomes&&e.push({kind:`dermatomes`,text:`Dermatomes`}),this.entrapments&&e.push({kind:`entrapments`,text:`Entrapments`}),e}toggleExtra(e){e===`dermatomes`?this.showDermatomes(!this.dermatomes.shown):e===`entrapments`?this.showEntrapments(!this.entrapments.shown):super.toggleExtra(e)}extraToggled(e){return e===`dermatomes`?!!this.dermatomes?.shown:e===`entrapments`?!!this.entrapments?.shown:super.extraToggled(e)}extraLabel(e){return e===`dermatomes`?this.dermatomes.shown?`Hide the dermatomes`:`Show the dermatomes: the skin each spinal nerve feels. Tap the skin to name one`:e===`entrapments`?this.entrapments.shown?`Hide the entrapment sites`:`Show where nerves are often pinched. Tap a ring to read about one`:super.extraLabel(e)}showDermatomes(e){this.dermatomes&&(this.dermatomes.show(e),!e&&this.note?.kind===`dermatome`&&this.closeNote(),this.stage.setBodyOpacity(this.bodyOpacity),this._emit(`clear`),this._emit(`mode`))}showEntrapments(e){this.entrapments&&(this.entrapments.show(e),!e&&this.note?.kind===`entrapment`&&this.closeNote(),this._emit(`clear`),this._emit(`mode`))}tapNote(e,t){let n=this.entrapments?.markAt(e,t);if(n)return this.openEntrapment(n),!0;let r=this.dermatomes?.labelAt(e,t);return r?(this.openDermatome(r),!0):(this.note&&this.closeNote(),!1)}openDermatome(e,{turn:t=!1}={}){this.select(null),this.entrapments?.pick(null),this.dermatomes.pick(e),this.note={kind:`dermatome`,label:e},t&&this._turnToward(e),this._emit(`note`,this._card())}openEntrapment(e,{fly:t=!1}={}){this.select(null),this.dermatomes?.pick(null),this.entrapments.pick(e),this.note={kind:`entrapment`,mark:e},t&&this._flyToSite(e),this._emit(`note`,this._card())}closeNote(){this.note&&(this.note=null,this.dermatomes?.pick(null),this.entrapments?.pick(null),this._emit(`note`,null))}_card(){let{note:e}=this;if(e.kind===`dermatome`){let t=this.dermatomes.note(e.label),[n,r]=[-1,1].map(t=>this.dermatomes.step(e.label,t));return{...t,prev:{text:n,label:`The dermatome above: ${n}`,go:()=>this.openDermatome(n,{turn:!0})},next:{text:r,label:`The dermatome below: ${r}`,go:()=>this.openDermatome(r,{turn:!0})}}}let{mark:t}=e,n=this.entrapments.note(t.id),[r,i]=[-1,1].map(e=>this.entrapments.step(t,e)),a=e=>this.entrapments.note(e.id)?.title??``;return{...n,kind:`${n.kind}, ${t.side===`L`?`left`:`right`} side`,prev:{text:`Previous`,label:`Previous site: ${a(r)}`,go:()=>this.openEntrapment(r,{fly:!0})},next:{text:`Next`,label:`Next site: ${a(i)}`,go:()=>this.openEntrapment(i,{fly:!0})}}}_flyToSite(e){let t=Tm[e.id]??`front`,n=t===`back`?Math.PI:t===`side`?e.position.x>0?Math.PI/2:-Math.PI/2:0;this.stage.rig.flyTo({target:e.position.clone(),dist:.62,yaw:n,tilt:0,roll:0},700)}_turnToward(e){let{rig:t}=this.stage,n=this.dermatomes.facing(e);if(!n)return;let r=new T(Math.sin(t.yaw),0,Math.cos(t.yaw));n.dot(r)>=-.2||t.flyTo({yaw:n.z>=0?0:Math.PI,tilt:0,roll:0,target:t.subject.center.clone(),dist:t.fitDistance()},700)}deactivate(){this.closeNote(),this.dermatomes?.shown&&this.showDermatomes(!1),this.entrapments?.shown&&this.showEntrapments(!1)}dispose(){this.closeNote(),this.dermatomes?.dispose(),this.entrapments?.dispose(),super.dispose()}},Dm=class extends Sm{get _hasVessels(){return this.items.some(e=>e.meta.kind===`vessel`)}get noun(){return`part`}get nouns(){return`parts`}get one(){return this._hasVessels?`a node, vessel or organ`:`a node group or organ`}get tallyNoun(){return`lymph parts in place`}get coach(){return this._hasVessels?`Pull a group of lymph nodes, a lymph vessel or a lymphoid organ out of the drawer and set it where its lymph drains.`:`Pull a group of lymph nodes or a lymphoid organ out of the drawer and set it where it lies. Each group drains to the next.`}get bodyOpacity(){return .42}get fluidName(){return`lymph`}_layerOf(e){return e.layers.lymph}},Om=new U(16775402),km=new U(16763210);function Am(){return new xe({transparent:!0,depthWrite:!1,vertexColors:!0,blending:5,blendSrc:201,blendDst:205,uniforms:{uGrow:{value:.0022}},vertexShader:`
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
      }`})}function jm(e){let t=e.clone();return t.roughness=.42,t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += 0.42 * vColor.rgb;`)},t.customProgramCacheKey=()=>`sen-lotus`,t}var Mm=new T(0,Math.sin(.9),Math.cos(.9));function Nm(e){let t=e.restNodes,n=new T(t[3]-t[0],t[4]-t[1],t[5]-t[2]).normalize(),r=new H().setFromUnitVectors(n,Mm),i=e.geometry.getAttribute(`position`),a=new T,o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e=0;e<i.count;e++)a.fromBufferAttribute(i,e).applyQuaternion(r),o=Math.min(o,a.x),s=Math.max(s,a.x),c=Math.min(c,a.y),l=Math.max(l,a.y);return{pose:r,portrait:{half:Math.max(s-o,l-c)/2,cx:(o+s)/2,cy:(c+l)/2}}}var Pm=class extends Sm{constructor(...e){super(...e),Ta(this,`backdrop`,!0)}get noun(){return`line`}get nouns(){return`lines`}get one(){return`a Sen, a working line or a marma`}get tallyNoun(){return`pieces in place`}get coach(){return`Pull a Sen out of the drawer and join it at the navel and where it ends; a working line joins at both ends, a marma on its spot.`}get bodyOpacity(){return this.assembled?.shown?.42:.9}get extraToggles(){return this.settings.whole||this.settings.full?super.extraToggles:[{kind:`body`,text:`Body`},...super.extraToggles]}get bodyOn(){return this.backdrop&&!this.assembled?.failed}toggleExtra(e){e===`body`?(this.backdrop=!this.bodyOn,this.assembled&&(this.assembled.failed=!1),this._emit(`backdrop`),this._emit(`clear`)):super.toggleExtra(e)}extraToggled(e){return e===`body`?this.bodyOn:super.extraToggled(e)}extraLabel(e){return e===`body`?this.bodyOn?`Show the outline alone, without the rest of the body`:`Show the body under the lines: its muscles, organs, fasciae, vessels, nerves and lymph in place`:super.extraLabel(e)}get flowLabel(){return this._flow?.running?`Stop tracing the Sen`:`Trace each Sen in place from the navel to where it ends`}_layerOf(e){return e.layers.sen}doneTitle(){return`All ${this.items.length} Sen, lines and marmas are in place`}restartText(){let e=this.placedCount;return{label:`Start the Sen lines again`,note:e?`This puts all ${e} ${e===1?`piece`:`pieces`} in place (lines and marmas) back in the drawer.`:`This reshuffles the drawer.`}}_makeItem(e,t){let n=super._makeItem(e,t);return e.meta.kind===`marma`&&Object.assign(n,Nm(n)),n}_colorise(e){super._colorise(e);let t=new U,n=new U;for(let r of e){if(r.meta.kind!==`marma`)continue;t.set(r.meta.color);let e=r.geometry.getAttribute(`color`);for(let i=0;i<e.count;i++){let a=r.part[i];a===255?n.copy(km):a>=100?n.copy(t).lerp(Om,.9*(a-100)/100):n.copy(t).multiplyScalar(.4+.6*a/100),e.setXYZ(i,n.r,n.g,n.b)}}}_placedMaterial(e){return this.ghosted||this.clear.has(e.id)?super._placedMaterial(e):e.kind.meta.kind===`marma`?this._material(`lotus`,()=>jm(this.stage.materials.muscle)):this._material(`light`,Am)}muscleAt(e){let t=this.items.filter(e=>e.state===`placed`).map(e=>e.mesh);this.stage.raycaster.ray.copy(e);let n=this.stage.raycaster.intersectObjects(t,!1);if(!n.length)return null;let r=n[0].object.userData.item;if(r.kind.meta.kind===`marma`)return r;let i=n.find(e=>e.distance-n[0].distance<.012&&e.object.userData.item.kind.meta.size<=1);return i?i.object.userData.item:r}nounOf(e){return e.kind.meta.kind===`marma`?`marma`:`line`}caption(e){let t=e.kind.meta.size;return t==null?Fi(e.meta.len):`${t===.5?`½`:t} finger${t>1?`s`:``}`}cellLabel(e){return e.kind.meta.size==null?null:`${this.settings.names?e.meta.name:`Unnamed marma`}, a marma ${e.kind.meta.detail}`}info(e){let t=super.info(e),n=e.kind.meta.on?.[e.side];if(!t||!n)return t;let r=n.length?n:[`None of the Sen or working lines drawn here`];return{...t,facts:[...t.facts,[`On the lines`,r.map(e=>({text:e}))]]}}_offSpot(e,t){let n=this.stage.bodyHits(e)[0];return n&&!n.leaving?t.copy(n.point):super._offSpot(e,t)}emptyText(e){return e?e.id===`sen`?`All ten Sen are in place.`:`Every ${Li(e.name).replace(/s$/,``)} is in place.`:`The drawer is empty. Every line and marma is in place.`}regionWhat(e){return`the ${Li(e.name)}`}},Fm=512,Im=class{constructor(){this.canvas=document.createElement(`canvas`),this.renderer=new _i({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(1),this.renderer.setSize(Fm,Fm,!1),this.renderer.setClearColor(0,0),this.renderer.setScissorTest(!0),this.scene=new je,this.camera=new Xe(-1,1,1,-1,.1,10),this.camera.position.set(0,0,5),this.scene.add(new S(16777215,4153945,1.25));let e=new l(16775920,2);e.position.set(-.6,.85,1),this.scene.add(e);let t=new l(13496035,.8);t.position.set(.7,.3,-1),this.scene.add(t),this.boneMaterial=new z({color:Z.bone,roughness:.78,metalness:0}),this.muscleMaterial=new z({vertexColors:!0,roughness:.52,metalness:0}),this.mesh=new V(new he,this.boneMaterial),this.scene.add(this.mesh)}draw(e,t,n,r=.94,i=null){let a=Math.min(Fm,Math.max(n.width,n.height));this.mesh.geometry=e.geometry,this.mesh.material=e.ends?this.muscleMaterial:this.boneMaterial,this.mesh.quaternion.copy(t);let o=i?r/i.half:r/e.radius;this.mesh.scale.setScalar(o),this.mesh.position.set(i?-i.cx*o:0,i?-i.cy*o:0,0),this.renderer.setViewport(0,0,a,a),this.renderer.setScissor(0,0,a,a),this.renderer.clear(),this.renderer.render(this.scene,this.camera);let s=n.getContext(`2d`);s.clearRect(0,0,n.width,n.height),s.drawImage(this.canvas,0,Fm-a,a,a,0,0,n.width,n.height)}},Lm=new H,Rm=new T,zm=new T,Bm=e=>1-(1-e)**3,Vm=class{constructor(e,t,n){this.meta=e,this.id=e.id,this.geometry=t,this.home=new T().fromArray(e.c),this.radius=e.r,this.pose=new H().fromArray(e.pose??[0,0,0,1]).normalize(),this.state=`tray`,this.mesh=new V(t,n),this.mesh.userData.bone=this,this._cancelSettle=null}stopSettling(){this._cancelSettle?.(),this._cancelSettle=null}},Hm=class{constructor(e,t,n){this.stage=e,this.settings=n,this.regions=t.header.regions,this.bones=t.bones.map(({meta:t,geometry:n})=>new Vm(t,n,e.materials.bone)),this.byId=new Map(this.bones.map(e=>[e.id,e])),this.order=this.bones.slice(),this.selected=null,this.dragging=null,this.hinted=null,this.hints=0,this.seed=0,this.clear=new Set,this._listeners=new Map,this._cancelHint=null,this._ghost=new V(new he,new Je({color:Z.fit,transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1})),this._ghost.renderOrder=20,e.onView(()=>{this.mode.depth&&this.selected?.state===`loose`&&this._announceFit(this.selected)})}get mode(){return Di[this.settings.mode]}get placedCount(){return this.bones.reduce((e,t)=>e+(t.state===`placed`),0)}get complete(){return this.placedCount===this.bones.length}get items(){return this.bones}get noun(){return`bone`}hintSpot(e){return{position:e.home,radius:e.radius}}on(e,t){this._listeners.has(e)||this._listeners.set(e,[]),this._listeners.get(e).push(t)}_emit(e,...t){for(let n of this._listeners.get(e)??[])n(...t)}remaining(e){return this.bones.reduce((t,n)=>t+(n.state!==`placed`&&(!e||n.meta.region===e)),0)}solids(e){return this.bones.filter(t=>t!==e&&t.state===`placed`&&!this.clear.has(t.id)).map(e=>e.mesh)}useBones(e){let t=!1;for(let{meta:n,geometry:r}of e){let e=this.byId.get(n.id);e&&e.meta!==n&&(e.meta=n,e.geometry=r,e.home.fromArray(n.c),e.radius=n.r,e.pose.fromArray(n.pose??[0,0,0,1]).normalize(),e.mesh.geometry=r,e.state===`placed`&&e.mesh.position.copy(e.home),t=!0)}t&&(this._endHint(),this._refreshOutline(),this.stage.invalidate())}_placedMaterial(e){return this.clear.has(e.id)?this.stage.materials.boneClear:this.stage.materials.bone}setClear(e,t){for(let n of e){if(!this.byId.has(n))continue;t?this.clear.add(n):this.clear.delete(n);let e=this.byId.get(n);e.state===`placed`&&!e._flashing&&(e.mesh.material=this._placedMaterial(e))}this.stage.invalidate(),this._emit(`clear`)}deal(e,{placed:t=[],hints:n=0}={}){this.seed=e,this._endHint(),this.order=wf(this.bones,Cf(e));for(let e of this.bones)e.stopSettling(),e.mesh.removeFromParent(),e.mesh.quaternion.identity(),e.mesh.material=this.stage.materials.bone,e.state=`tray`;this.selected=null,this.dragging=null,this.hints=n;for(let e of t){let t=this.byId.get(e);t&&this._seat(t)}this.stage.setOutline(null),this._emit(`deal`),this._emit(`select`,null),this._emit(`progress`),this.complete&&this._emit(`complete`)}modeChanged(){this._emit(`mode`),this.selected?.state===`loose`&&this._announceFit(this.selected)}_seat(e){e.state=`placed`,e.mesh.position.copy(e.home),e.mesh.quaternion.identity(),e.mesh.material=this._placedMaterial(e),this.stage.layers.bones.add(e.mesh)}select(e){this.selected!==e&&(this.selected=e,this._refreshOutline(),this._emit(`select`,e),e?.state===`loose`&&this._announceFit(e))}toWorld(e,t,{settle:n=!0}={}){if(e.state!==`tray`)return;let{stage:r}=this,i=e.mesh;if(e.state=`loose`,i.material=r.materials.loose,i.position.copy(t),i.quaternion.identity(),n&&!r.reducedMotion){let t=new H().multiplyQuaternions(r.rig.quat,e.pose);i.quaternion.copy(t),e._cancelSettle=r.tween(240,e=>{i.quaternion.slerpQuaternions(t,Lm,Bm(e))},()=>{i.quaternion.identity(),e._cancelSettle=null})}r.layers.bones.add(i),this._emit(`state`,e),this._refreshOutline(),this._announceFit(e)}toTray(e){e.state===`loose`&&(e.state=`tray`,this.dragging===e&&(this.dragging=null),e.stopSettling(),e.mesh.quaternion.identity(),e.mesh.removeFromParent(),this._emit(`state`,e),this._refreshOutline())}takeOut(e){return e?.state===`placed`&&(this.selected===e&&this.select(null),e.stopSettling(),e._flashing=!1,e.state=`tray`,e.mesh.quaternion.identity(),e.mesh.material=this.stage.materials.bone,e.mesh.removeFromParent(),this._refreshOutline(),this.stage.invalidate(),this._emit(`state`,e),this._emit(`out`,e),this._emit(`progress`),!0)}beginDrag(e){this.dragging=e,this._announceFit(e)}endDrag(e){this.dragging===e&&(this.dragging=null,e.state===`loose`&&this._announceFit(e))}moveTo(e,t){e.state===`loose`&&(e.mesh.position.copy(t),this.stage.invalidate(),this._announceFit(e))}drop(e){return e.state===`loose`?this.fit(e).near?(this.place(e),!0):(this._emit(`miss`,e),!1):!1}reach(e){let t=this.mode;return R.clamp(t.posK*e.radius,t.posMin,t.posMax)}fit(e){let t=this.mode,n=this.reach(e);Rm.copy(e.mesh.position).sub(e.home);let r;if(t.depth){let e=Rm.dot(this.stage.viewDirection(zm));r=Math.sqrt(Math.max(0,Rm.lengthSq()-e*e))<=n&&Math.abs(e)<=Math.max(t.depth.min,t.depth.k*n)}else r=Rm.length()<=n;let i=!1;return!r&&e.meta.side&&(Rm.copy(e.mesh.position),Rm.x+=e.home.x,Rm.y-=e.home.y,Rm.z-=e.home.z,i=Rm.length()<=n),{near:r,wrongSide:i}}_announceFit(e){let t=this.fit(e);if(this.selected===e){let e=t.near&&this.mode.feedback?Z.fit:Z.brass;this.stage.materials.outline.uniforms.uColor.value.set(e),this.stage.invalidate()}this._emit(`fit`,e,t)}_refreshOutline(){let e=this.selected;e&&e.state!==`tray`?this.stage.setOutline(e.mesh,Z.brass):this.stage.setOutline(null)}place(e,{animate:t=!0}={}){if(e.state===`placed`)return;let{stage:n}=this,r=e.mesh,i=e.state===`loose`;if(this.dragging===e&&(this.dragging=null),this.hinted===e&&this._endHint(),e.stopSettling(),e.state=`placed`,r.parent||n.layers.bones.add(r),t&&i){let t=r.position.clone(),i=r.quaternion.clone(),a=n.materials.bone.clone();a.emissive.set(Z.fit),a.emissiveIntensity=.5,r.material=a,e._flashing=!0;let o=()=>{e._flashing=!1,e.state===`placed`&&(r.material=this._placedMaterial(e)),a.dispose()};n.tween(280,n=>{e.state===`placed`&&(r.position.lerpVectors(t,e.home,Bm(n)),r.quaternion.slerpQuaternions(i,Lm,Bm(n)))},()=>{if(e.state!==`placed`)return o();r.position.copy(e.home),r.quaternion.identity(),n.tween(650,e=>{a.emissiveIntensity=.5*(1-e)},o,{hold:!0})})}else this._seat(e);this.selected===e&&this.select(null),this._refreshOutline(),n.invalidate(),this._emit(`state`,e),this._emit(`set`,e),this._emit(`progress`),this.complete&&this._emit(`complete`)}showHint(e){if(e.state===`placed`)return;let{stage:t}=this;this._endHint(),this.hints+=1,this.hinted=e;let n=this._ghost;n.geometry=e.geometry,n.position.copy(e.home),t.layers.bones.add(n),this._cancelHint=t.tween(ji,e=>{n.material.opacity=.2+.5*(.5-.5*Math.cos(e*Math.PI*8))},()=>{this._cancelHint=null,this._endHint()},{hold:!0});let{rig:r}=t,i=t.project(e.home),a=e.radius*t.pixelsPerMetre(e.home),o=Math.min(r.height*e.radius/(52*r.tanHalfFov),r.fitDistance());i.visible?a<16&&r.flyTo({target:e.home,dist:o}):r.flyTo({target:e.home,dist:Math.max(r.dist,o)}),this._emit(`hint`,e)}_endHint(){this._cancelHint?.(),this._cancelHint=null,this._ghost.removeFromParent(),this.stage.invalidate(),this.hinted&&(this.hinted=null,this._emit(`hintend`))}},Um=8,Wm=240,Gm=.45,Km=10,qm=.26,Jm=1.3,Ym=.5,Xm=.34,Zm=.94,Qm=`<svg class="lister-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.6 4h.8M6.2 4h7.2M2.6 8h.8M6.2 8h7.2M2.6 12h.8M6.2 12h7.2"/></svg>`,$m=`<svg class="cell-zoom" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5" cy="5" r="3.6"/><path d="M7.7 7.7 11 11"/></svg>`,eh=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><rect class="see-back" x="1.5" y="1.5" width="8.5" height="8.5" rx="1.5"/><rect class="see-front" x="6" y="6" width="8.5" height="8.5" rx="1.5"/></svg>`,th=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><circle class="see-front" cx="4" cy="12" r="1.8"/><path d="M5.4 10.6 8 8"/><rect class="see-back" x="7.5" y="2.5" width="7" height="5" rx="1.2"/></svg>`,nh=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><rect class="see-back" x="1.5" y="3.5" width="13" height="9" rx="4.5"/><path class="see-front" d="M3.5 8c1.2-1.6 2.3 1.6 3.5 0s2.3-1.6 3.5 0 2.3 1.6 3.5 0"/></svg>`,rh=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><path class="see-front" d="M2 12c2.6-6.4 9.4-6.4 12 0"/><path d="M14 12l-2.7-.3M14 12l-.2-2.7"/><circle class="see-back" cx="4.6" cy="7.9" r="1.3"/><circle class="see-back" cx="8" cy="6.2" r="1.3"/><circle class="see-back" cx="11.4" cy="7.9" r="1.3"/></svg>`,ih=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><rect class="see-back" x="4" y="1.5" width="8" height="13" rx="4"/><path class="see-front" d="M4.2 6h7.6M4 9.5h8"/></svg>`,ah=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.5c3-1 4-4 6.5-4.5s3.5-3.5 6.5-4.5"/><circle class="see-front" cx="8" cy="8" r="3.6" style="stroke-dasharray:none"/><circle class="see-back" cx="8" cy="8" r="1.4"/></svg>`,oh=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><circle class="see-front" cx="8" cy="2.9" r="1.9"/><path class="see-front" d="M4.3 6h7.4a1.1 1.1 0 0 1 1.1 1.3l-.6 3.5h-1.4l.3-2.6h-.5V15H9v-3.9H7V15H5.4V8.2h-.5l.3 2.6H3.8l-.6-3.5A1.1 1.1 0 0 1 4.3 6z"/></svg>`,sh=`<svg class="see-icon" viewBox="0 0 16 16" aria-hidden="true"><path class="see-front" d="M4.4 2.6a1.9 1.9 0 1 0-1.8 1.8 1.9 1.9 0 1 0 1.9 1.9l5.2 5.2a1.9 1.9 0 1 0 1.9 1.9 1.9 1.9 0 1 0 1.8-1.8 1.9 1.9 0 1 0-1.9-1.9L6.3 4.5a1.9 1.9 0 1 0-1.9-1.9z"/></svg>`,ch=class{constructor(e,t){this.app=e,this.els=t,this.cells=new Map,this.filter=null,this._filters=new Map,this._game=null,this._queue=new Set,this._pumping=!1,this._pick=null,this._scale=new Map,this._observer=new IntersectionObserver(e=>{for(let t of e){let e=this.cells.get(t.target.dataset.id);e&&(e.visible=t.isIntersecting,e.visible&&!e.drawn&&this._enqueue(e))}},{root:t.cells,rootMargin:`120px`}),this.listing=!1,this._listings=new Map,this._listed=new Map,this._listDue=!1,e.onGame(`deal`,()=>this.rebuild()),e.onGame(`state`,e=>{this._syncCell(e),this._listSoon()}),e.onGame(`out`,e=>{this.listing||this.reveal(e)}),e.onGame(`select`,()=>{this._syncSelection(),this._markListed({scroll:!0})}),e.onGame(`progress`,()=>this._syncCounts()),e.onGame(`clear`,()=>this._syncSee()),t.chips.addEventListener(`click`,e=>{if(e.target.closest(`[data-list]`)){this.setListing(!this.listing);return}let t=e.target.closest(`.chip`);t?.dataset.action?this.app.game.action?.(t.dataset.action):t&&this.setFilter(t.dataset.region||null)}),t.placed.addEventListener(`click`,e=>{let t=e.target.closest(`.placed-row`),n=t&&this._listed.get(t.dataset.id);n&&this.pickPlaced(n)}),t.placed.addEventListener(`keydown`,e=>{let n={ArrowDown:1,ArrowUp:-1,Home:-1/0,End:1/0}[e.key];if(!n||!e.target.closest?.(`.placed-row`))return;let r=[...t.placed.querySelectorAll(`.placed-row`)],i=r.indexOf(e.target.closest(`.placed-row`)),a=r[Math.max(0,Math.min(r.length-1,i+n))];e.preventDefault(),a?.focus()}),t.see.addEventListener(`click`,e=>{let t=e.target.closest(`[data-see]`);t&&this._toggleSee(t.dataset.see)}),t.cells.addEventListener(`pointerdown`,e=>this._onDown(e)),t.cells.addEventListener(`pointermove`,e=>this._onMove(e)),t.cells.addEventListener(`pointerup`,e=>this._onUp(e,!1)),t.cells.addEventListener(`pointercancel`,e=>this._onUp(e,!0)),t.cells.addEventListener(`touchmove`,e=>{this._pick&&(this._pick.carrying||this._pick.armed)&&e.cancelable&&e.preventDefault()},{passive:!1}),t.cells.addEventListener(`contextmenu`,e=>e.preventDefault()),t.cells.addEventListener(`wheel`,e=>{this._sideways()||Math.abs(e.deltaX)>Math.abs(e.deltaY)||(t.cells.scrollLeft+=e.deltaY,e.preventDefault())},{passive:!1}),window.addEventListener(`resize`,()=>this.redrawAll())}_regionScales(e){let t=e=>e.portrait?.half??e.radius,n=new Map;for(let r of e)n.set(r.meta.region,Math.max(n.get(r.meta.region)??0,t(r)));return new Map(e.map(e=>{let r=t(e)/n.get(e.meta.region);return e.portrait?[e.id,{share:Math.max(r**Ym,Xm),enlarged:0}]:[e.id,{share:Math.max(r,qm),enlarged:qm/r}]}))}_sideways(){return this.els.drawer.getBoundingClientRect().left>=this.app.stage.host.getBoundingClientRect().right-1}_buildChips(){let{game:e}=this.app,t=e.chips??[{id:``,name:`All`},...e.regions],n=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`see-btn`,n.dataset.see=e,n.setAttribute(`aria-pressed`,`false`),n.innerHTML=`${{bones:sh,names:th,lining:nh,flow:rh,dermatomes:ih,entrapments:ah,body:oh}[e]??eh}<span class="see-text"></span>`,n.querySelector(`.see-text`).textContent=t,n},r=e.toggles?.map(({kind:e,text:t})=>n(e,t))??[n(`tab`,`See-through`),...e.soft?[n(`bones`,`Bones`)]:[],...this.app.settings.full?[n(`body`,`Body`)]:[],...(e.extraToggles??[]).map(({kind:e,text:t})=>n(e,t))];this.els.see.replaceChildren(...r);let i=document.createElement(`button`);i.type=`button`,i.className=`lister`,i.dataset.list=``,i.setAttribute(`aria-pressed`,String(this.listing)),i.innerHTML=`${Qm}<span class="lister-text">In place</span>`,i.title=`List what is in place, to pick it by name`,i.hidden=e.placedList===!1;let a=document.createElement(`div`);a.className=`chips-strip`,a.append(...t.map(({id:e,name:t,action:n,back:r})=>{let i=document.createElement(`button`);i.type=`button`,i.className=r?`chip chip-back`:`chip`,n?i.dataset.action=n:(i.dataset.region=e,i.setAttribute(`aria-pressed`,`false`));let a=document.createElement(`span`);return a.textContent=t,i.append(a),n||i.append(document.createElement(`b`)),i})),this.els.chips.replaceChildren(i,a)}_tabItems(){let{game:e}=this.app;return e.items.filter(e=>!this.filter||e.meta.region===this.filter)}_toggleSee(e){let{game:t}=this.app;if(t.toggle){t.toggle(e);return}if(e===`body`&&this.app.settings.full){this.app.setBackdrop(!this.app.backdropOn);return}if(t.extraToggles?.some(t=>t.kind===e)){t.toggleExtra(e);return}if(e===`bones`){t.setBonesClear(!t.bonesClear);return}let n=this._tabItems();t.setClear(n.map(e=>e.id),!n.every(e=>t.clear.has(e.id)))}syncSee(){this._syncSee()}_syncSee(){let{game:e}=this.app,t=e.regions.find(e=>e.id===this.filter),n=this._tabItems();for(let r of this.els.see.querySelectorAll(`[data-see]`)){if(e.toggled){let t=e.toggleLabel(r.dataset.see);r.setAttribute(`aria-pressed`,String(e.toggled(r.dataset.see))),r.setAttribute(`aria-label`,t),r.title=t;continue}if(r.dataset.see===`body`&&this.app.settings.full){let t=this.app.backdropOn,n=e.nouns??`${e.noun}s`,i=t?`Show the ${n} alone, without the rest of the body`:`Show the rest of the body round the ${n}: every other system in place, see-through`;r.setAttribute(`aria-pressed`,String(t)),r.setAttribute(`aria-label`,i),r.title=i;continue}if(e.extraToggles?.some(e=>e.kind===r.dataset.see)){let t=e.extraLabel(r.dataset.see);r.setAttribute(`aria-pressed`,String(e.extraToggled(r.dataset.see))),r.setAttribute(`aria-label`,t),r.title=t;continue}let i=r.dataset.see===`bones`,a=i?!!e.bonesClear:n.length>0&&n.every(t=>e.clear.has(t.id));r.setAttribute(`aria-pressed`,String(a));let o=e.nouns??`${e.noun}s`,s=i?`the skeleton`:t?e.regionWhat?.(t)??`the ${Li(t.name)} ${o}`:`all the ${o}`,c=`${a?`Make solid again`:`Make see-through`}: ${s}${i?``:` in place`}`;r.setAttribute(`aria-label`,c),r.title=c}}rebuild(){let{game:e}=this.app,t=e.drawerKey??e;this._key!==t&&(this._key&&(this._filters.set(this._key,this.filter),this._listings.set(this._key,this.listing)),this._key=t,this._game=e,this.listing=!!this._listings.get(t)&&e.placedList!==!1,this._buildChips(),this.filter=this._filters.get(t)??null,this.els.drawer.setAttribute(`aria-label`,`Drawer of ${e.nouns??`${e.noun}s`}`),this.els.chips.setAttribute(`aria-label`,`Show ${e.nouns??`${e.noun}s`} from`)),this._scale=this._regionScales(e.items),this._observer.disconnect(),this.cells.clear(),this._queue.clear();let n=this._cellPixels(),r=document.createDocumentFragment();for(let t of e.order){if(t.state===`placed`)continue;let e=this._makeCell(t,n);r.append(e.el),this.cells.set(t.id,e)}this.els.cells.classList.toggle(`is-cards`,[...this.cells.values()].some(e=>!e.canvas)),this.els.cells.replaceChildren(r);for(let e of this.cells.values())this._label(e),this._observer.observe(e.el);this._applyListing(),this.setFilter(this.filter),this._syncSelection(),this._syncCounts()}_makeCell(e,t=this._cellPixels()){let{game:n}=this.app,r=document.createElement(`button`);r.type=`button`,r.className=`cell`,r.classList.toggle(`is-out`,e.state===`loose`),r.dataset.id=e.id;let i=n.card?.(e);if(i!=null)return r.classList.add(`cell-card`),r.textContent=i,{el:r,canvas:null,bone:e,drawn:!0,visible:!1};let a=document.createElement(`canvas`);a.width=a.height=t;let o=document.createElement(`span`);o.className=`cell-len`,o.textContent=n.caption?n.caption(e):Fi(e.meta.len),this._scale.get(e.id).enlarged>=Jm&&(o.insertAdjacentHTML(`afterbegin`,$m),r.title=`Drawn larger than the others so you can see it`);let s=n.cellState?.(e);return s&&(r.dataset.progress=s),r.append(a,o),{el:r,canvas:a,bone:e,drawn:!1,visible:!1}}_cellPixels(){let e=parseFloat(getComputedStyle(this.els.cells).getPropertyValue(`--cell`))||68;return Math.round(e*Math.min(window.devicePixelRatio||1,2))}_label(e){let t=this.app.game.cellLabel?.(e.bone);if(t!=null){e.el.setAttribute(`aria-label`,t);return}let{meta:n}=e.bone,r=this.app.settings.names?n.name:`Unnamed ${this.app.game.noun}`,i=this._scale.get(e.bone.id).enlarged>=Jm?`, drawn enlarged`:``;e.el.setAttribute(`aria-label`,`${r}, ${Fi(n.len)} long${i}`)}relabel(){for(let e of this.cells.values())this._label(e);this._listSoon()}filterFor(e){return e===this._key?this.filter:this._filters.get(e)??null}setFilterFor(e,t){e===this._key?this.setFilter(t):this._filters.set(e,t)}setFilter(e){e&&!this.app.game.regions.some(t=>t.id===e)&&(e=null),this.filter=e;for(let t of this.cells.values())t.el.hidden=!!e&&t.bone.meta.region!==e;for(let t of this.els.chips.querySelectorAll(`.chip`))t.dataset.action||t.setAttribute(`aria-pressed`,String((t.dataset.region||null)===e));this.els.cells.scrollTo({left:0,top:0}),this._syncEmpty(),this._syncSee(),this._renderList({top:!0}),this.app.persistSoon?.()}_syncCounts(){let{game:e}=this.app,t=this.listing?this._placed():[];for(let n of this.els.chips.querySelectorAll(`.chip`)){let r=n.querySelector(`b`);if(!r)continue;let i=n.dataset.region||null;if(this.listing){r.textContent=t.filter(e=>!i||e.meta.region===i).length;continue}let a=e.remaining(i);r.textContent=this.app.settings.full&&!a?``:a}this._syncEmpty()}_syncEmpty(){let{game:e}=this.app,t=e.remaining(this.filter),n=e.regions.find(e=>e.id===this.filter);this.els.empty.hidden=t>0||this.listing,this.els.empty.textContent=this.app.settings.full?`Tap ${e.one??fa[e.noun]} to read about it or take it out.`:e.emptyText?.(n)??(n?`Every ${Li(n.name)} ${e.noun} is in place.`:`The drawer is empty. Every ${e.noun} is in place.`)}_syncCell(e){let t=this.cells.get(e.id);t?e.state===`placed`?(this._observer.unobserve(t.el),t.el.remove(),this.cells.delete(e.id),this._queue.delete(t)):t.el.classList.toggle(`is-out`,e.state===`loose`):e.state!==`placed`&&this._returnCell(e)}_returnCell(e){let{game:t}=this.app;if(!t.order.includes(e))return;let n=this._makeCell(e),r=t.order,i=null;for(let t=r.indexOf(e)+1;t<r.length&&!i;t++)i=this.cells.get(r[t].id)??null;this.els.cells.insertBefore(n.el,i?.el??null),this.cells.set(e.id,n),this.els.cells.classList.toggle(`is-cards`,[...this.cells.values()].some(e=>!e.canvas)),n.el.hidden=!!this.filter&&e.meta.region!==this.filter,this._label(n),this._observer.observe(n.el)}_syncSelection(){let e=this.app.game.selected;for(let t of this.cells.values())t.el.classList.toggle(`is-selected`,t.bone===e)}_placed(){return this.app.game.items.filter(e=>e.state===`placed`)}setListing(e){this.listing=!!e&&this.app.game.placedList!==!1,this._applyListing(),this._syncCounts(),this._renderList({top:!0}),this.app.inspector?.render()}_applyListing(){let{els:e}=this;e.drawer.classList.toggle(`is-listing`,this.listing),e.cells.hidden=this.listing,e.placed.hidden=!this.listing,e.chips.querySelector(`[data-list]`)?.setAttribute(`aria-pressed`,String(this.listing))}_listSoon(){this.listing&&!this._listDue&&(this._listDue=!0,requestAnimationFrame(()=>{this._listDue=!1,this._renderList()}))}_renderList({top:e=!1}={}){let{game:t}=this.app,{placed:n}=this.els;if(!this.listing){(this._listed.size||n.firstChild)&&(this._listed=new Map,n.replaceChildren());return}let r=e?0:n.scrollTop,i=n.contains(document.activeElement)?document.activeElement.dataset.id:null,a=e=>e.meta.name.replace(/^(Left|Right) /,``),o=(e,t)=>a(e).localeCompare(a(t),`en`,{numeric:!0})||e.meta.name.localeCompare(t.meta.name,`en`),s=this._placed().filter(e=>!this.filter||e.meta.region===this.filter),c=t.nouns??`${t.noun}s`,l=[],u=e=>{let t=document.createElement(`li`);return t.className=`placed-note`,t.textContent=e,t},d=e=>{let t=document.createElement(`li`),n=document.createElement(`button`);n.type=`button`,n.className=`placed-row`,n.dataset.id=e.id;let r=/^(Left|Right) /.exec(e.meta.name)?.[1],i=document.createElement(`span`);if(i.className=`placed-name`,i.textContent=r?Ri(a(e)):e.meta.name,n.append(i),r){let t=document.createElement(`span`);t.className=`placed-side`,t.textContent=r.toLowerCase(),n.append(t),n.setAttribute(`aria-label`,e.meta.name)}return t.append(n),t};this._listed=new Map(s.map(e=>[e.id,e]));let f=t.regions.find(e=>e.id===this.filter);if(!s.length)l.push(u(f?`Nothing under ${f.name} is in place yet.`:`Nothing is in place yet. What you place is listed here, to pick by name.`));else if(this.filter||!t.regions.length)l.push(...s.sort(o).map(d));else{let e=new Set(t.regions.map(e=>e.id)),n=[...t.regions.map(e=>[e.name,s.filter(t=>t.meta.region===e.id)]),[`Others`,s.filter(t=>!e.has(t.meta.region))]];for(let[e,t]of n){if(!t.length)continue;let n=document.createElement(`li`);n.className=`placed-head`,n.textContent=e;let r=document.createElement(`b`);r.textContent=t.length,n.append(` `,r),l.push(n,...t.sort(o).map(d))}}n.setAttribute(`aria-label`,`${Ri(c)} in place${f?`: ${f.name}`:``}`),n.replaceChildren(...l),n.scrollTop=r,i!=null&&[...n.querySelectorAll(`.placed-row`)].find(e=>e.dataset.id===i)?.focus({preventScroll:!0}),this._markListed()}_markListed({scroll:e=!1}={}){if(!this.listing)return;let t=this.app.game.selected?.id,n=this.els.placed;for(let r of n.querySelectorAll(`.placed-row`)){let i=r.dataset.id===t;if(i?r.setAttribute(`aria-current`,`true`):r.removeAttribute(`aria-current`),!i||!e)continue;let a=n.getBoundingClientRect(),o=r.getBoundingClientRect();o.top<a.top+34?n.scrollTop-=a.top+34-o.top:o.bottom>a.bottom-4&&(n.scrollTop+=o.bottom-a.bottom+4)}}pickPlaced(e){let{app:t}=this;e.state===`placed`&&(t.game.select(e),t.game.face?t.game.face(e):sa(t,e),t.hud.ring(e))}reveal(e,{focus:t=!1}={}){let n=this.cells.get(e.id);return n?(this.listing&&this.setListing(!1),this.filter&&e.meta.region!==this.filter&&this.setFilter(null),n.el.scrollIntoView({block:`center`,inline:`center`}),n.el.classList.remove(`is-found`),n.el.offsetWidth,n.el.classList.add(`is-found`),clearTimeout(this._foundTimer),this._foundTimer=setTimeout(()=>n.el.classList.remove(`is-found`),2e3),t&&n.el.focus({preventScroll:!0}),!0):!1}redrawAll(){let e=this._cellPixels();for(let t of this.cells.values())t.canvas&&(t.canvas.width!==e&&(t.canvas.width=t.canvas.height=e),t.drawn=!1,t.visible&&this._enqueue(t))}_enqueue(e){this._queue.add(e),this._pumping||(this._pumping=!0,requestAnimationFrame(()=>this._pump()))}_pump(){let{portraits:e}=this.app,t=Km;for(let n of this._queue)if(this._queue.delete(n),n.canvas&&(e.draw(n.bone,n.bone.pose,n.canvas,Zm*this._scale.get(n.bone.id).share,n.bone.portrait),n.drawn=!0,--t===0))break;this._pumping=this._queue.size>0,this._pumping&&requestAnimationFrame(()=>this._pump())}_onDown(e){if(e.pointerType===`mouse`&&e.button!==0)return;let t=e.target.closest(`.cell`),n=t&&this.cells.get(t.dataset.id);if(!n||this._pick)return;let r={cell:n,id:e.pointerId,x0:e.clientX,y0:e.clientY,touch:e.pointerType!==`mouse`,carrying:!1,armed:!1,timer:0};this._pick=r,r.touch&&n.bone.state===`tray`&&(r.timer=setTimeout(()=>{this._pick!==r||r.carrying||(r.armed=!0,n.el.classList.add(`is-lifted`),ba.play(`lift`))},Wm))}_endPick(){let e=this._pick;e&&(clearTimeout(e.timer),e.cell.el.classList.remove(`is-lifted`),this._pick=null)}_onMove(e){let t=this._pick;if(t&&e.pointerId===t.id){if(!t.carrying){let n=e.clientX-t.x0,r=e.clientY-t.y0;if(Math.hypot(n,r)<Um)return;let i=this._sideways()?-n>Gm*Math.abs(r):-r>Gm*Math.abs(n);if(t.cell.bone.state!==`tray`||t.touch&&!t.armed&&!i){this._endPick();return}t.carrying=!0,clearTimeout(t.timer),t.touch&&!t.armed&&ba.play(`carry`),this.els.cells.setPointerCapture(t.id),this.app.game.select(t.cell.bone),this._showGhost(t.cell)}this._carry(t,e.clientX,e.clientY)}}_onUp(e,t){let n=this._pick;if(!n||e.pointerId!==n.id)return;this._endPick();let{game:r}=this.app,i=n.cell.bone;n.carrying?(this.els.cells.hasPointerCapture(n.id)&&this.els.cells.releasePointerCapture(n.id),this.els.ghost.hidden=!0,i.state===`loose`&&(r.endDrag(i),t?r.toTray(i):r.drop(i))):t||r.select(r.selected===i?null:i)}_carry(e,t,n){let{game:r,stage:i}=this.app,a=e.cell.bone,o=e.touch?46:0,s=i.host.getBoundingClientRect(),c=n-o,l=t>=s.left&&t<=s.right&&c>=s.top&&c<=s.bottom?r.dropPoint?r.dropPoint(t,c):i.dropPoint(t,c):null,u=!!l;u?a.state===`tray`?(r.toWorld(a,l),r.beginDrag(a)):r.moveTo(a,l):a.state===`loose`&&r.toTray(a);let d=this.els.ghost;d.hidden=u,u||(d.style.transform=`translate(${t-d.offsetWidth/2}px, ${c-d.offsetHeight/2}px)`)}_showGhost(e){let t=this.els.ghost;e.canvas?(t.classList.remove(`is-card`),t.style.width=t.style.height=``,t.width=e.canvas.width,t.height=e.canvas.height,t.getContext(`2d`).drawImage(e.canvas,0,0),t.hidden=!1):this._cardGhost(e)}_cardGhost(e){let t=this.els.ghost,n=e.el.getBoundingClientRect(),r=getComputedStyle(e.el),i=Math.min(window.devicePixelRatio||1,2),a=Math.max(n.width,40),o=Math.max(n.height,28);t.classList.add(`is-card`),t.style.width=`${a}px`,t.style.height=`${o}px`,t.width=Math.round(a*i),t.height=Math.round(o*i);let s=t.getContext(`2d`);s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,a,o),s.fillStyle=`#ece4cf`,s.beginPath(),s.roundRect(.5,.5,a-1,o-1,Math.min(o/2,10)),s.fill(),s.fillStyle=`#13241f`,s.font=`600 ${r.fontSize} ${r.fontFamily}`,s.textAlign=`center`,s.textBaseline=`middle`;let c=e.el.textContent,l=lh(s,c,a-16),u=parseFloat(r.fontSize)*1.15;l.forEach((e,t)=>s.fillText(e,a/2,o/2+(t-(l.length-1)/2)*u)),t.hidden=!1}};function lh(e,t,n){let r=t.split(` `),i=[],a=``;for(let t of r){let r=a?`${a} ${t}`:t;e.measureText(r).width<=n||!a?a=r:(i.push(a),a=t)}return a&&i.push(a),i.length>2?[i[0],`${i.slice(1).join(` `).slice(0,24)}…`]:i}var uh=new T,dh=.25,fh=2,ph=160;function mh(e){let{stage:t}=e,n=t.canvas,r=()=>!!(e.game.soft||e.game.onSurface),i=new Map,a={offset:new T,through:new T},o=null,s=null,c=!1,l=null,u=(e,t)=>{let r=n.getBoundingClientRect();return{x:e-r.left,y:t-r.top,rect:r}},d=(e,t)=>{let{x:n,y:r,rect:i}=u(e,t);return[n-i.width/2,i.height/2-r]};function f(n,i,a=22){let o=e.game;if(o.pickLoose)return o.pickLoose(n,i,a);let s=o.items.filter(e=>e.state===`loose`);if(!s.length)return null;if(r()){let e=u(n,i),t=o.knobAt(e.x,e.y,a);if(t)return t}for(let e of s)e.mesh.updateMatrixWorld();t.rayFromClient(n,i);let c=t.raycaster.intersectObjects(s.map(e=>e.mesh),!1)[0];if(c)return{item:c.object.userData.bone??c.object.userData.item,point:c.point.clone(),vertex:c.face?.a};if(r())return null;let l=u(n,i),d=null,f=1/0;for(let e of s){let n=t.project(e.mesh.position),r=R.clamp(e.radius*t.pixelsPerMetre(e.mesh.position),22,34),i=Math.hypot(n.x-l.x,n.y-l.y);i<r&&i<f&&(d=e,f=i)}return d&&{item:d,point:d.mesh.position.clone()}}function p(n,r){let{game:i}=e;if(i.pickPlaced)return i.pickPlaced(n,r);let a=i.items.filter(e=>e.state===`placed`);t.rayFromClient(n,r);let o=t.raycaster.intersectObjects(a.map(e=>e.mesh),!1),s=e=>e.object.userData.bone??e.object.userData.item,c=o.find(e=>!i.clear?.has(s(e).id))??o[0];return c?s(c):null}function m(n,r,i){let a=t.rayFromClient(n,r);return e.game.surfacePoint(a,new T)??t.pointOnViewPlane(a,i,new T)}function h(n,i){let a=performance.now();if(s&&a-s.t<320&&Math.hypot(n-s.x,i-s.y)<28){s=null;let r=e.game.focusAt?.(n,i)??p(n,i)?.home??t.dropPoint(n,i);t.rig.flyTo({target:r,dist:Math.max(t.rig.dist*.42,e.game.zoomFloor??.14)});return}s={t:a,x:n,y:i};let o=e.game,c=o.selected;if(c&&c.state!==`placed`){if(r()){o.tapPlace(c,o.dropPoint(n,i));return}let e=t.dropPoint(n,i);c.state===`tray`?o.toWorld(c,e):o.moveTo(c,e),o.drop(c)}else e.game.tapNote?.(n,i)||o.select(p(n,i))}function g(){let[e,t]=[...i.values()];return{kind:`pinch`,cx:(e.x+t.x)/2,cy:(e.y+t.y)/2,span:Math.max(1,Math.hypot(e.x-t.x,e.y-t.y)),angle:Math.atan2(t.y-e.y,t.x-e.x),twist:0,rolling:!1}}function _(e){let[n,r]=[...i.values()],a=(n.x+r.x)/2,o=(n.y+r.y)/2,s=Math.max(1,Math.hypot(n.x-r.x,n.y-r.y)),c=Math.atan2(r.y-n.y,r.x-n.x);t.rig.pan(a-e.cx,o-e.cy),t.rig.zoom(e.span/s,...d(a,o));let l=Io(c,e.angle);e.twist+=l,e.rolling?t.rig.rollBy(l):Math.abs(e.twist)>.3&&(e.rolling=!0),Object.assign(e,{cx:a,cy:o,span:s,angle:c})}function v(e,t,n){let r=performance.now();for(e.samples.push({t:r,dt:r-e.lastT,dx:t,dy:n}),e.lastT=r;e.samples.length>1&&r-e.samples[0].t>100;)e.samples.shift()}function y(e){if(t.reducedMotion)return;let n=performance.now(),r=e.samples[e.samples.length-1];if(!r||n-r.t>80)return;let i=e.samples.filter(e=>n-e.t<100),a=Math.max(16,i.reduce((e,t)=>e+t.dt,0)),o=i.reduce((e,t)=>e+t.dx,0)/a,s=i.reduce((e,t)=>e+t.dy,0)/a,c=Math.hypot(o,s);c<dh||(c>fh&&(o*=fh/c,s*=fh/c),t.rig.glide(o,s))}let b=e=>({...e,kind:`orbit`,samples:[],lastT:performance.now()});n.addEventListener(`pointerdown`,s=>{if(s.pointerType===`mouse`&&s.button>2)return;if(n.setPointerCapture(s.pointerId),document.activeElement instanceof HTMLElement&&document.activeElement!==document.body&&document.activeElement.blur(),i.set(s.pointerId,{x:s.clientX,y:s.clientY}),t.rig.stop(),i.size===2&&o&&(o.kind===`orbit`||o.kind===`pan`)){o=g();return}if(i.size>1)return;let l={id:s.pointerId,x0:s.clientX,y0:s.clientY,t0:performance.now(),moved:!1,touch:s.pointerType===`touch`},u=s.button!==0||s.shiftKey||c,p=u?null:f(s.clientX,s.clientY,s.pointerType===`touch`?30:20),m=p?.item;m&&r()?(e.game.select(m),p.node==null?e.game.grab(m,p.point,{vertex:p.vertex}):e.game.grabNode(m,p.node),o={...l,kind:`carry`,bone:m},a.through.copy(p.point)):m?(e.game.select(m),o={...l,kind:`carry`,bone:m},a.through.copy(m.mesh.position),t.pointOnViewPlane(t.rayFromClient(s.clientX,s.clientY),a.through,uh),a.offset.copy(m.mesh.position).sub(uh)):o=s.altKey&&s.button===0?{...l,kind:`roll`,angle:Math.atan2(...d(s.clientX,s.clientY).reverse())}:u?{...l,kind:`pan`}:b(l),n.classList.toggle(`is-sliding`,o.kind===`pan`),n.classList.toggle(`is-turning`,o.kind===`orbit`)}),n.addEventListener(`pointermove`,n=>{let s=i.get(n.pointerId);if(!s||!o)return;if(o.kind===`pinch`){s.x=n.clientX,s.y=n.clientY,i.size>=2&&_(o);return}if(n.pointerId!==o.id)return;if(!o.moved){if(Math.hypot(n.clientX-o.x0,n.clientY-o.y0)<6)return;o.moved=!0,o.kind===`carry`&&e.game.beginDrag(o.bone)}let c=n.clientX-s.x,l=n.clientY-s.y;switch(s.x=n.clientX,s.y=n.clientY,o.kind){case`orbit`:t.rig.orbit(c,l),v(o,c,l);break;case`pan`:t.rig.pan(c,l);break;case`roll`:{let e=Math.atan2(...d(n.clientX,n.clientY).reverse());t.rig.rollBy(Io(o.angle,e)),o.angle=e;break}case`carry`:if(r()){let t=o.touch?Math.min(46,Math.hypot(n.clientX-o.x0,n.clientY-o.y0)):0,r=m(n.clientX,n.clientY-t,a.through);a.through.copy(r),e.game.moveTo(o.bone,r);break}t.pointOnViewPlane(t.rayFromClient(n.clientX,n.clientY),a.through,uh),e.game.moveTo(o.bone,uh.add(a.offset))}});let x=(a,s)=>{if(!i.delete(a.pointerId))return;n.hasPointerCapture(a.pointerId)&&n.releasePointerCapture(a.pointerId),n.classList.remove(`is-sliding`,`is-turning`);let c=o;if(c){if(c.kind===`pinch`){if(i.size===1){let[[e,n]]=[...i.entries()];c.rolling&&t.rig.settleRoll(),o={...b({id:e,x0:n.x,y0:n.y,t0:0}),moved:!0}}else i.size===0&&(c.rolling&&t.rig.settleRoll(),o=null)}else if(a.pointerId===c.id){if(o=null,c.kind===`carry`){let t=e.game;if(c.moved){t.endDrag(c.bone);let{x:e,y:n,rect:i}=u(a.clientX,a.clientY);e<0||n<0||e>i.width||n>i.height?t.toTray(c.bone):s?r()&&t.letGo(c.bone):t.drop(c.bone)}else r()?t.letGo(c.bone):!s&&performance.now()-c.t0<350&&t.drop(c.bone)}else c.kind===`roll`?t.rig.settleRoll():c.kind===`orbit`&&(c.moved&&!s?y(c):!c.moved&&!s&&performance.now()-c.t0<350&&h(a.clientX,a.clientY))}}};n.addEventListener(`pointerup`,e=>x(e,!1)),n.addEventListener(`pointercancel`,e=>x(e,!0)),n.addEventListener(`contextmenu`,e=>e.preventDefault()),n.addEventListener(`mousedown`,e=>e.preventDefault()),n.addEventListener(`wheel`,e=>{e.preventDefault(),t.rig.stop();let r=e.deltaMode===1?16:e.deltaMode===2?n.clientHeight:1,i=e.deltaX*r,a=e.deltaY*r,o=d(e.clientX,e.clientY);if(e.ctrlKey){t.rig.zoom(Math.exp(a*.01),...o);return}let s=performance.now();(!l||s-l.t>ph)&&(l={axis:null,x:0,y:0}),l.t=s;let c=i,u=a;if(!l.axis){if(l.x+=i,l.y+=a,Math.abs(l.x)+Math.abs(l.y)<6)return;l.axis=Math.abs(l.x)>Math.abs(l.y)?`x`:`y`,c=l.x,u=l.y}l.axis===`x`?t.rig.orbit(-c*.6,0):t.rig.zoom(Math.exp(u*.0016),...o)},{passive:!1});let S=e=>e instanceof HTMLElement&&!!e.closest(`input, textarea, select, button, summary, a[href], dialog, [contenteditable]`);window.addEventListener(`keydown`,e=>{e.code!==`Space`||S(e.target)||(e.preventDefault(),c||(c=!0,n.classList.add(`is-slide-ready`)))});let C=()=>{c=!1,n.classList.remove(`is-slide-ready`)};window.addEventListener(`keyup`,e=>{e.code===`Space`&&C()}),window.addEventListener(`blur`,C),window.addEventListener(`keydown`,t=>{if(t.target instanceof HTMLElement&&t.target.closest(`input, textarea, select, dialog`))return;let n=Math.PI/12,r={ArrowLeft:()=>Po(-1,0,1.4/n),ArrowRight:()=>Po(1,0,1.4/n),ArrowUp:()=>Po(0,-1,1.4/n),ArrowDown:()=>Po(0,1,1.4/n),"[":()=>Fo(-n),"]":()=>Fo(n)};t.key===`Escape`?e.game.select(null):e.game.selected&&r[t.key]&&(t.preventDefault(),e.inspector.turnView(r[t.key]()))})}var hh=`modulepreload`,gh=function(e,t){return new URL(e,t).href},_h={},vh=function(e){return e.pathname.endsWith(`.css`)},yh=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},bh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=gh(t,n);let r=s(t),i=vh(r);return yh(_h,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:hh,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$=e=>document.getElementById(e),xh=45e3,Sh=400,Ch=e=>Math.round(e*1e4)/1e4;function wh(){return Promise.resolve(null)}async function Th(){let e=wh(),t=$(`loading`),n=e=>{t.hidden=!1,t.classList.add(`is-error`),$(`loading-text`).textContent=e},r,i;try{r=new Uf($(`view`),$(`stage`)),i=new Im}catch(e){console.error(e),n(`This browser could not start 3D graphics (WebGL). Try a current Chrome, Safari, Firefox or Edge.`);return}let a;try{a=await Ce(new URL(Ci,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${e})`})}catch(e){console.error(e),n(`The bone models did not load (${e.message}). Check the connection and reload the page.`);return}let o=await e,s=Ua(),c=s===`whole`,l=s===`full`,u=e=>c?La(e):l?za(e):e,d=new Ha(u(Ea)),f=new Ha(u(Da)),p=new Ha(u(Oa)),m=new Ha(ka),h=new Ha(u(Aa)),g=new Ha(u(ja)),_=new Ha(u(Ma)),v=new Ha(u(Na)),y=new Ha(u(Pa)),b={...Oi,whole:c,full:l,backdrop:!0},x=d.read(),S=(c||l)&&!x?new Ha(Ea).read():null;b.sex=ki.includes((x??S)?.sex)?(x??S).sex:Oi.sex,document.documentElement.classList.toggle(`is-whole`,c||l),document.documentElement.classList.toggle(`is-full`,l);let C=a.forSex(b.sex),w=new Hm(r,C,b);r.setBody(C.skin.geometry,C.skin.meta);let E=[],D=[],ee=(e,t,n)=>e.on(t,(...t)=>{I.game===e&&n(...t)}),te=e=>{E.push(e);for(let[t,n]of D)ee(e,t,n)},ne=new Map,O=e=>(ne.has(e)||ne.set(e,{ms:0,last:0}),ne.get(e)),k=()=>{let e=O(I.game),t=performance.now();e.last&&!I.game.complete&&(e.ms+=Math.min(t-e.last,xh)),e.last=t},re=!1,A=!1,ie=new Map,j=0,M=e=>JSON.stringify([e.seed,e.mode,e.names,e.hints,[...e.placed??[]].sort(),e.loose??[],e.attached??{}]),ae=e=>I.tray?.filterFor(e)??null,N=e=>e===w?`bones`:e&&e===I.features?`features`:Object.keys(z).find(t=>e&&I[t]===e)??`organs`,P=e=>{let t=e.carried??{placed:[],attached:{},loose:[],clear:[],out:[]},n=[...t.placed],r={...t.attached},i=[...t.loose];for(let t of e.items)t.state===`placed`?n.push(t.id):t.state===`loose`&&t.attached.size?r[t.id]=[...t.attached].sort():t.state===`loose`&&i.push([t.id,...t.node(t.ends[0].node,new T).toArray().map(Ch)]);return{v:1,seed:e.seed,placed:n,attached:r,loose:i,clear:[...e.clear,...t.clear],bonesClear:e.bonesClear,region:ae(e),hints:e.hints,ms:Math.round(O(e).ms),...e.backdrop===void 0?{}:{body:e.backdrop},...l?{out:[...t.out??[],...e.items.filter(e=>e.state!==`placed`).map(e=>e.id)]}:{}}},F=new im(r),I={stage:r,portraits:i,skeleton:w,settings:b,slot:d,muscleSlot:f,organSlot:p,featureSlot:m,haptics:ba,assembled:F,muscles:null,organs:null,features:null,fascia:null,vessels:null,nerves:null,lymph:null,sen:null,native:null,game:w,onGame(e,t){D.push([e,t]);for(let n of E)ee(n,e,t)},snapshot:()=>({v:2,seed:w.seed,mode:b.mode,names:b.names,haptics:b.haptics,sex:b.sex,clear:[...w.clear],placed:w.bones.filter(e=>e.state===`placed`).map(e=>e.id),loose:w.bones.filter(e=>e.state===`loose`).map(e=>[e.id,...e.mesh.position.toArray().map(Ch)]),region:ae(w),about:I.inspector?.aboutOpen??null,game:N(I.game),view:Object.fromEntries(Object.entries(r.rig.getView()).map(([e,t])=>[e,Array.isArray(t)?t.map(Ch):Ch(t)])),hints:w.hints,ms:Math.round(O(w).ms),...l?{body:b.backdrop,out:w.bones.filter(e=>e.state!==`placed`).map(e=>e.id)}:{}}),muscleSnapshot:()=>P(I.muscles),organSnapshot:()=>P(I.organs),featureSnapshot:()=>({...I.features.snapshot(),region:ae(I.features),ms:Math.round(O(I.features).ms)}),persist(){if(clearTimeout(j),j=0,!(re||A)){se(d,I.snapshot());for(let[e,t]of Object.entries(z))I[e]&&se(t.slot,P(I[e]));I.features&&se(m,I.featureSnapshot())}},persistSoon(){re||A||j||(j=setTimeout(I.persist,Sh))},exportProgress(){k(),I.persist();let e=bo(),t=Date.now();e[d.key]={...I.snapshot(),savedAt:t};for(let[n,r]of Object.entries(z))I[n]&&(e[r.slot.key]={...P(I[n]),savedAt:t});return I.features&&(e[m.key]={...I.featureSnapshot(),savedAt:t}),xo(e,{version:`0.19.0`})},async importProgress(e){clearTimeout(j),j=0,A=!0;let t=wo(e);return t?(await Promise.race([t,new Promise(e=>setTimeout(e,1500))]),location.reload(),!0):(A=!1,!1)},elapsed:()=>O(I.game).ms,setMode(e){b.mode=e;for(let e of E)e.modeChanged();I.persist()},setNames(e){b.names=e,I.tray.relabel(),I.finder.sync(),I.inspector.render(),I.persist()},setHaptics(e){b.haptics=e,ba.enabled=e,e&&ba.play(`set`),I.persist()},isApplying:()=>re,setBackdrop(e){l&&(F.failed=!1,b.backdrop=!!e,_e(),I.persist())},get backdropOn(){return l&&b.backdrop&&!F.failed},restart(){if(l){let{game:e}=I;e.carried&&(e.carried.out=[]),e.deal(e.seed,{placed:e.items.map(e=>e.id),hints:e.hints}),I.persist();return}let e=O(I.game);e.ms=0,e.last=0,I.game.restart?I.game.restart(Tf()):I.game.deal(Tf()),r.rig.flyToView(`front`),I.persist()},async setGame(e){if(!z[e]&&e!==`bones`&&e!==`features`||(c||l)&&e===`features`||z[e]&&!I[e]&&!await pe(e)||e===`features`&&!I.features&&!await ye())return!1;let t=z[e]?I[e]:e===`features`?I.features:w;if(I.game===t)return!0;k(),I.game.select(null),I.game.deactivate?.(),I.game=t,r.layers.bones.visible=t===w;for(let e of Object.keys(z))r.layers[e].visible=!!I[e]&&t===I[e];return r.layers.features&&(r.layers.features.visible=t===I.features),r.setOutline(null),me(),_e(),t.activate?.(),I.tray.rebuild(),I.finder.sync(),I.inspector.render(),I.hud.switchGame(),ue(),r.invalidate(),I.persist(),!0},softFile:e=>fe[e],async setSex(e){if(ki.includes(e)&&e!==b.sex&&!oe){oe=!0;try{k(),I.game.select(null),I.persist(),b.sex=e,C=a.forSex(e),w.useBones(C.bones),r.setBody(C.skin.geometry,C.skin.meta,{keepView:!0}),I.features?.bodyChanged();let t=I.game.soft?N(I.game):null;F.clear();for(let e of Object.keys(z)){let t=I[e];t&&(t.dispose(),E.splice(E.indexOf(t),1),I[e]=null,B[e]=null)}c&&await V(),t?(I.game=w,await I.setGame(t)||await I.setGame(`bones`)):(I.tray.rebuild(),I.finder.sync(),I.inspector.render()),me(),l&&_e(),I.hud.switchGame(),r.invalidate(),I.persist()}finally{oe=!1}}},setProfile(e){(e??null)!==s&&(k(),I.persist(),Wa(e)&&location.reload())}},oe=!1;function se(e,t){let n=JSON.stringify(t);n!==ie.get(e)&&e.write({...t,savedAt:Date.now()})&&ie.set(e,n)}te(w),I.tray=new ch(I,{drawer:$(`drawer`),chips:$(`chips`),see:$(`see`),cells:$(`cells`),placed:$(`placed`),empty:$(`drawer-empty`),ghost:$(`ghost`)}),I.inspector=new Ho(I,{root:$(`inspector`),coach:$(`coach`),name:$(`bone-name`),latin:$(`bone-latin`),length:$(`bone-len`),note:$(`bone-note`),tip:$(`bone-tip`),lens:$(`lens`),lensCanvas:$(`lens-canvas`),rim:$(`rim`),hint:$(`hint`),back:$(`back`),out:$(`out`),clear:$(`clear-item`),ends:$(`ends`),about:$(`about`),aboutSummary:$(`about-summary`),aboutText:$(`about-text`),aboutLink:$(`about-link`),aboutHeads:$(`about-heads`),aboutFacts:$(`about-facts`),mover:$(`mover`),moverBody:$(`mover-body`),moverMoves:$(`mover-moves`),moverPlay:$(`mover-play`),moverTrack:$(`mover-track`),moverAmount:$(`mover-amount`),moverKey:$(`mover-key`),moverWith:$(`mover-with`),moverAgainst:$(`mover-against`),moverStop:$(`mover-stop`),moverNone:$(`mover-none`)}),I.noteCard=new Ep(I,{root:$(`note-card`),plate:$(`note-plate`),kind:$(`note-kind`),title:$(`note-title`),sub:$(`note-sub`),text:$(`note-text`),facts:$(`note-facts`),foot:$(`note-foot`),link:$(`note-link`),prev:$(`note-prev`),next:$(`note-next`),close:$(`note-close`),about:$(`note-about`),summary:$(`note-summary`)}),I.finder=new _a(I,{drawer:$(`drawer`),root:$(`find`),open:$(`find-open`),input:$(`find-input`),close:$(`find-close`),list:$(`find-list`),count:$(`find-count`)}),I.hud=new Ao(I,{tallyCount:$(`tally-count`),tallyTotal:$(`tally-total`),tallyNoun:$(`tally-noun`),progress:$(`progress`),progressFill:$(`progress-fill`),views:$(`views`),beacon:$(`beacon`),locator:$(`locator`),found:$(`found`),setLabel:$(`set-label`),siteLabel:$(`site-label`),done:$(`done`),doneTitle:$(`done-title`),doneSummary:$(`done-summary`),again:$(`again`),open:$(`open-options`),close:$(`close-options`),sheet:$(`options`),modes:$(`modes`),sexes:$(`sexes`),names:$(`names`),whole:$(`whole`),full:$(`full`),haptics:$(`haptics`),hapticsSection:$(`haptics-section`),restart:$(`restart`),restartNote:$(`restart-note`),saveNote:$(`save-note`),exportProgress:$(`export-progress`),importProgress:$(`import-progress`),importFile:$(`import-file`),transferNote:$(`transfer-note`),importConfirm:$(`import-confirm`),importYes:$(`import-yes`),importNo:$(`import-no`),transferText:$(`transfer-text`),progressText:$(`progress-text`),copyProgress:$(`copy-progress`),importText:$(`import-text`),restartConfirm:$(`restart-confirm`),restartYes:$(`restart-yes`),restartNo:$(`restart-no`)}),mh(I),xa(I),o?.attach(I);let L=(e,t)=>{let{rig:n}=r;if(e*r.pixelsPerMetre(t)>=9)return;let i=n.height*e/(40*n.tanHalfFov);n.flyTo({target:t,dist:Math.min(n.dist,i)})};w.on(`miss`,e=>L(w.reach(e),e.mesh.position)),I.onGame(`select`,k),I.onGame(`state`,k);for(let e of[`state`,`progress`,`hint`,`fit`,`attach`,`clear`])I.onGame(e,I.persistSoon);I.onGame(`backdrop`,_e),I.onGame(`pose`,()=>{l&&_e()}),r.onView(I.persistSoon);let ce=[`bones`,`muscles`,`organs`,`features`,`fascia`,`vessels`,`nerves`,`lymph`,`sen`],R=$(`game-switch`),le=e=>{let t=R.querySelector(`[aria-checked="true"]`);if(!t||R.scrollWidth<=R.clientWidth)return;let n=t.getBoundingClientRect().left-R.getBoundingClientRect().left+R.scrollLeft;R.scrollTo({left:n-(R.clientWidth-t.offsetWidth)/2,behavior:e})},ue=()=>{for(let e of R.querySelectorAll(`[data-game]`)){let t=e.dataset.game===N(I.game);e.setAttribute(`aria-checked`,String(t)),e.tabIndex=t?0:-1}le(r.reducedMotion?`auto`:`smooth`)};window.ResizeObserver&&new ResizeObserver(()=>le(`auto`)).observe(R),R.addEventListener(`click`,e=>{let t=e.target.closest(`[data-game]`);t&&I.setGame(t.dataset.game)}),R.addEventListener(`keydown`,e=>{if(![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(e.key))return;e.preventDefault();let t=e.key===`ArrowLeft`||e.key===`ArrowUp`?-1:1,n=ce[(ce.indexOf(N(I.game))+t+ce.length)%ce.length];I.setGame(n).then(()=>R.querySelector(`[data-game="${n}"]`)?.focus())});let de=e=>async(t,n)=>{let[r,i]=await Promise.all([Dp(t,n),e()]);return{...r,info:i.default.items,notes:i.default}},z={muscles:{url:xi,load:Ko,Game:_p,slot:f,label:`muscles`},organs:{url:Si,load:Dp,Game:tm,slot:p,label:`organs`},fascia:{url:vi,load:de(()=>bh(()=>import(`./fascia-info-B7vlC0XI.js`),[],import.meta.url)),Game:Cm,slot:h,label:`fasciae and bursae`},vessels:{url:wi,load:de(()=>bh(()=>import(`./vessel-info-BvYj6zOo.js`),[],import.meta.url)),Game:wm,slot:g,label:`blood vessels`},nerves:{url:Ti,load:de(()=>bh(()=>import(`./nerve-info-xfeReCUi.js`),[],import.meta.url)),Game:Em,slot:_,label:`nerves`},lymph:{url:bi,load:de(()=>bh(()=>import(`./lymph-info-g0L_OTna.js`),[],import.meta.url)),Game:Dm,slot:v,label:`lymph system`},sen:{url:Ei,load:de(()=>bh(()=>import(`./sen-info-n355CMph.js`),[],import.meta.url)),Game:Pm,slot:y,label:`Sen lines`}},B={},fe={};function pe(e){let i=z[e];return B[e]??(B[e]=(async()=>{t.hidden=!1,t.classList.remove(`is-error`),$(`loading-text`).textContent=`Laying out the ${i.label}`,$(`loading-bar`).style.transform=`scaleX(0)`;try{fe[e]??(fe[e]=await i.load(new URL(i.url,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${e})`})),await new Promise(requestAnimationFrame);let n=fe[e],a=new i.Game(r,{...n,kinds:K(n.kinds,b.sex)},C,b);I[e]=a,a.assembled=F,te(a),a.on(`miss`,(e,t)=>{t&&L(a.reach(e),t)});let o=i.slot.read()??(l?{}:null);return o?xe(a,i.slot,o):a.deal(Tf()),me(),t.hidden=!0,!0}catch(r){return console.error(r),n(`The models of the ${i.label} did not load (${r.message}). Check the connection and try again.`),setTimeout(()=>{t.hidden=!0,t.classList.remove(`is-error`)},4e3),B[e]=null,!1}})()),B[e]}function me(){if(!c)return;let{game:e}=I,t=new Set(w.bones.filter(e=>e.state===`placed`).map(e=>e.id));r.layers.bones.visible=e===w;for(let n of Object.keys(z)){let i=I[n];i&&(r.layers[n].visible=!0,i.showScaffold(i===e?t:null),i.setGhosted(i!==e))}r.invalidate()}function he(){if(!l)return;if(F.sex===b.sex)for(let e of rm){let t=I[e],n=t?null:z[e].slot.read();F.setOut(e,t?t.items.filter(e=>e.state!==`placed`).map(e=>e.id):Array.isArray(n?.out)?n.out:[])}let{game:e}=I;e!==w&&e.showScaffold&&e.showScaffold(new Set(w.bones.filter(e=>e.state===`placed`).map(e=>e.id)))}let ge=null;async function _e(){let e=()=>!F.failed&&!I.game.posing&&(l?b.backdrop:!c&&!!I.sen&&I.game===I.sen&&I.sen.backdrop);e()&&F.sex!==b.sex&&(ge??(ge=(async()=>{let e=b.sex;t.hidden=!1,t.classList.remove(`is-error`),$(`loading-text`).textContent=`Putting the body together`,$(`loading-bar`).style.transform=`scaleX(0)`;try{let n=0;for(let e of rm){let t=z[e];fe[e]??(fe[e]=await t.load(new URL(t.url,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${(n+e)/rm.length})`})),n+=1}await new Promise(requestAnimationFrame),e===b.sex&&F.build(fe,e),t.hidden=!0}catch(e){console.error(e),F.failed=!0,n(`The rest of the body did not load (${e.message}). ${l?`This system is shown alone.`:`The Sen lines are on the outline alone.`}`),setTimeout(()=>{t.hidden=!0,t.classList.remove(`is-error`)},4e3)}ge=null})()),await ge),l&&he(),F.show(e()&&F.sex===b.sex,{except:l?N(I.game):null,behind:l&&I.game!==I.sen}),I.game===I.sen&&I.sen&&r.setBodyOpacity(I.sen.bodyOpacity),(l||I.game===I.sen)&&I.tray?.syncSee()}async function V(){for(let[e,t]of Object.entries(z))!I[e]&&t.slot.read()&&await pe(e)}let ve=null;function ye(){return ve??(ve=(async()=>{t.hidden=!1,t.classList.remove(`is-error`),$(`loading-text`).textContent=`Laying out the bone features`,$(`loading-bar`).style.transform=`scaleX(0)`;try{let[{loadFeatures:e},{Features:n}]=await Promise.all([bh(()=>import(`./feature-data-R7Y4fVV9.js`),__vite__mapDeps([0,1]),import.meta.url),bh(()=>import(`./features-TlzUvdgn.js`),__vite__mapDeps([2,1,0]),import.meta.url)]),i=await e(new URL(yi,document.baseURI),e=>{$(`loading-bar`).style.transform=`scaleX(${e})`});await new Promise(requestAnimationFrame);let o=new n(r,i,a.forSex(`male`),b);I.features=o,te(o),o.on(`miss`,(e,t)=>{t&&L(o.reach(e),t)});let s=m.read();return s?be(o,s):o.deal(Tf()),t.hidden=!0,!0}catch(e){return console.error(e),n(`The bone features did not load (${e.message}). Check the connection and try again.`),setTimeout(()=>{t.hidden=!0,t.classList.remove(`is-error`)},4e3),ve=null,!1}})()),ve}function be(e,t,{keepView:n=!1}={}){clearTimeout(j),j=0,re=!0;try{Object.assign(O(e),{ms:Number(t.ms)||0,last:0}),e.deal(Number.isInteger(t.seed)?t.seed:Tf(),n?{...t,open:e.open?.id??null}:t),n||I.tray.setFilterFor(e,e.bodyRegions.some(e=>e.id===t.region)?t.region:null)}finally{re=!1}ie.set(m,JSON.stringify(I.featureSnapshot()))}function H(e,{keepView:t=!1}={}){clearTimeout(j),j=0,re=!0;try{b.mode=Di[e.mode]?e.mode:Oi.mode,b.names=typeof e.names==`boolean`?e.names:Oi.names,l&&typeof e.body==`boolean`&&(b.backdrop=e.body),b.haptics=typeof e.haptics==`boolean`?e.haptics:Oi.haptics,ba.enabled=b.haptics,Object.assign(O(w),{ms:Number(e.ms)||0,last:0}),w.clear=new Set(Array.isArray(e.clear)?e.clear.filter(e=>w.byId.has(e)):[]),w.deal(e.seed,{placed:l?U(e.out):Array.isArray(e.placed)?e.placed:[],hints:Number(e.hints)||0});for(let t of Array.isArray(e.loose)?e.loose:[]){let[e,n,r,i]=Array.isArray(t)?t:[],a=w.byId.get(e);a?.state===`tray`&&[n,r,i].every(Number.isFinite)&&w.toWorld(a,new T(n,r,i),{settle:!1})}for(let e of E)e.modeChanged();I.tray.relabel(),I.finder.sync(),I.inspector.render(),t||(I.tray.setFilterFor(w,w.regions.some(t=>t.id===e.region)?e.region:null),r.rig.setView(e.view),typeof e.about==`boolean`&&(I.inspector.aboutOpen=e.about))}finally{re=!1}ie.set(d,JSON.stringify(I.snapshot()))}let U=e=>{let t=new Set(Array.isArray(e)?e:[]);return w.bones.filter(e=>!t.has(e.id)).map(e=>e.id)};function xe(e,t,n,{keepView:r=!1}={}){clearTimeout(j),j=0,re=!0;try{Object.assign(O(e),{ms:Number(n.ms)||0,last:0});let t=Array.isArray(n.out)?n.out:[],i=new Set(t),a=l?e.items.filter(e=>!i.has(e.id)).map(e=>e.id):Array.isArray(n.placed)?n.placed:[],o=n.attached&&typeof n.attached==`object`?n.attached:{},s=Array.isArray(n.clear)?n.clear:[],c=t=>e.byId.has(t);e.carried={placed:a.filter(e=>!c(e)),attached:Object.fromEntries(Object.entries(o).filter(([e])=>!c(e))),loose:(Array.isArray(n.loose)?n.loose:[]).filter(e=>Array.isArray(e)&&!c(e[0])),clear:s.filter(e=>!c(e)),out:t.filter(e=>!c(e))},e.clear=new Set(s.filter(c)),typeof n.bonesClear==`boolean`&&n.bonesClear!==e.bonesClear&&e.setBonesClear(n.bonesClear),typeof n.body==`boolean`&&e.backdrop!==void 0&&(e.backdrop=n.body),e.deal(Number.isInteger(n.seed)?n.seed:Tf(),{placed:a,attached:o,hints:Number(n.hints)||0});for(let t of Array.isArray(n.loose)?n.loose:[]){let[n,r,i,a]=Array.isArray(t)?t:[],o=e.byId.get(n);o?.state===`tray`&&[r,i,a].every(Number.isFinite)&&(e.toWorld(o,new T(r,i,a),{end:0}),e.drop(o))}r||I.tray.setFilterFor(e,e.regions.some(e=>e.id===n.region)?n.region:null)}finally{re=!1}ie.set(t,JSON.stringify(P(e)))}if(x)H(x);else{if(S){b.mode=Di[S.mode]?S.mode:b.mode,typeof S.names==`boolean`&&(b.names=S.names),typeof S.haptics==`boolean`&&(ba.enabled=b.haptics=S.haptics);for(let e of E)e.modeChanged();I.tray.relabel()}w.deal(Tf(),l?{placed:U()}:void 0),I.persist()}t.hidden=!0,ue(),c&&await V(),(z[x?.game]||x?.game===`features`&&!c&&!l)&&await I.setGame(x.game),me(),l&&_e();let Se=()=>{k(),I.persist()};window.addEventListener(`pagehide`,Se),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Se()}),d.watch(async e=>{ki.includes(e.sex)&&e.sex!==b.sex&&await I.setSex(e.sex),M(e)!==M(I.snapshot())&&H(e,{keepView:!0})});for(let[e,{slot:t}]of Object.entries(z))t.watch(n=>{let r=I[e];r&&M(n)!==M(P(r))&&xe(r,t,n,{keepView:!0})});let we=e=>JSON.stringify([e.seed,e.bones]);m.watch(e=>{let t=I.features;t&&we(e)!==we(t.snapshot())&&be(t,e,{keepView:!0})}),window.bones206=I}Th();export{Kl as a,Li as c,Di as d,wf as i,Z as l,Mf as n,Hl as o,Cf as r,Ii as s,Gf as t,ji as u};